// Run from a project with Playwright installed. Outputs contain local screenshots.
const fs=require('node:fs'), path=require('node:path')
function inspect(){
  const out=[], root=document.documentElement
  const add=(id,el,details)=>out.push({id,element:el.tagName+'#'+el.id,details})
  if(root.scrollWidth>root.clientWidth+1) add('RWD-04',root,[root.scrollWidth,root.clientWidth])
  for(const el of document.querySelectorAll('button,th,td,label,[role=button]')){
    if(!el.getClientRects().length) continue
    const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT)
    let n
    while(n=walker.nextNode()){
      for(const m of n.data.matchAll(/[\p{L}\p{M}]+/gu)){
        if(m[0].length>30) continue
        const range=document.createRange()
        range.setStart(n,m.index);range.setEnd(n,m.index+m[0].length)
        const rects=[...range.getClientRects()].filter(r=>r.width>0)
        if(rects.some(r=>Math.abs(r.top-rects[0].top)>3)){
          add('TXT-01',el,{offset:m.index,length:m[0].length,top:rects[0].top});break
        }
      }
    }
  }
  for(const table of document.querySelectorAll('table')){
    const groups=new Map()
    for(const row of table.querySelectorAll(':scope > tbody > tr')){
      for(const cell of row.cells){
        if(cell.colSpan!==1||cell.rowSpan!==1||!cell.textContent.trim())continue
        const style=getComputedStyle(cell),align=style.textAlign
        if(style.direction!=='ltr'||!['start','end','left','right','center'].includes(align))continue
        const range=document.createRange();range.selectNodeContents(cell)
        const rect=range.getBoundingClientRect()
        if(!rect.width)continue
        const x=['end','right'].includes(align)?rect.right:align==='center'?(rect.left+rect.right)/2:rect.left
        const key=cell.cellIndex+'-'+align
        if(!groups.has(key))groups.set(key,[])
        groups.get(key).push({x,row:row.rowIndex})
      }
    }
    for(const [column,items] of groups){
      if(items.length<3)continue
      const median=items.map(i=>i.x).sort((a,b)=>a-b)[Math.floor(items.length/2)]
      for(const item of items)if(Math.abs(item.x-median)>2)add('TBL-01',table,{column,...item,median})
    }
  }
  return out
}
async function main(){
  const {chromium}=require(require.resolve('playwright',{paths:[process.cwd()]}))
  const [target,footer,scroll]=process.argv.slice(2)
  const demo=target==='--demo'
  if(!demo&&!/^https?:\/\//i.test(target||''))throw Error('Provide an HTTP(S) URL or --demo')
  const dir=path.resolve('ui-audit-reports',String(Date.now()))
  fs.mkdirSync(dir,{recursive:true})
  const browser=await chromium.launch(), runs=[]
  try{
    for(const [width,height] of [[1366,768],[390,844],[1024,500],[320,640]]){
      const page=await browser.newPage({viewport:{width,height}})
      const run={width,height,footer:'NOT TESTED',candidates:[]};runs.push(run)
      try{
        if(demo)await page.setContent('<button style="width:38px;word-break:break-all">Hoàng</button><button>Thạch</button><table style="text-align:left"><tbody><tr><td>A</td></tr><tr><td>B</td></tr><tr><td style="padding-left:24px">C</td></tr></tbody></table><div style="height:1800px"></div><footer style="position:fixed;bottom:0">OK</footer>')
        else {
          const res=await page.goto(target,{waitUntil:'domcontentloaded',timeout:25000})
          if(!res||!res.ok())throw Error('HTTP '+res?.status())
        }
        await page.evaluate(()=>document.fonts.ready.then(()=>true))
        await page.waitForTimeout(400)
        run.candidates=await page.evaluate(inspect)
        const capture=async name=>{
          const file=width+'-'+name+'.png'
          await page.screenshot({path:path.join(dir,file),mask:[page.locator('input[type=password]')]})
          ;(run.images??=[]).push(file)
        }
        await capture('start')
        if(footer||demo){
          const foot=page.locator(demo?'footer':footer)
          const measure=()=>foot.evaluate(el=>window.innerHeight-el.getBoundingClientRect().bottom)
          const box=page.locator(scroll||'html')
          if(scroll)await box.hover()
          else await page.mouse.move(width/2,height/2)
          const pos=()=>scroll?box.evaluate(el=>el.scrollTop):page.evaluate(()=>document.scrollingElement.scrollTop)
          const start=await pos(),before=await measure()
          await page.mouse.wheel(0,height)
          await page.waitForTimeout(650)
          const end=await pos(),after=await measure()
          run.footer={start,end,before,after,status:start===end?'NOT TESTED':Math.max(Math.abs(before),Math.abs(after),Math.abs(before-after))>2?'NEEDS REVIEW':'stable at sampled positions'}
          await capture('scroll')
        }
        if(demo&&(!['TBL-01','TXT-01'].every(id=>run.candidates.some(c=>c.id===id))||run.footer.status!=='stable at sampled positions'))throw Error('Fixture mismatch')
      }catch(err){run.error=String(err.message).split('\n')[0].replace(/https?:\/\/\S+/g,'[URL]');process.exitCode=1}
      finally{await page.close()}
    }
  }finally{await browser.close()}
  const json=JSON.stringify(runs,null,2)
  fs.writeFileSync(path.join(dir,'measurements.json'),json)
  fs.writeFileSync(path.join(dir,'report.html'),'<!doctype html><meta charset="utf-8"><title>Kiểm tra giao diện</title><style>body{font:16px system-ui;margin:4%;color:#16334a}img{max-width:45%;vertical-align:top;margin:1%}pre{white-space:pre-wrap;background:#eff5f8;padding:1em}</style><h1>Kết quả đo sơ bộ</h1><p>Cần xác minh bằng mắt. Chưa đánh giá toàn bộ website.</p>'+runs.map(r=>'<h2>'+r.width+' × '+r.height+'</h2><pre>'+JSON.stringify(r,null,2).replaceAll('&','&amp;').replaceAll('<','&lt;')+'</pre>'+(r.images||[]).map(f=>'<a href="'+f+'"><img alt="'+f+'" src="'+f+'"></a>').join('')).join(''))
  console.log(dir)
}
if(require.main===module)main().catch(e=>{console.error(e.message);process.exitCode=1})
module.exports={inspect}

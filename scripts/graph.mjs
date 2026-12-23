#!/usr/bin/env node
// node graph.mjs <login> <out> [--data response.json]   |   node graph.mjs --check
import { readFile, mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { parseArgs } from 'node:util'
import assert from 'node:assert/strict'

const levels = ['NONE', 'FIRST_QUARTILE', 'SECOND_QUARTILE', 'THIRD_QUARTILE', 'FOURTH_QUARTILE']
async function fetchCalendar(login) {
  const token = process.env.GITHUB_TOKEN
  if (!token) throw Error('Set GITHUB_TOKEN or supply --data')
  const query = `query($login:String!){
    user(login:$login){ contributionsCollection { contributionCalendar {
      totalContributions weeks { contributionDays { contributionCount contributionLevel weekday } }
    } } }
  }`
  const r = await fetch('https://api.github.com/graphql', {
    method:'POST', headers:{authorization:'Bearer '+token,'content-type':'application/json'},
    body:JSON.stringify({query,variables:{login}}), signal:AbortSignal.timeout(30000)
  })
  if (!r.ok) throw Error('GitHub API status '+r.status)
  return r.json()
}

function calendar(data) {
  if (data.errors?.length) throw Error(data.errors.map(e=>e.message).join(', '))
  const c = data.data?.user?.contributionsCollection?.contributionCalendar ?? data
  const natural = n=>Number.isSafeInteger(n) && n>=0
  if (!natural(c.totalContributions) || !Array.isArray(c.weeks) || !c.weeks.length)
    throw Error('Expected GitHub contributionCalendar')
  const weeks = c.weeks.map(({contributionDays})=>{
    const seen = new Set()
    return contributionDays.map(({weekday:y,contributionCount:n,contributionLevel})=>{
      const level=levels.indexOf(contributionLevel)
      if (!natural(y)||y>6||seen.has(y)||!natural(n)||level<0) throw Error('Invalid day in contributionCalendar')
      seen.add(y)
      return {y,level}
    })
  })
  return {weeks,total:c.totalContributions.toLocaleString('en-US')}
}

const round = v=>+v.toFixed(2)
const times = (n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const path = (d,attrs='')=>`<path d="${d}" ${attrs}/>`
const rect = (x,y,w,h,r,fill,attrs='')=>`<rect x="${round(x)}" y="${round(y)}" width="${round(w)}" height="${round(h)}" rx="${r}" fill="${fill}" ${attrs}/>`
const dot = (x,y,r,fill,attrs='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${attrs}/>`

// Original condensed block lettering. 40 x 64 units, including counters.
const glyphs = {
  N:'M1 64V0H14L27 35V0H39V64H26L13 30V64Z',
  O:'M1 18Q1 0 20 0T39 18V46Q39 64 20 64T1 46ZM15 17V47Q15 52 20 52T25 47V17Q25 12 20 12T15 17Z',
  B:'M1 64V0H21Q38 0 38 16V19Q38 28 31 31Q39 34 39 44V47Q39 64 21 64ZM15 12V26H19Q25 26 25 19T19 12ZM15 37V52H20Q26 52 26 45Q26 37 20 37Z',
  U:'M1 0H15V46Q15 52 20 52T25 46V0H39V46Q39 64 20 64T1 46Z',
  S:'M38 20H25V17Q25 12 20 12Q15 12 15 17Q15 21 23 26Q39 35 39 46Q39 64 20 64T1 46V43H15V47Q15 52 20 52Q25 52 25 47Q25 42 17 38Q1 29 1 17Q1 0 20 0Q38 0 38 17Z',
  C:'M39 24H25V17Q25 12 20 12T15 17V47Q15 52 20 52T25 47V40H39V46Q39 64 20 64T1 46V18Q1 0 20 0T39 18Z',
  T:'M0 0H40V13H27V64H13V13H0Z',
  R:'M1 64V0H20Q39 0 39 18V22Q39 33 32 37L41 64H26L19 41H15V64ZM15 12V29H19Q25 29 25 23V18Q25 12 19 12Z',
  I:'M1 64V0H15V64Z',
  1:'M1 10L17 0H29V64H15V16L1 23Z',
  2:'M1 22V18Q1 0 20 0T39 17Q39 27 30 37L17 52H39V64H1V53L20 30Q25 24 25 18T20 12T15 18V22Z',
  3:'M1 20V17Q1 0 20 0Q38 0 38 17Q38 27 31 31Q39 34 39 46Q39 64 20 64T1 46V43H15V47Q15 52 20 52Q25 52 25 45Q25 37 19 37H13V26H19Q25 26 25 19T20 12Q15 12 15 17V20Z',
  4:'M0 40L17 0H32V39H40V51H32V64H19V51H0ZM11 39H20V17Z',
  5:'M2 0H37V12H15V24Q18 21 24 21Q39 21 39 38V46Q39 64 20 64T1 46V43H15V47Q15 52 20 52T25 47V38Q25 33 20 33Q16 33 15 37H2Z',
  6:'M38 19H25V17Q25 12 20 12T15 17V26Q18 23 24 23Q39 23 39 39V46Q39 64 20 64T1 46V18Q1 0 20 0Q38 0 38 17ZM15 39V47Q15 52 20 52T25 47V39Q25 34 20 34T15 39Z',
  7:'M0 0H39V11L20 64H5L24 13H0Z',
  8:'M1 46Q1 36 9 31Q2 27 2 17Q2 0 20 0T38 17Q38 27 31 31Q39 36 39 46Q39 64 20 64T1 46ZM15 19Q15 26 20 26T25 19T20 12T15 19ZM15 45Q15 52 20 52T25 45T20 38T15 45Z',
  9:'M2 45H15V47Q15 52 20 52T25 47V38Q22 41 16 41Q1 41 1 25V18Q1 0 20 0T39 18V46Q39 64 20 64Q2 64 2 47ZM15 17V25Q15 30 20 30T25 25V17Q25 12 20 12T15 17Z',
  ',':'M1 50H14V63L7 75H0L4 64H1Z'
}
glyphs[0]=glyphs.O
function type(str,x,y,height,fill,spacing=5) {
  let width=0
  const shapes=[...str].map(ch=>{
    const pos=width
    width+=({' ':18,I:16,',':14}[ch]??40)+spacing
    return ch===' '?'':path(glyphs[ch],`transform="translate(${pos})"`)
  }).join('')
  return {width:(width-spacing)*height/64,svg:`<g transform="translate(${round(x)} ${y}) scale(${height/64})" fill="${fill}" fill-rule="evenodd">${shapes}</g>`}
}

/* One hop starts the fault. Only the insect moves while the verdict is held. */
const css = `
@media (prefers-reduced-motion:no-preference) {
 .ride{animation:ride 12s ease-in-out infinite}
 .hop{animation:hop 12s linear infinite}
 .body{animation:body 12s ease-in-out infinite}
 .blink{animation:blink 12s linear infinite;transform-origin:-31px -42px}
 .look{animation:look 12s ease infinite}
 .feel{animation:feel 1.2s ease-in-out infinite alternate;transform-origin:-30px -56px}
 .fore,.aft{animation:kick 12s ease-in-out infinite;transform-origin:-28px -17px;--swing:38deg}
 .aft{transform-origin:34px -17px;--swing:-38deg}
 .alert{animation:alert 12s ease-out infinite}
 .dust{animation:dust 12s ease-out infinite}
 .tune{animation:tune 12s ease-out infinite}
 .second{animation-delay:.63s}
 .day{animation:day 12s steps(1,end) var(--d) infinite}
}
@keyframes ride{
 0%,8%,71%,100%{transform:translateX(0)}
 14.5%,65%{transform:translateX(-84px)}
}
@keyframes hop{
 0%,8%,14.5%,65%,71%,100%{transform:translateY(0);animation-timing-function:cubic-bezier(.2,.6,.45,1)}
 11.25%,68%{transform:translateY(-65px);animation-timing-function:cubic-bezier(.55,0,.8,.4)}
}
@keyframes kick{
 0%,8%,14.5%,65%,71%,100%{transform:rotate(0)}
 10.2%,12%,67%,69%{transform:rotate(var(--swing))}
}
@keyframes body{
 0%,6%,9%,13.6%,17%,22%,28%,45%,48%,62%,66%,70%,74%,100%{transform:scale(1)}
 7.9%,64.8%{transform:scale(1.13,.68)}
 10%{transform:rotate(-12deg) scale(.92,1.08)}
 13%{transform:rotate(9deg)}
 14.95%,71.45%{transform:scale(1.13,.73)}
 16%,72.5%{transform:scale(.94,1.07)}
 25%,46.5%{transform:rotate(-6deg)}
 67%{transform:rotate(12deg) scale(.92,1.08)}
 69%{transform:rotate(-9deg)}
}
@keyframes blink{
 0%,3%,4.3%,15%,16.4%,41%,42.4%,60%,61.3%,72%,73.4%,100%{transform:scaleY(1)}
 3.65%,15.7%,41.7%,60.65%,72.7%{transform:scaleY(.06)}
}
@keyframes look{
 0%,6%,94%,100%{transform:translate(-5px,0)}
 8%,18%,34%,45%,66%,77%{transform:translate(-3px,4px)}
 23%,85%{transform:translate(4px,3px)}
 48%,60%{transform:translate(-3px,-4px)}
}
@keyframes feel{from{transform:rotate(-7deg)}to{transform:rotate(8deg)}}
@keyframes alert{0%,18%,24%,100%{opacity:0;transform:scale(.5)}19%,23%{opacity:1;transform:scale(1)}}
@keyframes dust{0%,14.4%,17%,70.9%,73.5%,100%{opacity:0;transform:scale(.6)}14.6%,71.1%{opacity:1;transform:scale(.85)}16.99%,73.49%{opacity:0;transform:scale(1.25)}}
@keyframes tune{
 0%,48%{opacity:0;transform:translate(0,0) scale(.4)}
 50%{opacity:1;transform:translate(-18px,-12px) scale(1)}
 56%{opacity:1;transform:translate(-62px,-30px) rotate(-13deg)}
 60%,100%{opacity:0;transform:translate(-95px,-55px) rotate(12deg)}
}

/* Only paint changes. Each day has its own delay, neighbour, intermediate
   colours and diagnostic state. currentColor always restores the actual data. */
@keyframes day{
 14.5%{fill:var(--a)}
 15.6%{fill:var(--near)}
 17.8%{fill:currentColor}
 19.4%{fill:var(--b)}
 21.1%{fill:var(--off)}
 22.5%{fill:var(--mix)}
 24.9%{fill:var(--echo)}
 26.3%{fill:var(--end)}
 28.5%{fill:var(--late)}
 29.7%{fill:var(--end)}
 71%{fill:var(--echo)}
 72.3%{fill:var(--end)}
 74.4%{fill:var(--mix)}
 76.6%{fill:var(--off)}
 77.8%{fill:var(--b)}
 79.6%{fill:var(--near)}
 81.1%{fill:var(--a)}
 82.4%{fill:currentColor}
}
`

function insect({ink,accent}) {
  const edge=`stroke="${ink}" stroke-width="5"`
  return `<g transform="translate(994 144)"><g class="ride">
    <g class="dust" opacity="0" stroke="${accent}" stroke-width="6">
      <path d="M-65 -6l-24 -7m33 -2l-13 -16M66 -6l24 -7m-33 -2l13 -16"/>
    </g>
    <g transform="translate(-77 -21)" fill="${ink}" stroke="${ink}" stroke-width="4">
      <g class="tune" opacity="0"><circle r="5"/><path d="M4 0v-21l10 4v3l-10 -4"/></g>
      <g class="tune second" opacity="0"><circle r="5"/><path d="M4 0v-21l15 -4v21m-15 -13l15 -4" fill="none"/><circle cx="15" cy="-4" r="5"/></g>
    </g>
    <g class="hop"><g class="body">
      <g class="alert" opacity="0" stroke="${accent}" stroke-width="7" style="transform-origin:-55px -54px">
        <path d="M-78 -48l-23 -1m28 -15l-19 -13m30 3l-7 -18"/>
      </g>
      <g stroke="${ink}" stroke-width="6">
        <path class="fore" d="M-28 -18l-12 8v9h-8"/>
        <path d="M-8 -18l-5 9v8h-7m35 -18l3 9v9h-6"/>
        <path class="aft" d="M35 -19l11 9v9h-5"/>
      </g>
      <g class="feel" stroke="${ink}" stroke-width="4">
        <path d="M-37 -56q-1 -19 -15 -25m23 24q-2 -18 8 -27"/>
        ${dot(-52,-81,3.8,ink)}${dot(-21,-84,3.8,ink)}
      </g>
      <path d="M-30 -17C-20 -87 50 -75 59 -21Q56 -12 23 -11H-21Z" fill="${ink}" ${edge}/>
      <path d="M-20 -24C-10 -90 54 -74 61 -26Q31 -18 -20 -24Z" fill="${accent}" ${edge}/>
      ${dot(14,-46,8,'#16181d')}${dot(39,-36,6.6,'#16181d')}
      ${dot(-29,-38,26,ink)}
      <g class="blink">
        <g stroke="#16181d" stroke-width="4">${dot(-46,-42,15,'#fff')}${dot(-18,-42,16.5,'#fff')}</g>
        <g class="look">${dot(-46,-42,6.3,'#16181d')}${dot(-18,-42,7,'#16181d')}</g>
      </g>
    </g></g>
  </g></g>`
}

// Five rows of pixels, with a quiet row above and below the message.
const masks={
  N:['10001','11001','10101','10011','10001'],
  O:['111','101','101','101','111'],
  B:['1110','1001','1110','1001','1110'],
  U:['101','101','101','101','111'],
  G:['0111','1000','1011','1001','0111'],
  S:['111','100','111','001','111'],
  F:['111','100','110','100','100'],
  D:['110','101','101','101','110']
}
const message=Array.from({length:5},(_,row)=>
  'NO BUGS FOUND'.split(' ').map(word=>
    [...word].map(ch=>masks[ch][row]).join('0')
  ).join('00')
)
function display({weeks},{colors,green,dim,mint}) {
  // Seed the fault once so that both themes and every build move identically.
  let seed=2983
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const pick=a=>a[Math.floor(rand()*a.length)]
  // The landing at x=910 triggers several secondary faults.
  const seeds=[[910,185,0],[196,283,4.7],[502,214,3.8],[1110,286,6.6],[681,313,8.5]]
  const pitch=1113/weeks.length
  const side=Math.min(17.5,pitch*.84)
  const left=Math.floor((weeks.length-message[0].length)/2)
  const off=colors[0]
  let days=''
  for(let row=0;row<7;row++) {
    const y=255+(row-3)*21
    let run=0,delay=0,hot
    weeks.forEach((week,col)=>{
      const day=week.find(d=>d.y===row)
      if(!day) return
      const x=640+(col+.5-weeks.length/2)*pitch
      // Contagion travels in short runs, with independent glitches inside a run.
      if(run--<=0) {
        run=pick([0,1,1,2,3])
        delay=Math.min(...seeds.map(([cx,cy,start])=>
          start+Math.hypot((x-cx)/25,(y-cy)/19)))+rand()*1.6
        hot=pick([colors[1],colors[2],colors[2],colors[3]])
      }
      const jitter=rand()*1.25
      const lag=Math.min(delay,Math.hypot(x-910,y-188)/16,11+rand()*2.2)+jitter
      const color=colors[day.level]
      const neighbour=weeks[col+pick([-1,1])]?.find(d=>d.y===row)
      const near=colors[neighbour?.level ?? 0]
      const on=message[row-1]?.[col-left]==='1'
      const end=on?green:dim
      const a=pick([hot,hot,near,off])
      const b=pick([hot,hot,off,mint])
      const mix=pick([hot,mint,green,off,off])
      const echo=pick([off,off,mint,on?green:hot])
      const late=pick([end,end,end,end,on?off:mint])
      const style=`--d:${round(.12*lag)}s;--near:${near};--a:${a};--b:${b};--mix:${mix};--echo:${echo};--end:${end};--late:${late}`
      days+=rect(x-side/2,y-side/2,side,side,3,color,`class="day" color="${color}" style="${style}"`)
    })
  }
  return `<g style="--off:${off}">${days}</g>`
}

function panel({total},{ink,paper,shade}) {
  const number=type(total,34,30,58,ink,4)
  const label=type('CONTRIBUTIONS',54+number.width,52,36,ink,4)
  return `${number.svg}${label.svg}
   ${rect(42,364,91,17,5,ink)}${rect(1147,364,91,17,5,ink)}
   ${rect(8,145,1264,224,22,paper,`stroke="${ink}" stroke-width="6"`)}
   ${rect(68,171,1144,168,9,paper,`stroke="${ink}" stroke-width="5"`)}
   ${times(2,i=>`<g transform="translate(${i?1243:37} 255)">
      <g stroke="${ink}" stroke-width="4">
      ${times(2,j=>`<g transform="translate(0 ${j?59:-59})">${dot(0,0,9,paper)}<path d="M-5 5L5 -5"/></g>`)}
      </g>
      ${times(6,j=>rect(-11,j*13-36,22,6,3,ink))}
   </g>`)}
   ${times(2,i=>rect(83,i?351:156,1114,5,2.5,shade))}`
}

const themes={
  light:{green:'#078344',dim:'#e8ebee',mint:'#59bd83',ink:'#16181d',paper:'#fff',accent:'#ff5a1f',shade:'#b8bfc7',colors:['#dfe3e8','#ffac7a','#ff692d','#d13a00','#721c00']},
  dark:{green:'#46db82',dim:'#252e39',mint:'#229859',ink:'#eceef2',paper:'#0d1117',accent:'#ff6d38',shade:'#707780',colors:['#2e3641','#b94b25','#ff7234','#ffac54','#ffe399']}
}

function render(data,t) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -29 1280 420" width="1280" height="420" fill="none" stroke-linecap="round" stroke-linejoin="round" role="img">
    <title>${data.total} contributions. A ladybug lands on the machine. The calendar glitches and spells NO BUGS FOUND in green pixels.</title>
    <style>${css}</style>
    ${panel(data,t)}
    ${display(data,t)}${insect(t)}
    </svg>`.replace(/>\s+</g,'><').replace(/\s+/g,' ')
}

function check() {
  for (const active of [0,2,371]) {
    const weeks=Array.from({length:53},(_,w)=>({contributionDays:Array.from({length:7},(_,y)=>{
      const count=w*7+y<active?1:0
      return {weekday:y,contributionCount:count,contributionLevel:levels[count?4:0]}
    })}))
    const data=calendar({weeks,totalContributions:active})
    for (const theme of Object.values(themes)) {
      const svg=render(data,theme)
      assert(!/NaN|undefined|Infinity|<script|<text|href=/.test(svg))
      assert.equal(svg.split('fill="'+theme.colors[4]+'"').length-1,active)
      assert.equal(svg.split('fill="'+theme.colors[0]+'"').length-1,371-active)
      assert(svg.includes('prefers-reduced-motion'))
      assert.equal(svg.split('class="day"').length-1,371)
      assert.equal(svg.split('--end:'+theme.green).length-1,message.join('').split('1').length-1)
      // Only the fill property may animate in the calendar.
      const frames=css.split('@keyframes day{')[1].split('\n}')[0]
      assert.deepEqual([...new Set([...frames.matchAll(/([\w-]+):/g)].map(m=>m[1]))],['fill'])
      assert(Buffer.byteLength(svg)<300000)
    }
  }
  console.log('OK: empty, sparse and full calendars in both themes')
}

const {values,positionals:[login,out]}=parseArgs({
  allowPositionals:true,options:{data:{type:'string'},check:{type:'boolean'}}
})
if (values.check) check()
else {
  if (!login || !out) throw Error('Usage: node graph.mjs <login> <out> [--data response.json]')
  const data=calendar(values.data?JSON.parse(await readFile(values.data,'utf8')):await fetchCalendar(login))
  await mkdir(out,{recursive:true})
  for (const [mode,theme] of Object.entries(themes))
    await writeFile(join(out,'contributions-'+mode+'.svg'),render(data,theme))
}

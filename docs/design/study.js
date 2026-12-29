import { levels, levelOrder, specimen } from './runtime/game.js'

const $ = selector => document.querySelector(selector)
const page = $('#page'), drawer = $('#drawer'), letter = $('#letter')
const roman = ['I', 'II', 'III', 'IV']
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const records = []
const points = n => n + (n === 1 ? ' point' : ' points')
const signed = n => n > 0 ? '+' + n : String(n).replace('-', '−')
const decimal = n => (n > 0 ? '+' : '') + n.toFixed(2).replace('-', '−')
const percent = n => (100 * n).toFixed(2) + '%'
const prices = level => level.fees.map(points).join(' then ')
const fold = (label, content) => '<details><summary>'+label+'</summary>'+content+'</details>'
const line = (label, value) => '<div class="line"><span>'+label+'</span><strong>'+value+'</strong></div>'
const go = (label, href) => '<a class="primary" href="#'+href+'">'+label+' <span>→</span></a>'
const chapter = id => roman[levelOrder.indexOf(id)]
let game, route, reveal
const currentLevel = id => levelOrder.includes(id) ? id : id === 'round' ? 'second_clue' : null

$('#chapters').innerHTML = levelOrder.map(id => '<a href="#'+id+'">'+chapter(id)+'. '+levels[id].title+'</a>').join('')
$('#contents').onclick = () => {
  $('#contents').setAttribute('aria-expanded','true')
  drawer.showModal()
}
drawer.onclick = e => {
  if (e.target.closest('a,button')) drawer.close()
}
drawer.onclose = () => $('#contents').setAttribute('aria-expanded','false')
function heading(){
  const title = $('main h1')
  title.tabIndex = -1
  title.focus({preventScroll:true})
  window.scrollTo(0,0)
}
function show(){
  if (drawer.open) drawer.close()
  if (letter.open) letter.close()
  route = location.hash.slice(1)
  const level = currentLevel(route)
  if (level) {
    // Fixed preview specimens. All results come from the existing versioned engine.
    game = specimen(level, level === 'second_clue' ? 26 : 0)
    arena(game.view())
  } else if (route === 'records') {
    page.innerHTML = `<section class="reading"><small class="kicker">This preview session</small><h1>Progress records</h1>
      <p>Only decisions made in this tab appear here. Reloading clears this preview.</p>
      ${records.length ? records.slice().reverse().map(row=>line(row.title+' · '+row.market+' · '+row.kind,signed(row.net)+' pts')).join('') : '<p>No rounds completed yet.</p>'}
      ${go('Open First Look','one_clue')}</section>`
  } else {
    const id = ['guide','method'].includes(route) ? route : 'cover'
    page.replaceChildren($('#'+id).content.cloneNode(true))
    if (id === 'cover') $('#index').innerHTML = levelOrder.map(id=>{
      const level=levels[id]
      return `<a href="#${id}"><small>Chapter ${chapter(id)}</small><span>${level.title}</span>
        <div>${level.trades} trades · ${prices(level)}</div></a>`
    }).join('')
  }
  heading()
}
function clueCard(v,i){
  const t = v.clues[i]
  return `<article class="evidence" tabindex="-1"><small>Clue 0${i+1} · Paid ${points(v.paid[i])}</small>
    <h3>Market A · Trade ${i+1}</h3>
    <p>${t.side==='buy'?'You sold to the customer for':'You bought from the customer for'} ${t.price}. The final value was ${t.value}.</p>
    <strong class="${t.dealer>0?'win':'loss'}">Dealer ${t.dealer>0?'win':'loss'} · ${signed(t.dealer)} points</strong>
    <p class="note">Only the fee counts toward your score.</p></article>`
}
function arena(v){
  const l = levels[v.level]
  page.innerHTML = `<section class="arena">
    <small class="kicker">Chapter ${chapter(v.level)} · ${l.trades} future trades</small>
    <h1>${l.title}</h1><p class="question">${l.question}</p>
    <div class="split"><div>
      <h2>Market A history</h2>
      <p>You’re the dealer. When a customer buys, you sell. In one market, some customers know the final value in advance.</p>
      <div class="counts"><div><strong>${v.buys}</strong>Customer buys</div><div><strong>${v.sells}</strong>Customer sells</div></div>
      <p class="note">First five orders · ${v.directions.slice(0,5).join(', ')}</p>
      ${fold('All 1,000 orders','<div class="history" tabindex="0" role="region" aria-label="Market A orders">'+v.directions.join(', ')+'</div>')}
      <div class="market"><h2>Clues for sale</h2><p>Each clue reveals one past result in A. Pay once, whichever market you choose.</p>
      <div class="line"><span>Fees paid</span><strong id="paid">${points(v.totalFees)}</strong></div>
      <div class="offers">${l.fees.map((fee,i)=>`<button class="offer" data-buy="${i}" ${i===v.paid.length?'':'disabled'}>
        <img src="art/letter.png" alt=""><span>Clue 0${i+1}<small>${i<v.paid.length?'Paid':i>v.paid.length?'After clue 1':'Buy clue'} · ${points(fee)}</small></span>
        <span aria-hidden="true">${i<v.paid.length?'✓':i>v.paid.length?'':'→'}</span></button>`).join('')}</div>
      <div id="revealed">${v.clues.map((_,i)=>clueCard(v,i)).join('')}</div></div></div>
      <div><h2>Choose your market</h2><p>Clues are optional. Your choice ends clue buying and sets the market for all ${l.trades} trades.</p>
      <div class="dossiers">${['A','B'].map(m=>`<button data-pick="${m}"><span class="folder"><img src="art/folder.png" alt=""><span>Market<b>${m}</b></span></span><span class="commit">Choose ${m} <span aria-hidden="true">→</span></span></button>`).join('')}</div>
      <div class="rule-note"><small>Dealer’s rule</small><p>A win earns 12 points. A loss costs 8. Your final score is trading profit minus clue fees.</p></div>
    </div></div></section>`
  for (const button of page.querySelectorAll('[data-buy]')) {
    button.onclick = () => {
      if(letter.open || button.disabled) return
      const after = game.dispatch({type:'buy',step:v.step})
      if (after.step === v.step) return
      // Reserve both offer positions. Only a successful purchase may open a letter.
      button.disabled=true
      $('#paid').textContent=points(after.totalFees)
      button.querySelector('small').textContent='Paid · '+points(v.nextPrice)
      openEnvelope(after)
    }
  }
  for (const button of page.querySelectorAll('[data-pick]')) {
    button.onclick = () => {
      if(letter.open) return
      const after=game.dispatch({type:'choose',market:button.dataset.pick,step:v.step})
      if(!after.result || after.step===v.step) return
      const {market,net}=after.result
      records.push({title:l.title,market,net,kind:records.some(r=>r.title===l.title)?'Repeat':'First attempt'})
      review(after)
      heading()
    }
  }
}
// This dialog has no access to a dispatch callback. No animation or close event buys a clue.
function openEnvelope(v){
  const i=v.paid.length-1
  reveal=v
  letter.innerHTML=`<small>Market A · Evidence 0${i+1}</small><h2 id="envelopeTitle">Break the seal</h2>
    <p>Paid ${points(v.paid[i])} · Total fees ${points(v.totalFees)}</p>
    <div class="stage"><button class="wax" aria-label="Break the wax seal" autofocus><img src="art/letter.png" alt=""></button>
    <div class="slip" hidden>${clueCard(v,i)}</div></div>
    <button class="text skip">Skip reveal</button>`
  letter.className=''
  const wax=letter.querySelector('.wax'),skip=letter.querySelector('.skip'),slip=letter.querySelector('.slip')
  function uncover(motion){
    if (!slip.hidden) return
    wax.disabled=true
    slip.hidden=false
    letter.className=motion&&!reduced.matches ? (i?'fast':'unfold') : 'instant'
    $('#envelopeTitle').textContent='Evidence revealed'
    skip.textContent='Return to the round'
    skip.className='primary'
    skip.onclick=()=>letter.close()
    slip.querySelector('article').focus({preventScroll:true})
  }
  wax.onclick=()=>uncover(true)
  skip.onclick=()=>uncover(false)
  letter.showModal()
  if (i || reduced.matches) uncover(true)
}
letter.onclose=()=>{
  if(letter.open) return
  letter.replaceChildren()
  const v=reveal
  reveal=null
  if(!v || v.level!==currentLevel(route) || game.view().step!==v.step) return
  arena(v)
  $('#revealed article:last-child').focus()
}
const action = a => a==='buy'?'Buy a clue':'Choose '+a
function choiceRow(c,i,audit){
  const evidence=Array.from(c.visible,s=>s==='W'?'win':'loss').join(' then ')
  const best=c.bestActions.map(action).join(' or ')
  let extra=''
  if(c.clue){
    const {afterWin:w,afterLoss:l,gross,fee,netGain}=c.clue
    extra=`<p>A win would favor ${w.leader} (${percent(w.probability)}). A loss would favor ${l.leader} (${percent(l.probability)}).</p>
      ${line('Value before this fee',gross.toFixed(2))}${line('Fee',fee)}${line('Gain over stopping',decimal(netGain))}`
  }
  return fold(`${i+1}. ${action(c.action)} · ${c.missed.toFixed(2)} forgone`,`
    <p>${evidence?'In A you saw a '+evidence+'.':'The free order counts left both markets equally likely.'}
    ${c.outlook.leader?'Market '+c.outlook.leader+' had a '+percent(c.outlook.probability)+' chance of being the one with random orders.':''}</p>
    <p>Best available · ${best} (${decimal(c.best)})</p>${extra}
    ${line('Your choice, expected',decimal(c.expected))}
    ${c.action==='buy'?line('Change after reveal',decimal(audit.clueChanges[i])):''}`)
}
function tradeTable(trades){
  return `<table><caption>Your trades before fees</caption><thead><tr><th>No.</th><th>Customer</th><th>Value</th><th>Dealer</th></tr></thead>
    <tbody>${trades.map((t,i)=>`<tr><th>${i+1}</th><td>${t.side} at ${t.price}</td><td>${t.value}</td><td>${t.dealer>0?'Win':'Loss'} ${signed(t.dealer)}</td></tr>`).join('')}</tbody></table>`
}
function review(v){
  const r=v.result,a=r.review,p=r.replay,l=levels[v.level]
  const next=levelOrder[levelOrder.indexOf(v.level)+1]
  const full=a.pointsForgone===0
  page.innerHTML=`<section class="review">
    <small class="kicker">Chapter ${chapter(v.level)} · ${l.title} · Market ${r.market}</small>
    <h1>Decision <em>review</em></h1>
    <div class="split">
      <div><h2>What you knew</h2>
      <div class="finding"><small>Expected points forgone</small><strong>${a.pointsForgone.toFixed(2)}</strong>
      <p>${full?'Each choice gave you the best average score given the evidence at the time.':'This is the average improvement available at the time of each choice, added up. It is never charged to your score.'}</p></div>
      <p class="note">Expected values include future fees. Earlier fees have already been paid.</p>
      ${a.choices.map((c,i)=>choiceRow(c,i,a)).join('')}
      ${v.paid.length?fold('Purchased evidence',v.clues.map((_,i)=>clueCard(v,i)).join('')):''}
      </div>
      <div><h2>What happened</h2><div class="outcome"><small>Net score · ${r.outcome}</small><strong class="${r.net>0?'win':'loss'}">${signed(r.net)} pts</strong></div>
      ${line(r.wins+' wins × 12 − '+r.losses+' losses × 8',signed(r.gross))}
      ${line('Clue fees',signed(-r.totalFees))}
      ${line('Final score',signed(r.net))}
      ${fold('All '+r.trades.length+' trades in '+r.market,tradeTable(r.trades))}
      ${fold('From expectation to score',line('Best starting value',decimal(a.bestStart))+line('Subtract points forgone',decimal(-a.pointsForgone))+line('Clue surprise',decimal(a.clueSurprise))+line('Trade surprise',decimal(a.tradeSurprise))+line('Net',decimal(a.reconciledNet))+'<p>Clue surprise measures how the news changed your outlook. Trade surprise measures how the trades differed from your forecast.</p>')}
      <p>In ${r.randomMarket}, orders were random. In ${r.mixedMarket}, each customer had a 40% chance of knowing the value.</p></div>
    </div>
    <section class="comparison"><h2>Parallel replay</h2>
    <p>Both markets use the same ${points(r.totalFees)} in fees. Each keeps its own trades.</p>
    <div class="chart-head"><label for="trade">Through trade <output id="cursor"></output></label>
    <input id="trade" type="range" min="1" max="${l.trades}" value="${l.trades}"></div>
    <div id="chart"></div>
    ${fold('Compare every trade',`<table><caption>Dealer points before fees</caption><thead><tr><th>Trade</th><th>A</th><th>B</th></tr></thead><tbody>${p.A.trades.map((t,i)=>`<tr><th>${i+1}</th><td>${signed(t.dealer)}</td><td>${signed(p.B.trades[i].dealer)}</td></tr>`).join('')}</tbody></table>`)}
    ${fold('Compare four strategies',`<p>Each rule pays for its own evidence. Ties favor stopping and then A.</p><table><caption>Realized results for this round</caption><thead><tr><th>Rule</th><th>Pick</th><th>Clues</th><th>Fees</th><th>Net</th></tr></thead><tbody>${p.strategies.map((s,i)=>`<tr><th>${['Free','One','All','Optimal'][i]}</th><td>${s.market}</td><td>${s.clues}</td><td>${s.paid}</td><td>${signed(s.net)}</td></tr>`).join('')}</tbody></table><p>The optimal rule buys only when buying improves the expected score. Another rule can earn more in a single round.</p>`)}
    </section>
    <div class="actions"><button class="secondary" id="replay">Replay this round</button>${go(next?'Next · '+levels[next].title:'Choose a chapter',next||'cover')}</div></section>`
  $('#replay').onclick=()=>{arena(game.dispatch({type:'replay',step:v.step}));heading()}
  const slider=$('#trade')
  const paths=['A','B'].map(m=>{
    let net=-p[m].totalFees
    const trail=p[m].trades.map(t=>net+=t.dealer)
    return {m,trail}
  })
  const scale=Math.max(1,...paths.flatMap(path=>path.trail.map(Math.abs)))
  function draw(){
    const n=Number(slider.value)
    $('#cursor').textContent=n+' of '+l.trades
    const series=paths.map(({m,trail})=>({m,value:trail[n-1]}))
    $('#chart').innerHTML=series.map(({m,value})=>`<div class="barrow"><span>${m}${m===r.market?' · Pick':''}</span><div class="bar" aria-hidden="true"><i style="width:${Math.abs(value)/scale*50}%;${value<0?'right':'left'}:50%"></i></div><strong>${signed(value)} pts</strong></div>`).join('')
    slider.setAttribute('aria-valuetext',n+' of '+l.trades+' trades. '+series.map(s=>s.m+' '+signed(s.value)+' net points').join(', '))
  }
  slider.oninput=draw
  draw()
}
page.addEventListener('click',e=>{
  const answer=e.target.closest('[data-predict]')
  if(answer) $('#practice').textContent=(answer.dataset.predict==='win'?'Correct. ':'Look at what you received. ')+'You earned 102 − 90 = 12 points.'
})
window.addEventListener('hashchange',show)
show()

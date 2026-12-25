// Reference for repeatable casual puzzles. Never use it as an answer lookup in the UI.
const sizes = { one_clue:10, second_clue:10, short_round:5, unlock:12 }
function stream(seed){
  if(!Number.isInteger(seed) || seed<0 || seed>4294967295) throw Error("Invalid seed")
  let a = seed >>> 0
  return () => {
    a=(a+0x6d2b79f5)>>>0
    let t=a
    t=Math.imul(t^(t>>>15),t|1)
    t^=t+Math.imul(t^(t>>>7),t|61)
    return ((t^(t>>>14))>>>0)/4294967296
  }
}
function world(level,seed){
  if(!Object.hasOwn(sizes,level))throw Error("Invalid level")
  const rng=stream(seed)
  const randomMarket = rng()<.5 ? 'A':'B'
  function trade(market){
    const high=rng()<.5
    const flag=rng()<.4
    const coinBuys=rng()<.5
    const buys=market!==randomMarket && flag ? high:coinBuys
    const value=high?110:90, price=buys?102:98
    return {side:buys?'buy':'sell',price,value,dealer:buys?price-value:value-price}
  }
  const history=Array.from({length:1000},()=>trade('A'))
  const a=Array.from({length:sizes[level]},()=>trade('A'))
  const b=Array.from({length:sizes[level]},()=>trade('B'))
  return {randomMarket,history,a,b}
}
function compact(level,seed){
  const {randomMarket,history,a,b}=world(level,seed)
  const clues=history.slice(0,level==='one_clue'?1:2)
  const outcomes=rows=>rows.map(t=>t.dealer>0?'W':'L').join('')
  const sum=rows=>rows.reduce((n,t)=>n+t.dealer,0)
  return {level,seed,randomMarket,buys:history.filter(t=>t.side==='buy').length,clues,
    pattern:outcomes(clues),A:outcomes(a),B:outcomes(b),grossA:sum(a),grossB:sum(b)}
}
function examples(){
  const rows=[]
  for(const level of Object.keys(sizes)){
    const seeds=new Set([0,1,241226,4294967295]),seen=new Set()
    for(let i=0;i<500 && seen.size<(level==='one_clue'?2:4);i++){
      const {pattern}=compact(level,i)
      if (!seen.has(pattern)){seen.add(pattern);seeds.add(i)}
    }
    if(level==='second_clue')seeds.add(26)
    for(const s of seeds)rows.push(compact(level,s))
  }
  return rows
}
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
export { stream,world,compact,examples }
if (pathToFileURL(resolve(process.argv[1])).href===import.meta.url) {
  const rows=examples()
  assert.equal(rows.length,23)
  assert.deepEqual(rows,JSON.parse(readFileSync(new URL('./rounds.json',import.meta.url),'utf8')))
  console.log('PASS | 23 reproducible browser rounds across all four levels')
}

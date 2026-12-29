import { useReducer } from 'react'
import { createRoot } from 'react-dom/client'
import { createRound, roundReducer, roundView } from '../src/game/round'
import { CluePurchase } from '../src/ui/CluePurchase'
import '../src/index.css'

const initial = roundReducer(createRound('second_clue', 26), { type: 'inspect', step: 0 })

function PurchaseCheck() {
  const [round, dispatch] = useReducer(roundReducer, initial)
  const view = roundView(round)
  return (
    <main className="practice">
      <h1>Clue purchase check</h1>
      <CluePurchase view={view} dispatch={dispatch} />
    </main>
  )
}

createRoot(document.getElementById('root')!).render(<PurchaseCheck />)

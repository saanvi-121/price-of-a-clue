// Preview boundary. The UI receives only the existing public view.
import { createRound, mainRoundReducer, roundView, type RoundAction } from '../../web/src/game/round'
import type { Level } from '../../web/src/engine/levels'
export { levels, levelOrder } from '../../web/src/engine/levels'

export function specimen(level: Level, seed: number) {
  let state = mainRoundReducer(createRound(level, seed), { type: 'inspect', step: 0 })
  return {
    view: () => roundView(state),
    dispatch(action: RoundAction) {
      state = mainRoundReducer(state, action)
      return roundView(state)
    },
  }
}

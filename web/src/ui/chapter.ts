import { levelOrder, type Level } from '../engine/levels'

export function chapter(level: Level) {
  return ['I', 'II', 'III', 'IV'][levelOrder.indexOf(level)]
}

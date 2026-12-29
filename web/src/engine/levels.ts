// In display order. The number of prices is also the purchase limit.
export const levels = {
  one_clue: {
    title: 'First Look', trades: 10, fees: [3],
    question: 'Is one clue worth paying for?',
  },
  short_round: {
    title: 'The Short Round', trades: 5, fees: [3, 1],
    question: 'Would you pay the same price with only five trades ahead?',
  },
  second_clue: {
    title: 'One More Clue', trades: 10, fees: [3, 1],
    question: 'When could a second clue change your pick?',
  },
  unlock: {
    title: 'The Unlock', trades: 12, fees: [5, 1],
    question: 'Is the first clue worth five points if it opens up a cheaper clue?',
  },
} as const

export type Level = keyof typeof levels
export const levelOrder = Object.keys(levels) as Level[]

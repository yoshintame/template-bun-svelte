import { expect, test } from 'bun:test'

import { describeClicks } from '#lib/clicks.ts'

test('describes zero, one and many clicks', () => {
  expect(describeClicks(0)).toBe('No clicks yet')
  expect(describeClicks(1)).toBe('1 click')
  expect(describeClicks(5)).toBe('5 clicks')
})

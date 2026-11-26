export function describeClicks(count: number): string {
  if (count === 0) {
    return 'No clicks yet'
  }

  return count === 1 ? '1 click' : `${count} clicks`
}

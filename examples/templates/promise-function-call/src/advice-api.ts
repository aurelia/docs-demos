const slips = [
  { id: 1, advice: 'Take a break before you are tired.' },
  { id: 2, advice: 'Write it down.' },
];

let requests = 0;

// Stands in for an API. Every third request fails.
export async function requestAdvice() {
  await new Promise(resolve => setTimeout(resolve, 500));
  requests++;
  if (requests % 3 === 0) throw new Error('HTTP error! status: 503');
  return { slip: slips[requests % 3 - 1] };
}

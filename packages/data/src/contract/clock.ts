export interface TestClock {
  now: () => number;
  advance: (ms: number) => void;
}

export function createTestClock(start: number): TestClock {
  let current = start;
  return {
    now: () => current,
    advance: (ms) => {
      current += ms;
    },
  };
}

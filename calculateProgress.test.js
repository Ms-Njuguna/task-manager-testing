const { calculateProgress } = require('./calculateProgress');

describe('calculateProgress', () => {
  test('returns 33.33 when 1 out of 3 tasks is completed', () => {
    const tasks = [
      { title: 'Task 1', completed: true },
      { title: 'Task 2', completed: false },
      { title: 'Task 3', completed: false }
    ];

    expect(calculateProgress(tasks)).toBe(33.33);
  });

  test('returns 0 for an empty array', () => {
    expect(calculateProgress([])).toBe(0);
  });
});
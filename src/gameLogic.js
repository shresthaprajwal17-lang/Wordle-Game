// Evaluate letters while correctly handling repeated letters.
export function evaluateGuess(guess, solution) {
  const result = Array(5).fill('absent');
  const remaining = solution.split('');

  // First pass: exact matches.
  for (let i = 0; i < 5; i += 1) {
    if (guess[i] === solution[i]) {
      result[i] = 'correct';
      remaining[i] = null;
    }
  }

  // Second pass: letters present in another position.
  for (let i = 0; i < 5; i += 1) {
    if (result[i] === 'correct') continue;
    const matchIndex = remaining.indexOf(guess[i]);
    if (matchIndex !== -1) {
      result[i] = 'present';
      remaining[matchIndex] = null;
    }
  }

  return result;
}

const priority = { absent: 1, present: 2, correct: 3 };

export function getKeyboardStatuses(guesses, solution) {
  const statuses = {};
  guesses.forEach((guess) => {
    const evaluation = evaluateGuess(guess, solution);
    guess.split('').forEach((letter, index) => {
      const nextStatus = evaluation[index];
      const currentStatus = statuses[letter];
      if (!currentStatus || priority[nextStatus] > priority[currentStatus]) {
        statuses[letter] = nextStatus;
      }
    });
  });
  return statuses;
}

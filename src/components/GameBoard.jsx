import Row from './Row.jsx';

export default function GameBoard({ pastGuesses, currentGuess, solutionWord }) {
  const rows = [];

  for (let rowIndex = 0; rowIndex < 6; rowIndex += 1) {
    let guess = '';
    let statuses = [];

    if (rowIndex < pastGuesses.length) {
      guess = pastGuesses[rowIndex];
    } else if (rowIndex === pastGuesses.length) {
      guess = currentGuess;
    }

    if (rowIndex < pastGuesses.length) {
      // Importing the evaluator here keeps the board display-only.
      // Statuses are calculated by the shared game logic module.
      statuses = undefined;
    }

    rows.push(
      <Row
        key={rowIndex}
        guess={guess}
        solutionWord={solutionWord}
        submitted={rowIndex < pastGuesses.length}
        active={rowIndex === pastGuesses.length}
        statuses={statuses}
      />
    );
  }

  return <div className="board" aria-label="Six rows of five letter tiles">{rows}</div>;
}

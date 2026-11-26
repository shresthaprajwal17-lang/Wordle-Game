import Tile from './Tile.jsx';
import { evaluateGuess } from '../gameLogic.js';

export default function Row({ guess, solutionWord, submitted, active }) {
  const evaluation = submitted ? evaluateGuess(guess, solutionWord) : [];
  return (
    <div className="board-row">
      {Array.from({ length: 5 }, (_, index) => (
        <Tile
          key={index}
          letter={guess[index] || ''}
          status={submitted ? evaluation[index] : ''}
          active={active && index === guess.length - 1}
        />
      ))}
    </div>
  );
}

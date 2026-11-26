export default function GameOver({ status, solution, onRestart }) {
  const won = status === 'WON';
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="game-over-title">
      <div className="modal">
        <h2 id="game-over-title">{won ? 'Excellent work!' : 'Game over'}</h2>
        <p>{won ? 'You found the hidden word.' : 'You used all six attempts.'}</p>
        <p className="answer">The word was <strong>{solution}</strong>.</p>
        <button className="restart-button modal-button" onClick={onRestart}>Play Again</button>
      </div>
    </div>
  );
}

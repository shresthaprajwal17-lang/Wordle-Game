import { useEffect, useState } from 'react';
import GameBoard from './components/GameBoard.jsx';
import Keyboard from './components/Keyboard.jsx';
import GameOver from './components/GameOver.jsx';
import { evaluateGuess, getKeyboardStatuses } from './gameLogic.js';
import './App.css';

const WORDS = ['CRANE', 'PLANT', 'BRICK', 'SMILE', 'GRAPE', 'SHARE'];

function chooseWord(previousWord = '') {
  const choices = WORDS.filter((word) => word !== previousWord);
  return choices[Math.floor(Math.random() * choices.length)] || WORDS[0];
}

export default function App() {
  const [solutionWord, setSolutionWord] = useState(() => chooseWord());
  const [currentGuess, setCurrentGuess] = useState('');
  const [pastGuesses, setPastGuesses] = useState([]);
  const [gameStatus, setGameStatus] = useState('IN_PROGRESS');
  const [message, setMessage] = useState('');

  const keyboardStatuses = getKeyboardStatuses(pastGuesses, solutionWord);

  function handleInput(key) {
    if (gameStatus !== 'IN_PROGRESS') return;

    if (key === 'ENTER') {
      if (currentGuess.length !== 5) {
        setMessage('Please enter a 5-letter word.');
        return;
      }

      const nextGuesses = [...pastGuesses, currentGuess];
      setPastGuesses(nextGuesses);
      setCurrentGuess('');
      setMessage('');

      if (currentGuess === solutionWord) {
        setGameStatus('WON');
      } else if (nextGuesses.length === 6) {
        setGameStatus('LOST');
      }
      return;
    }

    if (key === 'BACKSPACE') {
      setCurrentGuess((previous) => previous.slice(0, -1));
      setMessage('');
      return;
    }

    if (/^[A-Z]$/.test(key) && currentGuess.length < 5) {
      setCurrentGuess((previous) => previous + key);
      setMessage('');
    }
  }

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.ctrlKey || event.altKey || event.metaKey) return;
      if (event.key === 'Enter') {
        event.preventDefault();
        handleInput('ENTER');
      } else if (event.key === 'Backspace') {
        event.preventDefault();
        handleInput('BACKSPACE');
      } else if (/^[a-zA-Z]$/.test(event.key)) {
        handleInput(event.key.toUpperCase());
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentGuess, gameStatus, pastGuesses, solutionWord]);

  function restartGame() {
    setSolutionWord((previous) => chooseWord(previous));
    setCurrentGuess('');
    setPastGuesses([]);
    setGameStatus('IN_PROGRESS');
    setMessage('');
  }

  return (
    <main className="app-shell">
      <header className="top-bar">
        <div className="header-spacer" />
        <h1>WORDLE</h1>
      </header>

      <section className="game-area" aria-label="Word guessing game">
        <p className="instructions">Guess the hidden 5-letter word in six tries.</p>
        <GameBoard
          pastGuesses={pastGuesses}
          currentGuess={currentGuess}
          solutionWord={solutionWord}
        />
        <p className="message" role="status" aria-live="polite">{message}</p>
        <Keyboard onKeyPress={handleInput} keyStatuses={keyboardStatuses} />
        <button className="restart-button" onClick={restartGame}>New Game</button>
      </section>

      {gameStatus !== 'IN_PROGRESS' && (
        <GameOver
          status={gameStatus}
          solution={solutionWord}
          onRestart={restartGame}
        />
      )}
      <footer>Made By Prajwal Shrestha</footer>
    </main>
  );
}

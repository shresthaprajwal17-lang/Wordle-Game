# Wordle React Game

A responsive Wordle-style word guessing game built with Vite, React, and CSS.

## Requirements
- Node.js (current LTS recommended)
- npm
- A modern browser

## Run locally
1. Extract the project ZIP.
2. Open the `wordle-react-assignment` folder in VS Code.
3. Open the integrated terminal.
4. Run `npm install`.
5. Run `npm run dev`.
6. Open the local URL printed by Vite (normally `http://localhost:5173`).

## Build for production
Run `npm run build`. The production files are created in `dist/`.

## Game instructions
- Guess the hidden five-letter word in six attempts.
- Use your physical keyboard or the on-screen keyboard.
- Press Enter to submit a five-letter guess.
- Press Backspace to remove the last letter.
- Green means correct letter and position; yellow means the letter exists in another position; gray means it is not needed.
- Select **New Game** to start another round.

## Project structure
- `src/App.jsx`: central state and game interaction
- `src/gameLogic.js`: letter evaluation and keyboard status
- `src/components/`: reusable board, row, tile, keyboard, and modal components
- `src/App.css`: application styling
- `src/index.css`: global styling

## Important note
This educational version checks that a guess contains five letters; it does not use a full dictionary to reject non-words. The solution is randomly selected from a small word list in `App.jsx`. Expand the `WORDS` array or add a dictionary validation service if your instructor expects dictionary checking.

## Suggested manual tests
1. Type fewer than five letters and press Enter: an instruction should appear.
2. Enter a five-letter guess: the row should lock and show feedback.
3. Use Backspace: the last letter should be removed.
4. Use the on-screen keyboard: letters should be added and submitted.
5. Guess the correct word: the win dialog should appear.
6. Use six incorrect guesses: the loss dialog should reveal the answer.
7. Start a new game: the board and keyboard colors should reset.

## Academic note
Review the code, run it, take your own screenshots, and describe your actual testing results in the report before submitting.

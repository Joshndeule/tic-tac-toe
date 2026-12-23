import { useState } from 'react';

function Square({value, onSquareClick }){
  return (
    <button
      className={`square${value ? ` square-${value.toLowerCase()}` : ''}`}
      onClick={onSquareClick}
      aria-label={value ? `Square: ${value}` : 'Empty square'}
    >
      {value}
    </button>
    );
  }

function Board({xIsNext, squares, onPlay}) {

  function handleClick(i) {
    if (calculateWinner(squares) || squares[i]) {
      return;
    }
    const nextSquares = squares.slice();
    if (xIsNext){
      nextSquares[i] = 'X';
    } else {
      nextSquares[i] = 'O';
    }
    onPlay(nextSquares);
  }

  const winner = calculateWinner(squares);
  let status;
  if (winner) {
    status = 'Winner: ' + winner;
  } else {
    status = 'Next player: ' + (xIsNext ? 'X' : 'O');
  }

  return (
    <>
      <div className="status" aria-live="polite">{status}</div>
      <div className="board" role="group" aria-label="Tic-tac-toe board">
        {squares.map((square, index) => (
          <Square
            key={index}
            value={square}
            onSquareClick={() => handleClick(index)}
          />
        ))}
      </div>
   </>
  );
}

export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];

  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
  }

  const move = history.map((squares, move) => {
    let description;
    if (move > 0) {
      description = 'Go to move #' + move;
    } else {
      description = 'Go to game start';
    }
    return (
      <li key={move}>
        <button onClick={() => jumpTo(move)}>{description}</button>
      </li>
    );
  });

  return (
    <main className="game">
      <header className="game-header">
        <div className="brand-mark" aria-hidden="true">T</div>
        <div>
          <p className="eyebrow">THE CLASSIC, REIMAGINED</p>
          <h1>Tic Tac Toe</h1>
        </div>
      </header>
      <div className="game-content">
        <section className="game-board" aria-label="Game board">
          <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
        </section>
        <aside className="game-info">
          <div className="history-heading">
            <p className="eyebrow">YOUR MATCH</p>
            <h2>Move history</h2>
          </div>
          <ol>{move}</ol>
        </aside>
      </div>
    </main>
  );
}
function calculateWinner (squares){
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < lines. length; i++){
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]){
      return squares[a];
    }
  }
  return null;
}

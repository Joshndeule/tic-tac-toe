import { useState } from 'react';

function Square({value, onSquareClick, isWinningSquare }) {
  return (
    <button
      className={`square${value ? ` square-${value.toLowerCase()}` : ''}${isWinningSquare ? ' square-winning' : ''}`}
      onClick={onSquareClick}
      aria-label={value ? `Square: ${value}` : 'Empty square'}
    >
      {value}
    </button>
    );
  }

function Board({xIsNext, squares, onPlay}) {

  function handleClick(i) {
    if (calculateWinner(squares) || squares.every(Boolean) || squares[i]) {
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
  const isDraw = !winner && squares.every(Boolean);
  let status;
  if (winner) {
    status = 'Winner: ' + winner.player;
  } else if (isDraw) {
    status = "It's a draw!";
  } else {
    status = 'Next player: ' + (xIsNext ? 'X' : 'O');
  }

  const boardSquares = [];
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const index = row * 3 + col;
      boardSquares.push(
        <Square
          key={index}
          value={squares[index]}
          isWinningSquare={winner?.line.includes(index)}
          onSquareClick={() => handleClick(index)}
        />
      );
    }
  }

  return (
    <>
      <div className="status" aria-live="polite">{status}</div>
      <div className="board" role="group" aria-label="Tic-tac-toe board">
        {boardSquares}
      </div>
   </>
  );
}

export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const [isAscending, setIsAscending] = useState(true);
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

  const moves = history.map((squares, move) => {
    const playedIndex = move === 0
      ? -1
      : squares.findIndex((square, index) => square !== history[move - 1][index]);
    const location = playedIndex === -1
      ? null
      : `(${Math.floor(playedIndex / 3) + 1}, ${playedIndex % 3 + 1})`;

    return (
      <li key={move}>
        {currentMove === move ? (
          <span className="current-move">
            You are at move #{move}{location ? ` ${location}` : ''}
          </span>
        ) : move === 0 ? (
          <button onClick={() => jumpTo(move)}>Go to game start</button>
        ) : (
          <button onClick={() => jumpTo(move)}>
            Go to move #{move} {location}
          </button>
        )}
      </li>
    );
  });
  const sortedMoves = isAscending ? moves : [...moves].reverse();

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
            <button
              className="sort-toggle"
              onClick={() => setIsAscending(!isAscending)}
              aria-label={`Sort moves ${isAscending ? 'descending' : 'ascending'}`}
            >
              Sort {isAscending ? 'descending' : 'ascending'}
            </button>
          </div>
          <ol>{sortedMoves}</ol>
        </aside>
      </div>
    </main>
  );
}
function calculateWinner(squares) {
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
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { player: squares[a], line: lines[i] };
    }
  }
  return null;
}

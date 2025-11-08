import { useState } from "React";
function Square({ value, onSquareClick }) {
  return (
    <button
      className="bg-emerald-100 border border-emerald-400 h-12 w-12 m-1 leading-9 text-lg "
      onClick={onSquareClick}
    >
      {value}
    </button>
  );
}

function Board({onPlay, squares, xIsNext, handleReset}) {
 
  const winner = calculateWinner(squares);
  let status;
  if (winner) {
    status = `Winner is : ${winner}`;
  }else if(!squares.includes(null)){
    status = `Match Draw`
  }
   else {
    status = "Next Player is : " + (xIsNext ? "X" : "O");
  }
  function handleClick(i) {
    if (squares[i] || calculateWinner(squares)) {
      return;
    }
    const nextSquares = squares.slice();
    if (xIsNext) {
      nextSquares[i] = "X";
    } else {
      nextSquares[i] = "O";
    }
    onPlay(nextSquares)
  }
 
  return (
    <>
      <div 
      className="text-md text-center
      bg-amber-200 p-0.5
      text-orange-800">{status}</div>
      <button onClick={handleReset}>Reset</button>
      <div className="flex">
        <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
        <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
        <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
      </div>
      <div className="flex">
        <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
        <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
        <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
      </div>
      <div className="flex">
        <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
        <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
        <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
      </div>
      <div>
        <code className="opacity-50"> &copy;symOOn007</code>
      </div>
    </>
  );
}


export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [xIsNext, setXIsNext] = useState(true);
  const [currentMove, setCurrentMove] = useState(0)
  const [xStarts, setXStarts] = useState(true);
  // const whoNext = (currentMove % 2 === 0 ? xStarts : !xStarts)

  const currentSquare = history[currentMove];
  function handlePlay(nextSquares) {
    setXIsNext(!xIsNext);
    const nextHistory = [...history.slice(0, currentMove+1), nextSquares]
    setHistory(nextHistory)
    setCurrentMove(nextHistory.length-1);

   }
   function jumpTo(move) {
    setCurrentMove(move)
    setXIsNext(move % 2 === 0);
   }
    function handleReset() {
      setXStarts(!xStarts)
      setHistory([Array(9).fill(null)]);
      setCurrentMove(0)
    }
   const moves = history.map((squares, move) => {
    let description;
    if(move>0) {
      description = `Go to the move ->${move}`
    } else {
      description = `Start Tic Tac Toe Game!`
    }
    return (
      <li
        className="text-purple-700 bg-amber-300 m-1 p-1 border-b  border-b-cyan-500 rounded-sm hover:bg-blue-400"
        key={move}
      >
        <button onClick={() => jumpTo(move)}>{description}</button>
      </li>
    );
   })
  return (
    <div className="flex justify-center p-16">
      <div className="mr-16">
        <Board 
        onPlay={handlePlay} 
        xIsNext={xIsNext} 
        squares={currentSquare}
        handleReset={handleReset}
         />
         
      </div>
      <ol className="border border-amber-200 p-2">
       {moves}
      </ol>
    </div>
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
      return squares[a];
    }
  }
  return null;
}

import './App.css';
import { useState } from 'react';
import Header from './Header';
import Board from './Board';

const PLAYERX = "Player 1 - Xs"
const PLAYER0 = "Player 0 - 0s"

function App() {
  const [turn, setTurn] = useState(PLAYERX)
  const [values, setValues] = useState([
    ["-", "-", "-"],
    ["-", "-", "-"],
    ["-", "-", "-"]
  ])

  function appClick(rowNumber, columnNumber){
    console.log("CLICK en " + rowNumber + columnNumber)
  }

  return (
    <div className='App'>
      <h2>TicTacToe</h2>
      <Header turn={turn}/>
      <Board values={values} appClick={appClick}/>
    </div>



  )
}

export default App;

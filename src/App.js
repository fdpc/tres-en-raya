import './App.css';
import { useState } from 'react';

const PLAYERX = "Player 1 - Xs"
const PLAYER0 = "Player 0 - 0s"

function App() {
  const [turn, setTurn] = useState(PLAYERX)
  const [values, setValues] = useState([
    ["-", "-", "-"],
    ["-", "-", "-"],
    ["-", "-", "-"]
  ])

  return (
    <div className='App'>
      <h2>TicTacToe</h2>
      <header className='myheader'>Turn of player {turn}</header>
      <div>
        {
          values.map((rowValues, index)=>{
            let row = rowValues.map((value, columnIndex)=>{
              return <button>{value}</button>
            })
            return <div>{row}</div>
          })
        }
      </div>
    </div>



  )
}

export default App;

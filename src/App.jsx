import { useState } from "react"
import Die from "./Die"
import { nanoid } from "nanoid"
import Confetti from 'react-confetti'

export default function App() {

  const [dice, setDice] = useState(generateAllNewDice())

  const gamewon = dice.every(die => 
     die.isHeld) && dice.every(die => die.value === dice[0].value)
  
  const instructionsText = gamewon
    ? "You Won the Game! Congratulations!"
    : "Roll until all dice are the same. Click each die to freeze it at its current value between rolls."

  function generateAllNewDice() {
    return new Array(10)
      .fill(0)
      .map(() => ({
        value: Math.ceil(Math.random() * 6),
        isHeld: false,
        id: nanoid()
      }))
  }

  function rollDice() {
    if (!gamewon) {
      setDice(oldDice => oldDice.map(die =>
        die.isHeld ?
            die :
            { ...die, value: Math.ceil(Math.random() * 6) }
      ))
    } else {
        setDice(generateAllNewDice())
    }
  }

  function hold(id) {
    setDice(oldDice => oldDice.map(die =>
      die.id === id ?
          { ...die, isHeld: !die.isHeld } :
          die
    ))
  }

  return(
    <>
      {gamewon && <Confetti />}
      <main>
            <h2>Tenzies Game</h2>
            <p className="instructions">{instructionsText}</p>
            <div className="dice-container">
              {dice.map((die) => {
                return(<Die value={die.value} key={die.id} isHeld={die.isHeld} hold={() => hold(die.id)}>  {die.id}</Die>)
              })}
            
            </div>

            <button onClick={rollDice} className="roll-button">{gamewon ? "New Game" : "Roll"}</button>
        </main>
    </>
  )
}
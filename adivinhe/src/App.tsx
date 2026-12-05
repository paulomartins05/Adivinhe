import styles from "./app.module.css"
import { WORDS, type Challenge } from "./utils/words"
import { Header } from "./components/Header"
import { Tip } from "./components/Tip"
import { Letter } from "./components/Letter"
import { Input } from "./components/Input"
import { Button } from "./components/Button"
import { LettersUsed, type LettersUsedProps } from "./components/LettersUsed"
import { useEffect, useState } from "react"


export default function App() {

  const [challenge, setChallenge] = useState<Challenge | null>(null)
  const [attempts, setAttempts] = useState(0)
  const [letter, setLetter] = useState("")
  const [lettersUsed, setLettersUsed] = useState<LettersUsedProps[]>([])

  function handlleRestartGame() {
    alert("Reiniciar o jogo!")
  }

  function startGame() {
    const index = Math.floor(Math.random())
    const randomWord = WORDS[index]
    setChallenge(randomWord)

    setAttempts(0)
    setLetter("")

  }

  useEffect(() => {
    startGame()
  }, [])

  if (!challenge) {
    return
  }


  return (
    <div className={styles.container}>
      <main>
        <Header current={attempts} max={10} onRestart={handlleRestartGame} />
        <Tip tip="Linguagem de programação dinamica" />
        <div className={styles.word}>
          {
            challenge.word.split("").map
              (() => (
                <Letter value="" />
              ))
          }
        </div>

        <h4>
          Palpite
        </h4>

        <div className={styles.guess}>
          <Input autoFocus maxLength={1} placeholder="?" />
          <Button title="Confirmar" />
        </div>


        <LettersUsed data={lettersUsed} />
      </main>
    </div>
  )
}
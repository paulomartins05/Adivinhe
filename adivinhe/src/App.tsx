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

  const [score, setScore] = useState(0)
  const [challenge, setChallenge] = useState<Challenge | null>(null)
  const [letter, setLetter] = useState("")
  const [lettersUsed, setLettersUsed] = useState<LettersUsedProps[]>([
    { value: "X", correct: false }
  ])

  function handlleRestartGame() {
    alert("Reiniciar o jogo!")
  }

  function startGame() {
    const index = Math.floor(Math.random() * (WORDS.length))
    const randomWord = WORDS[index]
    setChallenge(randomWord)

    setScore(0)
    setLettersUsed([])
    setLetter("")
  }

  function handleConfirm() {

    if (!challenge) {
      return
    }

    if (!letter.trim()) {
      return alert("Digite uma letra!")
    }

    const value = letter.toUpperCase()
    const exists = lettersUsed.find((used) => used.value.toUpperCase() === value)

    if (exists) {
      setLetter("")
      return alert("Você ja utilizou a letra " + value)

    }

    const hits = challenge.word.toUpperCase().split("").filter((char) => char === value).length
    const correct = hits > 0
    const currentScore = score + hits

    setLettersUsed((prev) => [...prev, { value, correct }])
    setScore(currentScore)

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
        <Header current={lettersUsed.length} max={10} onRestart={handlleRestartGame} />
        <Tip tip={challenge.tip} />
        <div className={styles.word}>
          {
            challenge.word.split("").map
              ((letter, index) => {

                const letterUsed = lettersUsed.find((used) => used.value.toLocaleUpperCase() === letter.toLocaleUpperCase())
                return <Letter key={index} value={letterUsed?.value} color={letterUsed?.correct ? "correct" : "default"} />

              })
          }
        </div>

        <h4>
          Palpite
        </h4>

        <div className={styles.guess}>
          <Input autoFocus maxLength={1} placeholder="?" value={letter} onChange={(e) => setLetter(e.target.value)} />
          <Button title="Confirmar" onClick={handleConfirm} />
        </div>


        <LettersUsed data={lettersUsed} />
      </main>
    </div>
  )
}
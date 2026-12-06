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
  const [lettersUsed, setLettersUsed] = useState<LettersUsedProps[]>([])

  const ATTEMP_LIMIT = challenge?.word.length + 5

  function handlleRestartGame() {
    const isConfirmed = window.confirm("Você tem certeza que deseja reiniciar o jogo?")
    if (isConfirmed) {
      startGame()
    }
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


  function endGame(message: string) {
    alert(message)
    startGame()
  }

  useEffect(() => {
    startGame()
  }, [])




  useEffect(() => {
    if (!challenge) {
      return
    }

    setTimeout(() => {
      if (score === challenge.word.length) {
        return endGame("Parabéns!! Você adivinhou a palavra!")
      }
      if (lettersUsed.length === ATTEMP_LIMIT) {
        return endGame(`Que pena! Você estourou o limite de tentativas, a palavra era ${challenge.word}`)
      }
    }, 200)
  }, [score, lettersUsed.length])

  if (!challenge) {
    return
  }


  return (
    <div className={styles.container}>
      <main>
        <Header current={lettersUsed.length} max={ATTEMP_LIMIT} onRestart={handlleRestartGame} />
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
import restart from "../../assets/restart.svg"
import logo from "../../assets/logo.png"
import styles from "./styles.module.css"

export function Header() {
  return (
    <div className={styles.container}>
      <img src={logo} alt="Logo" />

      <header>
        <span>
          <strong>5</strong> de 10 tentativas
        </span>

        <button type="button">
          <img src={restart} alt="Icone de Reiniciar" />
        </button>
      </header>
    </div>
  )
}
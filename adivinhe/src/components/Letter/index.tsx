import styles from "./styles.module.css"

type Props = {
    value?: string
    size?: "default" | "small"
    color?: "default" | "correct" | "wrong"
}

export function Letter({ value = "", color = "default", size = "default" }: Props) {

    return (
        <div className={`
        ${styles.letter}
        ${size === "small" && styles.letterSmall}
        ${color === "correct" && styles.letterCorrect}
        ${color === "wrong" && styles.letterWrong}
        `}>
            <span>{value}</span>
        </div>
    )
}
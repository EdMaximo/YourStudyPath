import styles from './Button.module.css';

export function Button() {
  return (
    <button 
    onClick={() => alert("kkk")}
    className={styles.button}
    >
      Click Me
    </button>
  )
}
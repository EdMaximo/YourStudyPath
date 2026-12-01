import styles from './Button.module.css';

export function Button({title}) {
  
  return (
    <button 
    onClick={() => alert("kkk")}
    className={styles.Button}
  
    >
    {title}  
    </button>
  )
}
import styles from './Input.module.css';

export function Input( {placeholder, icon: Icon} ) {

  return (

    <div className={styles.inputContainer}>
      {Icon && <Icon size={20} color="var(--primary)"/>}

      <input
        className={styles.InputText}
        type="text"
        placeholder={placeholder}
      />
    </div>

    // <input 
    // className={styles.Input}
    // type="text" 
    // placeholder={placeholder}/>
  )
}
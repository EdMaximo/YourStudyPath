import styles from './InputPassword.module.css';

export function InputPassword( {icon: Icon} ) {

  return (

    <div className={styles.inputContainer}>
      {Icon && <Icon size={20} color="var(--primary)"/>}

      <input
        className={styles.InputText}
        type="password"
      />
    </div>

  )
}
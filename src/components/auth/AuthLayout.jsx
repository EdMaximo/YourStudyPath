// Styles
import styles from './AuthLayout.module.css';

// Icons biblioteca
import { EnvelopeIcon, UserIcon, LockIcon } from '@phosphor-icons/react';

// Componentes
import { Input } from '../ui/Input.jsx';
import { InputPassword } from '../ui/InputPassword.jsx';
import { Button } from '../ui/Button.jsx';

export function AuthLayout() {
  return (
    <div className={styles.rightPanel}>
      <a href='?' className={styles.Help}>Precisa de ajuda?</a>

      <div className={styles.mainDiv}>

        <div className={styles.divTitles}>
          <h3 className={styles.topSubTitle}>CADASTRO DE CONTA

          </h3>

          <h1 
          className={styles.CadTitle}>
            BEM-VINDO
          </h1>

          <span className={styles.bottomSubTitle}>Entre para criar sua guilda</span>
        </div>

        <div className={styles.inputsDiv}>

          <span className={styles.inputLabel}>Nome do Responsável</span>
          <Input 
          placeholder="Nome"
          icon={UserIcon}
          />

          <span className={styles.inputLabel}>E-mail</span>
          <Input 
          placeholder="Nome@gmail.com"
          icon={EnvelopeIcon}
          />

          <span className={styles.inputLabel}>Senha</span>
          <InputPassword 
          icon={LockIcon}
          />

          <span className={styles.inputLabel}>Confirme a senha</span>
          <InputPassword 
          
          icon={LockIcon}
          />

          <Button title="Entrar" />

        </div>
      </div>


    </div>
  )
}
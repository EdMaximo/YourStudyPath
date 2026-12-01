import AppLogo  from '../../assets/YSPLogo.png';
import line  from '../../assets/line.png';
import styles from './BrandPanel.module.css';

export function BrandPanel() {
  return (

    <div className={styles.leftPanel}> 



    <div className={styles.MainItens}>

      <img 
        src={AppLogo}
        className={styles.LogoType}
      />

      <h1 
      className={styles.AppTitle}>
        YOUR<h1 className={styles.AppTitleMiddle}>STUDY</h1>PATH
      </h1>

      <h2
      className={styles.subTitle}>
        Transforme tarefas em aventuras!
      </h2>

      <span
      className={styles.subText}>
        Missões diárias. Novas conquistas. Uma jornada em família.
      </span>

      <img 
      className={styles.line}
      src={line} 
      alt="" />

    </div>

    

    </div>

  )
  
}

import { BrandPanel } from './components/auth/BrandPanel.jsx';
import { AuthLayout } from './components/auth/AuthLayout.jsx';
import './global.css';
import styles from './App.module.css'

export function App() {

  return (
    <div 
    className={styles.authenticatePag}>

      <BrandPanel />
      <AuthLayout />
      
    </div>

  )
}



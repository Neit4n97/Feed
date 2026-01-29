import { Header } from './components/Header.jsx';
import {Post} from './Post.jsx';
import { Sidebar } from './components/sidebar.jsx';

import styles from './App.module.css';
import './global.css';


export function App() {
  
  return (
    <div>
      
      <Header />

      <div className={styles.wrapper}>
        <Sidebar />
        
        <main>
          <Post 
        author="Nathan Rocha"
        content="CONTRA TUDO E CONTRA TODOS: PROJETO WEB 2026"
          />  
        </main>  
      </div>  
    </div>
  )
}



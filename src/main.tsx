import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
//import App from './App.tsx'
import './clases/strings.ts'
import './clases/arrays.ts'
import './clases/objetos.ts'
import './clases/array.ts'
import './clases/import.ts'
import Bancos from './Bancos.tsx'
import {Lab1, Bancos2} from './Lab1.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Bancos></Bancos>
    <Lab1></Lab1>
    <Bancos2></Bancos2>
  </StrictMode>,
)

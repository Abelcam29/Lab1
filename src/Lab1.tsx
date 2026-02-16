import React from 'react'
import {bancos} from './clases/bancos.js'

export const Lab1 = () => {
  const n1 = "Hola"
  const n2 = "Mundo"
  
  return (
    <div>
        <h1>"Hola Mundo"</h1>
        <h1>{`${n1} ${n2}`}</h1>
    </div>
  )
}

export const Bancos2 = () => {
  return (
    <div>
        <h1>Listado de Bancos</h1>
        <ul>
            {bancos.map((a) => (
                <li key = {a.id}>
                    {a.code} - {a.name}
                </li>
            ))}
        </ul>
    </div>
  )
}
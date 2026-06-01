
import s from './App.module.css'
import { api } from './constants/api'
import { useState, useEffect } from 'react'
import bg from '/logo.png'

function App() {
  const[data, setData] = useState([])
  useEffect(() => {
    api.get(`/character`).then((response) =>{
      setData(response.data.results)
      console.log.data
    }).catch((erro) =>{
      console.error("deu ruim!!!", erro)
    })
  }, [])
  

  return (
    <>
      <img className={s.logo} src={logo} alt="logo rick and mory" />
      <div>
        <label > seaarch name</label>
        <input type="text" placeholder='type the name yuo whant' />
      </div>
      <main>
        {data.map((item, index) =>{
          return(
            <div>
              <h2>{item.name}</h2>
              <img src={item.image} alt="" />
            </div>
          )
        })}
      </main>
    </>
  )
}

export default App

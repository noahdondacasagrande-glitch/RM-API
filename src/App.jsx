import s from './App.module.css'
import { api } from './constants/api'
import { useState, useEffect } from 'react'
import logo from '/logo.png'

function App() {
  const [data, setData] = useState([])

  useEffect(() => {
    api.get(`/character`).then((response) => {
      setData(response.data.results)
    }).catch((error) => {
      console.error("Deu ruim!!!", error)
    })
  }, [])
  

  return (
    <>
      <img className={s.logo} src={logo} alt="Logo Rick and Morty" />
      <div>
        <label>Search name</label>
        <input type="text" placeholder='Type the name you want'/>
      </div>
      <main>
        {data.map((item, index) => {
          return(
            <div>
              <img src={item.image} alt="" />
              <h4>{item.name}</h4>
              <p>{item.especies}</p>
              {item.status ==="Dead" ? "☠️": item.status === "Alive" ? "😊":<h3>{item.status}</h3>}
              <p>Origin: {item.origin.name}</p>

            </div>
          )
        })}
      </main>
    </>
  )
}

export default App

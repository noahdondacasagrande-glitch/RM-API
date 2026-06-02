import s from './App.module.css'
import { api } from './constants/api'
import { useState, useEffect } from 'react'
import logo from '/logo.png'

function App() {
  const [data, setData] = useState([])
  const[page,setPage] = useState()
  const [inputPage, setInputPage] = useState("")

  useEffect(() => {
    const carrega = async () => {
      try{
        const response = await api.get(`/character/?page=${page}`)
        setData(response.data.results)
      }catch{
        console.error("deu ruim!!!")
      }
    }
      carrega()
  }, [page])
  

  return (
    <>
      <img className={s.logo} src={logo} alt="Logo Rick and Morty" />
      
      <div >
        <label>Search page</label>
        <input min={1} max={42} type="number" placeholder='1/42' value={inputPage} onChange={(e) => setInputPage(e.target.value)} />
        <button onClick={() => setPage(Number(inputPage))}>BUSCAR</button>
      </div>
      <main>
        {data.map((item, index) => {
          return(
            <div>
              <img src={item.image} alt="" />
              <h4>{item.name}</h4>
              <p>{item.species}</p>
              <p>{item.status}</p>
              <p>Origin: {item.origin.name}</p>

            </div>
          )
        })}
      </main>
    </>
  )
}

export default App

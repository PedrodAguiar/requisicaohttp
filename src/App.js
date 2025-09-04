
//https://sujeitoprogramador.com/rn-api/?api=posts

import { useEffect, useState } from "react";
import './style.css'


function App() {

  const[nutre,setNutre] = useState([])
  
useEffect(()=>{
  function loadapi(){
    let url = "https://sujeitoprogramador.com/rn-api/?api=posts"
    fetch(url)
    .then((r)=>r.json())
    .then((json)=>{
      setNutre(json)
    })
  }
  loadapi();
},[])

  return (
    <div className="container">
      <header>
        <strong>react nutri</strong>
      </header>
      {nutre.map((item)=>{
        return(
          <article key={item.id} className="post">
            <strong className="titulo">{item.titulo}</strong>
            <img src={item.capa} alt={item.titulo} className="capa"/>
            <p className="subtitulo">{item.subtitulo}</p>
            <a className="botao">acessar</a>
          </article>
        )
      })}
    </div>
  );
}

export default App;

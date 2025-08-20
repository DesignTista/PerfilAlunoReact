import './App.css'
import MyName from './components/MyName'
import Pessoa from './components/Pessoa'


function App() {

  return (
   <div className="App">
    <h2>Trabalhando com propriedades nos componentes:</h2>
    <Pessoa
      name="Batista"
      idade="22"
      profissao="Designer Gráfico"
      nasc="07/10/2002"
      foto="src/assets/KOF.jpg"
      tele="(13)997590603"
      curso="Desenvolvimento de Sistemas (3º Módulo)"
      cpf="471.028.068-17"
      rg="777666777666"
      RS="@negrotista"
      empresa="TechPlan"
      n="7"

   
   />
   </div>
  )
}

export default App

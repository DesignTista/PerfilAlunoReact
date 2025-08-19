import './App.css'
import MyName from './components/MyName'
import Pessoa from './components/Pessoa'
import makita from './assets/makita.webp'

function App() {

  return (
   <div className="App">
    <h2>Trabalhando com propriedades nos componentes: </h2>
    <Pessoa
      name="Edu"
      idade="17"
      profissao="estudante"
      nasc="28/02/2008"
      foto={makita}
      tele="13 2424 6969"
      curso="Ds-3"
      cpf="339 696 969-24"
      rg="242424242"
      RS="intagram@_educkss_"
      empresa="Google"
      n="08"

   
   />
   </div>
  )
}

export default App
//se leu isso vc é gay
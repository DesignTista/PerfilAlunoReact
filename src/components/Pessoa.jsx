import styles from './Pessoa.module.css'

function Pessoa({name,idade,profissao,foto,nasc,tele,curso,cpf,rg,RS,empresa,n}){
    
    return(
        <div className={styles.pessoaContainer}>
            <h2  className={styles.pessoaContent}>Perfil Pessoal: </h2>
            <img src={foto} alt={name}/>
            <h3>Nome: {name}</h3>
            <p>Idade: {idade}</p>
            <p>Profissão: {profissao}</p>
            <p>Data de Nascimento: {nasc}</p>
            <p>Contato: {tele}</p>
            <p>Cursando: {curso}</p>
            <p>Cpf: {cpf}</p>
            <p>Rg: {rg} </p>
            <p>RS: {RS}</p>
            <p>Empresa afiliado: {empresa}</p>
            <p>Numero chamada: {n}</p>
        </div>
    )
}
export default Pessoa
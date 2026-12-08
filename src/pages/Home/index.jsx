
/* React Hooks */
import { useEffect, useState, useRef } from 'react'
import './style.css'
import lixeira from '../../assets/lixeira.svg'
import api from '../../services/api'


function Home() {


  const [users, setUsers] = useState([])

  const inputNome = useRef()
  const inputIdade = useRef()
  const inputEmail = useRef()




  async function getUsers() {
    const usersFromApi = await api.get('/usuarios')

    setUsers(usersFromApi.data)
    console.log(users)
  }

  async function createUsers() {

    await api.post('/usuarios', {
      nome: inputNome.current.value,
      idade: inputIdade.current.value,
      email: inputEmail.current.value

    })

    getUsers()
  }

  async function deleteUsers(id) {
    await api.delete(`/usuarios/${id}`)

    getUsers()

  }

  useEffect(() => {

    getUsers()

  }, [])



  return (
    <>
      <div className='container'>
        <form action="" id='formulario'>
          <h1> Cadastro de usuários </h1>
          <input name='nome' type="text" placeholder='Seu Nome:' ref={inputNome} />
          <input name='idade' type="number" placeholder='Sua idade:' ref={inputIdade} />
          <input name='email' type="email" placeholder='Seu E-mail:' ref={inputEmail} />
          <button type='button' onClick={createUsers}>Cadastrar</button>
        </form>

        {users.map(user => (


          <div key={user._id} className='card'>
            <div>
              <p>Nome:  <span>{user.nome}</span></p>
              <p>Idade: <span>{user.idade}</span></p>
              <p>Email: <span>{user.email}</span></p>
            </div>
            <button className='btn-excluir'onClick={() => deleteUsers(user._id)} >
              <img src={lixeira} alt="Lixeira" width="24" height="24"/>
            </button>
          </div>
        ))}



      </div>
    </>
  )
}

export default Home

import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Components/Navbar/Navbar'
import TodoApp from './Components/TodoApp/TodoApp'

function App() {
const[todolist,settodolist]=useState([])
  return (
    <>
       <Navbar/>
       <div className='main-app'>
       <TodoApp todolist={todolist} settodolist={settodolist}/>
       </div>

       <div className='container2'>
        <h1>Todo-List</h1>
        <hr/>
         <ul>
          {
            todolist.map((item)=>{
              return(
                <li className='list-items' key={item.id}>
                   {item}
                </li>
              )
            })
          }
         </ul>
       
       </div>
    </>
  )
}

export default App
   
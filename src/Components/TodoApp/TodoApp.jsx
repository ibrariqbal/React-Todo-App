import React, { useState } from 'react'
import '../../App.css'
export default function TodoApp({todolist ,settodolist}) {
    const[data,setdata]=useState('')
    const handleData=(e)=>{
        e.preventDefault()
        settodolist([...todolist,data])   
    }
  return (
    <>
       <div className='main-todo'>
         <h1>To-Do-List-App</h1>
         <input type="text" placeholder='Enter some task... ' value={data} onChange={(e)=>setdata(e.target.value)}/>
         <button onClick={handleData}>Add task</button>
       </div>
    </>
  )
}

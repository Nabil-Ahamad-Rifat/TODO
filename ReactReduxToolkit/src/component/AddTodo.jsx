import React, { useState } from 'react'
import {useDispatch} from "react-redux "
import { addTodo } from '../feature/todo/todoSlice'


function AddTodo() {
    const [input, setinput] = useState("")
    const dispatch = useDispatch()
    const handelsubmit = (e)=>{
        e.preventDefault()
        dispatch(addTodo(input))
        setinput("")
    }
  return (
    <div>
        <form onSubmit={handelsubmit} className='space-x-3 mt-12'>
            <input type="text"
            value={input}
            onChange={(e)=>setinput(e.target.value)} 
            />
            <button type='submit' className='bg-blue-500 text-white px-2 py-3' onClick={handelsubmit} > Add Todo</button>
        </form>
    </div>
  )
}

export default AddTodo
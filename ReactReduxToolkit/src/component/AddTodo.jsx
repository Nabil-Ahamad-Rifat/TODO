import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTodo } from '../feature/todo/todoSlice'

function AddTodo() {
    const [input, setinput] = useState("")
    const dispatch = useDispatch()
    
    const handlesubmit = (e) => {
        e.preventDefault()
        if (input) {
            dispatch(addTodo(input.trim()))
            localStorage.setItem("todos", JSON.stringify(input.trim()))
            setinput("")
        }
    }

    return (
        <form onSubmit={handlesubmit} className='mb-8'>
            <div className='flex gap-2'>
                <input 
                    type="text"
                    placeholder='Add a new todo...'
                    value={input}
                    onChange={(e) => setinput(e.target.value)}
                    className='flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors'
                />
                <button 
                    type='submit' 
                    disabled={!input.trim()}
                    className='bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-semibold transition-colors'
                > 
                    Add 
                </button>
            </div>
        </form>
    )
}

export default AddTodo
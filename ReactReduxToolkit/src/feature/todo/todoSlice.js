import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
    todos:[
        {id:nanoid(),title:"learn react" }
    ]
}

const todoSlice = createSlice({
    name:"todo",
    initialState,
    reducers:{
        addTodo:(state, action) =>{
            const todo = {
                id:nanoid(),
                tittle:action.payload
            }
            state.todos.push(todo)
        },
        removeTodo:(state, action)=>{
            state.todos = state.todos.filter((todos) => todos.id !==action.payload)
        },
        updateTodo:(state, action)=>{
            const {id,title} = action.payload
            const exist = state.todos.find((todos)=>(todos.id ===id))
            if(exist){
                exist.title = title
            }else{
                console.log("todo not found")
            }
        }
    }
})


export const {addTodo, removeTodo, updateTodo}= todoSlice.actions
export default todoSlice.reducer
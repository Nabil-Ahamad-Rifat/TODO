import React from "react";
// import{ useSeletor } from "react-redux"
import { useDispatch, useSelector } from "react-redux";
import { removeTodo } from "../feature/todo/todoSlice";

function Todo() {
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();
  return (
    <>
      <div>todo</div>
      <ul className=" list-none">
        {todos.map((todo) => (
          <li key={todo.id} className="mt-4 flex justify-bet
          items-centerbg-zinc-800 px-4 py-2 rounded-lg ">{todo.title} <button className="text-white bg-red-950 border-0 py-1 px-4 focus:outline-none text-md" onClick={dispatch(removeTodo(todos.id))}>Delete</button></li>
        ))}
      </ul>
    </>
  );
}

export default Todo;

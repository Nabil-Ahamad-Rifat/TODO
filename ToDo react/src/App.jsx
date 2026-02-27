import { useEffect, useState } from "react";
import "./App.css";
import { TodoProvider } from "./context/TodoContext";
import TodoForm from "./component/TodoForm";
import TodoItem from "./component/TodoItem";

function App() {
  const [Todos, setTodos] = useState([]);
  const addTodo = (todo) => {
    setTodos((prev) => [{ id: Date.now(), ...todo }, ...prev]);
  };
  const updateTodo = (id, todo) => {
    setTodos((prv) =>
      prv.map((prevtodo) => (prevtodo.id === id ? todo : prevtodo)),
    );
  };
  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };
  const toggleComplete = (id) => {
    setTodos((prev) =>
      prev.map((prevtodo) =>
        prevtodo.id === id
          ? { ...prevtodo, completed: !prevtodo.completed }
          : prevtodo,
      ),
    );
  };
  useEffect(() => {
    const todo = JSON.parse(localStorage.getItem("todos"));

    if (todo && todo.length > 0) {
      setTodos(todo);
    }
  }, []);
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(Todos));
  }, [Todos]);

  return (
    <TodoProvider value={{ deleteTodo, updateTodo, addTodo, toggleComplete }}>
      <div className="bg-[#172842] min-h-screen py-8">
        <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
          <h1 className="text-2xl font-bold text-center mb-8 mt-2">
            Manage Your Todos
          </h1>
          <div className="mb-4">{<TodoForm />}</div>
          <div className="flex flex-wrap gap-y-3">
            {Todos.map((todo)=>(
              <div key={todo.id} className="w-full"><TodoItem todo={todo}/></div>
            ))}
          </div>
        </div>
      </div>
    </TodoProvider>
  );
}

export default App;

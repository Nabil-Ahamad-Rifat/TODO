import './App.css'
import AddTodo from './component/AddTodo'
import Todo from './component/Todo'

function App() {
  return (
    <div className='min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4'>
      <div className='max-w-2xl mx-auto'>
        <header className='text-center mb-10'>
          <h1 className='text-4xl font-bold text-gray-800 mb-2'>📝 Todo Manager</h1>
          <p className='text-gray-600 text-lg'>Organize your tasks and boost productivity</p>
        </header>
        
        <div className='bg-white rounded-xl shadow-lg p-8'>
          <AddTodo />
          <hr className='my-8 border-gray-200' />
          <Todo />
        </div>
      </div>
    </div>
  )
}

export default App

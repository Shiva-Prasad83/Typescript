import { useState } from 'react'
import './App.css'
import TodoList from './TodoList'
function App() {
  interface todo {
    task: string,
    isCompleted: boolean
  }
  const [todos, setTodos] = useState<todo[]>([
    {
      task: "Learn HTML",
      isCompleted: false
    },
    {
      task: "Learn CSS",
      isCompleted: false
    },
    {
      task: "Learn Js",
      isCompleted: false
    },
    {
      task: "Learn React",
      isCompleted: false
    }
  ])
  return (
    <div>
      <TodoList tasks={todos} />
    </div>
  )
}

export default App

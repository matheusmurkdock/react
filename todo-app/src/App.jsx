import { Header } from "../components/Header"
import { Tabs } from "../components/Tabs"
import { TodoInput } from "../components/TodoInput"
import { TodoList } from "../components/TodoList"
import { useState } from 'react'

function App() {
  const [todos, setTodos] = useState([
    {input: "Add your first todo!", complete: false}
  ])

  function handleAddTodo(newTodo){
    const newTodoList = [...todos, {input: newTodo, complete: false}]
    setTodos(newTodoList)
  }

  function handleEditTodo(){

  }

  function handleDeleteTodo(){

  }

  return (
    <>

    <Header todos = {todos} />
    <Tabs todos = {todos}/>
    <TodoInput handleAddTodo={handleAddTodo}/>
    <TodoList todos = {todos}/>

    </>
  )
}

export default App

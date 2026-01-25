export function Header(props){
  const { todos } = props // collects the box box prop and give access the label todos
  const todosLength = todos.length // gets the length of the array

  const istodosPlural = todos.length != 1
  const isTasksPlural = istodosPlural ? 'tasks': 'task' // handles if the length of the todos which is just a string is >1
  return (
    <header>
    <h1 className="text-gradient">You have {todosLength} Open {isTasksPlural}.</h1>
    </header>
  )
}

import {useState} from 'react' // useState from the react node module whenever there is need of dynamicity

export function TodoInput(props){
  const {handleAddTodo} = props
  const [inputValue, setInputValue] = useState('') // stateVariable that can change and modify based on states
  console.log(inputValue) // for debug
  return (
    <div className="input-container">
    <input value={inputValue} onChange={(e) => { // inputValue is the variable name that is changed to setInputValue(e = event)
      setInputValue(e.target.value)
    }} placeholder="Add task" />
    <button onClick={() => {
      if (!inputValue) {return} // if no input value return nothing
        handleAddTodo(inputValue) // give the inputValue to the handleAddTodo function
        setInputValue('') // clear the inputbox
    }}>
      <i className="fa-solid fa-plus"></i>
      </button>
      </div>
  )
}

export function Tabs(props){
  const { todos } = props
  const tabs = ['All', 'Completed', 'Upcoming'] // for mapping purposes
  return (
    <nav className="tab-container">

    {tabs.map((tab, tabIndex) => { // this is the syntax | yourarray.map((element, elementIndex) => {logic}

        const numOfTasks = tab === 'All' ? // shorthand for if elif and else
        todos.length :
        tab === 'Open' ?
        todos.filter(val => !val.complete).length : // this is filter function syntax | yourarray.filter(val => val.key) |
        todos.filter(val => val.complete).length

      return (
        <button key={tabIndex}>
        <h4 className="tab-button">{tab} <span>({numOfTasks})</span></h4>
        </button>
      )

    })}

    </nav>
  )
}

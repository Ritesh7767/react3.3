import { useRef, useState } from "react"
import "./App.css"

const App = () => {

  const [counter, setCounter] = useState(0)
  const [title, setTitle] = useState("Title")

  const handleClick = () => {
    setTitle("Updated Title")
    setCounter(prev => prev + 1)
  }
  return (
    <div>
      <h1>{title}</h1>
      <h3>Count :- {counter}</h3>
      <button onClick={handleClick} >Update</button>
    </div>
  )
}

export default App
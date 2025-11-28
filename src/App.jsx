import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './components/Counter'
import CounterReducer from "./components/ReducerCounter"
function App() {
  const [toggle,setToggle] = useState(true);
  return (
    <>
    <h1>App Component</h1>
    <button onClick={()=>setToggle(!toggle)}>Switch b/w Counter: Redux/useReducer</button>
    {toggle?<Counter/>:<CounterReducer/>}
    </>
  )
}

export default App

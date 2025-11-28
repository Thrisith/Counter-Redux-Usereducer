import React, { useReducer } from 'react'

const counterReducer = (state,action) =>
{
    switch(action.type)
    {
        case "INC":
            return {count:state.count + 1}
        case "DEC":
            if(state.count > 0)
            {
                return {count:state.count - 1}
            } 
        default: return state  
    }
}
const ReducerCounter = () => {
 const [state,dispatch] = useReducer(counterReducer,{count:0});
  return (
    <>
    <h1>UseReducer Component</h1>
    <h2>{state.count}</h2>
    <button onClick={()=>dispatch({type:"INC"})}>Increment</button>
    <button onClick={()=>dispatch({type:"DEC"})}>Decrement</button>
    </>
  )
}

export default ReducerCounter
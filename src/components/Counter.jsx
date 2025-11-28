import React from 'react'
import { useDispatch,useSelector } from 'react-redux'
import { increment,decrement } from '../slices/CounterSlice';

const Counter = () => {
  const dispatch = useDispatch();
  const count = useSelector((state)=>state.counter.count);
  return (
    <>
    <h1>Counter Slice Redux</h1>
    <h2>{count}</h2>
    <button onClick={()=>dispatch(increment())}>Increment</button>
    <button onClick={()=>dispatch(decrement())}>Decrement</button>
    </>
  )
}

export default Counter
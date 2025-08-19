import { useSelector, useDispatch } from 'react-redux'
import { increment, decrement } from '../../app/features/counter/counterSlice'

const Counter = () => {

  // Reads and displays the data from the Redux store
  const count = useSelector((state) => state.counter.value)
  // Executes actions to modify the Redux store
  const dispatch = useDispatch()

  return (
    <div>
        <h1>Counter: {count}</h1>
        <button onClick={() => dispatch(decrement())}>-</button>
        <button onClick={() => dispatch(increment())}>+</button>
    </div>
  )
}

export default Counter
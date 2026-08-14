import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="counter">
    <h1>Counter</h1>

    <p className="result">{count}</p>

    <button className="btn" onClick={() => setCount(count - 1)}>
      -
    </button>

    <button className="btn" onClick={() => setCount(count + 1)}>
      +
    </button>
  </div>
  )
}

export default App
import { useEffect, useRef, useState } from 'react'

const usePrevious = (val) => {
  const ref = useRef()
  useEffect(() => { ref.current = val })
  return ref.current;
}


function App() {
  const [count, setCount] = useState(0)
  const prevCount = usePrevious(count)

  console.log(count,prevCount)
  return (
    <>
      <div>
        <h1>
          Now: {count}, before: {prevCount}
        </h1>
        <button onClick={() => setCount(count - 1)}>Decrement </button>
      </div>
    </>
  )
}

export default App

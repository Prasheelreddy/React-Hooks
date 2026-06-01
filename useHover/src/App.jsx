import { useEffect, useState, useRef } from 'react'

const useHover = (ref) => {
  const [onHover, setHover] = useState(false)
  console.log(ref)
  const addHover = () => {
    setHover(true)
  }

  const removeHover = () => {
    setHover(false)
  }
  const setup = () => {
    ref.current?.addEventListener('mouseenter', addHover)
    ref.current?.addEventListener('mouseleave', removeHover)
    
  }

  const cleanup = () => {
    ref.current?.removeEventListener('mouseenter', addHover)
    ref.current?.removeEventListener('mouseleave', removeHover)
  }

  useEffect(() => {
    setup()
    return cleanup
  }, [])

  return onHover
}


function App() {
  const ref = useRef(null);
  const isHover = useHover(ref);
  console.log("app rendered")
  return (
    <div className="App">
      <h1>Hello Learnersbucket</h1>
      <h2 ref={ref}>Check hovering: {isHover ? "true" : "false"}</h2>
    </div>
  );
}

export default App

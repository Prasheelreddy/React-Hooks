import { useEffect, useRef } from 'react'

const useOnClickOutside = (ref, func) => {
  
  useEffect(() => {

    const listner = (e) => {
      console.log(e.target, ref?.current)
      if (!ref.current || ref?.current.contains(e.target)) {
        return
      }
      func()
    }
    document.addEventListener('click', listner)

    return () => {document.removeEventListener('click', listner)}
  }, [ref,func])
}

function App() {
  const ref = useRef();
  useOnClickOutside(ref, () => {
    console.log("Clicked");
  });

  return (
    <div>
      <p>Outside Click me!</p>
      <div ref={ref} style={{"padding":"10px"}}>
        <p>Click me!</p>
        <button>Inside Button</button>
      </div>
    </div>
  );

}

export default App

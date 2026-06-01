import { useEffect } from 'react';
import { useState } from 'react'

const useHasFocus = () => {
  const [focus, setFocus] = useState(()=>document.hasFocus())

  const onfocus = () => {
    setFocus(true)
  }

  const onIdle = () => {
    setFocus(false)
  }


  useEffect(() => {

    const setUp = () => {
      window.addEventListener('focus', onfocus)
      window.addEventListener('blur', onIdle)
    }

    const clear = () => {
      window.removeEventListener('focus', onfocus)
      window.removeEventListener('blur', onIdle)
    }


    setUp();
    return () => clear()
  }, [])

  return focus

}


function App() {

  const focus = useHasFocus();
  console.log(focus);
  return <></>;

}

export default App

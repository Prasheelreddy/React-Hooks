import { useEffect, useCallback, useRef } from 'react'

const useDebounce = (func, delay, immediate) => {

  const timerId = useRef(null)

  const debounce = useCallback(function () {
    console.log("timerId:", timerId)
    const context = this

    const callNow = immediate && !timerId.current;

    clearTimeout(timerId.current)

    timerId.current = setTimeout(() => {
      timerId.current = null
      if (!immediate) {
        func.apply(context, arguments)
      }
    }, delay)

    if(callNow) func.apply(context, arguments)

  }, [func, delay, immediate])


  return debounce


}


function App() {
  const print = () => {
    console.log("hello");
  };

  // immediate
  const debounced = useDebounce(print, 500, true);

  useEffect(() => {
    window.addEventListener("mousemove", debounced, false);

    return () => {
      window.removeEventListener("mousemove", debounced, false);
    };
  });

  return <></>;

}

export default App

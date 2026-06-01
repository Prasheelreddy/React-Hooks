import { useState, useCallback } from 'react'

const useToggle = (valuesArr, startIndex) => {
  const [index, setIndex] = useState(startIndex)
  
  const incrementIndex = useCallback(() => {
    setIndex(prev => (prev + 1) % valuesArr.length)
  }, [valuesArr])

  return [valuesArr[index], incrementIndex]
}


function App() {

  const [currentValue, toggleValue] = useToggle(["a", "b", "c", "d"], 2);
  return <button onClick={toggleValue}> "currentValue" : {currentValue}</button>;


}

export default App

import { useState, useCallback, useEffect } from 'react'

const useAsync = (asyncFn, immediate = false) => {
  const [state, setState] = useState({
    status: "idle",
    value: null,
    error: null
  })

  const refetch = useCallback(() => {
    setState({ status: "pending", value: null, error: null })

    return asyncFn().then((val) => setState({ status: "success", value: val, error: null }))
      .catch((err) => setState({ status: "error", value: null, error: err }))
  }, [asyncFn])

  useEffect(() => {
    if (immediate) {
      refetch()
    }
  }, [refetch, immediate])


  return { ...state, refetch }

}


function App() {

  const fakeSuccessApiCall = useCallback(() => {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve("Success");
      }, 1000);
    });
  }, []);

  const fakeRejectApiCall = useCallback(() => {
    return new Promise((resolve,reject) => {
      setTimeout(() => {
        reject("Error");
      }, 1000);
    });
  }, []);

  const [func,setFunc]=useState(()=>fakeSuccessApiCall)

  const { status, value, error } = useAsync(func, true)
  return (
    <div>
      <button onClick={()=>setFunc(()=>func===fakeSuccessApiCall?fakeRejectApiCall:fakeSuccessApiCall)}>click to change {func.name}</button>
      <div>Status: {status}</div>
      <div>Value: {value}</div>
      <div>error: {error}</div>
    </div>
  )
}

export default App

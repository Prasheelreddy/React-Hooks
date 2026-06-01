import React, { useEffect, useRef, useState,useMemo } from "react";
// import { isEqual } from "lodash"

const useWhyDidYouUpdate = (name, props) => {
  const prevProps = useRef()
  useEffect(() => {

    const changeObj = {}

    if (prevProps.current) {

      const keysToCompare = Object.keys({
        ...prevProps.current,
        ...props
      })

      console.log("keys", keysToCompare)

      // keysToCompare.forEach((key) => {
      //   if (!isEqual(prevProps.current[key],props[key])) {
      //     console.log("not equal",key)
      //     changeObj[key] = { from: prevProps.current[key], to: props[key] }
      //   }
      // })

      keysToCompare.forEach((key) => {
        if (prevProps.current[key] !== props[key]) {
          changeObj[key] = {
            from: prevProps.current[key],
            to: props[key]
          }
        }
      })

    }

    if (Object.keys(changeObj).length) {
      console.log("This is causing re-renders", name, changeObj);
    } else {
      console.log("no change detected")
    }
    prevProps.current = props

  })
}

const Counter = React.memo((props) => {
  useWhyDidYouUpdate("Counter", props);
  return <div style={props.style}>{props.count}</div>;
});


function App() {
  const [count, setCount] = useState(0);
  const [testCase, setTestCase] = useState(null);

  const counterStyle = useMemo(()=>({
    fontSize: "3rem",
    color: "red",
  }),[]);

  return (
    <div>
      <div className="counter">
        <Counter
          count={count}
          style={counterStyle}
          testCaseWithArray={testCase}
          // function={() => console.log(count)}
        />
        <button
          onClick={() => {
            setCount((prev) => {
              // setTestCase([prev + 1]);
              return prev + 1;
            });
          }}
        >
          Increment
        </button>
      </div>
    </div>
  );
}

export default App

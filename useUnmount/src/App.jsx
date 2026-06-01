import { useState,useRef,useEffect } from "react";

export const useUnmount = (func) => {
  const funcRef = useRef(func);

  useEffect(() => {
    console.log('useUnmount useEffect ran')
    return () => {
      funcRef.current?.();
    };
  }, []);
};

const ComponentA = () => {
  useUnmount(() => {
    console.log("unmounting ComponentA");
  });

  return <h1>Component A</h1>;
};

const ComponentB = () => {
  useUnmount(() => {
    console.log("unmounting ComponentB");
  });

  return <h1>Component B</h1>;
};

export default function App() {
  const [count, setCount] = useState(0);
  useUnmount(() => {
    console.log("unmounting");
  });

  return (
    <div className="App">
      {count % 2 === 0 ? <ComponentA /> : <ComponentB />}
      <button
        onClick={() => {
          setCount((prev) => prev + 1);
        }}
      >
        Click me
      </button>
    </div>
  );
}
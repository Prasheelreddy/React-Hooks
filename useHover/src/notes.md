# `useHover` Custom Hook — Study Notes

## What is it?

A custom React hook that tracks whether the mouse is hovering over a DOM element.  
Takes a `ref` as input, returns a boolean `isHover`.

---

## Core Concept

Hovering = two events:
- `mouseenter` → mouse is over the element → set state `true`
- `mouseleave` → mouse has left the element → set state `false`

---

## Execution Flow

```
1. App component function runs
2. useHover(ref) is called → ref.current is NULL at this point
3. React updates the DOM → attaches ref to <h2>
4. useEffect runs → ref.current now points to <h2> ✅
5. addEventListener attached to <h2>

On unmount:
6. cleanup runs → removeEventListener called
   ⚠️ ref.current may be null here → use optional chaining ?.
```

---

## Final Working Code

```jsx
import { useEffect, useState, useRef } from 'react'

const useHover = (ref) => {
  const [onHover, setHover] = useState(false)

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
  return (
    <div className="App">
      <h1>Hello Learnersbucket</h1>
      <h2 ref={ref}>Check hovering: {isHover ? "true" : "false"}</h2>
    </div>
  );
}

export default App
```

---

## Bug in Original Code ⚠️

The original code provided had a bug in the cleanup:

```js
// ❌ WRONG — accidentally adds listener instead of removing
return () => {
  documentRef.current?.removeEventListener("mouseenter", onMouseEnter);
  documentRef.current?.addEventListener("mouseleave", onMouseLeave); // bug!
};

// ✅ CORRECT
return () => {
  documentRef.current?.removeEventListener("mouseenter", onMouseEnter);
  documentRef.current?.removeEventListener("mouseleave", onMouseLeave);
};
```

---

## My Mistakes & Fixes

| Mistake | Fix |
|--------|-----|
| `addEventListner` (typo) | `addEventListener` |
| `'mouseEnter'` (wrong case) | `'mouseenter'` |
| Used `??` for null guard | Use `&&` or optional chaining `?.` |
| Missing `removeEventListener` in cleanup | Always remove what you add |

---

## My Doubts — Answered

### ❓ Why do we need a ref? Why not pass the DOM element directly?

The hook has no JSX of its own. The parent component owns the DOM element.  
We pass a `ref` so the hook can reach `ref.current` to attach event listeners.

### ❓ What if useEffect runs before the ref is attached?

React **guarantees** `useEffect` runs *after* the DOM is painted and refs are attached.  
So `ref.current` is never null inside `useEffect` setup (in normal flow).  
We still use `?.` in cleanup because by then the DOM may have been removed.

### ❓ Why does App re-render every time I hover?

`useHover` uses `useState` internally. When `setHover` is called, React re-renders  
the component that *called* the hook — which is `App`.  
React doesn't distinguish between hook state and component state. The hook is just  
a function running inside `App`. `App` owns that state.

### ❓ What if I trigger hover a million times?

React batches rapid state updates. Also, `setHover(true)` called repeatedly when  
already `true` won't cause extra re-renders — React bails out if the state value  
hasn't changed (same reference/value).

---

## Key Takeaways

- `useEffect` always runs **after** the DOM is ready → refs are safe to use inside it
- Always **remove** event listeners in cleanup to avoid memory leaks
- Optional chaining `?.` is your safety net for null refs during cleanup
- Custom hooks re-render the **calling component** when their internal state changes
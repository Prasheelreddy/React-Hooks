# useUnmount Custom Hook — Study Notes

## What We Built
A custom hook `useUnmount(callback)` that fires a callback **only when a component unmounts** — like `componentWillUnmount` in class components.

---

## Background: useEffect Cleanup

`useEffect` with `[]` runs once on mount. Returning a function from it creates a **cleanup** that runs on unmount:

```js
useEffect(() => {
  return () => {
    console.log("I will be invoked on unmount")
  }
}, [])
```

### Problem with multiple useEffects
When you have many `useEffect` hooks, it gets confusing which one handles unmounting.  
`useUnmount` solves this by giving a clear, dedicated hook for unmount logic.

---

## The Hook

```js
// useUnmount.js
import { useEffect, useRef } from "react"

export const useUnmount = (func) => {
  const funcRef = useRef(func)

  useEffect(() => {
    return () => {
      funcRef.current?.()
    }
  }, [])
}
```

---

## My Doubt: Why useRef? ✅

**Q: Why store `func` in a `useRef` instead of just calling `func()` directly in the cleanup?**

### The Problem: Stale Closure

`useEffect` with `[]` runs **once on mount**. The cleanup function it creates "closes over" the value of `func` at that moment — **render 1**.

If `func` changes on later renders (because it closes over changing state), the cleanup will still call the **old version** from render 1. This is called a **stale closure**.

### Example

```jsx
const ComponentA = () => {
  const [count, setCount] = useState(0)

  // Without useRef — stale closure problem
  useEffect(() => {
    return () => {
      console.log("count is", count)  // always logs 0!
    }
  }, [])
}
```

```
Render 1 → func captures count = 0
Render 2 → func captures count = 1
Render 3 → func captures count = 2

useEffect cleanup captured func on Render 1
→ On unmount: logs "count is 0"  ← WRONG
```

### Solution: useRef

`useRef` returns the **same object** across renders. Updating `.current` every render keeps it fresh.

```
Every render → funcRef.current = func   ← always latest
useEffect runs ONCE (on mount)
cleanup captures → funcRef (the ref object, not the value)
On unmount → funcRef.current?.()        ← reads LATEST func
```

```jsx
const funcRef = useRef(func)
// funcRef is same object every render
// funcRef.current always points to latest func

useEffect(() => {
  return () => {
    funcRef.current?.()   // always calls latest version
  }
}, [])
```

---

## My Doubt: How Does React Know First Render Per Component? ✅

**Q: If both ComponentA and ComponentB call `useUnmount`, how does React know it's the first render for each?**

**A:** Each component instance has its **own independent copy** of every hook.

```
ComponentA instance              ComponentB instance
─────────────────────────        ─────────────────────────
own funcRef (useRef)             own funcRef (useRef)
own useEffect lifecycle          own useEffect lifecycle
mounts → effect runs once        mounts → effect runs once
unmounts → cleanup fires         unmounts → cleanup fires
```

React tracks each component instance separately in the **fiber tree**.  
Hooks are tied to the **instance**, not the function definition.

So when `ComponentA` unmounts, only its cleanup fires. `ComponentB` is unaffected.

---

## Test Case

```jsx
import { useState } from "react"
import { useUnmount } from "./useUnmount"

const ComponentA = () => {
  useUnmount(() => {
    console.log("unmounting ComponentA")
  })
  return <h1>Component A</h1>
}

const ComponentB = () => {
  useUnmount(() => {
    console.log("unmounting ComponentB")
  })
  return <h1>Component B</h1>
}

export default function App() {
  const [count, setCount] = useState(0)

  useUnmount(() => {
    console.log("unmounting App")
  })

  return (
    <div>
      {count % 2 === 0 ? <ComponentA /> : <ComponentB />}
      <button onClick={() => setCount((prev) => prev + 1)}>
        Click me
      </button>
    </div>
  )
}
```

### What happens on each click:
```
count = 0 → ComponentA mounts
Click     → count = 1 → ComponentA unmounts → logs "unmounting ComponentA"
                       → ComponentB mounts
Click     → count = 2 → ComponentB unmounts → logs "unmounting ComponentB"
                       → ComponentA mounts
```

> ⚠️ In **Strict Mode / Dev Mode**, React intentionally mounts and unmounts components twice to detect side effects. So you'll see cleanup logs on mount too — this is expected behavior, not a bug.

---

## Flow Diagram

```
Component mounts
      ↓
useUnmount(func) called
      ↓
funcRef = useRef(func)        ← ref created, funcRef.current = func
      ↓
useEffect runs ([] = once)
      ↓
cleanup function registered   ← captures funcRef (not func directly)
      ↓
─────────────────────────────────────────────
On every re-render:
funcRef.current = func        ← always updated to latest func
─────────────────────────────────────────────
      ↓
Component unmounts
      ↓
cleanup fires
      ↓
funcRef.current?.()           ← calls latest version of func ✅
```

---

## Key Takeaways

| Concept | What I Learned |
|---|---|
| `useEffect` cleanup | Return a function from `useEffect` to run on unmount |
| Stale closure | `useEffect []` captures values from render 1 only |
| `useRef` fix | Ref is same object every render; `.current` always fresh |
| Hook instances | Each component instance has its own independent hooks |
| Strict Mode | Cleanup fires on mount too in dev — expected behavior |
| Internet comments | Always reason through suggestions yourself |

---

## Things to Explore Next
- [ ] Build `useMount` hook — runs callback only on mount
- [ ] Build `useUpdateEffect` — runs only on updates, skips first render
- [ ] Understand React fiber tree deeper
- [ ] Explore how React batches state updates
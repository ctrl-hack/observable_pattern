import { useEffect, useState } from 'react'
import { toast, ToastContainer } from 'react-toastify'
import {Button, Switch, FormControlLabel}  from "@mui/material";

import observable  from "./Observable.ts";
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const logger = (data: unknown) => {
    console.log("Logger received:", data);
  }
  const toaster = (data: unknown) => {
      toast.success(`Toaster received: ${data}`, { position: 'bottom-right', closeButton: false, autoClose: 2000 });
  }


    const handleClick = () => {
    observable.notify("button clicked!");
  }

  const handleToggle = () => {
        observable.notify("toggledd!");
  }

  useEffect(() => {
      observable.subscribe(toaster);
      observable.subscribe(logger);
      return () => {
            observable.unsubscribe(toaster);
            observable.unsubscribe(logger);
      }
  }, [])

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
          <Button onClick={handleClick}>Observe me</Button>
          <FormControlLabel control={<Switch onChange={handleToggle}/>} label={'Toggle me'}  />
            <ToastContainer />
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App

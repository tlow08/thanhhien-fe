import React from "react";
import { Button } from '@mui/material'
import './App.css'
import AppRouter from "./routes/AppRouter";

function App() {
  const routers = AppRouter();
  return (
    <>
      {routers.routes}
    </>
  )
}

export default App

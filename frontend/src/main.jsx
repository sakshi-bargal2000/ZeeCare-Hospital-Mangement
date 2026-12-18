import React from 'react';
import { createContext, StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
//import './index.css'
import App from './App.jsx'

export const Context = createContext({isAuthenticated:false});
const AppWraper = ()=>{
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [ user, setUser] = useState({});

  return (
    <Context.Provider 
    value={{isAuthenticated, setIsAuthenticated,user, setUser}}>
      <App/>
    </Context.Provider>
  )
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AppWraper />
  </React.StrictMode>,
)

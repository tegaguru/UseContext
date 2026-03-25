import { useState, createContext } from 'react'
import './App.css'
import ComponentA from './ComponentA.jsx'

export const UserContext = createContext();

function App() {
  
  const [user, setUser] = useState("Tegaguru")

  return (
    <>
      <UserContext.Provider value={user}>
        <ComponentA/>
      </UserContext.Provider>
        
      
    </>
  
);
}

export default App

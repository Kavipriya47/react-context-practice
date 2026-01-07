import React, { useState } from 'react'
import { createContext } from 'react'

// Create a context object for Authentication
// this will store and share login data globally
export const AuthContext = createContext();


function AuthProvider({children}) {


    // create a state to store logged in information
    const [user,setUser]=useState(null);
    const login=(name) => {
        setUser(name);
    }


    // function to  logout the user
    const logout =() => {
        setUser(null);
    }


  return (
    <AuthContext.Provider value={{user, login , logout}}>
      {children}    
       {/* All Children component can access  */}
    </AuthContext.Provider>
  )
}


export default AuthProvider
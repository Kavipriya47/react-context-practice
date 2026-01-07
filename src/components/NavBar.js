import React, { useContext } from 'react'
import { AuthContext } from '../context/AuthContext';

const NavBar = () => {

    const {user,login,logout} = useContext(AuthContext);
    
  return (
    <div>
        {user ? (
            <div>
                <span>Welcome {user} </span>
                <button onClick={logout}>Logout</button>
            </div>
        ) : (
            <button onClick={()=>login("Kavi")}> Login</button>
        )}
    </div>
  )
}

export default NavBar
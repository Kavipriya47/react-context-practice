import React, { createContext, useState } from 'react'

// create context
export const ThemeContext = createContext();

function ThemeProvider({children}) {

    const[theme,setTheme]=useState("light");

    // function to change the theme
    //  if current theme is light , change to dark or viceversa

    const toggleTheme = () => {
        setTheme(theme === "light" ? "dark" : "light");
    }

  return (
    <ThemeContext.Provider value={{theme, toggleTheme}}>
      {children}
    </ThemeContext.Provider>
  )
}

export default ThemeProvider
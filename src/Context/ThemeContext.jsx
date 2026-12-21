import { createContext, useState } from "react";
export  const ThemeContext = createContext()

const ThemeProvider = ({children}) => {


    const theme = useState("dark")
  return (
    <ThemeContext value={{theme}}>
        {children}
        
    </ThemeContext>
  )
}

export default ThemeProvider



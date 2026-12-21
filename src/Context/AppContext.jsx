import {createContext} from "react";

export  const AppContext =   createContext()


const AppContextProvider = ({children}) => {
  return (
    <AppContext value={{title:"Answer every customer from one calm inbox"}}>
        {children}
    </AppContext>
  )
}

export default AppContextProvider
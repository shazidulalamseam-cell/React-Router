import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AppContextProvider from './Context/AppContext.jsx'
import ThemeProvider from './Context/ThemeContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <ThemeProvider>
     <AppContextProvider>
      <App/>
    </AppContextProvider>
   </ThemeProvider>
  </StrictMode>,
)

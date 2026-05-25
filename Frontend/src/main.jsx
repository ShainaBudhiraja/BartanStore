import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { PrimeReactProvider } from "primereact/api"
import { BrowserRouter } from 'react-router-dom'
import 'primereact/resources/themes/lara-light-cyan/theme.css'
import 'primeicons/primeicons.css';
import 'primereact/resources/primereact.min.css';
import { MyProvider } from './Components/Context/MyContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PrimeReactProvider value={{ ripple: true }}>
      <BrowserRouter>
      <MyProvider>
        <App />
        </MyProvider>
      </BrowserRouter>
    </PrimeReactProvider>
  </StrictMode>,
)

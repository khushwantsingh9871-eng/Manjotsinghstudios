import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import UserProvider from './context/UserProvider.jsx'
import "@fortawesome/fontawesome-free/css/all.min.css";
import {PortfolioProvider} from './context/PortfolioContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PortfolioProvider>
      <UserProvider>
          <App />
      </UserProvider>
      </PortfolioProvider>
  </StrictMode>,
)

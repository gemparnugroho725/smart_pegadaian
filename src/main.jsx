import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

import App from './App.jsx'
import './styles/global.css'
import { AuthProvider } from './components/AuthContext';
import { Web3Provider } from './contexts/Web3Context';
import { NotificationProvider } from './contexts/NotificationContext';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <Web3Provider>
          <NotificationProvider>
            <App />
          </NotificationProvider>
        </Web3Provider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>,
)

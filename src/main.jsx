import React from 'react'
import ReactDOM from 'react-dom/client'
import '@/lib/amplify'
import 'aws-amplify/auth/enable-oauth-listener'
import App from '@/App.jsx'
import '@/index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <App />
)

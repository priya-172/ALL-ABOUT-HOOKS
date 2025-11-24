import React from 'react'
import ReactDOM from 'react-dom/client'
import APP from '../UseState/usestate.jsx'
import APP2 from '../UseState/usestate-2.jsx'   
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <APP />
    <APP2 />
  </React.StrictMode>,
)

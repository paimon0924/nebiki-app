import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './styles.css'

// このファイルは「アプリを画面に映す最初のスイッチ」です。
// index.html の <div id="root"> を探し出し、その中に App（アプリ本体）を描画します。
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

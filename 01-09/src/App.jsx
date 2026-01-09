import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'
import Receptek from './recept/receptek.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ padding: '20px' }}>
        <h1>Üdvözlő szöveg</h1>

        <p>
          <Link to="/receptek" style={{ cursor: 'pointer', color: 'blue', textDecoration: 'underline' }}>
            Receptek megtekintése
          </Link>
        </p>

        <h2> A kereses CTRL + F-el működik</h2>

        <Routes>
          <Route path="/receptek" element={<Receptek />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom'
import PokemonWithTransition from './PokemonWithTransition'
import PokemonWithoutTransition from './PokemonWithoutTransition'
import './App.css'

const Navigation = () => {
  const location = useLocation()

  const linkStyle = (path) => ({
    padding: '10px 20px',
    margin: '0 10px',
    background: location.pathname === path ? '#646cff' : '#2a2a2a',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '8px',
    display: 'inline-block',
    transition: 'background 0.3s'
  })

  return (
    <nav style={{
      background: '#1a1a1a',
      padding: '20px',
      borderRadius: '12px',
      marginBottom: '30px'
    }}>
      <Link to="/" style={linkStyle('/')}>
        Con useTransition
      </Link>
      <Link to="/sin-transition" style={linkStyle('/sin-transition')}>
        Sin useTransition
      </Link>
    </nav>
  )
}

const App = () => {
  return (
    <BrowserRouter>
      <div style={{
        padding: '40px',
        maxWidth: '700px',
        margin: '0 auto',
        textAlign: 'center'
      }}>
        <h1>Pokedex React 19</h1>
        <p>Compara el comportamiento con y sin useTransition</p>

        <Navigation />

        <div style={{
          background: '#242424',
          padding: '30px',
          borderRadius: '12px'
        }}>
          <Routes>
            <Route path="/" element={<PokemonWithTransition />} />
            <Route path="/sin-transition" element={<PokemonWithoutTransition />} />
          </Routes>
        </div>

        <div style={{
          marginTop: '30px',
          padding: '20px',
          background: '#1a3a1a',
          borderRadius: '8px',
          textAlign: 'left'
        }}>
          <h4>Experimento:</h4>
          <ol style={{ lineHeight: '1.8' }}>
            <li>Haz clic rápido en "Siguiente" varias veces en ambas páginas</li>
            <li>Notarás que con useTransition los botones se sienten más responsivos</li>
          </ol>

          <h4 style={{ marginTop: '20px' }}>Qué hay aquí:</h4>
          <ul style={{ lineHeight: '1.8' }}>
            <li>Hook "use" para leer promesas de la API</li>
            <li>useTransition para mantener la UI responsiva</li>
            <li>Suspense maneja los estados de carga</li>
          </ul>
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App

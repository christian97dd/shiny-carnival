import { useState, Suspense } from 'react'
import PokemonCard from './components/PokemonCard'
import { fetchPokemon } from './api/pokemon'

const PokemonWithoutTransition = () => {
  const [pokemonId, setPokemonId] = useState(1)
  const [pokemonPromise, setPokemonPromise] = useState(fetchPokemon(1))

  const changePokemon = (newId) => {
    setPokemonId(newId)
    setPokemonPromise(fetchPokemon(newId))
  }

  return (
    <div>
      <div style={{
        background: '#4d1a1a',
        padding: '15px',
        borderRadius: '8px',
        marginBottom: '20px',
        borderLeft: '4px solid #ef4444'
      }}>
        <h3 style={{ margin: '0 0 10px 0' }}>Sin useTransition</h3>
        <p style={{ margin: 0, fontSize: '14px' }}>
          Puede sentirse menos responsivo durante la carga
        </p>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <button onClick={() => changePokemon(pokemonId - 1)} disabled={pokemonId <= 1}>
          ← Anterior
        </button>
        <span style={{ margin: '0 20px' }}>Pokemon #{pokemonId}</span>
        <button onClick={() => changePokemon(pokemonId + 1)}>
          Siguiente →
        </button>
      </div>

      <Suspense fallback={<p>Cargando Pokemon...</p>}>
        <PokemonCard pokemonPromise={pokemonPromise} />
      </Suspense>
    </div>
  )
}

export default PokemonWithoutTransition

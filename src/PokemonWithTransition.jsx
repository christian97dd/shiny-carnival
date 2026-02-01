import { useState, useTransition, Suspense } from 'react'
import PokemonCard from './components/PokemonCard'
import { fetchPokemon } from './api/pokemon'

const PokemonWithTransition = () => {
  const [pokemonId, setPokemonId] = useState(1)
  const [pokemonPromise, setPokemonPromise] = useState(fetchPokemon(1))
  const [isPending, startTransition] = useTransition()

  const changePokemon = (newId) => {
    startTransition(() => {
      setPokemonId(newId)
      setPokemonPromise(fetchPokemon(newId))
    })
  }

  return (
    <div>
      <div style={{
        background: '#1a4d1a',
        padding: '15px',
        borderRadius: '8px',
        marginBottom: '20px',
        borderLeft: '4px solid #4ade80'
      }}>
        <h3 style={{ margin: '0 0 10px 0' }}>Con useTransition</h3>
        <p style={{ margin: 0, fontSize: '14px' }}>
          Los botones siguen funcionando mientras carga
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

      {isPending && <p style={{ color: '#ffa500' }}>Cargando...</p>}

      <Suspense fallback={<p>Cargando Pokemon...</p>}>
        <div style={{ opacity: isPending ? 0.5 : 1 }}>
          <PokemonCard pokemonPromise={pokemonPromise} />
        </div>
      </Suspense>
    </div>
  )
}

export default PokemonWithTransition

import { use } from 'react'

const PokemonCard = ({ pokemonPromise }) => {
  const pokemon = use(pokemonPromise)

  return (
    <div style={{
      padding: '20px',
      background: '#2a2a2a',
      borderRadius: '12px',
      textAlign: 'center'
    }}>
      <h2 style={{ textTransform: 'capitalize' }}>{pokemon.name}</h2>
      <img
        src={pokemon.sprites.front_default}
        alt={pokemon.name}
        style={{ width: '150px', height: '150px' }}
      />
      <p>Altura: {pokemon.height} | Peso: {pokemon.weight}</p>
      <div>
        <strong>Tipos:</strong>{' '}
        {pokemon.types.map(t => t.type.name).join(', ')}
      </div>
    </div>
  )
}

export default PokemonCard

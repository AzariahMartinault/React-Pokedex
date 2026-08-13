import { useEffect, useState } from 'react'
import { getPokemonList } from './api/pokeapi.js'
import PokemonCard from './components/PokemonCard.jsx'

function App() {
  const [pokemons, setPokemons] = useState([])

  useEffect(() => {
    async function fetchData() {
      const result = await getPokemonList(100)
      setPokemons(result)
    }

    fetchData()
  }, [])

  return (
    <div className="App">
      <h1>Pokedex</h1>
      <div className="pokemon-list">
        {pokemons.map((pokemon) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} />
        ))}
      </div>
    </div>
  )
}

export default App

/*
useEffect : atao ao anatiny izay zavatra tokony éxécuter rehefa mi-charger ilay page 
fetch : maka data avy any amin'ny api
De fetch dia mamerina objet response donc mila ovaina json ilay result 

async : il dit que la fonction est asynchrone et qu'elle va retourner une promesse
await : il dit que la fonction va attendre la réponse de fetch avant de continuer l'exécution du code

.map : il dit que pour chaque élément du tableau pokemons, on va exécuter la fonction
qui est passée en paramètre et retourner un nouveau tableau avec les résultats de cette fonction.
ex: [1, 2, 3].map(element => element * 2) => [2, 4, 6]
Cette exemple dit que pour chaque élément du tableau , on va multiplier cet élément par 2 
et retourner un nouveau tableau avec les résultats de cette multiplication.
*/
const BASE_URL = 'https://pokeapi.co/api/v2'

export const getPokemonList = async (limit = 100) => {
  const response = await fetch(`${BASE_URL}/pokemon?limit=${limit}`)
  const data = await response.json()
  const pokemons = await Promise.all(
    data.results.map(async (pokemon) => {
      const res = await fetch(pokemon.url)
      const details = await res.json()

      return {
        id: details.id,
        name: details.name,
        image: details.sprites.front_default
      }
    })
  )

  return pokemons
}
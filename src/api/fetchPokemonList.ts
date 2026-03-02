export async function fetchPokemonList(offset: number) {
  const response = await fetch(
    `https://pokeapi.co/api/v2/pokemon?limit=20&offset=${offset}`,
  ).then((response) => response.json());

  return response;
}

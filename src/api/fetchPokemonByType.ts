// use this?
export async function fetchPokemonByType(selectedType: string) {
  const response = await fetch(
    `https://pokeapi.co/api/v2/type/${selectedType}`,
  ).then((response) => response.json());

  return response;
}

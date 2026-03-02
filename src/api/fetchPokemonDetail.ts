export async function fetchPokemonDetails(name: string) {
  const response = await fetch(
    `https://pokeapi.co/api/v2/pokemon/${name}`,
  ).then((res) => res.json());

  return response;
}

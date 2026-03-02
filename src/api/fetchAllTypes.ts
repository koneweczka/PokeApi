export async function fetchAllTypes() {
  const response = await fetch(`https://pokeapi.co/api/v2/type`).then(
    (response) => response.json(),
  );

  return response;
}

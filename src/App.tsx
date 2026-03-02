import { useState } from "react";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { Box, Chip, Container, Grid, Typography } from "@mui/material";
import { fetchAllTypes } from "./api/fetchAllTypes";
import { fetchPokemonList } from "./api/fetchPokemonList";
import { PokemonCard } from "./components/PokemonCard";
import type { Pokemon, PokemonType } from "./utils/types";
import "./App.css";

function App() {
  const { isPending, error, data } = useInfiniteQuery({
    queryKey: ["pokemonData"],
    queryFn: ({ pageParam = 0 }) => fetchPokemonList(pageParam),
    initialPageParam: 0,
    getNextPageParam: (lastPage, pages) =>
      lastPage.next ? pages.length * 20 : undefined,
  });

  const { data: typesData, isLoading: isTypesLoading } = useQuery({
    queryKey: ["pokemonTypes"],
    queryFn: fetchAllTypes,
  });

  const pokemonsList = data?.pages.flatMap((page) => page.results) ?? [];
  const pokemonTypes = typesData?.results ?? [];

  const [selectedType, setSelectedType] = useState<string | null>(null);

  if (isPending) return "Loading...";

  if (error) return "An error has occurred: " + error.message;

  return (
    <Container>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 1,
          marginBottom: 2,
        }}
      >
        <img
          src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png"
          alt="pokeball"
        />
        <Typography variant="h5">Pokemon Explorer</Typography>
      </Box>
      <Box sx={{ marginBottom: 2 }}>
        {!isTypesLoading &&
          pokemonTypes
            .filter((type: PokemonType) => type.name)
            .map((type: PokemonType) => (
              <Chip
                key={type.name}
                label={type.name}
                sx={{ backgroundColor: "green", m: 1 }}
                onClick={() => {
                  setSelectedType((prev) =>
                    prev === type.name ? null : type.name,
                  );
                }}
              />
            ))}
      </Box>
      <Grid container spacing={2}>
        {pokemonsList.map((pokemon: Pokemon) => (
          <Grid key={pokemon.name} size={4}>
            <PokemonCard pokemon={pokemon} selectedType={selectedType} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

export default App;

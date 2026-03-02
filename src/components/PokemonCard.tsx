import { useQuery } from "@tanstack/react-query";
import { Box, Card, CardContent, Chip, Typography } from "@mui/material";
import { fetchPokemonDetails } from "../api/fetchPokemonDetail";
import type { Pokemon } from "../utils/types";

export function PokemonCard({
  pokemon,
  selectedType,
}: {
  pokemon: Pokemon;
  selectedType: string | null;
}) {
  const { data, isLoading } = useQuery({
    queryKey: ["pokemonDetails", pokemon.name],
    queryFn: () => fetchPokemonDetails(pokemon.name),
  });

  if (isLoading) return <div>Loading...</div>;

  if (!data) return null;

  if (
    selectedType &&
    !data.types.some((type: any) => type.type.name === selectedType)
  ) {
    return null;
  }

  return (
    <Card
      sx={{
        backgroundColor: "teal",
        borderRadius: 3,
        textAlign: "center",
      }}
    >
      <CardContent>
        <img src={data.sprites.front_default} alt={data.name} />
        <Typography sx={{ textTransform: "capitalize" }} variant="h6">
          {data.name}
        </Typography>

        <Typography variant="caption">#{data.id}</Typography>

        <Box>
          {data.types.map((types: any) => (
            <Chip
              sx={{
                backgroundColor: "cyan",
                textTransform: "capitalize",
                marginRight: 1,
              }}
              key={types.type.name}
              label={types.type.name}
            />
          ))}
        </Box>
      </CardContent>
    </Card>
  );
}

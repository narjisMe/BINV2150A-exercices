import { Card, CardMedia, CardContent, CardActions, Typography, Button, Rating, Chip, Stack } from "@mui/material";
import type { Recipe } from "../models/recipe";
import { categories } from "../data/categories";

interface RecipeCardProps {
  recipe: Recipe;
}

function RecipeCard({ recipe }: RecipeCardProps) {
  const category = categories.find((c) => c.id === recipe.categoryId);

  return (
    <Card>
      <CardMedia component="img" height="200" image={recipe.imageUrl} alt={recipe.title} />
      <CardContent>
        <Typography variant="h5" component="h2">{recipe.title}</Typography>
        <Chip label={category?.name ?? "Sans catégorie"} color="primary" size="small" sx={{ my: 1 }} />
        <Typography>{recipe.description}</Typography>
        <Typography>Durée : {recipe.prepTime + recipe.cookTime} min</Typography>
        <Rating value={recipe.difficulty} readOnly />
        <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
          {recipe.tags.map((tag) => (
            <Chip key={tag} label={tag} variant="outlined" size="small" />
          ))}
        </Stack>
      </CardContent>
      <CardActions>
        <Button size="small">Voir la recette</Button>
      </CardActions>
    </Card>
  );
}

export default RecipeCard;
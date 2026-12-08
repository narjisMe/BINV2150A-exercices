import RecipeCard from "./RecipeCard";
import {Stack, Grid, Typography} from "@mui/material";
import { recipes } from "../data/recipes";

function RecipeList() {
  if(recipes.length === 0){
    return <Typography>Aucune recette pour le moment.</Typography>;
  }
  return (
      <Grid container spacing={3}>
       {recipes.map((recipe)=> (
          <Grid key={recipe.id} size={{ xs: 12, sm: 6, md: 4 }}>
            <RecipeCard recipe={recipe} />
          </Grid>
       ))}
      </Grid>
  );
}

export default RecipeList;

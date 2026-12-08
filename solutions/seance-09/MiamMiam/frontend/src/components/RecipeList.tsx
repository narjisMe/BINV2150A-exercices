import RecipeCard from "./RecipeCard";
import {Stack, Grid} from "@mui/material";

function RecipeList() {
  return (
    <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
      <Grid>
        <RecipeCard
        title="Pancakes moelleux"
        imageUrl="https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=800"
        description="Des pancakes épais et aérés pour un brunch réussi."
        duration={25}
        difficulty={1}
        category="Petit-Dej"
        />
      </Grid>
      
      <Grid>
        <RecipeCard
        title="Spaghetti carbonara"
        imageUrl="https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800"
        description="La vraie carbonara : guanciale, pecorino, oeufs et poivre. Pas de crème !"
        duration={25}
        difficulty={2}
        category="Plat"
        />
      </Grid>
      
      <Grid>
        <RecipeCard
        title="Soupe de potiron"
        imageUrl="https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?w=800"
        description="Un velouté d'automne tout doux, parfait avec des croûtons."
        duration={45}
        difficulty={1}
        category="Plat"
        />
      </Grid>
      
    </Stack>
  );
}

export default RecipeList;

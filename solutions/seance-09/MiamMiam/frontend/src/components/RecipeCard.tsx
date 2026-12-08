import {Card, CardMedia, CardContent,CardActions,Typography,Button, Chip, Rating} from "@mui/material";

interface RecipeCardProps {
  title: string;
  imageUrl: string;
  duration: number;
  difficulty: number;
  description?: string;
  category: string;
}

function RecipeCard({ title, imageUrl, duration, difficulty, description, category}: RecipeCardProps) {
  return (
    <Card>
      <CardMedia component="img" height="200" image={imageUrl} alt={title}/>
      <CardContent>
        <Typography variant="h5" component="h2">
          {title}
        </Typography>
        <Chip label={category} color="primary" size="small" sx={{my: 1}}/>
        {description && <Typography>{description}</Typography>}
        <Typography>Durée : {duration} min</Typography>
        <Typography component="legend">Difficulté</Typography>
        <Rating value={difficulty} max={5} readOnly/>
      </CardContent>

      <CardActions>
        <Button size="small">Voir la recette</Button>
      </CardActions>
    </Card>
  );
}

export default RecipeCard;

import PageLayout from "./components/PageLayout";
import RecipeList from "./components/RecipeList";
import miammiamImage from "./assets/miammiam.png";
import { createTheme, ThemeProvider, CssBaseline } from "@mui/material";
import RecipeDetail from "./components/RecipeDetail";
import { recipes } from "./data/recipes";

const theme = createTheme({
  palette: {
    primary: {
      main: "#e65100",
    },
  },
})

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline/>
      <PageLayout title="MiamMiam" imageUrl={miammiamImage}>
        <RecipeList />
        <RecipeDetail recipe={recipes[0]} />
      </PageLayout>
    </ThemeProvider>
  );
}

export default App;

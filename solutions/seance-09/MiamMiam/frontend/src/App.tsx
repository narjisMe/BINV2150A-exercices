import PageLayout from "./components/PageLayout";
import RecipeList from "./components/RecipeList";
import miammiamImage from "./assets/miammiam.png";
import { createTheme, ThemeProvider, CssBaseline } from "@mui/material";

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
      </PageLayout>
    </ThemeProvider>
  );
}

export default App;

import Header from "./components/Header";
import RecipeSummary from "./components/RecipeSummary";
import Ingredients from "./components/Ingredients";
import Preparation from "./components/Preparation";
import ChefTip from "./components/ChefTip";
import Nutrition from "./components/Nutrition";
import FAQ from "./components/FAQ";
import RecipeDates from "./components/RecipeDates";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Header />
      <div className="layout">
        <article className="recipe">
          <RecipeSummary />
          <Ingredients />
          <Preparation />
          <ChefTip />
          <Nutrition />
          <FAQ />
          <RecipeDates />
        </article>
        <Sidebar />
      </div>
      <Footer />
    </>
  );
}

export default App;

import Dish from "./components/Dish";
import MenuSection from "./components/MenuSection";
import Formula from "./components/Formula";
import InfoBox from "./components/InfoBox";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="page">
      <header className="site-header">
        <h1>Le Comptoir MiamMiam</h1>
        <p className="tagline">Cuisine maison, produits de saison</p>
        <p className="address">Rue de l'Exemple 12, 1000 Bruxelles</p>
      </header>
      <main>
        <InfoBox title="Fait maison" kind="info">
          <p>Tous nos plats sont préparés sur place, chaque jour, avec des produits de producteurs locaux.</p>
        </InfoBox>

        <MenuSection title="Formules du midi" subtitle="Du lundi au vendredi, de 12h à 14h">
          <div className="formulas">
            <Formula name="Formule Express" price="14.50 €">
              <li>Plat du jour</li>
              <li>Café ou thé</li>
            </Formula>
            <Formula name="Formule Complète" price="19.90 €" ribbon="Le plus choisi">
              <li>Entrée du jour</li>
              <li>Plat du jour</li>
              <li>Dessert du jour</li>
            </Formula>
          </div>
        </MenuSection>

        <MenuSection title="Entrées">
          <Dish name="Velouté de potimarron" price="7.50 €" description="Crème de potimarron, graines de courge torréfiées et huile de noisette." veggie />
          <Dish name="Tartare de saumon" price="9.90 €" description="Saumon frais, avocat, citron vert et coriandre." isNew />
          <Dish name="Planche du Comptoir" price="16.00 €" note="Pour 2 personnes" />
        </MenuSection>

        <MenuSection title="Plats" subtitle="Servis avec une garniture au choix">
          <Dish name="Pâtes Carbonara" price="13.50 €" description="La vraie recette romaine : guanciale, pecorino, jaune d'oeuf et poivre noir." />
          <Dish name="Curry de légumes" price="14.00 €" description="Légumes de saison, lait de coco, riz basmati." veggie spicy />
          <Dish name="Burger du chef" price="15.50 €" description="Boeuf de race locale, cheddar affiné, oignons confits, frites maison." note="Prix spécial cette semaine" oldPrice="18.00 €" />
          <Dish name="Dos de cabillaud" price="19.00 €" description="Cabillaud rôti, purée de céleri et beurre blanc." isNew />
        </MenuSection>

        <MenuSection title="Desserts">
          <Dish name="Mousse au chocolat" price="6.50 €" description="Chocolat noir 70 %, fleur de sel." veggie />
          <Dish name="Tarte Tatin" price="7.00 €" description="Pommes caramélisées, crème fraîche épaisse." veggie />
          <Dish name="Café gourmand" price="8.50 €" description="Un café accompagné de trois mini-desserts du jour." veggie isNew />
        </MenuSection>

        <InfoBox title="Allergènes" kind="warning">
          <p>La liste des allergènes de chaque plat est disponible sur demande. Signalez toute allergie à notre équipe avant de commander.</p>
        </InfoBox>
      </main>
      <Footer />
    </div>
  );
}

export default App;

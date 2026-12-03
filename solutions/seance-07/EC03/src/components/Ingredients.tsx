function Ingredients(){
    return (
        <section>
        <h3>Ingrédients</h3>
        <p style={{ color: "#777", fontSize: "0.9rem" }}>Pour 6 personnes</p>
        <ul className="ingredients">
          <li><strong>1,2 kg</strong> de boeuf à braiser (paleron, macreuse)</li>
          <li><strong>75 cl</strong> de vin rouge de Bourgogne</li>
          <li><strong>3</strong> carottes</li>
          <li><strong>2</strong> oignons</li>
          <li><strong>150 g</strong> de lardons</li>
          <li><strong>250 g</strong> de champignons de Paris</li>
          <li><strong>2 c. à soupe</strong> de farine</li>
          <li>Sel, poivre, <em>bouquet garni</em></li>
        </ul>
        </section>
    );
}

export default Ingredients;
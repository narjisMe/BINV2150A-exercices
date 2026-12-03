function Nutrition() {
    return (
      <section>
        <h3>Valeurs nutritionnelles</h3>
        <table>
          <thead>
            <tr>
              <th>Par portion</th>
              <th>Quantité</th>
              <th><abbr title="Apports journaliers recommandés">AJR</abbr></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Énergie</td>
              <td>520 kcal</td>
              <td>26 %</td>
            </tr>
            <tr>
              <td>Protéines</td>
              <td>45 g</td>
              <td>90 %</td>
            </tr>
            <tr>
              <td>Lipides</td>
              <td>28 g</td>
              <td>40 %</td>
            </tr>
            <tr>
              <td>Glucides</td>
              <td>12 g</td>
              <td>5 %</td>
            </tr>
          </tbody>
        </table>
      </section>
    );
  }
  
  export default Nutrition;
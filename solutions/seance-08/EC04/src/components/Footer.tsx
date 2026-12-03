import OpeningRow from "./OpeningRow";

function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <h2>Horaires</h2>
        <ul className="opening-hours">
          <OpeningRow day="Lundi" hours="Fermé" closed />
          <OpeningRow day="Mardi au vendredi" hours="12h – 14h, 19h – 22h" />
          <OpeningRow day="Samedi" hours="19h – 23h" />
          <OpeningRow day="Dimanche" hours="12h – 15h" />
        </ul>
      </div>
      <div className="contact">
        <h2>Réservations</h2>
        <p>Par téléphone ou sur place</p>
        <p>Groupes à partir de 8 personnes : sur réservation uniquement</p>
      </div>
    </footer>
  );
}

export default Footer;

import Badge from "./Badge";

interface DishProps {
  name: string;
  price: string;
  description?: string;
  note?: string;
  oldPrice?: string;
  veggie?: boolean;
  spicy?: boolean;
  isNew?: boolean;
}

function Dish({ name, price, description, note, oldPrice, veggie, spicy, isNew }: DishProps) {
  return (
    <article className="dish">
      <div className="dish-header">
        <h3 className="dish-name">{name}</h3>
        <span className="dish-prices">
          {oldPrice && <span className="dish-old-price">{oldPrice}</span>}
          <span className="dish-price">{price}</span>
        </span>
      </div>
      {description && <p className="dish-description">{description}</p>}
      {note && <p className="dish-note">{note}</p>}
      {(veggie || spicy || isNew) && (
        <div className="badges">
          {veggie && <Badge kind="veggie" label="Végétarien" />}
          {spicy && <Badge kind="spicy" label="Épicé" />}
          {isNew && <Badge kind="new" label="Nouveau" />}
        </div>
      )}
    </article>
  );
}

export default Dish;

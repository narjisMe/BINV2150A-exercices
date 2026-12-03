import type { ReactNode } from "react";

interface FormulaProps {
  name: string;
  price: string;
  ribbon?: string;
  children: ReactNode;
}

function Formula({ name, price, ribbon, children }: FormulaProps) {
  return (
    <div className={`formula-card${ribbon ? " formula-card-highlighted" : ""}`}>
      {ribbon && <span className="formula-ribbon">{ribbon}</span>}
      <div className="formula-header">
        <h3 className="formula-name">{name}</h3>
        <span className="formula-price">{price}</span>
      </div>
      <ul>{children}</ul>
    </div>
  );
}

export default Formula;

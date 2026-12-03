interface OpeningRowProps {
  day: string;
  hours: string;
  closed?: boolean;
}

function OpeningRow({ day, hours, closed }: OpeningRowProps) {
  return (
    <li className={`opening-row${closed ? " opening-row-closed" : ""}`}>
      <span>{day}</span><span>{hours}</span>
    </li>
  );
}

export default OpeningRow;

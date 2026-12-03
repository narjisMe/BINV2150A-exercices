import type { ReactNode } from "react";

interface InfoBoxProps {
  title: string;
  kind: string;
  children: ReactNode;
}

function InfoBox({ title, kind, children }: InfoBoxProps) {
  return (
    <div className={`info-box info-box-${kind}`}>
      <p className="info-box-title">{title}</p>
      {children}
    </div>
  );
}

export default InfoBox;

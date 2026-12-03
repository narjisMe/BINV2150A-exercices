interface BadgeProps {
  kind: string;
  label: string;
}

function Badge({ kind, label }: BadgeProps) {
  return <span className={`badge badge-${kind}`}>{label}</span>;
}

export default Badge;

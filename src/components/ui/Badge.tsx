type Props = { icon?: string; label: string };
export function Badge({ icon, label }: Props) {
  return (
    <span className="inline-flex items-center gap-1 rounded-xl bg-gray-100 px-2 py-1 text-sm">
      {icon ? <span aria-hidden>{icon}</span> : null}
      <span>{label}</span>
    </span>
  );
}

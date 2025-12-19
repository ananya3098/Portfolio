type BadgeProps = {
  label: string;
};

export function Badge({ label }: BadgeProps) {
  return (
    <span className="glass inline-flex items-center rounded-full px-3 py-1 text-xs font-medium text-accent-50 shadow-glow">
      {label}
    </span>
  );
}


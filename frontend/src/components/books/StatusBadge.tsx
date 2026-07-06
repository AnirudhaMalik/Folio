interface StatusBadgeProps {
  status: "TBR" | "READING" | "COMPLETED" | "DNF";
}

export default function StatusBadge({
  status,
}: StatusBadgeProps) {
  const styles = {
    TBR: "bg-slate-100 text-slate-700",
    READING: "bg-blue-100 text-blue-700",
    COMPLETED: "bg-green-100 text-green-700",
    DNF: "bg-red-100 text-red-700",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-medium ${styles[status]}`}
    >
      {status}
    </span>
  );
}
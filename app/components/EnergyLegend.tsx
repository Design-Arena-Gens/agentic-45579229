export function EnergyLegend() {
  const levels = [0, 1, 2, 3, 4, 5] as const;
  return (
    <div className="flex items-center gap-3 text-xs text-slate-400">
      {levels.map((l) => (
        <div key={l} className="flex items-center gap-1">
          <span
            className="block h-3 w-3 rounded"
            style={{ backgroundColor: `hsl(${150 - l * 20}, 70%, ${90 - l * 10}%)` }}
            aria-hidden
          />
          <span>{l}</span>
        </div>
      ))}
      <span className="ml-2">Energy level</span>
    </div>
  );
}

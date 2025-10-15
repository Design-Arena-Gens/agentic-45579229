"use client";

import { useMemo } from 'react';
import { getWeekOfYear } from '@/app/lib/date';
import type { CalendarState } from '@/app/lib/types';

interface Props { data: CalendarState }

export function StatsChart({ data }: Props) {
  const weekly = useMemo(() => {
    const weekToValues = new Map<number, number[]>();
    for (const [, day] of Object.entries(data)) {
      const d = new Date(day.dateISO + 'T00:00:00Z');
      const w = getWeekOfYear(d);
      if (!weekToValues.has(w)) weekToValues.set(w, []);
      weekToValues.get(w)!.push(day.energy);
    }
    const rows = [...weekToValues.entries()]
      .sort((a, b) => a[0] - b[0])
      .map(([week, values]) => ({ week, avg: values.reduce((a, b) => a + b, 0) / values.length }));
    return rows.slice(-12);
  }, [data]);

  const max = 5;
  const width = 12 * 28;
  const height = 100;

  return (
    <div className="card p-4">
      <h3 className="mb-3 text-sm font-medium text-slate-300">Weekly average energy</h3>
      <svg width={width} height={height} className="w-full h-24">
        {weekly.map((r, i) => {
          const barH = (r.avg / max) * (height - 20);
          const x = i * 24 + 8;
          const y = height - barH - 16;
          return (
            <g key={r.week}>
              <rect x={x} y={y} width={16} height={barH} rx={3} fill="#10b981" />
              <text x={x + 8} y={height - 4} textAnchor="middle" fontSize="9" fill="#94a3b8">{r.week}</text>
            </g>
          );
        })}
        <line x1={0} x2={width} y1={height-16} y2={height-16} stroke="#1f2937" />
      </svg>
    </div>
  );
}

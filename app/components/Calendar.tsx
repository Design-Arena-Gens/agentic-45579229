"use client";

import { useMemo, useState } from 'react';
import { getMonthMatrix, toISODate } from '@/app/lib/date';
import type { CalendarState, CalendarDay, EnergyLevel } from '@/app/lib/types';
import { TaskList } from './TaskList';
import { useLocalStorage } from '@/app/lib/storage';

function energyColor(level: EnergyLevel) {
  const hue = 150 - level * 20; // green to gray
  const light = 90 - level * 10;
  return `hsl(${hue},70%,${light}%)`;
}

function ensureDay(state: CalendarState, iso: string): CalendarDay {
  return state[iso] ?? { dateISO: iso, energy: 3, tasks: [] };
}

export default function Calendar() {
  const today = new Date();
  const [cursor, setCursor] = useState(new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), 1)));
  const [data, setData] = useLocalStorage<CalendarState>('emc:data:v1', {});
  const [selectedISO, setSelectedISO] = useState<string>(toISODate(today));

  const [year, monthIndex0] = [cursor.getUTCFullYear(), cursor.getUTCMonth()];
  const matrix = useMemo(() => getMonthMatrix(year, monthIndex0), [year, monthIndex0]);

  function updateDay(iso: string, update: Partial<CalendarDay>) {
    setData((prev) => ({
      ...prev,
      [iso]: { ...ensureDay(prev, iso), ...update },
    }));
  }

  const selectedDay = ensureDay(data, selectedISO);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
      <div className="lg:col-span-3 space-y-3">
        <div className="flex items-center justify-between">
          <button className="btn" onClick={() => setCursor(new Date(Date.UTC(year, monthIndex0 - 1, 1)))} aria-label="Previous month">←</button>
          <div className="text-slate-200 font-medium">
            {cursor.toLocaleString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' })}
          </div>
          <button className="btn" onClick={() => setCursor(new Date(Date.UTC(year, monthIndex0 + 1, 1)))} aria-label="Next month">→</button>
        </div>
        <div className="card p-3">
          <div className="grid grid-cols-7 gap-1 text-[11px] text-slate-400 mb-1">
            {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((d) => (
              <div key={d} className="text-center py-1">{d}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {matrix.flat().map((date) => {
              const iso = toISODate(date);
              const inMonth = date.getUTCMonth() === monthIndex0;
              const day = ensureDay(data, iso);
              const isSelected = iso === selectedISO;
              return (
                <button
                  key={iso}
                  onClick={() => setSelectedISO(iso)}
                  className={`relative aspect-square rounded-md p-1 border ${isSelected ? 'border-emerald-500' : 'border-slate-800'} ${inMonth ? '' : 'opacity-50'}`}
                  style={{ backgroundColor: energyColor(day.energy) }}
                >
                  <div className="absolute right-1 top-1 text-[11px] text-slate-700">
                    {date.getUTCDate()}
                  </div>
                  <div className="absolute left-1 bottom-1 text-[10px] text-slate-700">
                    {day.tasks.filter(t=>!t.done).length}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <div className="lg:col-span-2 space-y-3">
        <div className="card p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-slate-400">Selected day</div>
              <div className="text-lg font-medium">{selectedISO}</div>
            </div>
            <div className="flex items-center gap-2">
              <label htmlFor="energy" className="text-sm">Energy:</label>
              <select
                id="energy"
                className="input w-24"
                value={selectedDay.energy}
                onChange={(e) => updateDay(selectedISO, { energy: Number(e.target.value) as EnergyLevel })}
              >
                {[0,1,2,3,4,5].map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            </div>
          </div>
          <TaskList
            dateISO={selectedISO}
            tasks={selectedDay.tasks}
            dayEnergy={selectedDay.energy}
            onChange={(tasks) => updateDay(selectedISO, { tasks })}
          />
        </div>
      </div>
    </div>
  );
}

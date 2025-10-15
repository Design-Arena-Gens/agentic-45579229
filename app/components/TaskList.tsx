"use client";

import { useId, useMemo, useState } from 'react';
import type { EnergyLevel, TaskItem } from '@/app/lib/types';

interface Props {
  dateISO: string;
  tasks: TaskItem[];
  dayEnergy: EnergyLevel;
  onChange: (tasks: TaskItem[]) => void;
}

export function TaskList({ dateISO, tasks, dayEnergy, onChange }: Props) {
  const [title, setTitle] = useState('');
  const [energyCost, setEnergyCost] = useState<EnergyLevel>(3);
  const addId = useId();

  function addTask() {
    const trimmed = title.trim();
    if (!trimmed) return;
    const newTask: TaskItem = {
      id: crypto.randomUUID(),
      title: trimmed,
      energyCost,
      done: false,
    };
    onChange([newTask, ...tasks]);
    setTitle('');
  }

  function toggle(id: string) {
    onChange(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function remove(id: string) {
    onChange(tasks.filter((t) => t.id !== id));
  }

  const summary = useMemo(() => {
    const total = tasks.length;
    const done = tasks.filter((t) => t.done).length;
    const fit = tasks.filter((t) => t.energyCost <= dayEnergy && !t.done).length;
    return { total, done, fit };
  }, [tasks, dayEnergy]);

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <input
          aria-label={`Add task for ${dateISO}`}
          className="input flex-1"
          placeholder="Add a task"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTask()}
        />
        <label htmlFor={addId} className="sr-only">Energy cost</label>
        <select
          id={addId}
          className="input w-24"
          value={energyCost}
          onChange={(e) => setEnergyCost(Number(e.target.value) as EnergyLevel)}
        >
          {[0,1,2,3,4,5].map((l) => (
            <option key={l} value={l}>{l}</option>
          ))}
        </select>
        <button className="btn" onClick={addTask}>Add</button>
      </div>
      <div className="text-xs text-slate-400">
        {summary.done}/{summary.total} done · {summary.fit} match energy
      </div>
      <ul className="space-y-2">
        {tasks.map((t) => (
          <li key={t.id} className="flex items-center justify-between gap-2 rounded-md border border-slate-800 bg-slate-900 px-3 py-2">
            <div className="flex items-center gap-3">
              <input
                aria-label={`Mark ${t.title} as ${t.done ? 'not done' : 'done'}`}
                type="checkbox"
                checked={t.done}
                onChange={() => toggle(t.id)}
              />
              <div>
                <div className={t.done ? 'line-through text-slate-500' : ''}>{t.title}</div>
                <div className="text-[11px] text-slate-400">Energy cost: {t.energyCost}</div>
              </div>
            </div>
            <button className="text-xs text-red-400 hover:text-red-300" onClick={() => remove(t.id)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

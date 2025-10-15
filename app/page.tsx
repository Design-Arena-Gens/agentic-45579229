import Calendar from './components/Calendar';
import { StatsChart } from './components/StatsChart';
import { EnergyLegend } from './components/EnergyLegend';
import { useLocalStorage } from './lib/storage';
import type { CalendarState } from './lib/types';

export default function Page() {
  return (
    <main className="space-y-6">
      <div className="flex items-center justify-between">
        <EnergyLegend />
      </div>
      {/* Client components manage state; Stats reads via storage hook proxy */}
      <HydratedStats />
      <Calendar />
    </main>
  );
}

function HydratedStats() {
  // lightweight bridge to pass data into StatsChart on client
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [data] = useLocalStorage<CalendarState>('emc:data:v1', {} as CalendarState);
  return <StatsChart data={data} />;
}

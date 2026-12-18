export type Activity = {
  id: string;
  title: string;
  date: string;
  time?: string;
  completed: boolean;
};

export type Trip = {
  id: string;
  destination: string;
  startDate: string;
  endDate: string;
  activities: Activity[];
};

export function toDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function isValidDateKey(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T12:00:00`);
  return !Number.isNaN(date.getTime()) && toDateKey(date) === value;
}

export function fromDateKey(value: string) {
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day, 12);
}

export function formatDate(value: string, options?: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat('en', options ?? { month: 'short', day: 'numeric' }).format(
    fromDateKey(value),
  );
}

export function formatDateRange(startDate: string, endDate: string) {
  const start = fromDateKey(startDate);
  const end = fromDateKey(endDate);
  const sameMonth = start.getMonth() === end.getMonth() && start.getFullYear() === end.getFullYear();
  const startLabel = new Intl.DateTimeFormat('en', {
    month: sameMonth ? undefined : 'short',
    day: 'numeric',
  }).format(start);
  const endLabel = new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(end);
  return `${startLabel} – ${endLabel}`;
}

function addDays(date: Date, amount: number) {
  const result = new Date(date);
  result.setDate(result.getDate() + amount);
  return result;
}

export function createDemoTrips(): Trip[] {
  const today = new Date();
  const kyotoStart = toDateKey(addDays(today, 48));
  const kyotoEnd = toDateKey(addDays(today, 53));
  const lisbonStart = toDateKey(addDays(today, 112));
  const lisbonEnd = toDateKey(addDays(today, 117));
  const copenhagenStart = toDateKey(addDays(today, 185));
  const copenhagenEnd = toDateKey(addDays(today, 189));

  return [
    {
      id: 'demo-kyoto',
      destination: 'Kyoto, Japan',
      startDate: kyotoStart,
      endDate: kyotoEnd,
      activities: [
        { id: 'kyoto-1', title: 'Walk through the Arashiyama bamboo grove', date: kyotoStart, time: '08:30', completed: false },
        { id: 'kyoto-2', title: 'Tea ceremony in Gion', date: toDateKey(addDays(today, 49)), time: '14:00', completed: false },
        { id: 'kyoto-3', title: 'Sunset at Fushimi Inari', date: toDateKey(addDays(today, 50)), completed: false },
      ],
    },
    {
      id: 'demo-lisbon',
      destination: 'Lisbon, Portugal',
      startDate: lisbonStart,
      endDate: lisbonEnd,
      activities: [
        { id: 'lisbon-1', title: 'Ride the yellow tram through Alfama', date: lisbonStart, time: '10:00', completed: false },
        { id: 'lisbon-2', title: 'Pastéis and coffee at Manteigaria', date: toDateKey(addDays(today, 113)), time: '09:00', completed: false },
      ],
    },
    {
      id: 'demo-copenhagen',
      destination: 'Copenhagen, Denmark',
      startDate: copenhagenStart,
      endDate: copenhagenEnd,
      activities: [],
    },
  ];
}

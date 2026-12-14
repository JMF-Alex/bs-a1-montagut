export interface ScheduleSlot {
  time: string;
  classes: Record<string, string>;
}

export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export const SCHEDULE: ScheduleSlot[] = [
  {
    time: '08:00',
    classes: { Monday: 'Yoga', Wednesday: 'Yoga', Friday: 'Swimming', Saturday: 'Athletics' },
  },
  {
    time: '10:00',
    classes: { Tuesday: 'Swimming', Thursday: 'Swimming', Saturday: 'Football' },
  },
  {
    time: '12:00',
    classes: { Monday: 'Tennis', Wednesday: 'Tennis', Friday: 'Tennis', Saturday: 'Basketball' },
  },
  {
    time: '17:00',
    classes: { Monday: 'Football', Tuesday: 'Basketball', Wednesday: 'Football', Thursday: 'Basketball', Friday: 'Athletics' },
  },
  {
    time: '19:00',
    classes: { Monday: 'Basketball', Tuesday: 'Yoga', Wednesday: 'Swimming', Thursday: 'Tennis', Friday: 'Football' },
  },
];

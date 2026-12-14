export interface Activity {
  name: string;
  icon: string;
  description: string;
  level: string;
  ages: string;
  color: string;
}

export const ACTIVITIES: Activity[] = [
  {
    name: 'Football',
    icon: '⚽',
    description: 'Team training, tactics and friendly matches on our full-size synthetic pitch.',
    level: 'All levels',
    ages: '8+',
    color: 'success',
  },
  {
    name: 'Basketball',
    icon: '🏀',
    description: 'Shooting drills, teamwork and weekly league games in our indoor court.',
    level: 'Beginner to advanced',
    ages: '10+',
    color: 'warning',
  },
  {
    name: 'Swimming',
    icon: '🏊',
    description: 'Technique classes and lane swimming in a heated 25 m pool.',
    level: 'All levels',
    ages: '4+',
    color: 'info',
  },
  {
    name: 'Tennis',
    icon: '🎾',
    description: 'Individual and group lessons on clay and hard courts.',
    level: 'Beginner to advanced',
    ages: '6+',
    color: 'danger',
  },
  {
    name: 'Yoga',
    icon: '🧘',
    description: 'Relaxing sessions to improve flexibility, balance and focus.',
    level: 'All levels',
    ages: '16+',
    color: 'primary',
  },
  {
    name: 'Athletics',
    icon: '🏃',
    description: 'Running, jumping and throwing on our outdoor track with guided plans.',
    level: 'Intermediate',
    ages: '12+',
    color: 'secondary',
  },
];

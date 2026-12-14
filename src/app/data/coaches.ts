export interface Coach {
  name: string;
  role: string;
  bio: string;
  experience: number;
  color: string;
}

export const COACHES: Coach[] = [
  {
    name: 'Marcus Rivera',
    role: 'Head football coach',
    bio: 'Former semi-professional midfielder focused on youth development and tactical play.',
    experience: 14,
    color: 'success',
  },
  {
    name: 'Sophie Laurent',
    role: 'Swimming instructor',
    bio: 'Certified lifeguard and technique specialist for children and adults.',
    experience: 10,
    color: 'info',
  },
  {
    name: 'Daniel Okafor',
    role: 'Basketball coach',
    bio: 'Builds teamwork and shooting skills through high-energy weekly sessions.',
    experience: 8,
    color: 'warning',
  },
  {
    name: 'Elena Petrova',
    role: 'Yoga and wellness teacher',
    bio: 'Combines mobility, breathing and mindfulness to help members recover and relax.',
    experience: 12,
    color: 'primary',
  },
];

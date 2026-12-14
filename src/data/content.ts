// Edit your personal information here. Null means a statistic is not supplied.
export type Project = {
  id: string
  title: string
  category: string
  summary: string
  description: string
  tools: string[]
  artwork: 'grid' | 'orbit'
  repository?: string
  live?: string
  placeholder?: boolean
}

export const content = {
  name: 'Tomáš Pieružek',
  firstName: 'Tomáš',
  lastName: 'Pieružek',
  initials: 'TP',
  role: 'Student',
  tagline: 'Grammar school student. Into coding, learning and the things that keep life interesting.',
  roles: ['Student', 'Coding enthusiast'],
  location: 'Slovakia',
  bio: 'I’m a grammar school student based in Slovakia. I’m interested in coding and enjoy learning more about it. Outside of studying, I enjoy running, calisthenics, gaming, anime and rock/metal music.',
  email: 'tomas.pieruzek@gmail.com',
  github: 'https://github.com/tomaspieruzek',
  instagram: 'https://www.instagram.com/tomas.pieruzek/',
  skills: [
    { category: 'Programming', icon: 'code', note: '01 / CODE', items: ['Python'] },
    { category: 'Productivity', icon: 'office', note: '02 / TOOLS', items: ['Microsoft Office'] },
    { category: 'Languages', icon: 'language', note: '03 / COMMUNICATION', items: ['English · C1', 'Russian · C1'] }
  ] as const,
  hobbies: [
    { label: 'Running', icon: 'run' },
    { label: 'Calisthenics', icon: 'fitness' },
    { label: 'Gaming', icon: 'game' },
    { label: 'Anime', icon: 'anime' },
    { label: 'Rock / Metal', icon: 'music' }
  ] as const,
  stats: [
    { label: 'Languages at C1', value: 2 },
    { label: 'Projects completed', value: null },
    { label: 'Years coding', value: null }
  ] as { label: string; value: number | null }[],
  projects: [
    {
      id: 'project-01', title: '[PLACEHOLDER] Project 01', category: '[PLACEHOLDER] Category',
      summary: '[PLACEHOLDER] Add a short summary of your project.',
      description: '[PLACEHOLDER] Explain the problem, your approach and the result.',
      tools: ['[PLACEHOLDER] Tools'], artwork: 'grid', placeholder: true
    },
    {
      id: 'project-02', title: '[PLACEHOLDER] Project 02', category: '[PLACEHOLDER] Category',
      summary: '[PLACEHOLDER] Add a short summary of your project.',
      description: '[PLACEHOLDER] Describe what you built and what you learned.',
      tools: ['[PLACEHOLDER] Tools'], artwork: 'orbit', placeholder: true
    }
  ] as Project[]
}

export const sections = [
  { id: 'home', label: 'Home' }, { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' }, { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' }
] as const

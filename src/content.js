// All site content lives here. For a new client, edit this file (plus an optional photo in public/).
//
// - Experience dates use 'YYYY-MM'. end: null marks the current job ("Present").
// - person.photo: path to an image in public/, e.g. '/photo.jpg'. null shows initials instead.
// - theme.accent: 'indigo' | 'teal' | 'rose' | 'amber'.
// - theme.showThemePicker: demo only. Set it to false for a real client.
//
// The person, companies and projects in this demo are fictional.

export const content = {
  meta: {
    siteUrl: 'https://danilo3110.github.io/cv-portfolio-template/',
    title: 'Lena Vuković · Frontend Developer',
    description:
      'Frontend developer from Novi Sad, Serbia. I build fast, accessible web apps with React and TypeScript.',
    language: 'en',
  },

  theme: {
    accent: 'indigo', // indigo | teal | rose | amber
    showThemePicker: true, // demo only: false for a real client
  },

  person: {
    name: 'Lena Vuković',
    role: 'Frontend Developer',
    location: 'Novi Sad, Serbia',
    email: 'hello@example.com',
    phone: '+381 60 000 0000',
    photo: null, // e.g. '/photo.jpg' (in public/); null shows initials
    availability: 'Open to remote work',
    intro:
      'I build fast, accessible web apps with React and TypeScript, and I care about the small details users notice.',
    links: [
      { label: 'GitHub', url: 'https://github.com/' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/' },
    ],
  },

  stats: [
    { value: '6+', label: 'years of experience' },
    { value: '40+', label: 'projects shipped' },
    { value: '15', label: 'long-term clients' },
  ],

  about: [
    'I am a frontend developer with six years of experience building products for startups and agencies. I turn designs into interfaces that load fast, work on every device and are easy for teams to maintain.',
    'Lately I have been leading frontend work on a booking platform, mentoring two junior developers and building a shared component library. Outside of work I teach a free HTML & CSS workshop for beginners.',
  ],

  experience: [
    {
      role: 'Senior Frontend Developer',
      company: 'Brightline Software',
      location: 'Remote',
      start: '2023-03',
      end: null,
      highlights: [
        'Lead the frontend of a booking platform used by 200+ hotels.',
        'Cut page load time by 45% with code splitting and image optimization.',
        'Built a shared component library now used by four product teams.',
      ],
      tech: ['React', 'TypeScript', 'Redux Toolkit', 'Storybook'],
    },
    {
      role: 'Frontend Developer',
      company: 'Studio Dunav',
      location: 'Novi Sad',
      start: '2020-06',
      end: '2023-02',
      highlights: [
        'Built 25+ websites and web apps for clients in tourism, retail and healthcare.',
        'Turned Figma designs into responsive, accessible interfaces.',
        'Introduced automated tests for checkout and booking flows.',
      ],
      tech: ['React', 'Next.js', 'SCSS', 'Vitest'],
    },
    {
      role: 'Junior Web Developer',
      company: 'Kodiak Web',
      location: 'Novi Sad',
      start: '2019-02',
      end: '2020-05',
      highlights: [
        'Maintained and improved WordPress and custom PHP websites.',
        'Built landing pages and email templates for marketing campaigns.',
      ],
      tech: ['HTML', 'CSS', 'JavaScript', 'WordPress'],
    },
  ],

  projects: [
    {
      title: 'Booking admin dashboard',
      description:
        'Revenue, occupancy and reservations for a holiday rental business, with charts, filters and a validated booking form.',
      tech: ['React', 'Redux Toolkit', 'MUI', 'Chart.js'],
      art: 'dashboard', // card illustration: dashboard | landing | mobile | components
      links: [],
    },
    {
      title: 'Mountain apartment website',
      description:
        'Bilingual landing page with a photo gallery, seasonal prices and an inquiry form that estimates the price.',
      tech: ['React', 'SCSS', 'react-intl'],
      art: 'landing',
      links: [],
    },
    {
      title: 'Habit tracker app',
      description:
        'Offline-first mobile web app with reminders, streaks and weekly charts. Works without an internet connection.',
      tech: ['React', 'IndexedDB', 'PWA'],
      art: 'mobile',
      links: [],
    },
    {
      title: 'Design system',
      description:
        'Forty accessible components with design tokens, dark mode and live documentation for four product teams.',
      tech: ['React', 'Storybook', 'CSS variables'],
      art: 'components',
      links: [],
    },
  ],

  skills: [
    {
      group: 'Frontend',
      items: ['React', 'TypeScript', 'JavaScript', 'Next.js', 'Redux Toolkit', 'React Router'],
    },
    {
      group: 'Styling',
      items: ['CSS / SCSS', 'Tailwind CSS', 'Material UI', 'Responsive design', 'Accessibility'],
    },
    {
      group: 'Tools & testing',
      items: ['Git', 'Vite', 'Vitest', 'Testing Library', 'Storybook', 'Figma'],
    },
    {
      group: 'Ways of working',
      items: ['Code reviews', 'Mentoring', 'Scrum', 'Client communication'],
    },
  ],

  education: [
    {
      title: 'BSc in Computer Science',
      place: 'University of Novi Sad',
      period: '2014 – 2018',
    },
  ],

  certificates: [
    { title: 'Advanced React Patterns', issuer: 'Online course', year: '2024' },
    { title: 'Web Accessibility (WCAG 2.2)', issuer: 'Online course', year: '2023' },
  ],

  languages: [
    { name: 'Serbian', level: 'Native', score: 5 },
    { name: 'English', level: 'C1 · Fluent', score: 4 },
    { name: 'German', level: 'A2 · Basic', score: 2 },
  ],

  contact: {
    title: "Let's work together",
    text: 'Have a project in mind or a role to fill? Send me a message and I will reply within one working day.',
  },
};

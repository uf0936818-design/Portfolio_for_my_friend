export const portfolio = {
  person: {
    name: 'R. Rajenderan',
    shortName: 'RR',
    role: 'Aspiring Assistant Director',
    headline: 'Aspiring Assistant Director | Screenplay Writer | Story Developer',
    intro: 'An aspiring filmmaker combining visual storytelling, screenplay development and modern technology to create meaningful cinematic experiences.',
    location: 'Tamil Nadu, India',
    address: [
      '323/18, Saravana Street',
      'Annaicut Road',
      'Walaja',
      'Ranipet District'
    ],
    email: 'Kadhaifactory21@gmail.com',
    phone: '6323579273',
    cv: '', // Add '/rajenderan-cv.pdf' after placing the real CV in public/.
    bio: 'R. Rajenderan is a passionate aspiring Assistant Director pursuing a B.Sc. Data Science degree. His creative practice spans screenplay writing, story development, storyboarding, shot planning and short-film creation, alongside AI-based projects. He is seeking opportunities to contribute to feature-film production and collaborate with experienced filmmaking teams.'
  },
  nav: [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Skills', id: 'skills' },
    { label: 'Projects', id: 'projects' },
    { label: 'Featured Media', id: 'featured-media' },
    { label: 'Experience', id: 'experience' },
    { label: 'Education', id: 'education' },
    { label: 'Contact', id: 'contact' }
  ],
  socialLinks: {
    instagram: 'https://www.instagram.com/kadhai_factory_09',
    youtube: 'https://www.youtube.com/@Kadhaifactory09'
  },
  filmSkills: [
    { group: 'Story & Script', items: ['Screenplay Writing', 'Story Development', 'Script Breakdown'] },
    { group: 'Visual Planning', items: ['Storyboarding', 'Shot Division', 'Continuity'] },
    { group: 'On Set', items: ['Assistant Direction', 'Production Coordination', 'Short-Film Creation', 'Teamwork'] }
  ],
  techSkills: [
    { group: 'AI & Data', items: ['Python', 'Machine Learning', 'Artificial Intelligence', 'Computer Vision', 'YOLOv5'] },
    { group: 'Web & Product', items: ['HTML', 'CSS', 'JavaScript', 'Streamlit'] }
  ],
  projects: [
    { title: 'Original Short Films', category: 'Filmmaking', filter: 'Filmmaking', description: 'Original storytelling projects involving screenplay development, storyboarding, shot planning and short-film production.', tech: ['Screenplay', 'Storyboarding', 'Shot Planning'], icon: 'Clapperboard' },
    { title: 'Face Recognition ATM Security', category: 'Artificial Intelligence', filter: 'AI and Data Science', description: 'An AI-based security project exploring face recognition for improving user verification and ATM access protection.', tech: ['Python', 'Machine Learning', 'Computer Vision'], icon: 'ScanFace' },
    { title: 'Underwater Wake Detection', category: 'Computer Vision', filter: 'AI and Data Science', description: 'A computer-vision project designed to identify and analyse underwater wake patterns using image-processing and AI techniques.', tech: ['Python', 'Computer Vision', 'YOLOv5'], icon: 'Waves' },
    { title: 'Personalized Health Recommendation System', category: 'Data Science', filter: 'AI and Data Science', description: 'A data-driven application that provides personalized health-related recommendations based on user information.', tech: ['Python', 'Machine Learning', 'Streamlit'], icon: 'HeartPulse' }
  ],
  featuredMedia: [
    {
      id: 1,
      title: 'Featured Film',
      platform: 'YouTube',
      type: 'video',
      url: 'https://youtu.be/rgF7ZI3AHac',
      embedUrl: 'https://www.youtube.com/embed/rgF7ZI3AHac',
      description: 'A featured film project from Kadhai Factory showcasing creative storytelling and filmmaking.'
    },
    {
      id: 2,
      title: 'Featured Reel 1',
      platform: 'Instagram',
      type: 'reel',
      url: 'https://www.instagram.com/reel/DaX9u1zqohY/',
      description: 'A featured filmmaking reel published by Kadhai Factory.'
    },
    {
      id: 3,
      title: 'Featured Reel 2',
      platform: 'Instagram',
      type: 'reel',
      url: 'https://www.instagram.com/reel/DT3HJhdD7u4/',
      description: 'A featured filmmaking reel published by Kadhai Factory.'
    }
  ],
  experience: ['Screenplay writing', 'Story development', 'Storyboarding', 'Shot planning', 'Short-film creation', 'AI-based project development', 'Collaborative creative work'],
  education: { degree: 'B.Sc. Data Science', status: 'Final Year', institution: 'SSS College' },
  languages: ['Tamil', 'English']
}

export const categories = [
  { id: 'sql', name: 'SQL', icon: 'Database' },
  { id: 'python', name: 'Python', icon: 'Code' },
  { id: 'excel', name: 'Excel', icon: 'FileSpreadsheet' },
  { id: 'powerbi', name: 'Power BI', icon: 'BarChart' },
  { id: 'pandas', name: 'Pandas', icon: 'Table' },
  { id: 'numpy', name: 'NumPy', icon: 'Calculator' },
  { id: 'aptitude', name: 'Aptitude', icon: 'Brain' },
  { id: 'reasoning', name: 'Reasoning', icon: 'Lightbulb' },
  { id: 'interview', name: 'Interview Prep', icon: 'Users' }
];

export const courses = [
  {
    id: 1,
    title: 'SQL Basics for Beginners',
    category: 'sql',
    difficulty: 'Beginner',
    duration: '4 hours',
    lessons: 12,
    students: 15420,
    rating: 4.8,
    thumbnail: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'Learn the fundamentals of SQL. Master queries, joins, and database management from scratch.',
    progress: 45
  },
  {
    id: 2,
    title: 'Python for Data Analytics',
    category: 'python',
    difficulty: 'Intermediate',
    duration: '8 hours',
    lessons: 24,
    students: 22100,
    rating: 4.9,
    thumbnail: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935',
    description: 'Dive into Data Analytics with Python. Learn to manipulate, analyze, and visualize data effectively.',
    progress: 10
  },
  {
    id: 3,
    title: 'Excel Dashboard Basics',
    category: 'excel',
    difficulty: 'Beginner',
    duration: '3 hours',
    lessons: 10,
    students: 18500,
    rating: 4.7,
    thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'Create stunning and interactive dashboards in Microsoft Excel to track business metrics.',
    progress: 100
  },
  {
    id: 4,
    title: 'Power BI Beginner Course',
    category: 'powerbi',
    difficulty: 'Beginner',
    duration: '5 hours',
    lessons: 15,
    students: 12300,
    rating: 4.8,
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'Transform raw data into meaningful insights using Microsoft Power BI.',
    progress: 0
  },
  {
    id: 5,
    title: 'Pandas for Data Analysis',
    category: 'pandas',
    difficulty: 'Intermediate',
    duration: '6 hours',
    lessons: 18,
    students: 9800,
    rating: 4.9,
    thumbnail: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'Master the Pandas library in Python for high-performance data manipulation and analysis.',
    progress: 0
  },
  {
    id: 6,
    title: 'Aptitude for Placements',
    category: 'aptitude',
    difficulty: 'Beginner',
    duration: '10 hours',
    lessons: 30,
    students: 35000,
    rating: 4.6,
    thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'Crack quantitative aptitude rounds for top tech and product companies.',
    progress: 0
  },
  {
    id: 7,
    title: 'Interview Preparation Guide',
    category: 'interview',
    difficulty: 'All Levels',
    duration: '5 hours',
    lessons: 12,
    students: 28400,
    rating: 4.9,
    thumbnail: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'A complete guide to passing HR and Technical interviews with confidence.',
    progress: 0
  }
];

export const userProfile = {
  name: 'Alex Johnson',
  email: 'alex.j@example.com',
  streak: 14,
  points: 2450,
  completedCourses: 2,
  certificates: 2,
  currentLanguage: 'English'
};

export const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    role: 'Data Analyst',
    content: 'SkillBridge AI made learning Python so simple. The explanations in Hindi helped me grasp complex concepts quickly!',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 2,
    name: 'Rahul Verma',
    role: 'Software Engineer',
    content: 'The SQL course is top-notch. I cleared my technical round easily. Highly recommend to all beginners.',
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 3,
    name: 'Anita Desai',
    role: 'Student',
    content: 'Learning aptitude in my native language made a huge difference. Thank you SkillBridge!',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
  }
];

export const lessonContent = {
  title: 'Introduction to SELECT Statements',
  aiExplanation: 'Think of the SELECT statement like picking items from a menu. The database is your restaurant, and SELECT tells the waiter exactly which dishes you want to order. For example, SELECT name FROM menu gets you a list of dish names.',
  codeExample: 'SELECT first_name, last_name\nFROM employees\nWHERE department = \'IT\';',
  realWorldExample: 'Imagine you work at an e-commerce company. You want to send a discount email to all users from New York. You would use a SELECT statement to fetch their email addresses from the customer database.',
  summary: [
    'SELECT is used to query data from a database.',
    'You can select specific columns or use * for all columns.',
    'The FROM clause specifies which table to look in.'
  ]
};

export const quizData = {
  question: 'Which SQL keyword is used to retrieve data from a database?',
  options: ['GET', 'EXTRACT', 'SELECT', 'PULL'],
  correctAnswer: 2
};

export interface Resource {
  id: string;
  title: string;
  description: string;
  category: string;
  subcategory?: string;
  author: string;
  date: string;
  downloads: number;
  fileType: 'PDF' | 'TOOL' | 'DOC';
  available?: boolean;
  year?: string;
  subject?: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export interface Year {
  id: string;
  name: string;
  category: string;
}

export interface Subject {
  id: string;
  name: string;
  year: string;
  category: string;
}

export const categories: Category[] = [
  { id: 'academics', name: 'Academics', icon: 'BookOpen', description: 'Academic resources by year and subject' },
  { id: 'competitive', name: 'Competitive Exams', icon: 'Trophy', description: 'Preparation materials for competitive exams' },
  { id: 'cp-dsa', name: 'CP/DSA', icon: 'Code', description: 'Competitive Programming and Data Structures' },
  { id: 'development', name: 'Development', icon: 'Monitor', description: 'Web and software development resources' },
  { id: 'interview', name: 'Interview Prep', icon: 'Briefcase', description: 'Interview preparation materials' },
  { id: 'physical-tools', name: 'Physical Tools', icon: 'Wrench', description: 'Borrowable physical tools and equipment' },
];

export const years: Year[] = [
  { id: '1st-year', name: '1st Year', category: 'academics' },
  { id: '2nd-year', name: '2nd Year', category: 'academics' },
  { id: '3rd-year', name: '3rd Year', category: 'academics' },
  { id: '4th-year', name: '4th Year', category: 'academics' },
];

export const subjects: Subject[] = [
  // 1st Year
  { id: 'math-1', name: 'Mathematics-I', year: '1st-year', category: 'academics' },
  { id: 'physics', name: 'Engineering Physics', year: '1st-year', category: 'academics' },
  { id: 'chemistry', name: 'Engineering Chemistry', year: '1st-year', category: 'academics' },
  { id: 'basic-electrical', name: 'Basic Electrical Engineering', year: '1st-year', category: 'academics' },
  
  // 2nd Year
  { id: 'math-2', name: 'Mathematics-II', year: '2nd-year', category: 'academics' },
  { id: 'data-structures', name: 'Data Structures', year: '2nd-year', category: 'academics' },
  { id: 'digital-logic', name: 'Digital Logic Design', year: '2nd-year', category: 'academics' },
  { id: 'oop', name: 'Object Oriented Programming', year: '2nd-year', category: 'academics' },
  
  // 3rd Year
  { id: 'dbms', name: 'Database Management Systems', year: '3rd-year', category: 'academics' },
  { id: 'os', name: 'Operating Systems', year: '3rd-year', category: 'academics' },
  { id: 'cn', name: 'Computer Networks', year: '3rd-year', category: 'academics' },
  { id: 'algorithms', name: 'Algorithm Design', year: '3rd-year', category: 'academics' },
  
  // 4th Year
  { id: 'ml', name: 'Machine Learning', year: '4th-year', category: 'academics' },
  { id: 'ai', name: 'Artificial Intelligence', year: '4th-year', category: 'academics' },
  { id: 'cloud', name: 'Cloud Computing', year: '4th-year', category: 'academics' },
  { id: 'blockchain', name: 'Blockchain Technology', year: '4th-year', category: 'academics' },
];

export const resources: Resource[] = [
  // Academics - 1st Year - Mathematics-I
  {
    id: 'res-1',
    title: 'Calculus Complete Notes',
    description: 'Comprehensive notes covering differential and integral calculus with solved examples.',
    category: 'academics',
    year: '1st-year',
    subject: 'math-1',
    author: 'Dr. Rajesh Kumar',
    date: 'Nov 5, 2025',
    downloads: 1245,
    fileType: 'PDF',
  },
  {
    id: 'res-2',
    title: 'Linear Algebra Study Guide',
    description: 'Detailed study material on matrices, determinants, and vector spaces.',
    category: 'academics',
    year: '1st-year',
    subject: 'math-1',
    author: 'Prof. Anita Sharma',
    date: 'Oct 28, 2025',
    downloads: 987,
    fileType: 'PDF',
  },
  
  // Academics - 2nd Year - Data Structures
  {
    id: 'res-3',
    title: 'Data Structures Complete Notes',
    description: 'Comprehensive notes covering arrays, linked lists, trees, graphs, and hash tables.',
    category: 'academics',
    year: '2nd-year',
    subject: 'data-structures',
    author: 'Sarah Johnson',
    date: 'Nov 5, 2025',
    downloads: 2345,
    fileType: 'PDF',
  },
  {
    id: 'res-4',
    title: 'Tree Algorithms Handbook',
    description: 'In-depth coverage of binary trees, BST, AVL, and Red-Black trees with implementations.',
    category: 'academics',
    year: '2nd-year',
    subject: 'data-structures',
    author: 'Michael Chen',
    date: 'Oct 15, 2025',
    downloads: 1876,
    fileType: 'PDF',
  },
  
  // Academics - 3rd Year - Operating Systems
  {
    id: 'res-5',
    title: 'Operating Systems Handwritten Notes',
    description: 'Complete handwritten notes on process management, memory management, and file systems explained.',
    category: 'academics',
    year: '3rd-year',
    subject: 'os',
    author: 'Priya Sharma',
    date: 'Nov 3, 2025',
    downloads: 1567,
    fileType: 'PDF',
  },
  
  // Competitive Exams
  {
    id: 'res-6',
    title: 'GATE CS Previous Year Papers',
    description: 'Solved question papers from 2015-2024 with explanations.',
    category: 'competitive',
    subcategory: 'GATE',
    author: 'Priya Sharma',
    date: 'Nov 3, 2025',
    downloads: 3501,
    fileType: 'PDF',
  },
  {
    id: 'res-7',
    title: 'CAT Quantitative Aptitude Mock Tests',
    description: 'Full-length mock tests with detailed solutions.',
    category: 'competitive',
    subcategory: 'CAT',
    author: 'Rahul Verma',
    date: 'Oct 20, 2025',
    downloads: 2234,
    fileType: 'PDF',
  },
  {
    id: 'res-8',
    title: 'GRE Vocabulary Builder',
    description: 'Comprehensive word list with mnemonics and usage examples.',
    category: 'competitive',
    subcategory: 'GRE',
    author: 'Emily Watson',
    date: 'Nov 1, 2025',
    downloads: 1890,
    fileType: 'PDF',
  },
  
  // CP/DSA
  {
    id: 'res-9',
    title: 'Dynamic Programming Patterns',
    description: 'Common DP patterns and practice problems with solutions.',
    category: 'cp-dsa',
    subcategory: 'Competitive Programming',
    author: 'Alex Kumar',
    date: 'Nov 2, 2025',
    downloads: 4123,
    fileType: 'PDF',
  },
  {
    id: 'res-10',
    title: 'Graph Algorithms Cheat Sheet',
    description: 'Quick reference for BFS, DFS, Dijkstra, and other graph algorithms.',
    category: 'cp-dsa',
    subcategory: 'Algorithms',
    author: 'Vikram Singh',
    date: 'Oct 25, 2025',
    downloads: 3456,
    fileType: 'PDF',
  },
  {
    id: 'res-11',
    title: 'Codeforces Problem Solutions',
    description: 'Detailed solutions to 100+ Codeforces problems (Div 2).',
    category: 'cp-dsa',
    subcategory: 'Practice',
    author: 'Neha Gupta',
    date: 'Nov 6, 2025',
    downloads: 2789,
    fileType: 'PDF',
  },
  
  // Development
  {
    id: 'res-12',
    title: 'Machine Learning Algorithms Guide',
    description: 'Detailed explanation of ML algorithms with Python examples.',
    category: 'development',
    subcategory: 'Artificial Intelligence',
    author: 'Mike Chen',
    date: 'Nov 4, 2025',
    downloads: 2890,
    fileType: 'PDF',
  },
  {
    id: 'res-13',
    title: 'React & TypeScript Best Practices',
    description: 'Modern React development patterns and TypeScript integration.',
    category: 'development',
    subcategory: 'Web Development',
    author: 'Jessica Lee',
    date: 'Oct 30, 2025',
    downloads: 3234,
    fileType: 'PDF',
  },
  {
    id: 'res-14',
    title: 'Docker & Kubernetes Guide',
    description: 'Complete guide to containerization and orchestration.',
    category: 'development',
    subcategory: 'DevOps',
    author: 'David Kumar',
    date: 'Nov 7, 2025',
    downloads: 2567,
    fileType: 'PDF',
  },
  
  // Interview Prep
  {
    id: 'res-15',
    title: 'System Design Interview Prep',
    description: 'Complete guide with detailed system design case studies.',
    category: 'interview',
    subcategory: 'System Design',
    author: 'Amit Patel',
    date: 'Nov 8, 2025',
    downloads: 4567,
    fileType: 'PDF',
  },
  {
    id: 'res-16',
    title: 'Behavioral Interview Questions',
    description: 'Common behavioral questions with STAR method examples.',
    category: 'interview',
    subcategory: 'Behavioral',
    author: 'Sarah Williams',
    date: 'Oct 18, 2025',
    downloads: 2345,
    fileType: 'PDF',
  },
  {
    id: 'res-17',
    title: 'JavaScript Interview Questions',
    description: 'Top 100 JavaScript questions with detailed explanations.',
    category: 'interview',
    subcategory: 'Technical',
    author: 'Robert Brown',
    date: 'Nov 5, 2025',
    downloads: 3890,
    fileType: 'PDF',
  },
  
  // Physical Tools
  {
    id: 'tool-1',
    title: 'Engineering Drafter Set',
    description: 'Complete drafting set with compass, divider, protractor, and scales.',
    category: 'physical-tools',
    subcategory: 'Drawing Tools',
    author: 'Equipment Lab',
    date: 'Available',
    downloads: 0,
    fileType: 'TOOL',
    available: true,
  },
  {
    id: 'tool-2',
    title: 'Scientific Calculator (Casio FX-991)',
    description: 'Advanced scientific calculator with 417 functions.',
    category: 'physical-tools',
    subcategory: 'Calculators',
    author: 'Equipment Lab',
    date: 'Available',
    downloads: 0,
    fileType: 'TOOL',
    available: true,
  },
  {
    id: 'tool-3',
    title: 'Arduino Uno Starter Kit',
    description: 'Complete Arduino kit with sensors, LEDs, breadboard, and components.',
    category: 'physical-tools',
    subcategory: 'Electronics',
    author: 'Electronics Lab',
    date: 'Available',
    downloads: 0,
    fileType: 'TOOL',
    available: true,
  },
  {
    id: 'tool-4',
    title: 'Lab Coat (Size M)',
    description: 'White cotton lab coat for laboratory work.',
    category: 'physical-tools',
    subcategory: 'Safety Equipment',
    author: 'Equipment Lab',
    date: 'Available',
    downloads: 0,
    fileType: 'TOOL',
    available: true,
  },
  {
    id: 'tool-5',
    title: 'Digital Multimeter',
    description: 'Professional digital multimeter for electrical measurements.',
    category: 'physical-tools',
    subcategory: 'Electronics',
    author: 'Electronics Lab',
    date: 'Available',
    downloads: 0,
    fileType: 'TOOL',
    available: true,
  },
  {
    id: 'tool-6',
    title: 'Raspberry Pi 4 Kit',
    description: 'Raspberry Pi 4 with power supply, SD card, and case.',
    category: 'physical-tools',
    subcategory: 'Electronics',
    author: 'Electronics Lab',
    date: 'Available',
    downloads: 0,
    fileType: 'TOOL',
    available: false,
  },
];

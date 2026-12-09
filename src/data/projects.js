/**
 * Centralized Portfolio Projects Data
 * ============================================================================
 * Manage every project on your website from this single file.
 *
 * HOW TO ADD A PROJECT:
 *   Copy any object below, paste it at the bottom of the `projects` array,
 *   and give it a unique `id`.
 *
 * HOW TO EDIT A PROJECT:
 *   Update any field (title, description, status, technologies, liveUrl, etc.)
 *   and save the file. The gallery and filters update automatically.
 *
 * HOW TO REMOVE A PROJECT:
 *   Delete the project's object from the `projects` array.
 *
 * REQUIRED FIELDS:
 *   - id:           Unique string identifier (e.g. "pocketpilot")
 *   - title:        Project name
 *   - description:  Short summary shown on the project card
 *   - image:        Path to thumbnail image (in /src/assets/images/ or URL).
 *                   Leave "" to show the built-in stylized typographic fallback.
 *   - category:     Category used for filter tabs (e.g. "AI & Data", "Fintech & Web")
 *   - technologies: Array of technologies used or planned
 *   - status:       "Completed" | "In Progress" | "Concept"
 *   - liveUrl:      Live demo URL, or "" if not yet deployed
 *   - githubUrl:    GitHub repository URL, or "" if not yet public
 *   - featured:     true to highlight in the gallery, false otherwise
 *
 * OPTIONAL DETAIL FIELDS (shown in the "View Details" modal):
 *   - overview:     Extended description of the problem and direction
 *   - focusAreas:   Bullet list of planned or current focus areas
 * ============================================================================
 */

export const projects = [
  {
    id: 'pocketpilot',
    title: 'PocketPilot',
    description:
      'A student-focused expense and savings planner designed to make daily budgeting, category tracking, and monthly savings targets simple for college life.',
    overview:
      'PocketPilot explores how college students can build clearer spending habits without complex accounting tools. The project focuses on lightweight daily logging, transparent category summaries, and straightforward savings goal tracking.',
    focusAreas: [
      'Simple daily expense entry tailored for student budgets',
      'Category breakdown and monthly savings target tracking',
      'Clean visual summaries built with foundational web and data tools',
    ],
    image: '/src/assets/images/project_pocketpilot_1796784730489.jpg',
    category: 'Fintech & Web',
    technologies: ['Python', 'SQL', 'HTML', 'CSS', 'JavaScript'],
    status: 'In Progress',
    liveUrl: '',
    githubUrl: '',
    featured: true,
  },
  {
    id: 'studypilot-ai',
    title: 'StudyPilot AI',
    description:
      'An AI-powered study assistant built to help students organize coursework notes, break down complex topics, and plan structured revision sessions.',
    overview:
      'StudyPilot AI investigates practical ways AI workflows can support undergraduate learning. It centers on structured note organization, guided topic review, and personalized study schedules rather than passive answers.',
    focusAreas: [
      'Structured study planning around exam and assignment timelines',
      'AI-assisted concept summaries and self-check practice prompts',
      'Clean distraction-free interface designed for focused reading',
    ],
    image: '/src/assets/images/project_studypilot_1796784733111.jpg',
    category: 'AI & Data',
    technologies: ['Python', 'AI Tools', 'JavaScript', 'HTML', 'CSS'],
    status: 'In Progress',
    liveUrl: '',
    githubUrl: '',
    featured: true,
  },
  {
    id: 'routiva',
    title: 'Routiva',
    description:
      'A travel planning and budgeting platform concept that brings day-by-day itineraries and trip cost estimates together in one workspace.',
    overview:
      'Routiva is a product concept focused on solving fragmented trip planning. Instead of juggling spreadsheets and notes, travelers map routes, daily plans, and shared budget allocations in a single organized view.',
    focusAreas: [
      'Unified itinerary builder paired with per-day budget estimates',
      'Clear cost breakdown across transit, stay, food, and activities',
      'Structured data model designed for solo and group student trips',
    ],
    image: '/src/assets/images/project_routiva_1796784733188.jpg',
    category: 'Product & Web',
    technologies: ['JavaScript', 'HTML', 'CSS', 'SQL'],
    status: 'Concept',
    liveUrl: '',
    githubUrl: '',
    featured: true,
  },
  {
    id: 'local-shop-management-system',
    title: 'Local Shop Management System',
    description:
      'A complete shop management concept created to help neighborhood retail stores track inventory, daily sales records, and basic customer billing.',
    overview:
      'Designed around the practical needs of small local businesses in Mumbai, this concept models a clear digital ledger for stock levels, simple billing workflows, and end-of-day sales summaries using relational database principles.',
    focusAreas: [
      'Relational inventory and daily transaction schema design in SQL',
      'Low-stock awareness and clean daily sales reporting',
      'Straightforward interface built for non-technical shop operators',
    ],
    image: '/src/assets/images/project_shop_system_1796784733165.jpg',
    category: 'Business Software',
    technologies: ['Python', 'SQL', 'Data Analysis'],
    status: 'Concept',
    liveUrl: '',
    githubUrl: '',
    featured: false,
  },
  {
    id: 'pixora-ai',
    title: 'PixoraAI',
    description:
      'An AI-powered product photography and marketing service concept aimed at helping small brands produce studio-grade visuals without expensive shoots.',
    overview:
      'PixoraAI explores the intersection of generative AI workflows and small-business marketing. The concept focuses on turning basic product photos into consistent, campaign-ready visuals for online catalogs and social channels.',
    focusAreas: [
      'Repeatable AI visual styling workflows for small D2C brands',
      'Consistent lighting, composition, and catalog formatting standards',
      'Entrepreneurial service model tailored for emerging sellers',
    ],
    image: '/src/assets/images/project_pixora_ai_1796784741450.jpg',
    category: 'AI & Creative',
    technologies: ['AI Tools', 'Entrepreneurship', 'Product Design'],
    status: 'Concept',
    liveUrl: '',
    githubUrl: '',
    featured: false,
  },
];

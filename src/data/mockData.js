export const mockGrants = [
  {
    grantId: 'grant-001',
    title: 'Small Business Innovation Grant',
    description: 'Support for innovative small businesses developing new technologies and solutions.',
    amount: 25000,
    deadline: '2024-03-15',
    location: 'California',
    categories: ['Technology', 'Innovation', 'Small Business'],
    eligibility: {
      businessSize: 'Small (< 50 employees)',
      industry: 'Technology',
      location: 'California residents',
      revenue: 'Under $2M annually'
    },
    source: 'California Economic Development',
    url: 'https://example.com/grant-001',
    status: 'Open',
    applicationProcess: 'Online application with business plan'
  },
  {
    grantId: 'grant-002',
    title: 'Women-Owned Business Development Fund',
    description: 'Financial assistance for women entrepreneurs starting or expanding their businesses.',
    amount: 15000,
    deadline: '2024-02-28',
    location: 'New York',
    categories: ['Women-Owned', 'Business Development', 'Entrepreneurship'],
    eligibility: {
      businessSize: 'Small to Medium',
      industry: 'Any',
      location: 'New York State',
      demographics: 'Women-owned (51%+ ownership)'
    },
    source: 'NY Women Business Center',
    url: 'https://example.com/grant-002',
    status: 'Open',
    applicationProcess: 'Application form with financial statements'
  },
  {
    grantId: 'grant-003',
    title: 'Rural Business Development Grant',
    description: 'Supporting businesses in rural communities to stimulate economic growth.',
    amount: 40000,
    deadline: '2024-04-01',
    location: 'Texas',
    categories: ['Rural Development', 'Economic Growth', 'Community'],
    eligibility: {
      businessSize: 'Small',
      industry: 'Any',
      location: 'Rural Texas counties',
      revenue: 'Under $3M annually'
    },
    source: 'USDA Rural Development',
    url: 'https://example.com/grant-003',
    status: 'Open',
    applicationProcess: 'Detailed proposal with community impact assessment'
  },
  {
    grantId: 'grant-004',
    title: 'Green Energy Startup Initiative',
    description: 'Funding for startups focused on renewable energy and sustainability solutions.',
    amount: 75000,
    deadline: '2024-05-15',
    location: 'Colorado',
    categories: ['Green Energy', 'Sustainability', 'Startup'],
    eligibility: {
      businessSize: 'Startup (< 3 years)',
      industry: 'Clean Energy',
      location: 'Colorado',
      revenue: 'Under $1M annually'
    },
    source: 'Colorado Clean Energy Fund',
    url: 'https://example.com/grant-004',
    status: 'Open',
    applicationProcess: 'Pitch deck and technical feasibility study'
  },
  {
    grantId: 'grant-005',
    title: 'Minority Business Enterprise Grant',
    description: 'Supporting minority-owned businesses with capital for growth and expansion.',
    amount: 30000,
    deadline: '2024-03-30',
    location: 'Florida',
    categories: ['Minority-Owned', 'Business Growth', 'Expansion'],
    eligibility: {
      businessSize: 'Small to Medium',
      industry: 'Any',
      location: 'Florida',
      demographics: 'Minority-owned (51%+ ownership)'
    },
    source: 'Florida Minority Business Development',
    url: 'https://example.com/grant-005',
    status: 'Open',
    applicationProcess: 'Business plan and growth strategy'
  }
]

export const documentChecklist = [
  {
    id: 'business-plan',
    name: 'Business Plan',
    description: 'Comprehensive document outlining your business strategy, market analysis, and financial projections',
    required: true,
    category: 'Business Documents'
  },
  {
    id: 'financial-statements',
    name: 'Financial Statements',
    description: 'Profit & loss statements, balance sheets, cash flow statements for the last 2-3 years',
    required: true,
    category: 'Financial Documents'
  },
  {
    id: 'tax-returns',
    name: 'Tax Returns',
    description: 'Business and personal tax returns for the last 2-3 years',
    required: true,
    category: 'Financial Documents'
  },
  {
    id: 'business-license',
    name: 'Business License',
    description: 'Current business license and any required permits',
    required: true,
    category: 'Legal Documents'
  },
  {
    id: 'articles-incorporation',
    name: 'Articles of Incorporation',
    description: 'Legal documents establishing your business entity',
    required: true,
    category: 'Legal Documents'
  },
  {
    id: 'bank-statements',
    name: 'Bank Statements',
    description: 'Recent bank statements showing business cash flow',
    required: false,
    category: 'Financial Documents'
  },
  {
    id: 'resume',
    name: 'Owner Resume',
    description: 'Resume highlighting relevant experience and qualifications',
    required: false,
    category: 'Personal Documents'
  },
  {
    id: 'references',
    name: 'Business References',
    description: 'Contact information for professional references',
    required: false,
    category: 'Supporting Documents'
  }
]
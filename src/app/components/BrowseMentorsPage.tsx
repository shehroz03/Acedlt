import React, { useState } from 'react';
import { Link } from 'react-router';
import {
  Search,
  GraduationCap,
  Star,
  Filter,
  X,
  ChevronDown,
  CheckCircle2,
  Clock,
  TrendingUp,
  Code,
  FileText,
  Database,
  BookOpen,
  BarChart3,
  Pen
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useUser } from '../context/UserContext';
import Navbar from './Navbar';
import LoggedInNavbar from './LoggedInNavbar';
import Footer from './Footer';

// Mock Mentor Data
const ALL_MENTORS = [
  {
    id: 1,
    name: 'Dr. Sarah Chen',
    university: 'Oxford University',
    badge: 'PhD Verified',
    specialty: 'Python Programming & Data Structures',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    rating: 4.9,
    reviews: 234,
    price: 45,
    responseTime: 'Under 1 hour',
    category: 'Programming',
    level: 'PhD'
  },
  {
    id: 2,
    name: 'Prof. Michael Ross',
    university: 'MIT',
    badge: 'Expert',
    specialty: 'Machine Learning & Statistical Analysis',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    rating: 5.0,
    reviews: 187,
    price: 65,
    responseTime: 'Under 2 hours',
    category: 'Data Science',
    level: 'Industry Professional'
  },
  {
    id: 3,
    name: 'Dr. Emily Watson',
    university: 'Harvard University',
    badge: 'PhD Verified',
    specialty: 'Academic Writing & Research Papers',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    rating: 4.8,
    reviews: 312,
    price: 55,
    responseTime: 'Within 24 hours',
    category: 'Writing',
    level: 'PhD'
  },
  {
    id: 4,
    name: 'Dr. James Liu',
    university: 'Stanford University',
    badge: 'Expert',
    specialty: 'Statistics & SPSS Analysis',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    rating: 5.0,
    reviews: 198,
    price: 50,
    responseTime: 'Under 1 hour',
    category: 'Statistics',
    level: 'PhD'
  },
  {
    id: 5,
    name: 'Dr. Amara Okafor',
    university: 'University of London',
    badge: 'PhD Verified',
    specialty: 'Qualitative Research & Methodology',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    rating: 4.9,
    reviews: 276,
    price: 40,
    responseTime: 'Under 2 hours',
    category: 'Research',
    level: 'PhD'
  },
  {
    id: 6,
    name: 'Prof. David Park',
    university: 'Cambridge University',
    badge: 'Expert',
    specialty: 'Engineering & Technical Writing',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    rating: 4.7,
    reviews: 142,
    price: 60,
    responseTime: 'Within 24 hours',
    category: 'Engineering',
    level: 'Masters'
  }
];

// Categories for filtering
const CATEGORIES = [
  { id: 'all', name: 'All Categories', icon: <Filter className="w-4 h-4" /> },
  { id: 'Programming', name: 'Programming', icon: <Code className="w-4 h-4" /> },
  { id: 'Writing', name: 'Academic Writing', icon: <FileText className="w-4 h-4" /> },
  { id: 'Data Science', name: 'Data Science', icon: <Database className="w-4 h-4" /> },
  { id: 'Research', name: 'Research', icon: <BookOpen className="w-4 h-4" /> },
  { id: 'Statistics', name: 'Statistics', icon: <BarChart3 className="w-4 h-4" /> },
  { id: 'Engineering', name: 'Engineering', icon: <Pen className="w-4 h-4" /> }
];

// Filter Sidebar Component
function FilterSidebar({ 
  selectedCategory, 
  onCategoryChange,
  priceRange,
  onPriceRangeChange,
  selectedLevel,
  onLevelChange,
  selectedResponse,
  onResponseChange
}: {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  priceRange: [number, number];
  onPriceRangeChange: (range: [number, number]) => void;
  selectedLevel: string;
  onLevelChange: (level: string) => void;
  selectedResponse: string;
  onResponseChange: (response: string) => void;
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-lg p-6 sticky top-24" style={{ fontFamily: 'Inter, sans-serif' }}>
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-semibold text-slate-900 text-lg">Filters</h3>
        <button 
          className="text-sm text-indigo-600 hover:text-indigo-700"
          onClick={() => {
            onCategoryChange('all');
            onPriceRangeChange([0, 500]);
            onLevelChange('all');
            onResponseChange('all');
          }}
        >
          Clear all
        </button>
      </div>

      {/* Categories */}
      <div className="mb-8">
        <h4 className="text-sm font-semibold text-slate-900 mb-4">Categories</h4>
        <div className="space-y-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onCategoryChange(cat.id)}
              className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors text-left ${
                selectedCategory === cat.id
                  ? 'bg-indigo-50 text-indigo-600'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              {cat.icon}
              <span className="text-sm">{cat.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Expert Level */}
      <div className="mb-8">
        <h4 className="text-sm font-semibold text-slate-900 mb-4">Expert Level</h4>
        <div className="space-y-2">
          {['all', 'PhD', 'Masters', 'Industry Professional'].map((level) => (
            <button
              key={level}
              onClick={() => onLevelChange(level)}
              className={`w-full px-3 py-2 rounded-lg text-left text-sm transition-colors ${
                selectedLevel === level
                  ? 'bg-indigo-50 text-indigo-600'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              {level === 'all' ? 'All Levels' : level}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="mb-8">
        <h4 className="text-sm font-semibold text-slate-900 mb-4">Price Range</h4>
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm text-slate-600">
            <span>${priceRange[0]}</span>
            <span>${priceRange[1]}+</span>
          </div>
          <input
            type="range"
            min="0"
            max="500"
            step="5"
            value={priceRange[1]}
            onChange={(e) => onPriceRangeChange([priceRange[0], parseInt(e.target.value)])}
            className="w-full accent-indigo-600"
          />
        </div>
      </div>

      {/* Response Time */}
      <div>
        <h4 className="text-sm font-semibold text-slate-900 mb-4">Response Time</h4>
        <div className="space-y-2">
          {['all', 'Under 1 hour', 'Under 2 hours', 'Within 24 hours'].map((time) => (
            <button
              key={time}
              onClick={() => onResponseChange(time)}
              className={`w-full px-3 py-2 rounded-lg text-left text-sm transition-colors ${
                selectedResponse === time
                  ? 'bg-indigo-50 text-indigo-600'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              {time === 'all' ? 'Any time' : time}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// Mentor Card Component
function MentorCard({ mentor }: { mentor: typeof ALL_MENTORS[0] }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 group">
      {/* Mentor Image */}
      <div className="relative h-64 overflow-hidden bg-slate-50">
        <ImageWithFallback
          src={mentor.image}
          alt={mentor.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Badge */}
        <div className="absolute top-4 left-4">
          <div className="bg-white px-3 py-1.5 rounded-lg shadow-md flex items-center space-x-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" />
            <span className="text-xs font-medium text-slate-900">{mentor.badge}</span>
          </div>
        </div>

        {/* Rating */}
        <div className="absolute top-4 right-4">
          <div className="bg-white px-3 py-1.5 rounded-lg shadow-md flex items-center space-x-1">
            <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-semibold text-slate-900">{mentor.rating}</span>
            <span className="text-xs text-slate-500">({mentor.reviews})</span>
          </div>
        </div>
      </div>

      {/* Mentor Info */}
      <div className="p-5">
        <div className="mb-3">
          <h3 className="text-lg font-semibold text-slate-900 mb-1">
            {mentor.name}
          </h3>
          <p className="text-sm text-slate-500">{mentor.university}</p>
        </div>

        <p className="text-sm text-slate-700 mb-4 line-clamp-2">
          {mentor.specialty}
        </p>

        <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-100">
          <div className="flex items-center space-x-1 text-slate-600">
            <Clock className="w-4 h-4" />
            <span className="text-xs">{mentor.responseTime}</span>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-500">Starting at</p>
            <p className="text-lg font-bold text-slate-900">${mentor.price}/hr</p>
          </div>
        </div>

        <Link 
          to={`/gig/${mentor.id}`}
          className="block w-full px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium rounded-lg transition-colors text-center"
        >
          View Profile
        </Link>
      </div>
    </div>
  );
}

// Main Browse Mentors Page
export default function BrowseMentorsPage() {
  const { user } = useUser();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [selectedResponse, setSelectedResponse] = useState('all');

  // Filter mentors
  const filteredMentors = ALL_MENTORS.filter((mentor) => {
    const matchesSearch = mentor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mentor.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mentor.university.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'all' || mentor.category === selectedCategory;
    const matchesPrice = mentor.price <= priceRange[1];
    const matchesLevel = selectedLevel === 'all' || mentor.level === selectedLevel;
    const matchesResponse = selectedResponse === 'all' || mentor.responseTime === selectedResponse;

    return matchesSearch && matchesCategory && matchesPrice && matchesLevel && matchesResponse;
  });

  return (
    <div className="min-h-screen bg-slate-50" style={{ fontFamily: 'Inter, sans-serif' }}>
      {user ? <LoggedInNavbar /> : <Navbar />}

      {/* Hero Section */}
      <div className="pt-24 pb-12 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
              Find Your Perfect Mentor
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Browse verified experts from top universities worldwide
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="bg-white border border-slate-200 rounded-lg shadow-sm overflow-hidden">
              <div className="flex items-center p-2">
                <div className="pl-4 pr-3">
                  <Search className="w-5 h-5 text-slate-400" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by name, specialty, or university..."
                  className="flex-1 px-3 py-3 text-slate-900 placeholder-slate-400 focus:outline-none text-sm"
                />
              </div>
            </div>
          </div>

          {/* Trending Tags */}
          <div className="flex items-center justify-center space-x-3 mt-6">
            <span className="text-xs text-slate-500 font-medium flex items-center">
              <TrendingUp className="w-3.5 h-3.5 mr-1" />
              Trending:
            </span>
            <button className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium rounded-full transition-colors">
              Python Experts
            </button>
            <button className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium rounded-full transition-colors">
              Thesis Writing
            </button>
            <button className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium rounded-full transition-colors">
              Data Analysis
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className="lg:w-80 flex-shrink-0">
            <FilterSidebar
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              priceRange={priceRange}
              onPriceRangeChange={setPriceRange}
              selectedLevel={selectedLevel}
              onLevelChange={setSelectedLevel}
              selectedResponse={selectedResponse}
              onResponseChange={setSelectedResponse}
            />
          </div>

          {/* Mentors Grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-slate-600">
                {filteredMentors.length} mentor{filteredMentors.length !== 1 ? 's' : ''} available
              </p>
              <select className="px-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-none focus:border-indigo-600">
                <option>Sort by: Recommended</option>
                <option>Highest Rated</option>
                <option>Lowest Price</option>
                <option>Fastest Response</option>
              </select>
            </div>

            {filteredMentors.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredMentors.map((mentor) => (
                  <MentorCard key={mentor.id} mentor={mentor} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-slate-400" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">No mentors found</h3>
                <p className="text-slate-600 mb-6">Try adjusting your filters or search query</p>
                <button 
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                    setPriceRange([0, 500]);
                    setSelectedLevel('all');
                    setSelectedResponse('all');
                  }}
                  className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium rounded-lg transition-colors"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
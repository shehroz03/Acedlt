import React, { useState } from 'react';
import { 
  Search, 
  GraduationCap, 
  Star, 
  CheckCircle2, 
  User, 
  Bell, 
  Mail, 
  HelpCircle,
  ChevronDown,
  LogOut,
  Settings,
  CreditCard,
  UserCircle2,
  Filter,
  X,
  ChevronRight,
  Menu
} from 'lucide-react';

// Mock Data Schema (same as landing page)
const MOCK_GIGS = [
  {
    id: '1',
    title: 'Expert Python Programming Help & Code Review',
    price: 45,
    rating: 4.9,
    reviewsCount: 127,
    sellerName: 'Dr. Sarah Chen',
    sellerLevel: 'Top Rated Plus',
    category: 'Python',
    imageUrl: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800&q=80',
    deliveryTime: '24 hours',
    verified: true
  },
  {
    id: '2',
    title: 'Nursing Thesis Review & Clinical Research Support',
    price: 89,
    rating: 5.0,
    reviewsCount: 203,
    sellerName: 'Prof. Michael Johnson',
    sellerLevel: 'Top Rated Plus',
    category: 'Thesis',
    imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80',
    deliveryTime: '48 hours',
    verified: true
  },
  {
    id: '3',
    title: 'PhD-Level Thesis Writing & Academic Editing',
    price: 120,
    rating: 4.8,
    reviewsCount: 89,
    sellerName: 'Dr. Emily Rodriguez',
    sellerLevel: 'Top Rated',
    category: 'Thesis',
    imageUrl: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&q=80',
    deliveryTime: '3 days',
    verified: true
  },
  {
    id: '4',
    title: 'React & Frontend Development Mentorship',
    price: 65,
    rating: 4.9,
    reviewsCount: 156,
    sellerName: 'Alex Kumar',
    sellerLevel: 'Top Rated',
    category: 'React',
    imageUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80',
    deliveryTime: '24 hours',
    verified: true
  },
  {
    id: '5',
    title: 'Data Science & Machine Learning Consultation',
    price: 95,
    rating: 5.0,
    reviewsCount: 178,
    sellerName: 'Dr. James Wilson',
    sellerLevel: 'Top Rated Plus',
    category: 'Research',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    deliveryTime: '48 hours',
    verified: true
  },
  {
    id: '6',
    title: 'Statistical Analysis & SPSS for Research Papers',
    price: 75,
    rating: 4.7,
    reviewsCount: 92,
    sellerName: 'Prof. Linda Martinez',
    sellerLevel: 'Level 2',
    category: 'Research',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    deliveryTime: '2 days',
    verified: false
  },
  {
    id: '7',
    title: 'Advanced Python & Django Backend Development',
    price: 85,
    rating: 4.9,
    reviewsCount: 134,
    sellerName: 'David Park',
    sellerLevel: 'Top Rated',
    category: 'Python',
    imageUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80',
    deliveryTime: '24 hours',
    verified: true
  },
  {
    id: '8',
    title: 'Academic Proofreading & APA/MLA Formatting',
    price: 40,
    rating: 4.8,
    reviewsCount: 267,
    sellerName: 'Rebecca Thompson',
    sellerLevel: 'Top Rated',
    category: 'Thesis',
    imageUrl: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=80',
    deliveryTime: '12 hours',
    verified: true
  },
  {
    id: '9',
    title: 'Nursing Care Plans & Evidence-Based Practice',
    price: 55,
    rating: 4.9,
    reviewsCount: 145,
    sellerName: 'Maria Garcia',
    sellerLevel: 'Level 2',
    category: 'Research',
    imageUrl: 'https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=800&q=80',
    deliveryTime: '24 hours',
    verified: true
  },
  {
    id: '10',
    title: 'React Native & Mobile App Development',
    price: 110,
    rating: 5.0,
    reviewsCount: 98,
    sellerName: 'Chris Anderson',
    sellerLevel: 'Top Rated Plus',
    category: 'React',
    imageUrl: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80',
    deliveryTime: '3 days',
    verified: true
  },
  {
    id: '11',
    title: 'Deep Learning & Neural Networks Training',
    price: 150,
    rating: 4.9,
    reviewsCount: 71,
    sellerName: 'Dr. Priya Sharma',
    sellerLevel: 'Top Rated Plus',
    category: 'Python',
    imageUrl: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&q=80',
    deliveryTime: '5 days',
    verified: true
  },
  {
    id: '12',
    title: 'Literature Review & Research Methodology',
    price: 95,
    rating: 4.8,
    reviewsCount: 112,
    sellerName: 'Prof. Thomas Lee',
    sellerLevel: 'Top Rated',
    category: 'Research',
    imageUrl: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800&q=80',
    deliveryTime: '48 hours',
    verified: true
  },
  {
    id: '13',
    title: 'Python Data Analysis & Visualization Expert',
    price: 70,
    rating: 4.8,
    reviewsCount: 156,
    sellerName: 'Jennifer White',
    sellerLevel: 'Level 1',
    category: 'Python',
    imageUrl: 'https://images.unsplash.com/photo-1471107340929-a87cd0f5b5f3?w=800&q=80',
    deliveryTime: '24 hours',
    verified: false
  },
  {
    id: '14',
    title: 'React Component Library & UI Development',
    price: 80,
    rating: 4.9,
    reviewsCount: 189,
    sellerName: 'Robert Chen',
    sellerLevel: 'Top Rated',
    category: 'React',
    imageUrl: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=800&q=80',
    deliveryTime: '24 hours',
    verified: true
  },
  {
    id: '15',
    title: 'Master Thesis Writing & Dissertation Help',
    price: 130,
    rating: 4.7,
    reviewsCount: 78,
    sellerName: 'Amanda Lee',
    sellerLevel: 'Level 1',
    category: 'Thesis',
    imageUrl: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80',
    deliveryTime: '7 days',
    verified: false
  },
  {
    id: '16',
    title: 'Qualitative & Quantitative Research Design',
    price: 105,
    rating: 4.9,
    reviewsCount: 142,
    sellerName: 'Dr. Marcus Brown',
    sellerLevel: 'Top Rated Plus',
    category: 'Research',
    imageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80',
    deliveryTime: '3 days',
    verified: true
  }
];

// User Profile Dropdown Component
function UserProfileDropdown() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
      >
        <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-semibold">
          SS
        </div>
        <ChevronDown className="w-4 h-4 text-slate-600" />
      </button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-30" 
            onClick={() => setIsOpen(false)}
          />
          
          {/* Dropdown Menu */}
          <div className="absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-lg border border-slate-200 z-40 overflow-hidden">
            {/* Header */}
            <div className="px-4 py-3 border-b border-slate-200">
              <p className="font-semibold text-slate-900">Shehroz Shafiq</p>
              <p className="text-sm text-slate-500">shehroz@example.com</p>
            </div>

            {/* Switch Button */}
            <div className="px-4 py-3 border-b border-slate-200">
              <button className="w-full px-4 py-2 border-2 border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors font-medium text-sm">
                Switch to Selling
              </button>
            </div>

            {/* Links */}
            <div className="py-2">
              <a href="#" className="flex items-center px-4 py-2.5 text-slate-700 hover:bg-slate-50 transition-colors">
                <UserCircle2 className="w-5 h-5 mr-3 text-slate-500" />
                Profile
              </a>
              <a href="#" className="flex items-center px-4 py-2.5 text-slate-700 hover:bg-slate-50 transition-colors">
                <Settings className="w-5 h-5 mr-3 text-slate-500" />
                Account Settings
              </a>
              <a href="#" className="flex items-center px-4 py-2.5 text-slate-700 hover:bg-slate-50 transition-colors">
                <CreditCard className="w-5 h-5 mr-3 text-slate-500" />
                Billing & Payments
              </a>
            </div>

            {/* Footer */}
            <div className="border-t border-slate-200 px-4 py-3">
              <div className="flex items-center justify-between text-sm text-slate-600 mb-2">
                <span>English</span>
                <span>$ USD</span>
              </div>
              <button className="flex items-center text-slate-700 hover:text-red-600 transition-colors text-sm font-medium">
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

// Pro Navbar Component
interface ProNavbarProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}

function ProNavbar({ searchTerm, setSearchTerm }: ProNavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-lg bg-white/95 border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left Side: Logo + Search */}
          <div className="flex items-center space-x-6 flex-1">
            {/* Logo */}
            <div className="flex items-center space-x-2 flex-shrink-0">
              <GraduationCap className="w-8 h-8 text-indigo-600" />
              <span className="text-xl font-bold text-slate-900">AcedIt</span>
            </div>

            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-xl">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search for services..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:border-indigo-500 focus:outline-none text-sm text-slate-900 placeholder-slate-400"
                />
              </div>
            </div>

            {/* Navigation Links (Desktop) */}
            <div className="hidden lg:flex items-center space-x-6">
              <a href="#" className="text-slate-600 hover:text-slate-900 transition-colors font-medium">
                Browse
              </a>
              <a href="#" className="text-slate-600 hover:text-slate-900 transition-colors font-medium">
                Become a Mentor
              </a>
            </div>
          </div>

          {/* Right Side: Icons + Profile */}
          <div className="flex items-center space-x-3">
            {/* Notification Bell */}
            <button className="relative p-2 text-slate-600 hover:text-slate-900 transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            {/* Messages */}
            <button className="p-2 text-slate-600 hover:text-slate-900 transition-colors">
              <Mail className="w-5 h-5" />
            </button>

            {/* Help */}
            <button className="p-2 text-slate-600 hover:text-slate-900 transition-colors">
              <HelpCircle className="w-5 h-5" />
            </button>

            {/* Divider */}
            <div className="hidden md:block w-px h-6 bg-slate-200"></div>

            {/* User Profile */}
            <UserProfileDropdown />

            {/* Mobile Menu Toggle */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-slate-600 hover:text-slate-900"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 py-4">
            <div className="space-y-3">
              {/* Mobile Search */}
              <div className="md:hidden mb-4">
                <div className="relative w-full">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search for services..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:border-indigo-500 focus:outline-none text-sm text-slate-900 placeholder-slate-400"
                  />
                </div>
              </div>
              <a href="#" className="block px-4 py-2 text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-colors font-medium">
                Browse
              </a>
              <a href="#" className="block px-4 py-2 text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-colors font-medium">
                Become a Mentor
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

// Breadcrumbs Component
function Breadcrumbs() {
  return (
    <div className="flex items-center space-x-2 text-sm text-slate-600 mb-6">
      <a href="#" className="hover:text-indigo-600 transition-colors">Home</a>
      <ChevronRight className="w-4 h-4" />
      <a href="#" className="hover:text-indigo-600 transition-colors">Browse</a>
      <ChevronRight className="w-4 h-4" />
      <span className="text-slate-900 font-medium">Search Results</span>
    </div>
  );
}

// Filters Sidebar Component
interface FiltersSidebarProps {
  filters: Filters;
  setFilters: React.Dispatch<React.SetStateAction<Filters>>;
  isMobileOpen: boolean;
  setIsMobileOpen: (open: boolean) => void;
}

interface Filters {
  categories: string[];
  verifiedOnly: boolean;
  plagiarismFree: boolean;
  sellerLevels: string[];
  minPrice: string;
  maxPrice: string;
  deliveryTime: string;
}

function FiltersSidebar({ filters, setFilters, isMobileOpen, setIsMobileOpen }: FiltersSidebarProps) {
  const categories = ['Python', 'Thesis', 'Research', 'React'];
  const sellerLevels = ['New', 'Level 1', 'Level 2', 'Top Rated', 'Top Rated Plus'];
  const deliveryOptions = [
    { label: '24 hours', value: '24h' },
    { label: '3 days', value: '3d' },
    { label: 'Any time', value: 'any' }
  ];

  const toggleCategory = (category: string) => {
    setFilters(prev => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter(c => c !== category)
        : [...prev.categories, category]
    }));
  };

  const toggleSellerLevel = (level: string) => {
    setFilters(prev => ({
      ...prev,
      sellerLevels: prev.sellerLevels.includes(level)
        ? prev.sellerLevels.filter(l => l !== level)
        : [...prev.sellerLevels, level]
    }));
  };

  const sidebarContent = (
    <div className="space-y-6">
      {/* Categories */}
      <div>
        <h3 className="font-semibold text-slate-900 mb-3">Categories</h3>
        <div className="space-y-2">
          {categories.map(category => (
            <label key={category} className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.categories.includes(category)}
                onChange={() => toggleCategory(category)}
                className="w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500"
              />
              <span className="text-sm text-slate-700">{category}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Service Options */}
      <div>
        <h3 className="font-semibold text-slate-900 mb-3">Service Options</h3>
        <div className="space-y-2">
          <label className="flex items-center justify-between cursor-pointer">
            <span className="text-sm text-slate-700">Verified Mentors</span>
            <button
              onClick={() => setFilters(prev => ({ ...prev, verifiedOnly: !prev.verifiedOnly }))}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                filters.verifiedOnly ? 'bg-indigo-600' : 'bg-slate-300'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  filters.verifiedOnly ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </label>
          <label className="flex items-center justify-between cursor-pointer">
            <span className="text-sm text-slate-700">Plagiarism Free</span>
            <button
              onClick={() => setFilters(prev => ({ ...prev, plagiarismFree: !prev.plagiarismFree }))}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                filters.plagiarismFree ? 'bg-indigo-600' : 'bg-slate-300'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  filters.plagiarismFree ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </label>
        </div>
      </div>

      {/* Seller Level */}
      <div>
        <h3 className="font-semibold text-slate-900 mb-3">Seller Level</h3>
        <div className="space-y-2">
          {sellerLevels.map(level => (
            <label key={level} className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.sellerLevels.includes(level)}
                onChange={() => toggleSellerLevel(level)}
                className="w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500"
              />
              <span className="text-sm text-slate-700">{level}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Budget */}
      <div>
        <h3 className="font-semibold text-slate-900 mb-3">Budget</h3>
        <div className="space-y-2">
          <input
            type="number"
            placeholder="Min"
            value={filters.minPrice}
            onChange={(e) => setFilters(prev => ({ ...prev, minPrice: e.target.value }))}
            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:border-indigo-500 focus:outline-none"
          />
          <input
            type="number"
            placeholder="Max"
            value={filters.maxPrice}
            onChange={(e) => setFilters(prev => ({ ...prev, maxPrice: e.target.value }))}
            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:border-indigo-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Delivery Time */}
      <div>
        <h3 className="font-semibold text-slate-900 mb-3">Delivery Time</h3>
        <div className="space-y-2">
          {deliveryOptions.map(option => (
            <label key={option.value} className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="deliveryTime"
                checked={filters.deliveryTime === option.value}
                onChange={() => setFilters(prev => ({ ...prev, deliveryTime: option.value }))}
                className="w-4 h-4 text-indigo-600 border-slate-300 focus:ring-indigo-500"
              />
              <span className="text-sm text-slate-700">{option.label}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:block w-64 flex-shrink-0">
        <div className="sticky top-20 bg-white rounded-xl border border-slate-200 p-6">
          {sidebarContent}
        </div>
      </div>

      {/* Mobile Filter Button */}
      <button
        onClick={() => setIsMobileOpen(true)}
        className="lg:hidden fixed bottom-6 right-6 z-40 bg-indigo-600 text-white px-6 py-3 rounded-full shadow-lg flex items-center space-x-2 hover:bg-indigo-700 transition-colors"
      >
        <Filter className="w-5 h-5" />
        <span className="font-medium">Filters</span>
      </button>

      {/* Mobile Filter Overlay */}
      {isMobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/50"
            onClick={() => setIsMobileOpen(false)}
          />
          
          {/* Sidebar */}
          <div className="absolute right-0 top-0 bottom-0 w-80 max-w-full bg-white shadow-xl overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-slate-900">Filters</h2>
                <button
                  onClick={() => setIsMobileOpen(false)}
                  className="p-2 text-slate-600 hover:text-slate-900"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              {sidebarContent}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// Gig Card Component
interface GigCardProps {
  gig: typeof MOCK_GIGS[0];
}

function GigCard({ gig }: GigCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden group">
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={gig.imageUrl}
          alt={gig.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {gig.verified && (
          <div className="absolute top-3 right-3 bg-emerald-500 text-white px-2 py-1 rounded-lg flex items-center space-x-1 text-xs font-medium">
            <CheckCircle2 className="w-3 h-3" />
            <span>Verified</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Seller Info */}
        <div className="flex items-center space-x-2 mb-2">
          <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-slate-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-900">{gig.sellerName}</p>
            <p className="text-xs text-slate-500">{gig.sellerLevel}</p>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-slate-900 font-medium mb-2 line-clamp-2 min-h-[2.5rem]">
          {gig.title}
        </h3>

        {/* Rating */}
        <div className="flex items-center space-x-1 mb-3">
          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          <span className="text-sm font-semibold text-slate-900">{gig.rating}</span>
          <span className="text-sm text-slate-500">({gig.reviewsCount})</span>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
          <span className="text-sm text-slate-500">Starting at</span>
          <span className="text-xl font-bold text-slate-900">${gig.price}</span>
        </div>
      </div>
    </div>
  );
}

// Main Search Results Page Component
export default function SearchResultsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('relevance');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [filters, setFilters] = useState<Filters>({
    categories: [],
    verifiedOnly: false,
    plagiarismFree: false,
    sellerLevels: [],
    minPrice: '',
    maxPrice: '',
    deliveryTime: 'any'
  });

  // Apply filters to gigs
  const filteredGigs = MOCK_GIGS.filter((gig) => {
    // Search term filter
    const searchLower = searchTerm.toLowerCase();
    const matchesSearch = 
      gig.title.toLowerCase().includes(searchLower) ||
      gig.category.toLowerCase().includes(searchLower) ||
      gig.sellerName.toLowerCase().includes(searchLower);

    if (!matchesSearch) return false;

    // Category filter
    if (filters.categories.length > 0 && !filters.categories.includes(gig.category)) {
      return false;
    }

    // Verified filter
    if (filters.verifiedOnly && !gig.verified) {
      return false;
    }

    // Seller level filter
    if (filters.sellerLevels.length > 0 && !filters.sellerLevels.includes(gig.sellerLevel)) {
      return false;
    }

    // Price filter
    if (filters.minPrice && gig.price < parseInt(filters.minPrice)) {
      return false;
    }
    if (filters.maxPrice && gig.price > parseInt(filters.maxPrice)) {
      return false;
    }

    // Delivery time filter
    if (filters.deliveryTime === '24h' && gig.deliveryTime !== '24 hours' && gig.deliveryTime !== '12 hours') {
      return false;
    }
    if (filters.deliveryTime === '3d' && !gig.deliveryTime.includes('days') && !gig.deliveryTime.includes('hours')) {
      return false;
    }

    return true;
  });

  // Sort gigs
  const sortedGigs = [...filteredGigs].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0; // relevance (default order)
  });

  return (
    <div className="min-h-screen bg-slate-50">
      <ProNavbar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Breadcrumbs />

        <div className="flex gap-6">
          {/* Filters Sidebar */}
          <FiltersSidebar 
            filters={filters} 
            setFilters={setFilters}
            isMobileOpen={isMobileFilterOpen}
            setIsMobileOpen={setIsMobileFilterOpen}
          />

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Top Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              <div>
                <h1 className="text-2xl font-bold text-slate-900 mb-1">
                  {searchTerm ? `Results for "${searchTerm}"` : 'All Services'}
                </h1>
                <p className="text-slate-600">
                  {sortedGigs.length} {sortedGigs.length === 1 ? 'service' : 'services'} available
                </p>
              </div>

              {/* Sort Dropdown */}
              <div className="flex items-center space-x-2">
                <span className="text-sm text-slate-600">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-900 focus:border-indigo-500 focus:outline-none bg-white"
                >
                  <option value="relevance">Relevance</option>
                  <option value="rating">Rating</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Gig Grid */}
            {sortedGigs.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedGigs.map((gig) => (
                  <GigCard key={gig.id} gig={gig} />
                ))}
              </div>
            ) : (
              // Empty State
              <div className="text-center py-16 bg-white rounded-xl border border-slate-200">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-100 rounded-full mb-4">
                  <Search className="w-8 h-8 text-slate-400" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">No services found</h3>
                <p className="text-slate-600 mb-6">
                  Try adjusting your filters or search term
                </p>
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setFilters({
                      categories: [],
                      verifiedOnly: false,
                      plagiarismFree: false,
                      sellerLevels: [],
                      minPrice: '',
                      maxPrice: '',
                      deliveryTime: 'any'
                    });
                  }}
                  className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { 
  MapPin, 
  Globe, 
  Star, 
  Clock,
  CheckCircle2,
  Award,
  Briefcase,
  GraduationCap,
  Users,
  TrendingUp,
  MessageCircle,
  Share2,
  ThumbsUp,
  ChevronLeft,
  Search,
  Bell,
  Mail,
  HelpCircle,
  ChevronDown,
  LogOut,
  Settings,
  CreditCard,
  UserCircle2,
  Menu,
  ExternalLink,
  Calendar,
  ShieldCheck
} from 'lucide-react';

// Mock Seller Profile Data (matching SellerProfile.tsx)
const SELLER_PROFILE_DATA = {
  basicInfo: {
    name: 'Shehroz Shafiq',
    username: '@academicmentor_cs',
    location: 'Lahore, Pakistan',
    avatar: 'SS',
    level: 'Level 2 ◆◆',
    memberSince: 'January 2023',
    responseTime: '1 hour',
    languages: ['English', 'Urdu']
  },
  professionalTitle: 'Senior CS Mentor | Expert in Technical Thesis & FYP Implementation',
  about: 'Dedicated to empowering students through academic excellence and technical mentorship. I specialize in guiding university students through complex computer science coursework, including assignment development, FYP implementation, and thesis documentation. With hands-on experience in projects like TourEase (Flutter), SocialVibing (MERN Stack), and ScholarIQ (AI Platform), I provide real-world expertise to help students master both theory and practical application. My mission is to bridge the gap between classroom concepts and industry-ready solutions.',
  stats: {
    rating: 5.0,
    reviews: 47,
    ordersCompleted: 82,
    onTimeDelivery: 98
  },
  workExperience: [
    {
      title: 'Academic Project Specialist & CS Mentor',
      company: 'University of Lahore (UOL) - Peer Mentorship',
      duration: 'Jan 2023 - Present',
      location: 'Lahore, Pakistan',
      description: 'Guiding 7th-semester peers and junior students through complex CS curriculum, FYPs, and technical assignments',
      highlights: [
        'Mentored 25+ students in completing their Final Year Projects (FYPs) with distinction grades',
        'Guided students through TourEase implementation: Multi-role booking system using Flutter & Firebase',
        'Assisted in SocialVibing development: Full-stack SaaS platform teaching MERN architecture patterns',
        'Specialized in technical documentation, algorithm design, and code optimization for academic projects',
        'Helped students understand Python automation and data analysis for research projects'
      ]
    }
  ],
  skills: [
    { name: 'Web Application Assignments (React/MERN)', level: 'Expert', icon: '⚛️' },
    { name: 'Mobile App Development (Flutter/React Native)', level: 'Expert', icon: '📱' },
    { name: 'FYP & Thesis Mentorship', level: 'Expert', icon: '🎓' },
    { name: 'Technical Report Writing', level: 'Expert', icon: '📝' },
    { name: 'Algorithm Logic Design', level: 'Expert', icon: '🧮' },
    { name: 'Data Analysis & Research Automation (Python)', level: 'Expert', icon: '🐍' },
    { name: 'Database Design (SQL/NoSQL)', level: 'Expert', icon: '🗄️' },
    { name: 'API Development & Integration', level: 'Expert', icon: '🔌' }
  ],
  education: [
    {
      degree: 'Bachelor of Computer Science',
      institution: 'University of Lahore (UOL)',
      year: '7th Semester • Expected 2025 • CGPA: 3.8/4.0'
    }
  ],
  certifications: [
    'Google Flutter Development Certificate',
    'MongoDB Certified Developer',
    'AWS Cloud Practitioner'
  ]
};

// Mock Active Gigs
const SELLER_GIGS = [
  {
    id: '1',
    title: 'I will develop your Flutter mobile app with Firebase integration',
    price: 350,
    rating: 5.0,
    reviews: 23,
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80',
    orders: 45,
    category: 'Mobile Development'
  },
  {
    id: '2',
    title: 'I will create MERN stack web application for your assignment',
    price: 300,
    rating: 5.0,
    reviews: 18,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    orders: 28,
    category: 'Web Development'
  },
  {
    id: '3',
    title: 'I will write your data science thesis with Python code',
    price: 450,
    rating: 5.0,
    reviews: 12,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    orders: 19,
    category: 'Data Science'
  }
];

// Mock Reviews
const SELLER_REVIEWS = [
  {
    id: '1',
    userName: 'Ahmed Hassan',
    userAvatar: 'AH',
    country: 'Pakistan',
    rating: 5,
    date: 'March 18, 2026',
    comment: 'Outstanding work on my FYP! Shehroz delivered a complete Flutter tourism app with Firebase backend. The multi-role system was perfectly implemented and my supervisor was extremely impressed. Got an A+ grade!',
    gigTitle: 'Flutter Mobile App Development',
    helpful: 32
  },
  {
    id: '2',
    userName: 'Fatima Khan',
    userAvatar: 'FK',
    country: 'Pakistan',
    rating: 5,
    date: 'March 12, 2026',
    comment: 'Excellent Flutter developer! Helped me complete my mobile app assignment with clean code and proper documentation. Very responsive and patient with my questions.',
    gigTitle: 'Flutter Mobile App Development',
    helpful: 28
  },
  {
    id: '3',
    userName: 'Bilal Ahmed',
    userAvatar: 'BA',
    country: 'Pakistan',
    rating: 5,
    date: 'March 5, 2026',
    comment: 'Best investment for my FYP! The app quality exceeded expectations. Firebase integration was smooth, and the technical documentation helped me understand every aspect.',
    gigTitle: 'MERN Stack Web Application',
    helpful: 21
  },
  {
    id: '4',
    userName: 'Sara Ali',
    userAvatar: 'SA',
    country: 'Pakistan',
    rating: 5,
    date: 'February 28, 2026',
    comment: 'Professional and knowledgeable! Shehroz guided me through my Flutter assignment step-by-step. The code was well-structured and easy to understand. Got full marks!',
    gigTitle: 'Flutter Mobile App Development',
    helpful: 19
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
          <div 
            className="fixed inset-0 z-30" 
            onClick={() => setIsOpen(false)}
          />
          
          <div className="absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-lg border border-slate-200 z-40 overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-200">
              <p className="font-semibold text-slate-900">Shehroz Shafiq</p>
              <p className="text-sm text-slate-500">shehroz@example.com</p>
            </div>

            <div className="px-4 py-3 border-b border-slate-200">
              <button className="w-full px-4 py-2 border-2 border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors font-medium text-sm">
                Switch to Selling
              </button>
            </div>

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

// Navbar Component
interface NavbarProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  onLogoClick?: () => void;
}

function Navbar({ searchTerm, setSearchTerm, onLogoClick }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-lg bg-white/95 border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-6 flex-1">
            <button 
              onClick={onLogoClick}
              className="flex items-center space-x-2 flex-shrink-0 hover:opacity-80 transition-opacity"
            >
              <GraduationCap className="w-8 h-8 text-indigo-600" />
              <span className="text-xl font-bold text-slate-900">AcedIt</span>
            </button>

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

            <div className="hidden lg:flex items-center space-x-6">
              <a href="#" className="text-slate-600 hover:text-slate-900 transition-colors font-medium">
                Browse
              </a>
              <a href="#" className="text-slate-600 hover:text-slate-900 transition-colors font-medium">
                Become a Mentor
              </a>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button className="relative p-2 text-slate-600 hover:text-slate-900 transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            <button className="p-2 text-slate-600 hover:text-slate-900 transition-colors">
              <Mail className="w-5 h-5" />
            </button>

            <button className="p-2 text-slate-600 hover:text-slate-900 transition-colors">
              <HelpCircle className="w-5 h-5" />
            </button>

            <div className="hidden md:block w-px h-6 bg-slate-200"></div>

            <UserProfileDropdown />

            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-slate-600 hover:text-slate-900"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 py-4">
            <div className="space-y-3">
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

// Gig Card Component
interface GigCardProps {
  gig: typeof SELLER_GIGS[0];
  onClick?: () => void;
}

function GigCard({ gig, onClick }: GigCardProps) {
  return (
    <button
      onClick={onClick}
      className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg transition-all duration-300 group text-left w-full"
    >
      <div className="relative h-48 overflow-hidden bg-slate-100">
        <img
          src={gig.image}
          alt={gig.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 right-3 bg-white px-2 py-1 rounded-lg text-sm font-semibold text-slate-900">
          ${gig.price}
        </div>
      </div>

      <div className="p-4">
        <p className="text-slate-600 text-xs mb-2">{gig.category}</p>
        <h3 className="font-semibold text-slate-900 mb-3 line-clamp-2 group-hover:text-indigo-600 transition-colors">
          {gig.title}
        </h3>

        <div className="flex items-center justify-between pt-3 border-t border-slate-200">
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="font-semibold text-slate-900 text-sm">{gig.rating}</span>
            <span className="text-slate-500 text-sm">({gig.reviews})</span>
          </div>
          <div className="text-xs text-slate-500">{gig.orders} orders</div>
        </div>
      </div>
    </button>
  );
}

// Review Card Component
interface ReviewCardProps {
  review: typeof SELLER_REVIEWS[0];
}

function ReviewCard({ review }: ReviewCardProps) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6">
      <div className="flex items-start space-x-3 mb-3">
        <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-semibold flex-shrink-0">
          {review.userAvatar}
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <div>
              <h4 className="font-semibold text-slate-900">{review.userName}</h4>
              <p className="text-sm text-slate-500">{review.country}</p>
            </div>
            <span className="text-sm text-slate-500">{review.date}</span>
          </div>

          <div className="flex items-center mb-2">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < review.rating
                    ? 'fill-yellow-400 text-yellow-400'
                    : 'fill-slate-200 text-slate-200'
                }`}
              />
            ))}
          </div>

          <p className="text-slate-700 text-sm mb-2">{review.comment}</p>
          
          <div className="flex items-center justify-between pt-2 border-t border-slate-100">
            <p className="text-xs text-slate-500">Purchased: {review.gigTitle}</p>
            <button className="flex items-center text-sm text-slate-500 hover:text-slate-700 transition-colors">
              <ThumbsUp className="w-3 h-3 mr-1" />
              Helpful ({review.helpful})
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Main Public Seller Profile Component
export default function PublicSellerProfile() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'gigs' | 'reviews'>('gigs');
  const navigate = useNavigate();
  const seller = SELLER_PROFILE_DATA;

  const handleLogoClick = () => {
    navigate('/');
  };

  const handleBackClick = () => {
    navigate(-1);
  };

  const handleGigClick = (gigId: string) => {
    navigate('/gig-detail');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar 
        searchTerm={searchTerm} 
        setSearchTerm={setSearchTerm} 
        onLogoClick={handleLogoClick}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <button
          onClick={handleBackClick}
          className="flex items-center space-x-2 text-slate-600 hover:text-slate-900 transition-colors mb-6 group"
        >
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="font-medium">Back</span>
        </button>

        {/* Profile Header */}
        <div className="bg-white rounded-xl border border-slate-200 p-8 mb-6">
          <div className="flex flex-col md:flex-row md:items-start md:space-x-6">
            {/* Avatar */}
            <div className="flex-shrink-0 mb-4 md:mb-0">
              <div className="w-32 h-32 rounded-full bg-indigo-600 flex items-center justify-center text-white text-4xl font-bold ring-4 ring-indigo-100">
                {seller.basicInfo.avatar}
              </div>
            </div>

            {/* Info */}
            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-slate-900 mb-2">{seller.basicInfo.name}</h1>
                  <p className="text-lg text-slate-600 mb-3">{seller.professionalTitle}</p>
                  
                  <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600 mb-4">
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-1 text-slate-500" />
                      {seller.basicInfo.location}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1 text-slate-500" />
                      Member since {seller.basicInfo.memberSince}
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1 text-slate-500" />
                      Avg. response time: {seller.basicInfo.responseTime}
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 mb-3">
                    <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-sm font-medium rounded-lg">
                      {seller.basicInfo.level}
                    </span>
                    <ShieldCheck className="w-5 h-5 text-indigo-600" />
                    <span className="text-sm text-slate-600">Verified Seller</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col space-y-3 mt-4 md:mt-0">
                  <button className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold transition-colors flex items-center justify-center">
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Contact Me
                  </button>
                  <button className="px-6 py-3 border-2 border-slate-200 hover:border-slate-300 text-slate-700 rounded-lg font-semibold transition-colors flex items-center justify-center">
                    <Share2 className="w-5 h-5 mr-2" />
                    Share Profile
                  </button>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-slate-200">
                <div>
                  <div className="flex items-center space-x-1 mb-1">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <span className="text-2xl font-bold text-slate-900">{seller.stats.rating}</span>
                  </div>
                  <p className="text-sm text-slate-600">{seller.stats.reviews} reviews</p>
                </div>
                <div>
                  <div className="text-2xl font-bold text-slate-900 mb-1">{seller.stats.ordersCompleted}</div>
                  <p className="text-sm text-slate-600">Orders completed</p>
                </div>
                <div>
                  <div className="text-2xl font-bold text-slate-900 mb-1">{seller.stats.onTimeDelivery}%</div>
                  <p className="text-sm text-slate-600">On-time delivery</p>
                </div>
                <div>
                  <div className="text-2xl font-bold text-slate-900 mb-1">{SELLER_GIGS.length}</div>
                  <p className="text-sm text-slate-600">Active gigs</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - About & Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Tabs */}
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
              <div className="flex border-b border-slate-200">
                <button
                  onClick={() => setActiveTab('gigs')}
                  className={`flex-1 px-6 py-4 font-semibold transition-colors ${
                    activeTab === 'gigs'
                      ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50/50'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Active Gigs ({SELLER_GIGS.length})
                </button>
                <button
                  onClick={() => setActiveTab('reviews')}
                  className={`flex-1 px-6 py-4 font-semibold transition-colors ${
                    activeTab === 'reviews'
                      ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50/50'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Reviews ({seller.stats.reviews})
                </button>
              </div>

              <div className="p-6">
                {activeTab === 'gigs' ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {SELLER_GIGS.map((gig) => (
                      <GigCard key={gig.id} gig={gig} onClick={() => handleGigClick(gig.id)} />
                    ))}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {SELLER_REVIEWS.map((review) => (
                      <ReviewCard key={review.id} review={review} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            {/* About Section */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h2 className="text-xl font-bold text-slate-900 mb-4">About</h2>
              <p className="text-slate-700 text-sm leading-relaxed">{seller.about}</p>
            </div>

            {/* Skills */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h2 className="text-xl font-bold text-slate-900 mb-4">Skills</h2>
              <div className="space-y-3">
                {seller.skills.map((skill, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-xl">{skill.icon}</span>
                      <span className="text-sm text-slate-700">{skill.name}</span>
                    </div>
                    <span className="text-xs px-2 py-1 bg-slate-100 text-slate-600 rounded">
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Experience */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
                <Briefcase className="w-5 h-5 mr-2 text-slate-600" />
                Experience
              </h2>
              {seller.workExperience.map((exp, index) => (
                <div key={index}>
                  <h3 className="font-semibold text-slate-900 mb-1">{exp.title}</h3>
                  <p className="text-sm text-slate-600 mb-1">{exp.company}</p>
                  <p className="text-xs text-slate-500 mb-2">{exp.duration}</p>
                  <p className="text-sm text-slate-700 mb-3">{exp.description}</p>
                  <ul className="space-y-1">
                    {exp.highlights.slice(0, 3).map((highlight, idx) => (
                      <li key={idx} className="text-xs text-slate-600 flex items-start">
                        <CheckCircle2 className="w-3 h-3 text-emerald-500 mr-2 flex-shrink-0 mt-0.5" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Education */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
                <GraduationCap className="w-5 h-5 mr-2 text-slate-600" />
                Education
              </h2>
              {seller.education.map((edu, index) => (
                <div key={index}>
                  <h3 className="font-semibold text-slate-900 mb-1">{edu.degree}</h3>
                  <p className="text-sm text-slate-600 mb-1">{edu.institution}</p>
                  <p className="text-xs text-slate-500">{edu.year}</p>
                </div>
              ))}
            </div>

            {/* Languages */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
                <Globe className="w-5 h-5 mr-2 text-slate-600" />
                Languages
              </h2>
              <div className="space-y-2">
                {seller.basicInfo.languages.map((lang, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm text-slate-700">{lang}</span>
                    <span className="text-xs px-2 py-1 bg-slate-100 text-slate-600 rounded">
                      Fluent
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router';
import {
  Search,
  GraduationCap,
  Star,
  Award,
  CheckCircle2,
  Shield,
  Zap,
  Users,
  CreditCard,
  Code,
  BookOpen,
  FileText,
  Database,
  BarChart3,
  Pen,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Check
} from 'lucide-react';
import { toast } from 'sonner';
import { ImageWithFallback } from './figma/ImageWithFallback';
import AuthModal from './AuthModal';
import Navbar from './Navbar';
import LoggedInNavbar from './LoggedInNavbar';
import Footer from './Footer';
import { useUser } from '../context/UserContext';

// Hero Slider Images
const HERO_SLIDES = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920',
    alt: 'Student writing mathematics'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920',
    alt: 'Code editor screen'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920',
    alt: 'Mentor discussion'
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920',
    alt: 'Academic study environment'
  }
];

// Elite Mentors Data
const ELITE_MENTORS = [
  {
    id: 1,
    name: 'Dr. Sarah Chen',
    university: 'Oxford University',
    badge: 'PhD Verified',
    specialty: 'Computer Science',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    rating: 4.9,
    reviews: 234
  },
  {
    id: 2,
    name: 'Prof. Michael Ross',
    university: 'MIT',
    badge: 'Expert',
    specialty: 'Data Science',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    rating: 5.0,
    reviews: 187
  },
  {
    id: 3,
    name: 'Dr. Emily Watson',
    university: 'Harvard University',
    badge: 'PhD Verified',
    specialty: 'Academic Writing',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    rating: 4.8,
    reviews: 312
  },
  {
    id: 4,
    name: 'Dr. James Liu',
    university: 'Stanford University',
    badge: 'Expert',
    specialty: 'Statistics & Analysis',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    rating: 5.0,
    reviews: 198
  },
  {
    id: 5,
    name: 'Dr. Amara Okafor',
    university: 'University of London',
    badge: 'PhD Verified',
    specialty: 'Research Methods',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    rating: 4.9,
    reviews: 276
  },
  {
    id: 6,
    name: 'Prof. David Park',
    university: 'Cambridge University',
    badge: 'Expert',
    specialty: 'Engineering',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    rating: 4.7,
    reviews: 142
  }
];

// Categories Data
const CATEGORIES = [
  { id: 1, title: 'Programming', icon: <Code className="w-6 h-6" />, count: '2,400+ mentors' },
  { id: 2, title: 'Thesis Writing', icon: <Pen className="w-6 h-6" />, count: '1,800+ mentors' },
  { id: 3, title: 'Data Analysis', icon: <Database className="w-6 h-6" />, count: '1,200+ mentors' },
  { id: 4, title: 'Research', icon: <BookOpen className="w-6 h-6" />, count: '2,100+ mentors' },
  { id: 5, title: 'Statistics', icon: <BarChart3 className="w-6 h-6" />, count: '980+ mentors' },
  { id: 6, title: 'Academic Writing', icon: <FileText className="w-6 h-6" />, count: '1,500+ mentors' }
];

// Trust Values
const TRUST_VALUES = [
  {
    icon: <Zap className="w-8 h-8" />,
    title: 'Get Results Fast',
    description: 'Match with your ideal mentor in under 5 minutes and start improving today'
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: 'Never Stress Alone Again',
    description: 'Get instant help when deadlines loom—mentors available 24/7'
  },
  {
    icon: <Award className="w-8 h-8" />,
    title: 'Boost Your Grades',
    description: 'Students see an average GPA improvement of 0.8 points within one semester'
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: 'Risk-Free Guarantee',
    description: 'Love your results or get your money back—no questions asked'
  }
];

// Professional Navbar
interface LandingPageProps {
  onJoinClick: () => void;
}

// Professional Navbar
function ProfessionalNavbar({ 
  onSignInClick, 
  onJoinClick 
}: { 
  onSignInClick: () => void;
  onJoinClick: () => void;
}) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-slate-200" style={{ fontFamily: 'Inter, sans-serif' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left: Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-7 h-7 bg-indigo-600 rounded-lg flex items-center justify-center">
              <GraduationCap className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-semibold text-slate-900">AcedIt</span>
          </Link>

          {/* Center: Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/browse-mentors" className="text-slate-600 hover:text-slate-900 transition-colors text-sm font-medium">
              Browse Mentors
            </Link>
            <Link to="/how-it-works" className="text-slate-600 hover:text-slate-900 transition-colors text-sm font-medium">
              How It Works
            </Link>
            <Link to="/for-mentors" className="text-slate-600 hover:text-slate-900 transition-colors text-sm font-medium">
              For Mentors
            </Link>
          </div>

          {/* Right: Auth Buttons */}
          <div className="flex items-center space-x-6">
            <button 
              onClick={onSignInClick}
              className="text-slate-600 hover:text-slate-900 transition-colors text-sm font-medium"
            >
              Sign In
            </button>
            <button 
              onClick={onJoinClick}
              className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium rounded-lg transition-colors"
            >
              Join AcedIt
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

// High-End Hero Section with Image Slider
function HighEndHero() {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-play slider - changes every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative max-h-[90vh] min-h-[600px] overflow-hidden pt-32 pb-20 px-6" style={{ fontFamily: 'Inter, sans-serif' }}>
      {/* Image Slider Background */}
      <div className="absolute inset-0">
        {HERO_SLIDES.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <ImageWithFallback
              src={slide.image}
              alt={slide.alt}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
        
        {/* Dark gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Hero Content */}
        <div className="text-center mb-12">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
            Elevate your academic<br />performance.
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto font-normal">
            Connect with the world's top 1% academic mentors.
          </p>
        </div>

        {/* The Masterpiece Search Bar */}
        <div className="max-w-3xl mx-auto mb-12">
          <div className="bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden">
            <div className="flex items-center p-2">
              <div className="pl-4 pr-3 flex items-center justify-center">
                <Search className="w-5 h-5 text-slate-400" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="What do you need help with?"
                className="flex-1 px-3 py-4 text-slate-900 placeholder-slate-400 focus:outline-none text-base"
              />
              <button className="px-8 py-3 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium rounded-lg transition-colors mr-2">
                Search
              </button>
            </div>
          </div>
        </div>

        {/* Trust Row - Grayscale University Logos */}
        <div className="text-center">
          <p className="text-xs text-white/60 uppercase tracking-wider mb-6 font-medium">
            Trusted by students worldwide
          </p>
          <div className="flex items-center justify-center space-x-12">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center mb-2 border border-white/20">
                <span className="text-xs font-bold text-white">OX</span>
              </div>
              <span className="text-xs text-white/80">Oxford</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center mb-2 border border-white/20">
                <span className="text-xs font-bold text-white">HU</span>
              </div>
              <span className="text-xs text-white/80">Harvard</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center mb-2 border border-white/20">
                <span className="text-xs font-bold text-white">MIT</span>
              </div>
              <span className="text-xs text-white/80">MIT</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center mb-2 border border-white/20">
                <span className="text-xs font-bold text-white">SU</span>
              </div>
              <span className="text-xs text-white/80">Stanford</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center mb-2 border border-white/20">
                <span className="text-xs font-bold text-white">UOL</span>
              </div>
              <span className="text-xs text-white/80">London</span>
            </div>
          </div>
        </div>

        {/* Slider Indicators */}
        <div className="flex justify-center space-x-2 mt-8">
          {HERO_SLIDES.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`transition-all ${
                currentSlide === index 
                  ? 'w-8 h-2 bg-white' 
                  : 'w-2 h-2 bg-white/40 hover:bg-white/60'
              } rounded-full`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// Elite Mentor Carousel
function EliteMentorCarousel() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 340;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="py-24 bg-white px-6" style={{ fontFamily: 'Inter, sans-serif' }}>
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-4xl font-bold text-slate-900 mb-3">
              Learn From the Best in Your Field
            </h2>
            <p className="text-lg text-slate-500">
              Every mentor is PhD-verified and teaches at a top-ranked university
            </p>
          </div>

          {/* Scroll Controls */}
          <div className="hidden sm:flex space-x-3">
            <button
              onClick={() => scroll('left')}
              className="p-3 bg-white border border-slate-200 rounded-lg hover:border-slate-300 transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-slate-600" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-3 bg-white border border-slate-200 rounded-lg hover:border-slate-300 transition-colors"
            >
              <ChevronRight className="w-5 h-5 text-slate-600" />
            </button>
          </div>
        </div>

        {/* Horizontal Scrolling Cards */}
        <div
          ref={scrollContainerRef}
          className="flex space-x-6 overflow-x-auto scrollbar-hide pb-4 snap-x snap-mandatory"
        >
          {ELITE_MENTORS.map((mentor) => (
            <div key={mentor.id} className="flex-shrink-0 w-80 snap-center group">
              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300">
                {/* Mentor Portrait */}
                <div className="relative h-80 overflow-hidden bg-slate-50">
                  <ImageWithFallback
                    src={mentor.image}
                    alt={mentor.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Rating Badge */}
                  <div className="absolute top-4 left-4">
                    <div className="bg-white px-3 py-1.5 rounded-lg shadow-md flex items-center space-x-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-semibold text-slate-900">{mentor.rating}</span>
                      <span className="text-xs text-slate-500">({mentor.reviews})</span>
                    </div>
                  </div>
                </div>

                {/* Mentor Info */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900 mb-1">
                        {mentor.name}
                      </h3>
                      <p className="text-sm text-slate-500">{mentor.university}</p>
                    </div>
                    <span className="px-2 py-1 bg-indigo-50 text-indigo-600 text-xs font-medium rounded">
                      {mentor.badge}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 mb-4">{mentor.specialty}</p>
                  <button className="w-full px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium rounded-lg transition-colors">
                    View Profile
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Categories Grid
function CategoriesGrid() {
  return (
    <div className="py-24 bg-slate-50 px-6" style={{ fontFamily: 'Inter, sans-serif' }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Whatever You're Struggling With, We've Got You Covered
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Thousands of experts ready to help—from programming to thesis writing
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES.map((category) => (
            <div key={category.id} className="group cursor-pointer">
              <div className="bg-white border border-slate-200 rounded-lg p-6 text-center hover:border-slate-300 hover:shadow-md transition-all">
                <div className="flex justify-center mb-3 text-slate-600 group-hover:text-slate-900 transition-colors">
                  {category.icon}
                </div>
                <h3 className="font-semibold text-slate-900 mb-1 text-sm">
                  {category.title}
                </h3>
                <p className="text-xs text-slate-500">
                  {category.count}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Trust & Values Bento Grid
function TrustValuesBento() {
  return (
    <div className="py-24 bg-white px-6" style={{ fontFamily: 'Inter, sans-serif' }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Why Choose AcedIt?
          </h2>
          <p className="text-lg text-slate-500">
            The trusted platform for academic excellence
          </p>
        </div>

        {/* Bento Grid with 1px borders */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRUST_VALUES.map((value, index) => (
            <div key={index}>
              <div className="bg-white border border-slate-200 rounded-lg p-8 hover:shadow-md transition-all h-full">
                <div className="flex justify-center mb-6 text-slate-900">
                  {value.icon}
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-3 text-center">
                  {value.title}
                </h3>
                <p className="text-sm text-slate-600 text-center leading-relaxed">
                  {value.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Community Features Section
function CommunityFeatures() {
  return (
    <div className="py-24 bg-slate-50 px-6" style={{ fontFamily: 'Inter, sans-serif' }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Join a Thriving Academic Community
          </h2>
          <p className="text-lg text-slate-500">
            Connect, learn, and grow with students and mentors worldwide
          </p>
        </div>

        {/* Bento Grid Layout with 1px borders */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Large Feature Card */}
          <div className="lg:col-span-2">
            <div className="bg-white border border-slate-200 rounded-lg overflow-hidden h-full hover:shadow-md transition-all">
              <div className="relative h-80">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200"
                  alt="Community"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-semibold text-slate-900 mb-3">
                  Study Groups & Local Clubs
                </h3>
                <p className="text-slate-600 mb-6">
                  Find your community and collaborate with peers in your area or field of study.
                </p>
                <button className="inline-flex items-center space-x-2 text-slate-900 font-medium hover:text-slate-600 transition-colors">
                  <span>Explore Clubs</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Stacked Feature Cards */}
          <div className="flex flex-col space-y-6">
            <div className="bg-white border border-slate-200 rounded-lg p-8 hover:shadow-md transition-all">
              <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center mb-4">
                <CheckCircle2 className="w-6 h-6 text-slate-900" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                Live Webinars
              </h3>
              <p className="text-sm text-slate-600 mb-4">
                Join expert-led sessions on the latest academic topics and skills.
              </p>
              <button className="text-sm text-slate-900 font-medium hover:text-slate-600 transition-colors">
                Browse Sessions →
              </button>
            </div>

            <div className="bg-white border border-slate-200 rounded-lg p-8 hover:shadow-md transition-all">
              <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-slate-900" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                Peer Support Network
              </h3>
              <p className="text-sm text-slate-600 mb-4">
                Connect with fellow students facing similar challenges.
              </p>
              <button className="text-sm text-slate-900 font-medium hover:text-slate-600 transition-colors">
                Join Now →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Social Proof Stats
function SocialProofStats() {
  return (
    <div className="py-24 bg-white px-6" style={{ fontFamily: 'Inter, sans-serif' }}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Trusted by 50,000+ Students Worldwide
          </h2>
          <p className="text-lg text-slate-500">
            Average rating of 4.9 out of 5 from verified reviews
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-16">
          <div className="text-center">
            <p className="text-5xl font-bold text-slate-900 mb-2">98%</p>
            <p className="text-slate-600">Success Rate</p>
          </div>
          <div className="text-center">
            <p className="text-5xl font-bold text-slate-900 mb-2">5,000+</p>
            <p className="text-slate-600">Expert Mentors</p>
          </div>
          <div className="text-center">
            <p className="text-5xl font-bold text-slate-900 mb-2">$2M+</p>
            <p className="text-slate-600">Paid to Mentors</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// CTA Section
function CTASection() {
  return (
    <div className="py-24 bg-slate-50 px-6" style={{ fontFamily: 'Inter, sans-serif' }}>
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-6">
          Ready to Get Started?
        </h2>
        <p className="text-xl text-slate-500 mb-10">
          Join thousands of students achieving excellence with expert mentorship
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
          <button className="px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white text-base font-medium rounded-lg transition-colors shadow-sm">
            Find Your Mentor Now
          </button>
          <button className="px-8 py-4 bg-white hover:bg-slate-50 border border-slate-200 text-slate-900 text-base font-medium rounded-lg transition-all">
            Browse All Mentors
          </button>
        </div>
      </div>
    </div>
  );
}


// Main Landing Page
export default function LandingPage() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');

  const handleSignInClick = () => {
    setAuthMode('signin');
    setIsAuthModalOpen(true);
  };

  const handleJoinClick = () => {
    setAuthMode('signup');
    setIsAuthModalOpen(true);
  };

  const handleToggleMode = () => {
    setAuthMode(authMode === 'signin' ? 'signup' : 'signin');
  };

  return (
    <div className="min-h-screen bg-white">
      <ProfessionalNavbar 
        onSignInClick={handleSignInClick}
        onJoinClick={handleJoinClick}
      />
      <HighEndHero />
      <EliteMentorCarousel />
      <CategoriesGrid />
      <TrustValuesBento />
      <CommunityFeatures />
      <SocialProofStats />
      <CTASection />
      <Footer />
      
      {/* Auth Modal */}
      <AuthModal 
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        mode={authMode}
        onToggleMode={handleToggleMode}
      />
    </div>
  );
}
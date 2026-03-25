import React, { useState } from 'react';
import { useNavigate } from 'react-router';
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
  Menu,
  Clock,
  RefreshCw,
  Check,
  MapPin,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
  ThumbsUp,
  Home,
  ExternalLink
} from 'lucide-react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './ui/tabs';
import Footer from './Footer';

// Mock Gig Data
const MOCK_GIG_DETAIL = {
  id: '1',
  title: 'I will develop your Flutter mobile app with Firebase integration and multi-role system',
  sellerName: 'Shehroz Shafiq',
  sellerLevel: 'Level 2 ◆◆',
  sellerAvatar: 'SS',
  sellerRating: 5.0,
  sellerReviews: 47,
  sellerLocation: 'Lahore, Pakistan',
  sellerMemberSince: 'Member since Jan 2023',
  sellerDescription: 'Senior CS Mentor | Expert in Technical Thesis & FYP Implementation. Specialized in Flutter, MERN Stack, and academic project mentorship with 25+ successful FYP completions.',
  sellerTitle: 'Mobile app developer',
  sellerId: 'seller_123',
  category: 'Mobile Development',
  images: [
    'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200&q=80',
    'https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?w=1200&q=80',
    'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=1200&q=80'
  ],
  about: {
    description: 'Looking for expert help with your mobile app development assignment or FYP? I specialize in creating high-quality Flutter applications with Firebase backend, multi-role authentication systems, and production-ready architecture. With hands-on experience mentoring 25+ students through their Final Year Projects, I understand academic requirements and industry standards.',
    features: [
      'Complete Flutter app development',
      'Firebase integration (Auth, Firestore, Storage)',
      'Multi-role user systems',
      'Google Maps API integration',
      'Clean architecture & state management',
      'Comprehensive technical documentation',
      'Source code with detailed comments',
      'Deployment guidance & support'
    ]
  },
  packages: {
    basic: {
      name: 'Basic',
      price: 150,
      deliveryTime: '5 days',
      revisions: '2',
      features: [
        'Simple Flutter app (3-5 screens)',
        'Basic Firebase setup',
        'User authentication',
        'Clean UI design',
        'Source code included',
        'Email support'
      ]
    },
    standard: {
      name: 'Standard',
      price: 350,
      deliveryTime: '10 days',
      revisions: '4',
      features: [
        'Advanced Flutter app (8-12 screens)',
        'Complete Firebase integration',
        'Multi-role authentication',
        'API integrations',
        'State management (Provider/Riverpod)',
        'Technical documentation',
        'Deployment guide',
        'Priority support'
      ]
    },
    premium: {
      name: 'Premium',
      price: 600,
      deliveryTime: '15 days',
      revisions: 'Unlimited',
      features: [
        'Full-featured FYP-ready app (15+ screens)',
        'Advanced Firebase architecture',
        'Multi-role system with admin panel',
        'Real-time features & notifications',
        'Payment gateway integration',
        'Complete thesis documentation',
        'Video presentation preparation',
        'Post-delivery maintenance (7 days)',
        '24/7 priority support'
      ]
    }
  },
  reviews: [
    {
      id: '1',
      userName: 'Ahmed Hassan',
      userAvatar: 'AH',
      rating: 5,
      date: 'March 18, 2026',
      comment: 'Outstanding work on my FYP! Shehroz delivered a complete Flutter tourism app with Firebase backend. The multi-role system was perfectly implemented and my supervisor was extremely impressed. Got an A+ grade! Highly recommended for academic projects.',
      helpful: 32
    },
    {
      id: '2',
      userName: 'Fatima Khan',
      userAvatar: 'FK',
      rating: 5,
      date: 'March 12, 2026',
      comment: 'Excellent Flutter developer! Helped me complete my mobile app assignment with clean code and proper documentation. Very responsive and patient with my questions. Will definitely work again for future projects.',
      helpful: 28
    },
    {
      id: '3',
      userName: 'Bilal Ahmed',
      userAvatar: 'BA',
      rating: 5,
      date: 'March 5, 2026',
      comment: 'Best investment for my FYP! The app quality exceeded expectations. Firebase integration was smooth, and the technical documentation helped me understand every aspect during my presentation. Thank you!',
      helpful: 21
    },
    {
      id: '4',
      userName: 'Sara Ali',
      userAvatar: 'SA',
      rating: 5,
      date: 'February 28, 2026',
      comment: 'Professional and knowledgeable! Shehroz guided me through my Flutter assignment step-by-step. The code was well-structured and easy to understand. Got full marks on my submission!',
      helpful: 19
    }
  ]
};

// User Profile Dropdown Component (reused from SearchResultsPage)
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

// Pro Navbar Component (reused)
interface ProNavbarProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  onLogoClick?: () => void;
}

function ProNavbar({ searchTerm, setSearchTerm, onLogoClick }: ProNavbarProps) {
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

// Image Slider Component
function ImageSlider({ images }: { images: string[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="relative group">
      <div className="relative h-96 bg-slate-100 rounded-xl overflow-hidden">
        <img
          src={images[currentIndex]}
          alt={`Preview ${currentIndex + 1}`}
          className="w-full h-full object-cover"
        />
        
        {/* Navigation Buttons */}
        {images.length > 1 && (
          <>
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <ChevronLeft className="w-6 h-6 text-slate-900" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <ChevronRight className="w-6 h-6 text-slate-900" />
            </button>
          </>
        )}

        {/* Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentIndex ? 'bg-white w-8' : 'bg-white/60'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// Pricing Sidebar Component
function PricingSidebar() {
  const [selectedTab, setSelectedTab] = useState('standard');
  const packages = MOCK_GIG_DETAIL.packages;

  const getCurrentPackage = () => {
    switch (selectedTab) {
      case 'basic':
        return packages.basic;
      case 'premium':
        return packages.premium;
      default:
        return packages.standard;
    }
  };

  const currentPackage = getCurrentPackage();

  return (
    <div className="lg:sticky lg:top-20">
      <div className="bg-white rounded-xl border border-slate-200 shadow-lg overflow-hidden">
        {/* Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <div className="border-b border-slate-200 px-4 pt-4">
            <TabsList className="w-full bg-slate-100">
              <TabsTrigger value="basic" className="flex-1">Basic</TabsTrigger>
              <TabsTrigger value="standard" className="flex-1">Standard</TabsTrigger>
              <TabsTrigger value="premium" className="flex-1">Premium</TabsTrigger>
            </TabsList>
          </div>

          {/* Package Content */}
          <div className="p-6">
            <TabsContent value="basic" className="mt-0">
              <PackageContent pkg={packages.basic} />
            </TabsContent>
            <TabsContent value="standard" className="mt-0">
              <PackageContent pkg={packages.standard} />
            </TabsContent>
            <TabsContent value="premium" className="mt-0">
              <PackageContent pkg={packages.premium} />
            </TabsContent>
          </div>
        </Tabs>

        {/* CTA Button */}
        <div className="px-6 pb-6">
          <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-lg font-semibold text-lg transition-colors shadow-md hover:shadow-lg">
            Continue (${currentPackage.price})
          </button>
        </div>

        {/* Additional Info */}
        <div className="px-6 pb-6 pt-2 space-y-3 border-t border-slate-200">
          <div className="flex items-center text-sm text-slate-600">
            <Clock className="w-4 h-4 mr-2 text-slate-500" />
            <span>{currentPackage.deliveryTime} delivery</span>
          </div>
          <div className="flex items-center text-sm text-slate-600">
            <RefreshCw className="w-4 h-4 mr-2 text-slate-500" />
            <span>{currentPackage.revisions} revisions</span>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

// Package Content Component
interface PackageContentProps {
  pkg: {
    name: string;
    price: number;
    deliveryTime: string;
    revisions: string;
    features: string[];
  };
}

function PackageContent({ pkg }: PackageContentProps) {
  return (
    <div className="space-y-4">
      <div className="text-center pb-4 border-b border-slate-200">
        <div className="text-3xl font-bold text-slate-900">${pkg.price}</div>
      </div>

      <ul className="space-y-3">
        {pkg.features.map((feature, index) => (
          <li key={index} className="flex items-start">
            <Check className="w-5 h-5 text-emerald-500 mr-2 flex-shrink-0 mt-0.5" />
            <span className="text-sm text-slate-700">{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Seller Card Component
function SellerCard({ onProfileClick }: { onProfileClick: () => void }) {
  const gig = MOCK_GIG_DETAIL;
  const navigate = useNavigate();

  const handleContactSeller = () => {
    // Navigate to inbox with seller ID to start conversation
    navigate(`/inbox?seller=${gig.sellerId || 'seller_123'}`);
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6">
      {/* Clickable Header */}
      <button
        onClick={onProfileClick}
        className="flex items-start space-x-4 mb-4 w-full text-left group hover:bg-slate-50 -mx-2 px-2 py-2 rounded-lg transition-all"
      >
        <div className="w-16 h-16 rounded-full bg-indigo-600 flex items-center justify-center text-white text-xl font-bold flex-shrink-0 ring-2 ring-transparent group-hover:ring-indigo-200 transition-all">
          {gig.sellerAvatar}
        </div>
        <div className="flex-1">
          <div className="flex items-center space-x-2">
            <h3 className="font-bold text-slate-900 text-lg group-hover:text-indigo-600 transition-colors">{gig.sellerName}</h3>
            <ExternalLink className="w-4 h-4 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <div className="flex items-center space-x-2 mt-1">
            <span className="px-2 py-1 bg-emerald-100 text-emerald-700 text-xs font-medium rounded">
              {gig.sellerLevel}
            </span>
            <div className="flex items-center text-sm text-slate-600">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
              <span className="font-semibold">{gig.sellerRating}</span>
              <span className="ml-1">({gig.sellerReviews})</span>
            </div>
          </div>
        </div>
      </button>

      <p className="text-slate-700 text-sm mb-4">{gig.sellerDescription}</p>

      <div className="space-y-2 mb-4 text-sm text-slate-600">
        <div className="flex items-center">
          <MapPin className="w-4 h-4 mr-2 text-slate-500" />
          {gig.sellerLocation}
        </div>
        <div className="text-slate-500">{gig.sellerMemberSince}</div>
      </div>

      <button 
        onClick={handleContactSeller}
        className="w-full border-2 border-indigo-600 text-indigo-600 py-2.5 rounded-lg font-medium hover:bg-indigo-50 transition-colors flex items-center justify-center"
      >
        <MessageCircle className="w-4 h-4 mr-2" />
        Contact Me
      </button>
    </div>
  );
}

// Reviews Section Component
function ReviewsSection() {
  const reviews = MOCK_GIG_DETAIL.reviews;

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">
        Reviews ({MOCK_GIG_DETAIL.sellerReviews})
      </h2>

      <div className="space-y-6">
        {reviews.map((review) => (
          <div key={review.id} className="pb-6 border-b border-slate-200 last:border-0 last:pb-0">
            <div className="flex items-start space-x-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-semibold flex-shrink-0">
                {review.userAvatar}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-semibold text-slate-900">{review.userName}</h4>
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
                <p className="text-slate-700 text-sm mb-3">{review.comment}</p>
                <button className="flex items-center text-sm text-slate-500 hover:text-slate-700 transition-colors">
                  <ThumbsUp className="w-4 h-4 mr-1" />
                  Helpful ({review.helpful})
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Breadcrumbs Component
interface BreadcrumbsProps {
  category: string;
  subCategory: string;
}

function Breadcrumbs({ category, subCategory }: BreadcrumbsProps) {
  return (
    <nav className="flex items-center space-x-2 text-sm mb-4">
      <a href="#" className="text-slate-600 hover:text-indigo-600 transition-colors">
        Home
      </a>
      <span className="text-slate-400">/</span>
      <a href="#" className="text-slate-600 hover:text-indigo-600 transition-colors">
        Browse
      </a>
      <span className="text-slate-400">/</span>
      <a href="#" className="text-slate-600 hover:text-indigo-600 transition-colors">
        {category}
      </a>
      <span className="text-slate-400">/</span>
      <span className="text-indigo-600 font-medium">{subCategory}</span>
    </nav>
  );
}

// Back Button Component
interface BackButtonProps {
  onClick?: () => void;
}

function BackButton({ onClick }: BackButtonProps) {
  return (
    <button
      onClick={onClick}
      className="flex items-center space-x-2 text-slate-600 hover:text-slate-900 transition-colors mb-4 group"
    >
      <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
      <span className="font-medium">Back to Results</span>
    </button>
  );
}

// Main Gig Detail Page Component
export default function GigDetailPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();
  const gig = MOCK_GIG_DETAIL;

  const handleLogoClick = () => {
    navigate('/');
  };

  const handleBackClick = () => {
    navigate('/browse-mentors');
  };

  const handleSellerProfileClick = () => {
    // Navigate to seller's PUBLIC profile page
    navigate('/seller/academicmentor_cs');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <ProNavbar 
        searchTerm={searchTerm} 
        setSearchTerm={setSearchTerm} 
        onLogoClick={handleLogoClick}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Column (Left - 65%) */}
          <div className="flex-1 lg:w-[65%] space-y-6">
            {/* Back Button */}
            <BackButton onClick={handleBackClick} />

            {/* Breadcrumbs */}
            <Breadcrumbs category={gig.category} subCategory="Thesis Writing" />

            {/* Gig Title */}
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
                {gig.title}
              </h1>
              
              {/* Seller Info Bar - CLICKABLE */}
              <button
                onClick={handleSellerProfileClick}
                className="flex items-center space-x-4 group hover:bg-slate-50 -mx-2 px-2 py-2 rounded-lg transition-all"
              >
                <div className="w-12 h-12 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold ring-2 ring-transparent group-hover:ring-indigo-200 transition-all">
                  {gig.sellerAvatar}
                </div>
                <div className="flex-1 text-left">
                  <div className="flex items-center space-x-2">
                    <p className="font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">
                      {gig.sellerName}
                    </p>
                    <ExternalLink className="w-4 h-4 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-xs font-medium rounded">
                      Level 2 ◆◆
                    </span>
                    <span className="text-sm text-slate-600">Mobile app developer</span>
                    <div className="flex items-center text-sm text-slate-600">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
                      <span className="font-semibold">{gig.sellerRating}</span>
                      <span className="ml-1 underline">({gig.sellerReviews} reviews)</span>
                    </div>
                  </div>
                </div>
              </button>
            </div>

            {/* Image Slider */}
            <ImageSlider images={gig.images} />

            {/* About This Gig */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">About This Gig</h2>
              <p className="text-slate-700 mb-6">{gig.about.description}</p>
              
              <h3 className="font-semibold text-slate-900 mb-3">What you'll get:</h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {gig.about.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="w-5 h-5 text-emerald-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Seller Bio Card */}
            <SellerCard onProfileClick={handleSellerProfileClick} />

            {/* Reviews Section */}
            <ReviewsSection />
          </div>

          {/* Pricing Sidebar (Right - 35%) */}
          <div className="lg:w-[35%]">
            {/* Desktop Sidebar */}
            <div className="hidden lg:block">
              <PricingSidebar />
            </div>

            {/* Mobile Sticky Bottom */}
            <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 shadow-lg z-40">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <div className="text-sm text-slate-600">Starting at</div>
                  <div className="text-2xl font-bold text-slate-900">
                    ${MOCK_GIG_DETAIL.packages.basic.price}
                  </div>
                </div>
                <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors shadow-md">
                  Continue
                </button>
              </div>
              <div className="text-xs text-center text-slate-500">
                Tap to view all packages
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
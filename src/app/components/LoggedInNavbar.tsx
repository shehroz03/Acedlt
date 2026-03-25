import { useUser } from '../context/UserContext';
import ProfileDropdown from './ProfileDropdown';
import BuyerNotifications from './BuyerNotifications';
import BuyerMessagesDropdown from './BuyerMessagesDropdown';

export default function LoggedInNavbar() {
  const { user } = useUser();
  const location = useLocation();
  const navigate = useNavigate();
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [hasUnreadMessages, setHasUnreadMessages] = useState(true);
  const [showNavbarSearch, setShowNavbarSearch] = useState(false);
  const avatarRef = useRef<HTMLDivElement>(null);
  const categoriesRef = useRef<HTMLDivElement>(null);

  // Scroll listener to show/hide navbar search
  useEffect(() => {
    const handleScroll = () => {
      // Only apply scroll behavior on browse-mentors page
      if (location.pathname === '/browse-mentors') {
        // Show search bar after scrolling past hero section (approx 400px)
        setShowNavbarSearch(window.scrollY > 400);
      } else {
        // Always show search on other pages
        setShowNavbarSearch(true);
      }
    };

    // Initial check
    handleScroll();

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        categoriesRef.current &&
        !categoriesRef.current.contains(event.target as Node)
      ) {
        setIsCategoriesOpen(false);
      }
    }

    if (isCategoriesOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isCategoriesOpen]);

  const categories = [
    {
      name: 'Programming',
      subcategories: ['React', 'Python', 'Java', 'Web Development', 'Mobile Apps']
    },
    {
      name: 'Academic Writing',
      subcategories: ['Thesis', 'Research Papers', 'Essays', 'Dissertations']
    },
    {
      name: 'Data Science',
      subcategories: ['Machine Learning', 'Data Analysis', 'Statistics']
    },
    {
      name: 'Business',
      subcategories: ['Marketing', 'Finance', 'Management', 'Economics']
    }
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav 
      className="fixed top-0 left-0 right-0 z-[100] bg-white border-b border-slate-200" 
      style={{ fontFamily: 'Inter, sans-serif' }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left: Logo & Navigation */}
          <div className="flex items-center space-x-8">
            {/* Logo */}
            <Link to="/browse-mentors" className="flex items-center space-x-2">
              <div className="w-7 h-7 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center">
                <GraduationCap className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-semibold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                AcedIt
              </span>
            </Link>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center space-x-1">
              {/* Categories Dropdown */}
              <div ref={categoriesRef} className="relative">
                <button
                  onClick={() => setIsCategoriesOpen(!isCategoriesOpen)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center space-x-1 ${
                    isCategoriesOpen
                      ? 'text-slate-900 bg-slate-100'
                      : 'text-slate-700 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <span>Categories</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${isCategoriesOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Categories Mega Dropdown */}
                {isCategoriesOpen && (
                  <div className="absolute top-full mt-2 left-0 w-[600px] bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="grid grid-cols-2 gap-1 p-3">
                      {categories.map((category) => (
                        <div key={category.name} className="p-4 hover:bg-slate-50 rounded-lg transition-colors">
                          <h3 className="font-semibold text-slate-900 mb-3 text-sm">
                            {category.name}
                          </h3>
                          <ul className="space-y-2">
                            {category.subcategories.map((sub) => (
                              <li key={sub}>
                                <Link
                                  to={`/search?category=${encodeURIComponent(sub)}`}
                                  onClick={() => setIsCategoriesOpen(false)}
                                  className="text-sm text-slate-600 hover:text-emerald-600 transition-colors"
                                >
                                  {sub}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-slate-200 p-4 bg-slate-50">
                      <Link
                        to="/browse-mentors"
                        onClick={() => setIsCategoriesOpen(false)}
                        className="text-sm font-medium text-emerald-600 hover:text-emerald-700"
                      >
                        Browse All Mentors →
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              <Link
                to="/browse-mentors"
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive('/browse-mentors')
                    ? 'text-slate-900 bg-slate-100'
                    : 'text-slate-700 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                Explore
              </Link>

              <Link
                to="/how-it-works"
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive('/how-it-works')
                    ? 'text-slate-900 bg-slate-100'
                    : 'text-slate-700 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                How It Works
              </Link>
            </div>
          </div>

          {/* Center: Search Bar (Desktop) - Conditionally shown based on scroll */}
          {showNavbarSearch && (
            <div className="hidden lg:block flex-1 max-w-md mx-8 animate-in fade-in slide-in-from-top-2 duration-300">
              <form onSubmit={handleSearch} className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search for mentors or services..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent focus:bg-white text-sm text-slate-900 placeholder:text-slate-500 transition-all"
                />
              </form>
            </div>
          )}

          {/* Right: Icons & Profile */}
          <div className="flex items-center space-x-4">
            {/* Notification Bell */}
            <BuyerNotifications />

            {/* Messages */}
            <BuyerMessagesDropdown />

            {/* Help */}
            <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors group">
              <HelpCircle className="w-5 h-5 text-slate-600 group-hover:text-slate-900" />
            </button>

            {/* Divider */}
            <div className="h-8 w-px bg-slate-200"></div>

            {/* User Avatar with Online Dot */}
            <div className="relative" ref={avatarRef}>
              <button
                onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                className="relative flex items-center space-x-2 hover:opacity-80 transition-opacity"
              >
                <div className="relative">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-full flex items-center justify-center ring-2 ring-white">
                    <span className="text-white font-semibold text-sm">{user?.avatar}</span>
                  </div>
                  {/* Green Online Dot */}
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full ring-2 ring-white"></span>
                </div>
              </button>
              
              <ProfileDropdown
                isOpen={isProfileDropdownOpen}
                onClose={() => setIsProfileDropdownOpen(false)}
                anchorRef={avatarRef}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Search Bar - Conditionally shown based on scroll */}
      {showNavbarSearch && (
        <div className="lg:hidden px-6 pb-4 animate-in fade-in duration-300">
          <form onSubmit={handleSearch} className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search for mentors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent focus:bg-white text-sm text-slate-900"
            />
          </form>
        </div>
      )}
    </nav>
  );
}
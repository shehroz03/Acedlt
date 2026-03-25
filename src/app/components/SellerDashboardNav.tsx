import { useUser } from '../context/UserContext';
import ProfileDropdown from './ProfileDropdown';
import SellerNotifications from './SellerNotifications';
import SellerMessagesDropdown from './SellerMessagesDropdown';

export default function SellerDashboardNav() {
  const { user, switchToBuying } = useUser();
  const location = useLocation();
  const navigate = useNavigate();
  const [isMyBusinessOpen, setIsMyBusinessOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const myBusinessRef = useRef<HTMLDivElement>(null);
  const avatarRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        myBusinessRef.current &&
        !myBusinessRef.current.contains(event.target as Node)
      ) {
        setIsMyBusinessOpen(false);
      }
    }

    if (isMyBusinessOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isMyBusinessOpen]);

  const handleSwitchToBuying = () => {
    switchToBuying();
    navigate('/browse-mentors');
  };

  const isActive = (path: string) => location.pathname === path;

  const myBusinessLinks = [
    { name: 'Orders', path: '/seller-dashboard/orders', icon: ShoppingCart },
    { name: 'Gigs', path: '/seller-dashboard/gigs', icon: Package },
    { name: 'Profile', path: '/seller-dashboard/profile', icon: User },
    { name: 'Earnings', path: '/seller-dashboard/earnings', icon: DollarSign }
  ];

  return (
    <nav 
      className="fixed top-0 left-0 right-0 z-50 bg-slate-900 border-b border-slate-800" 
      style={{ fontFamily: 'Inter, sans-serif' }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left: Logo & Back to Buying */}
          <div className="flex items-center space-x-8">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-7 h-7 bg-emerald-500 rounded-lg flex items-center justify-center">
                <GraduationCap className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-semibold text-white">AcedIt</span>
              <span className="text-xs px-2 py-0.5 bg-emerald-500/20 text-emerald-400 rounded-full font-medium">
                Seller
              </span>
            </Link>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center space-x-1">
              <Link
                to="/seller-dashboard"
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive('/seller-dashboard')
                    ? 'text-white bg-slate-800'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <LayoutDashboard className="w-4 h-4" />
                  <span>Dashboard</span>
                </div>
              </Link>

              {/* My Business Dropdown */}
              <div ref={myBusinessRef} className="relative">
                <button
                  onClick={() => setIsMyBusinessOpen(!isMyBusinessOpen)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center space-x-2 ${
                    location.pathname.includes('/seller-dashboard/orders') ||
                    location.pathname.includes('/seller-dashboard/gigs') ||
                    location.pathname.includes('/seller-dashboard/profile') ||
                    location.pathname.includes('/seller-dashboard/earnings')
                      ? 'text-white bg-slate-800'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <Briefcase className="w-4 h-4" />
                  <span>My Business</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${isMyBusinessOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Dropdown Menu */}
                {isMyBusinessOpen && (
                  <div className="absolute top-full mt-2 left-0 w-56 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                    {myBusinessLinks.map((link) => (
                      <Link
                        key={link.path}
                        to={link.path}
                        onClick={() => setIsMyBusinessOpen(false)}
                        className={`flex items-center space-x-3 px-4 py-3 hover:bg-slate-50 transition-colors ${
                          isActive(link.path) 
                            ? 'bg-emerald-50 text-emerald-700 border-l-4 border-emerald-500' 
                            : 'text-slate-700'
                        }`}
                      >
                        <link.icon className="w-4 h-4" />
                        <span className="text-sm font-medium">{link.name}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                to="/seller-dashboard/growth"
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive('/seller-dashboard/growth')
                    ? 'text-white bg-slate-800'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <TrendingUp className="w-4 h-4" />
                  <span>Growth & Marketing</span>
                </div>
              </Link>

              <Link
                to="/seller-dashboard/analytics"
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive('/seller-dashboard/analytics')
                    ? 'text-white bg-slate-800'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <BarChart3 className="w-4 h-4" />
                  <span>Analytics</span>
                </div>
              </Link>

              <div className="relative" ref={avatarRef}>
                <button
                  onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                  className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
                >
                  <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">{user?.avatar}</span>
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

          {/* Right: Switch to Buying & Profile */}
          <div className="flex items-center space-x-4">
            {/* Seller Notifications */}
            <SellerNotifications />

            {/* Seller Messages */}
            <SellerMessagesDropdown />

            <button
              onClick={handleSwitchToBuying}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-sm font-medium rounded-lg transition-colors"
            >
              Switch to Buying
            </button>

            <div className="relative" ref={avatarRef}>
              <button
                onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
              >
                <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold text-sm">{user?.avatar}</span>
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
    </nav>
  );
}
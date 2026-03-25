import React, { useRef, useEffect } from 'react';
import { useNavigate } from 'react-router';
import {
  User,
  ArrowRightLeft,
  Settings,
  CreditCard,
  FileText,
  LogOut,
  Globe,
  Sparkles
} from 'lucide-react';
import { useUser } from '../context/UserContext';

interface ProfileDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  anchorRef: React.RefObject<HTMLDivElement>;
}

export default function ProfileDropdown({ isOpen, onClose, anchorRef }: ProfileDropdownProps) {
  const navigate = useNavigate();
  const { user, logout, switchToSelling, switchToBuying } = useUser();
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        anchorRef.current &&
        !anchorRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen, onClose, anchorRef]);

  const handleSwitchMode = () => {
    onClose();
    
    if (user?.role === 'seller') {
      // Switch to buying mode
      switchToBuying();
      navigate('/browse-mentors');
    } else {
      // Switch to selling mode
      switchToSelling();
      navigate('/seller-dashboard');
    }
  };

  const handleLogout = () => {
    logout();
    onClose();
    navigate('/');
  };

  const handleNavigate = (path: string) => {
    onClose();
    navigate(path);
  };

  if (!isOpen || !user) return null;

  // Determine the correct profile path based on user role
  const profilePath = user.role === 'seller' ? '/seller-dashboard/profile' : '/profile';

  return (
    <div
      ref={dropdownRef}
      className="absolute right-0 mt-2 w-80 bg-white/95 backdrop-blur-xl border border-slate-200 rounded-xl shadow-2xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200"
      style={{ fontFamily: 'Inter, sans-serif' }}
    >
      {/* User Info Section */}
      <div className="p-4 bg-gradient-to-br from-indigo-50 to-white border-b border-slate-200">
        <div className="flex items-center space-x-3 mb-3">
          <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center">
            <span className="text-white font-semibold text-lg">{user.avatar}</span>
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-slate-900">{user.name}</h3>
            <p className="text-sm text-slate-600">{user.email}</p>
          </div>
        </div>
        
        {/* VIP Badge */}
        <div className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-gradient-to-r from-amber-400 to-amber-500 rounded-full">
          <Sparkles className="w-3.5 h-3.5 text-white" />
          <span className="text-xs font-semibold text-white">{user.membershipTier} Member</span>
        </div>
      </div>

      {/* Primary Action - Switch to Selling */}
      <div className="p-3 border-b border-slate-200">
        <button
          onClick={handleSwitchMode}
          className="w-full flex items-center justify-between px-4 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-lg transition-all duration-200 group"
        >
          <div className="flex items-center space-x-3">
            <ArrowRightLeft className="w-5 h-5" />
            <span className="font-medium">
              {user.role === 'seller' ? 'Switch to Buying' : 'Switch to Selling'}
            </span>
          </div>
          <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-1 transition-transform">
            <span className="text-xs">→</span>
          </div>
        </button>
      </div>

      {/* Navigation Links */}
      <div className="py-2">
        <button
          onClick={() => handleNavigate(profilePath)}
          className="w-full flex items-center space-x-3 px-4 py-2.5 hover:bg-slate-50 transition-colors text-left"
        >
          <User className="w-4 h-4 text-slate-600" />
          <span className="text-sm text-slate-700">Profile</span>
        </button>
        
        <button
          onClick={() => handleNavigate('/post-request')}
          className="w-full flex items-center space-x-3 px-4 py-2.5 hover:bg-slate-50 transition-colors text-left"
        >
          <FileText className="w-4 h-4 text-slate-600" />
          <span className="text-sm text-slate-700">Post a Request</span>
        </button>
        
        <button
          onClick={() => handleNavigate('/settings')}
          className="w-full flex items-center space-x-3 px-4 py-2.5 hover:bg-slate-50 transition-colors text-left"
        >
          <Settings className="w-4 h-4 text-slate-600" />
          <span className="text-sm text-slate-700">Settings</span>
        </button>
        
        <button
          onClick={() => handleNavigate('/billing')}
          className="w-full flex items-center space-x-3 px-4 py-2.5 hover:bg-slate-50 transition-colors text-left"
        >
          <CreditCard className="w-4 h-4 text-slate-600" />
          <span className="text-sm text-slate-700">Billing</span>
        </button>
      </div>

      {/* Footer Section */}
      <div className="border-t border-slate-200 p-3 bg-slate-50">
        <button
          className="w-full flex items-center justify-between px-3 py-2 hover:bg-white rounded-lg transition-colors mb-2"
        >
          <div className="flex items-center space-x-2">
            <Globe className="w-4 h-4 text-slate-600" />
            <span className="text-sm text-slate-700">English (USD)</span>
          </div>
          <span className="text-xs text-slate-400">→</span>
        </button>
        
        <button
          onClick={handleLogout}
          className="w-full flex items-center space-x-3 px-3 py-2.5 hover:bg-red-50 text-red-600 rounded-lg transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span className="text-sm font-medium">Sign Out</span>
        </button>
      </div>
    </div>
  );
}
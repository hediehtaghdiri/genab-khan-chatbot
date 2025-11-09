import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, MessageCircle, BookOpen, Star, Sparkles, User, UserPlus } from 'lucide-react';
import RegistrationModal from './RegistrationModal';

const Navbar = () => {
  const location = useLocation();
  const [showRegistration, setShowRegistration] = React.useState(false);

  const navItems = [
    { path: '/', name: 'خانه', icon: Home, color: 'text-pink-500' },
    { path: '/chat', name: 'چت با جناب خان', icon: MessageCircle, color: 'text-blue-500' },
    { path: '/education', name: 'آموزش', icon: BookOpen, color: 'text-green-500' },
    { path: '/games-math', name: 'بازی و ریاضی', icon: Star, color: 'text-yellow-500' }
  ];

  return (
    <nav className="bg-white/80 backdrop-blur-xl shadow-lg sticky top-0 z-50 border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center group">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full blur-lg opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
              <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-lg">
                <img 
                  src="/photo_2025-09-26_16-03-08.jpg" 
                  alt="جناب خان" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <span className="mr-3 text-2xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
              جناب خان
            </span>
          </div>

          {/* Navigation Items - Desktop - Centered */}
          <div className="hidden md:flex items-center absolute left-1/2 transform -translate-x-1/2">
            <div className="flex items-center bg-gray-50/50 backdrop-blur-sm rounded-full p-1 border border-gray-200/50">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`relative px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 flex items-center group ${
                      isActive
                        ? 'bg-white shadow-lg text-gray-800'
                        : 'text-gray-600 hover:text-gray-800 hover:bg-white/50'
                    }`}
                  >
                    {isActive && (
                      <div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 to-purple-500/10 rounded-full"></div>
                    )}
                    <Icon className={`h-4 w-4 ml-2 ${item.color} ${isActive ? 'animate-bounce' : 'group-hover:scale-110'} transition-transform duration-200`} />
                    <span className="relative">{item.name}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Registration Button - Desktop */}
          <div className="hidden md:block">
            <button
              onClick={() => setShowRegistration(true)}
              className="group relative inline-flex items-center px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-2xl hover:from-green-600 hover:to-emerald-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <UserPlus className="h-4 w-4 ml-2 group-hover:animate-bounce" />
              <span className="relative">ثبت نام</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-500 rounded-lg flex items-center justify-center">
              <div className="w-4 h-0.5 bg-white"></div>
            </div>
          </div>
        </div>
        
        {/* Mobile Navigation */}
        <div className="md:hidden pb-4">
          <div className="flex justify-center">
            <div className="flex items-center bg-gray-50/80 backdrop-blur-sm rounded-2xl p-1 border border-gray-200/50">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`relative flex flex-col items-center p-3 rounded-xl transition-all duration-300 ${
                      isActive
                        ? 'bg-white shadow-md text-gray-800'
                        : 'text-gray-600 hover:text-gray-800 hover:bg-white/50'
                    }`}
                  >
                    {isActive && (
                      <div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 to-purple-500/10 rounded-xl"></div>
                    )}
                    <Icon className={`h-5 w-5 mb-1 ${item.color} ${isActive ? 'animate-bounce' : ''} transition-transform duration-200`} />
                    <span className="text-xs font-medium relative">{item.name}</span>
                  </Link>
                );
              })}
              
              {/* Registration Button - Mobile */}
              <button
                onClick={() => setShowRegistration(true)}
                className="relative flex flex-col items-center p-3 rounded-xl transition-all duration-300 text-gray-600 hover:text-gray-800 hover:bg-white/50"
              >
                <UserPlus className="h-5 w-5 mb-1 text-green-500 transition-transform duration-200" />
                <span className="text-xs font-medium relative">ثبت نام</span>
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Registration Modal */}
      <RegistrationModal 
        isOpen={showRegistration} 
        onClose={() => setShowRegistration(false)} 
      />
    </nav>
  );
};

export default Navbar;
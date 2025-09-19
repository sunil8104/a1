import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  Home, 
  Search, 
  Calendar, 
  MessageCircle, 
  User, 
  Bell,
  BarChart3,
  Brain,
  Settings,
  Heart,
  Star,
  LogIn,
  UserPlus
} from 'lucide-react';

const DesktopHeader: React.FC = () => {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <header className="bg-ivory-white shadow-elegant border-b-2 border-gold/20 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gold-gradient rounded-full flex items-center justify-center shadow-lg">
              <Heart className="h-5 w-5 text-white" />
            </div>
            <div>
              <span className="text-2xl font-heading font-bold text-deep-maroon">UTSAVA</span>
              <p className="text-xs font-script text-gold -mt-1">शुभ विवाह</p>
            </div>
            <Badge className="bg-gold text-white text-xs font-medium px-2 py-1">
              Wedding Platform
            </Badge>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link 
              to="/" 
              className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-200 font-body font-medium ${
                isActive('/') 
                  ? 'bg-blush-pink text-deep-maroon shadow-md' 
                  : 'text-gray-700 hover:text-gold hover:bg-blush-pink/30'
              }`}
            >
              <Home className="h-4 w-4" />
              <span>Home</span>
            </Link>

            <Link 
              to="/explore" 
              className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-200 font-body font-medium ${
                isActive('/explore') 
                  ? 'bg-blush-pink text-deep-maroon shadow-md' 
                  : 'text-gray-700 hover:text-gold hover:bg-blush-pink/30'
              }`}
            >
              <Search className="h-4 w-4" />
              <span>Explore</span>
            </Link>

            <Link 
              to="/ai-vendors" 
              className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-200 font-body font-medium ${
                isActive('/ai-vendors') 
                  ? 'bg-sage-green/20 text-sage-green shadow-md' 
                  : 'text-gray-700 hover:text-sage-green hover:bg-sage-green/10'
              }`}
            >
              <Brain className="h-4 w-4" />
              <span>AI Vendors</span>
            </Link>

            <Link 
              to="/analytics" 
              className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-200 font-body font-medium ${
                isActive('/analytics') 
                  ? 'bg-sage-green/20 text-sage-green shadow-md' 
                  : 'text-gray-700 hover:text-sage-green hover:bg-sage-green/10'
              }`}
            >
              <BarChart3 className="h-4 w-4" />
              <span>Analytics</span>
            </Link>

            <Link 
              to="/bookings" 
              className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-200 font-body font-medium ${
                isActive('/bookings') 
                  ? 'bg-blush-pink text-deep-maroon shadow-md' 
                  : 'text-gray-700 hover:text-gold hover:bg-blush-pink/30'
              }`}
            >
              <Calendar className="h-4 w-4" />
              <span>Bookings</span>
            </Link>

            <Link 
              to="/messages" 
              className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-200 font-body font-medium ${
                isActive('/messages') 
                  ? 'bg-blush-pink text-deep-maroon shadow-md' 
                  : 'text-gray-700 hover:text-gold hover:bg-blush-pink/30'
              }`}
            >
              <MessageCircle className="h-4 w-4" />
              <span>Messages</span>
            </Link>
          </nav>

          {/* Right side actions */}
          <div className="flex items-center space-x-3">
            <Button variant="ghost" size="sm" className="text-gray-600 hover:text-gold hover:bg-blush-pink/30 rounded-full">
              <Bell className="h-4 w-4" />
            </Button>
            
            <div className="flex items-center space-x-2">
              <Button 
                variant="outline" 
                size="sm" 
                className="border-2 border-sage-green text-sage-green hover:bg-sage-green hover:text-white font-medium rounded-full px-4"
                asChild
              >
                <Link to="/vendor-onboarding">Become Vendor</Link>
              </Button>
              
              {/* Login Button */}
              <Button 
                variant="outline" 
                size="sm" 
                className="border-2 border-gold text-gold hover:bg-gold hover:text-white font-medium rounded-full px-4"
                asChild
              >
                <Link to="/login">
                  <LogIn className="h-4 w-4 mr-2" />
                  Login
                </Link>
              </Button>
              
              {/* Sign Up Button */}
              <Button 
                size="sm" 
                className="bg-gold-gradient hover:shadow-elegant text-white font-medium rounded-full px-4 shadow-md"
                asChild
              >
                <Link to="/client-registration">
                  <UserPlus className="h-4 w-4 mr-2" />
                  Sign Up
                </Link>
              </Button>
            </div>

            <Button variant="ghost" size="sm" className="text-gray-600 hover:text-gold hover:bg-blush-pink/30 rounded-full">
              <User className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default DesktopHeader;
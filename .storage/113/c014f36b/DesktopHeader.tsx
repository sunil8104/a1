import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  Heart, 
  Search, 
  MessageCircle, 
  User, 
  Calendar, 
  Sparkles,
  Users,
  Building
} from 'lucide-react';

const DesktopHeader: React.FC = () => {
  const location = useLocation();
  
  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const generateDemoClientId = () => {
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `DEMO${timestamp}${random}`;
  };

  return (
    <header className="bg-white border-b-2 border-orange-200 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <span className="text-3xl">🕉</span>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                UTSAVA
              </h1>
              <p className="text-xs text-orange-600 font-medium">शुभ विवाह</p>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className={`font-medium transition-colors ${
                isActive('/') 
                  ? 'text-orange-600 border-b-2 border-orange-600 pb-1' 
                  : 'text-gray-700 hover:text-orange-600'
              }`}
            >
              Home
            </Link>
            <Link 
              to="/explore" 
              className={`font-medium transition-colors ${
                isActive('/explore') 
                  ? 'text-orange-600 border-b-2 border-orange-600 pb-1' 
                  : 'text-gray-700 hover:text-orange-600'
              }`}
            >
              Explore Vendors
            </Link>
            <Link 
              to="/bookings" 
              className={`font-medium transition-colors ${
                isActive('/bookings') 
                  ? 'text-orange-600 border-b-2 border-orange-600 pb-1' 
                  : 'text-gray-700 hover:text-orange-600'
              }`}
            >
              My Bookings
            </Link>
            <Link 
              to="/messages" 
              className={`font-medium transition-colors ${
                isActive('/messages') 
                  ? 'text-orange-600 border-b-2 border-orange-600 pb-1' 
                  : 'text-gray-700 hover:text-orange-600'
              }`}
            >
              Messages
            </Link>
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center space-x-4">
            {/* Search Button */}
            <Button variant="ghost" size="sm" className="text-gray-600 hover:text-orange-600">
              <Search className="h-5 w-5" />
            </Button>

            {/* Messages Button */}
            <Button variant="ghost" size="sm" className="text-gray-600 hover:text-orange-600">
              <MessageCircle className="h-5 w-5" />
            </Button>

            {/* Demo Dashboard Button */}
            <Link to={`/client-dashboard/${generateDemoClientId()}`}>
              <Button 
                variant="outline" 
                size="sm" 
                className="border-orange-300 text-orange-600 hover:bg-orange-50"
              >
                <User className="h-4 w-4 mr-2" />
                Dashboard
              </Button>
            </Link>

            {/* CTA Button */}
            <Link to="/client-registration">
              <Button 
                size="sm" 
                className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-md"
              >
                <Heart className="h-4 w-4 mr-2" />
                Plan Wedding
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default DesktopHeader;
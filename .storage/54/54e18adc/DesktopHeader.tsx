import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { 
  Search, 
  Heart, 
  ShoppingBag, 
  Bell, 
  User,
  Menu,
  Home,
  Settings,
  UserPlus,
  UserCheck
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Badge } from './ui/badge';

const DesktopHeader: React.FC = () => {
  const location = useLocation();
  
  const navigationItems = [
    { path: '/', label: 'Home', icon: Home }
  ];

  const isActive = (path: string) => location.pathname === path;

  // Generate demo client ID for navigation
  const generateDemoClientId = () => {
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `DEMO${timestamp}${random}`;
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-gradient-to-r from-orange-50 to-red-50 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-4">
            <Link to="/" className="flex items-center space-x-2">
              <div className="h-10 w-10 rounded-full bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 flex items-center justify-center shadow-lg">
                <span className="text-white text-lg font-bold">🕉</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 bg-clip-text text-transparent">
                  UTSAVA
                </span>
                <span className="text-xs text-orange-600 font-medium">शुभ विवाह</span>
              </div>
            </Link>
          </div>

          {/* Main Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.path} to={item.path}>
                  <Button
                    variant={isActive(item.path) ? "default" : "ghost"}
                    className={`flex items-center space-x-2 ${
                      isActive(item.path) 
                        ? "bg-gradient-to-r from-orange-500 to-red-500 text-white" 
                        : "hover:bg-orange-100 text-orange-700"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Button>
                </Link>
              );
            })}
          </nav>

          {/* Search Bar */}
          <div className="hidden lg:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-orange-500" />
              <input
                type="text"
                placeholder="Search vendors, venues, services..."
                className="w-full pl-10 pr-4 py-2 border-2 border-orange-200 bg-white rounded-full focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 placeholder-orange-400"
              />
            </div>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {/* Search Icon for smaller screens */}
            <Button variant="ghost" size="icon" className="lg:hidden hover:bg-orange-100">
              <Search className="h-5 w-5 text-orange-600" />
            </Button>

            {/* Client Registration */}
            <Link to="/client-registration">
              <Button className="hidden md:flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white border-0 shadow-lg">
                <UserCheck className="h-4 w-4" />
                <span>Plan Wedding</span>
              </Button>
            </Link>

            {/* Vendor Onboarding */}
            <Link to="/vendor-onboarding">
              <Button variant="outline" className="hidden md:flex items-center space-x-2 border-orange-300 text-orange-600 hover:bg-orange-50">
                <UserPlus className="h-4 w-4" />
                <span>Join as Vendor</span>
              </Button>
            </Link>

            {/* Favorites */}
            <Button variant="ghost" size="icon" className="relative hover:bg-orange-100">
              <Heart className="h-5 w-5 text-red-500" />
              <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs bg-red-500">
                3
              </Badge>
            </Button>

            {/* Cart/Bookings - Link to Client Dashboard */}
            <Link to={`/client-dashboard/${generateDemoClientId()}`}>
              <Button variant="ghost" size="icon" className="relative hover:bg-orange-100">
                <ShoppingBag className="h-5 w-5 text-orange-600" />
                <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs bg-orange-500">
                  2
                </Badge>
              </Button>
            </Link>

            {/* Notifications */}
            <Button variant="ghost" size="icon" className="relative hover:bg-orange-100">
              <Bell className="h-5 w-5 text-orange-600" />
              <Badge className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-red-500"></Badge>
            </Button>

            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-9 w-9 rounded-full hover:bg-orange-100">
                  <Avatar className="h-9 w-9">
                    <AvatarImage src="/avatars/01.png" alt="User" />
                    <AvatarFallback className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
                      <User className="h-4 w-4" />
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 bg-gradient-to-b from-orange-50 to-red-50 border-orange-200" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none text-orange-800">Priya Sharma</p>
                    <p className="text-xs leading-none text-orange-600">
                      priya@example.com
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-orange-200" />
                <DropdownMenuItem className="hover:bg-orange-100 text-orange-700">
                  <User className="mr-2 h-4 w-4" />
                  <span>Profile</span>
                </DropdownMenuItem>
                <Link to={`/client-dashboard/${generateDemoClientId()}`}>
                  <DropdownMenuItem className="hover:bg-orange-100 text-orange-700">
                    <ShoppingBag className="mr-2 h-4 w-4" />
                    <span>Wedding Dashboard</span>
                  </DropdownMenuItem>
                </Link>
                <DropdownMenuItem className="hover:bg-orange-100 text-orange-700">
                  <Heart className="mr-2 h-4 w-4" />
                  <span>Favorites</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-orange-200" />
                <Link to="/client-registration">
                  <DropdownMenuItem className="hover:bg-orange-100 text-orange-700">
                    <UserCheck className="mr-2 h-4 w-4" />
                    <span>Plan Your Wedding</span>
                  </DropdownMenuItem>
                </Link>
                <Link to="/vendor-onboarding">
                  <DropdownMenuItem className="hover:bg-orange-100 text-orange-700">
                    <UserPlus className="mr-2 h-4 w-4" />
                    <span>Become a Vendor</span>
                  </DropdownMenuItem>
                </Link>
                <DropdownMenuItem className="hover:bg-orange-100 text-orange-700">
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-orange-200" />
                <DropdownMenuItem className="text-red-600 hover:bg-red-100">
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Mobile Menu */}
            <Button variant="ghost" size="icon" className="md:hidden hover:bg-orange-100">
              <Menu className="h-5 w-5 text-orange-600" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default DesktopHeader;
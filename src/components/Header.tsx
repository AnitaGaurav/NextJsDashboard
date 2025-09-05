import { Search, MapPin, User, ShoppingBag, Menu, Bell, Heart } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';

export function Header() {
  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="text-2xl font-bold text-orange-500">
              🍔 Ordra
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-gray-700 hover:text-orange-500 transition-colors font-medium">
              Home
            </a>
            <a href="#" className="text-gray-700 hover:text-orange-500 transition-colors font-medium">
              Browse Menu
            </a>
            <a href="#" className="text-gray-700 hover:text-orange-500 transition-colors font-medium relative">
              Special Offers
              <Badge className="absolute -top-1 -right-8 bg-red-500 text-white text-xs px-1">
                New
              </Badge>
            </a>
            <a href="#" className="text-gray-700 hover:text-orange-500 transition-colors font-medium">
              Restaurants
            </a>
            <a href="#" className="text-gray-700 hover:text-orange-500 transition-colors font-medium">
              Track Order
            </a>
          </nav>

          {/* Right side - Search, Location, Profile, Cart */}
          <div className="flex items-center space-x-4">
            {/* Search */}
            <div className="relative hidden lg:block">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input 
                placeholder="Search for food..." 
                className="pl-10 pr-4 py-2 w-64 bg-gray-50 border-gray-200 focus:border-orange-500 rounded-full"
              />
            </div>

            {/* Location */}
            <Button variant="ghost" className="text-gray-700 hover:text-orange-500 hidden md:flex">
              <MapPin className="w-4 h-4 mr-2" />
              <span className="max-w-24 truncate">New York</span>
            </Button>

            {/* Notifications */}
            <Button variant="ghost" className="text-gray-700 hover:text-orange-500 relative hidden md:flex">
              <Bell className="w-4 h-4" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                3
              </span>
            </Button>

            {/* Favorites */}
            <Button variant="ghost" className="text-gray-700 hover:text-orange-500 hidden md:flex">
              <Heart className="w-4 h-4" />
            </Button>

            {/* Profile */}
            <Button variant="ghost" className="text-gray-700 hover:text-orange-500">
              <User className="w-4 h-4" />
            </Button>

            {/* Cart */}
            <Button variant="ghost" className="text-gray-700 hover:text-orange-500 relative">
              <ShoppingBag className="w-4 h-4" />
              <span className="absolute -top-1 -right-1 bg-orange-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                2
              </span>
            </Button>

            {/* Login */}
            <Button className="bg-orange-500 hover:bg-orange-600 text-white px-6 rounded-full">
              Sign In
            </Button>

            {/* Mobile Menu */}
            <Button variant="ghost" className="md:hidden">
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
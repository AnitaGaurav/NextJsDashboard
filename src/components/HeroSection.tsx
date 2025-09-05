import { Search, MapPin, Clock, Truck, Star } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-orange-50 via-yellow-50 to-red-50 py-16 px-4 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-orange-200 rounded-full opacity-20 animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-24 h-24 bg-yellow-200 rounded-full opacity-30 animate-pulse delay-300"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="flex items-center space-x-2 mb-4">
                <Badge className="bg-orange-500 text-white px-3 py-1">
                  🚀 New Launch
                </Badge>
                <Badge variant="outline" className="border-orange-200 text-orange-600">
                  Free Delivery on First Order
                </Badge>
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Feast Your Senses,
                <br />
                <span className="text-orange-500">Fast and Fresh</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Enter your address and we'll deliver the best food in your neighborhood. 
                Over 500+ restaurants at your fingertips!
              </p>
            </div>

            {/* Search Form */}
            <div className="bg-white rounded-2xl p-6 shadow-xl border border-orange-100">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input 
                    placeholder="Enter Delivery Address" 
                    className="pl-12 pr-4 py-3 border-gray-200 focus:border-orange-500 rounded-xl"
                  />
                </div>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input 
                    placeholder="Search for food or restaurants" 
                    className="pl-12 pr-4 py-3 border-gray-200 focus:border-orange-500 rounded-xl"
                  />
                </div>
              </div>
              <Button className="w-full mt-4 bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
                🔍 Find Food Now
              </Button>
              
              {/* Quick suggestions */}
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="text-sm text-gray-500">Popular:</span>
                {['Pizza', 'Burgers', 'Sushi', 'Pasta'].map((item) => (
                  <button key={item} className="text-sm bg-orange-100 text-orange-600 px-3 py-1 rounded-full hover:bg-orange-200 transition-colors">
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* Features */}
            <div className="flex items-center space-x-6 text-sm">
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5 text-green-500" />
                <span className="text-gray-600">30 min delivery</span>
              </div>
              <div className="flex items-center space-x-2">
                <Truck className="w-5 h-5 text-blue-500" />
                <span className="text-gray-600">Free delivery over $25</span>
              </div>
              <div className="flex items-center space-x-2">
                <Star className="w-5 h-5 text-yellow-500" />
                <span className="text-gray-600">4.8+ rated</span>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-orange-100">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">546+</div>
                <div className="text-sm text-gray-600">Delivery Partners</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">789K+</div>
                <div className="text-sm text-gray-600">Orders Delivered</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">690+</div>
                <div className="text-sm text-gray-600">Restaurant Partners</div>
              </div>
            </div>
          </div>

          {/* Right Content - Image */}
          <div className="relative">
            <div className="relative z-10">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1654471179701-e6dd7544ae5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWxpY2lvdXMlMjBidXJnZXIlMjBmb29kfGVufDF8fHx8MTc1NjkyODczN3ww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Delicious food"
                className="w-full h-96 object-cover rounded-3xl shadow-2xl"
              />
              
              {/* Floating Cards */}
              <div className="absolute -top-4 -left-4 bg-white rounded-2xl p-4 shadow-xl">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Truck className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Fast Delivery</div>
                    <div className="text-sm text-gray-600">Within 30 mins</div>
                  </div>
                </div>
              </div>
              
              <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl p-4 shadow-xl">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                    <Star className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">5 Star Rating</div>
                    <div className="text-sm text-gray-600">From 10K+ reviews</div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-orange-200 rounded-full opacity-50"></div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-yellow-200 rounded-full opacity-50"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
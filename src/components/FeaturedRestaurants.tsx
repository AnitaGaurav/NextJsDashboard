import { Star, Clock, MapPin, Heart } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

const featuredRestaurants = [
  {
    id: 1,
    name: "Bella Italia",
    cuisine: "Italian",
    rating: 4.8,
    reviewCount: 324,
    deliveryTime: "25-35 min",
    deliveryFee: 2.99,
    image: "https://images.unsplash.com/photo-1662197480393-2a82030b7b83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpdGFsaWFuJTIwcGFzdGElMjByZXN0YXVyYW50fGVufDF8fHx8MTc1NjkxODEyNHww&ixlib=rb-4.1.0&q=80&w=1080",
    discount: 20,
    featured: true,
    distance: "0.5 km"
  },
  {
    id: 2,
    name: "Sakura Sushi",
    cuisine: "Japanese",
    rating: 4.9,
    reviewCount: 567,
    deliveryTime: "20-30 min",
    deliveryFee: 3.49,
    image: "https://images.unsplash.com/photo-1700324822763-956100f79b0d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXNoaSUyMGphcGFuZXNlJTIwZm9vZHxlbnwxfHx8fDE3NTY5NDgzMzR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    discount: 15,
    featured: true,
    distance: "0.8 km"
  },
  {
    id: 3,
    name: "Burger Palace",
    cuisine: "American",
    rating: 4.6,
    reviewCount: 892,
    deliveryTime: "15-25 min",
    deliveryFee: 1.99,
    image: "https://images.unsplash.com/photo-1654471179701-e6dd7544ae5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWxpY2lvdXMlMjBidXJnZXIlMjBmb29kfGVufDF8fHx8MTc1NjkyODczN3ww&ixlib=rb-4.1.0&q=80&w=1080",
    discount: 25,
    featured: false,
    distance: "1.2 km"
  },
  {
    id: 4,
    name: "Green Garden",
    cuisine: "Healthy",
    rating: 4.7,
    reviewCount: 234,
    deliveryTime: "20-30 min",
    deliveryFee: 2.49,
    image: "https://images.unsplash.com/photo-1651352650142-385087834d9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWxhZCUyMGhlYWx0aHklMjBmb29kfGVufDF8fHx8MTc1Njk1NDcxM3ww&ixlib=rb-4.1.0&q=80&w=1080",
    discount: 10,
    featured: false,
    distance: "0.7 km"
  }
];

export function FeaturedRestaurants() {
  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Featured Restaurants
            </h2>
            <p className="text-gray-600">
              Discover the best restaurants near you
            </p>
          </div>
          <Button variant="outline" className="hidden md:flex">
            View All Restaurants
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredRestaurants.map((restaurant) => (
            <div key={restaurant.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden group cursor-pointer">
              {/* Image */}
              <div className="relative h-48">
                <ImageWithFallback
                  src={restaurant.image}
                  alt={restaurant.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                
                {/* Discount Badge */}
                {restaurant.discount > 0 && (
                  <div className="absolute top-3 left-3">
                    <Badge className="bg-red-500 text-white px-2 py-1">
                      -{restaurant.discount}%
                    </Badge>
                  </div>
                )}
                
                {/* Featured Badge */}
                {restaurant.featured && (
                  <div className="absolute top-3 right-3">
                    <Badge className="bg-orange-500 text-white px-2 py-1">
                      Featured
                    </Badge>
                  </div>
                )}
                
                {/* Favorite Button */}
                <Button 
                  variant="ghost" 
                  size="sm"
                  className="absolute bottom-3 right-3 bg-white/90 hover:bg-white text-gray-600 hover:text-red-500 rounded-full p-2"
                >
                  <Heart className="w-4 h-4" />
                </Button>
              </div>

              {/* Content */}
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-gray-900 truncate">
                    {restaurant.name}
                  </h3>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">{restaurant.rating}</span>
                  </div>
                </div>

                <p className="text-gray-600 text-sm mb-3">{restaurant.cuisine}</p>

                <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{restaurant.deliveryTime}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-4 h-4" />
                    <span>{restaurant.distance}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-600">
                    Delivery: ${restaurant.deliveryFee}
                  </div>
                  <div className="text-xs text-gray-500">
                    {restaurant.reviewCount} reviews
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
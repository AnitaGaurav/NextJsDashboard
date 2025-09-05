import { Plus, Star, Clock } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

const menuItems = [
  {
    id: 1,
    name: "Classic Beef Burger",
    description: "Juicy beef patty with fresh lettuce, tomato, onions and our special sauce",
    price: 12.99,
    originalPrice: 15.99,
    rating: 4.8,
    prepTime: "15-20 min",
    image: "https://images.unsplash.com/photo-1654471179701-e6dd7544ae5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWxpY2lvdXMlMjBidXJnZXIlMjBmb29kfGVufDF8fHx8MTc1NjkyODczN3ww&ixlib=rb-4.1.0&q=80&w=1080",
    restaurant: "Burger Palace",
    popular: true,
    vegetarian: false
  },
  {
    id: 2,
    name: "Margherita Pizza",
    description: "Fresh mozzarella, basil, tomato sauce on our handmade dough",
    price: 14.50,
    originalPrice: null,
    rating: 4.9,
    prepTime: "20-25 min",
    image: "https://images.unsplash.com/photo-1681567604770-0dc826c870ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXp6YSUyMGRlbGljaW91cyUyMGZvb2R8ZW58MXx8fHwxNzU2ODg1NjExfDA&ixlib=rb-4.1.0&q=80&w=1080",
    restaurant: "Bella Italia",
    popular: true,
    vegetarian: true
  },
  {
    id: 3,
    name: "Grilled Chicken Salad",
    description: "Fresh mixed greens, grilled chicken breast, cherry tomatoes, cucumber",
    price: 11.99,
    originalPrice: null,
    rating: 4.6,
    prepTime: "10-15 min",
    image: "https://images.unsplash.com/photo-1651352650142-385087834d9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWxhZCUyMGhlYWx0aHklMjBmb29kfGVufDF8fHx8MTc1Njk1NDcxM3ww&ixlib=rb-4.1.0&q=80&w=1080",
    restaurant: "Green Garden",
    popular: false,
    vegetarian: false
  },
  {
    id: 4,
    name: "Salmon Sushi Roll",
    description: "Fresh salmon, avocado, cucumber wrapped in seasoned rice and nori",
    price: 16.99,
    originalPrice: 19.99,
    rating: 4.9,
    prepTime: "15-20 min",
    image: "https://images.unsplash.com/photo-1700324822763-956100f79b0d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXNoaSUyMGphcGFuZXNlJTIwZm9vZHxlbnwxfHx8fDE3NTY5NDgzMzR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    restaurant: "Sakura Sushi",
    popular: true,
    vegetarian: false
  },
  {
    id: 5,
    name: "BBQ Chicken Wings",
    description: "Crispy chicken wings tossed in our signature BBQ sauce",
    price: 9.99,
    originalPrice: null,
    rating: 4.7,
    prepTime: "12-18 min",
    image: "https://images.unsplash.com/photo-1592011432621-f7f576f44484?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlja2VuJTIwZ3JpbGxlZCUyMGZvb2R8ZW58MXx8fHwxNzU2OTY2NDcxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    restaurant: "Burger Palace",
    popular: false,
    vegetarian: false
  },
  {
    id: 6,
    name: "Club Sandwich",
    description: "Triple-layer sandwich with turkey, bacon, lettuce, tomato, and mayo",
    price: 8.99,
    originalPrice: null,
    rating: 4.5,
    prepTime: "8-12 min",
    image: "https://images.unsplash.com/photo-1661699627895-407d542b78d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYW5kd2ljaCUyMGZyZXNoJTIwZm9vZHxlbnwxfHx8fDE3NTY5Mjk5Njd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    restaurant: "Green Garden",
    popular: false,
    vegetarian: false
  }
];

export function MenuItems() {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Popular Menu Items
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover the most loved dishes from our partner restaurants
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex rounded-full bg-gray-100 p-1">
            <button className="px-6 py-2 rounded-full bg-orange-500 text-white font-medium transition-colors">
              All Items
            </button>
            <button className="px-6 py-2 rounded-full text-gray-600 hover:text-orange-500 font-medium transition-colors">
              Popular
            </button>
            <button className="px-6 py-2 rounded-full text-gray-600 hover:text-orange-500 font-medium transition-colors">
              Vegetarian
            </button>
            <button className="px-6 py-2 rounded-full text-gray-600 hover:text-orange-500 font-medium transition-colors">
              On Sale
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuItems.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden group">
              {/* Image */}
              <div className="relative h-48">
                <ImageWithFallback
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                
                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col space-y-2">
                  {item.popular && (
                    <Badge className="bg-red-500 text-white px-2 py-1 text-xs">
                      Popular
                    </Badge>
                  )}
                  {item.vegetarian && (
                    <Badge className="bg-green-500 text-white px-2 py-1 text-xs">
                      Vegetarian
                    </Badge>
                  )}
                  {item.originalPrice && (
                    <Badge className="bg-orange-500 text-white px-2 py-1 text-xs">
                      Sale
                    </Badge>
                  )}
                </div>

                {/* Add Button */}
                <Button 
                  className="absolute bottom-3 right-3 bg-orange-500 hover:bg-orange-600 text-white rounded-full w-10 h-10 p-0 shadow-lg"
                >
                  <Plus className="w-5 h-5" />
                </Button>
              </div>

              {/* Content */}
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-gray-900 leading-tight">
                    {item.name}
                  </h3>
                  <div className="flex items-center space-x-1 ml-2">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">{item.rating}</span>
                  </div>
                </div>

                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  {item.description}
                </p>

                <div className="flex items-center justify-between mb-3">
                  <div className="text-sm text-gray-500">
                    {item.restaurant}
                  </div>
                  <div className="flex items-center space-x-1 text-sm text-gray-500">
                    <Clock className="w-4 h-4" />
                    <span>{item.prepTime}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg font-bold text-gray-900">
                      ${item.price}
                    </span>
                    {item.originalPrice && (
                      <span className="text-sm text-gray-500 line-through">
                        ${item.originalPrice}
                      </span>
                    )}
                  </div>
                  <Button 
                    size="sm" 
                    className="bg-orange-500 hover:bg-orange-600 text-white px-4 rounded-full"
                  >
                    Add to Cart
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" className="px-8 py-3">
            View More Items
          </Button>
        </div>
      </div>
    </section>
  );
}
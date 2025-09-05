import { ImageWithFallback } from './figma/ImageWithFallback';

const categories = [
  {
    id: 1,
    name: "Chicken & Grill",
    image: "https://images.unsplash.com/photo-1592011432621-f7f576f44484?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlja2VuJTIwZ3JpbGxlZCUyMGZvb2R8ZW58MXx8fHwxNzU2OTY2NDcxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    restaurants: 18
  },
  {
    id: 2,
    name: "Chinese",
    image: "https://images.unsplash.com/photo-1554906216-ecef3551283b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGluZXNlJTIwbm9vZGxlcyUyMGZvb2R8ZW58MXx8fHwxNzU2OTY2NDcxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    restaurants: 12
  },
  {
    id: 3,
    name: "Sandwich",
    image: "https://images.unsplash.com/photo-1661699627895-407d542b78d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYW5kd2ljaCUyMGZyZXNoJTIwZm9vZHxlbnwxfHx8fDE3NTY5Mjk5Njd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    restaurants: 15
  }
];

export function FoodCategories() {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Up to -40% Order.com exclusive deals
          </h2>
          <div className="flex items-center justify-center space-x-8">
            <button className="text-orange-500 border-b-2 border-orange-500 pb-2 font-medium">
              Vegan
            </button>
            <button className="text-gray-600 hover:text-orange-500 pb-2">
              Sushi
            </button>
            <button className="text-gray-600 hover:text-orange-500 pb-2">
              Pizza & Fast food
            </button>
            <button className="text-gray-600 hover:text-orange-500 pb-2">
              Others
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <div key={category.id} className="relative group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl shadow-lg">
                <ImageWithFallback
                  src={category.image}
                  alt={category.name}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-30 group-hover:bg-opacity-20 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-xl font-bold mb-1">{category.name}</h3>
                  <p className="text-sm opacity-90">{category.restaurants} Restaurants</p>
                </div>
                <div className="absolute top-4 right-4">
                  <div className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    -40%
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
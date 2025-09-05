import { ImageWithFallback } from './figma/ImageWithFallback';

const popularCategories = [
  {
    id: 1,
    name: "Burgers",
    image: "https://images.unsplash.com/photo-1654471179701-e6dd7544ae5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWxpY2lvdXMlMjBidXJnZXIlMjBmb29kfGVufDF8fHx8MTc1NjkyODczN3ww&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 2,
    name: "Salads",
    image: "https://images.unsplash.com/photo-1651352650142-385087834d9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWxhZCUyMGhlYWx0aHklMjBmb29kfGVufDF8fHx8MTc1Njk1NDcxM3ww&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 3,
    name: "Pasta",
    image: "https://images.unsplash.com/photo-1554906216-ecef3551283b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGluZXNlJTIwbm9vZGxlcyUyMGZvb2R8ZW58MXx8fHwxNzU2OTY2NDcxfDA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 4,
    name: "Pizza",
    image: "https://images.unsplash.com/photo-1681567604770-0dc826c870ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXp6YSUyMGRlbGljaW91cyUyMGZvb2R8ZW58MXx8fHwxNzU2ODg1NjExfDA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 5,
    name: "Desserts",
    image: "https://images.unsplash.com/photo-1654471179701-e6dd7544ae5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWxpY2lvdXMlMjBidXJnZXIlMjBmb29kfGVufDF8fHx8MTc1NjkyODczN3ww&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 6,
    name: "Soups",
    image: "https://images.unsplash.com/photo-1661699627895-407d542b78d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYW5kd2ljaCUyMGZyZXNoJTIwZm9vZHxlbnwxfHx8fDE3NTY5Mjk5Njd8MA&ixlib=rb-4.1.0&q=80&w=1080"
  }
];

export function PopularCategories() {
  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Order.com Popular Categories 🔥
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {popularCategories.map((category) => (
            <div key={category.id} className="text-center group cursor-pointer">
              <div className="relative mb-4 mx-auto w-24 h-24 lg:w-32 lg:h-32">
                <div className="w-full h-full rounded-full overflow-hidden shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                  <ImageWithFallback
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="absolute inset-0 rounded-full border-4 border-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <h3 className="font-medium text-gray-900 group-hover:text-orange-500 transition-colors duration-300">
                {category.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
const restaurants = [
  { id: 1, name: "McDonald's", color: "bg-red-500" },
  { id: 2, name: "Papa John's", color: "bg-green-600" },
  { id: 3, name: "KFC", color: "bg-red-600" },
  { id: 4, name: "Texas Chicken", color: "bg-orange-600" },
  { id: 5, name: "Burger King", color: "bg-blue-600" },
  { id: 6, name: "Shaurma 1", color: "bg-yellow-500" }
];

export function PopularRestaurants() {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Popular Restaurants
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {restaurants.map((restaurant) => (
            <div key={restaurant.id} className="group cursor-pointer">
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-6">
                <div className={`${restaurant.color} w-16 h-16 rounded-xl mb-4 mx-auto flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <span className="text-white font-bold text-lg">
                    {restaurant.name.charAt(0)}
                  </span>
                </div>
                <h3 className="text-center font-medium text-gray-900 group-hover:text-orange-500 transition-colors duration-300">
                  {restaurant.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
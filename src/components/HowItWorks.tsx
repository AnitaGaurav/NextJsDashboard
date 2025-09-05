import { MapPin, ShoppingBag, Truck, CheckCircle } from 'lucide-react';

const steps = [
  {
    id: 1,
    icon: MapPin,
    title: "Choose Location",
    description: "Enter your address and find restaurants that deliver to you",
    color: "bg-blue-500"
  },
  {
    id: 2,
    icon: ShoppingBag,
    title: "Pick Your Food",
    description: "Browse menus and select your favorite dishes from top restaurants",
    color: "bg-green-500"
  },
  {
    id: 3,
    icon: Truck,
    title: "Fast Delivery",
    description: "Your order is prepared and delivered by our trusted delivery partners",
    color: "bg-orange-500"
  },
  {
    id: 4,
    icon: CheckCircle,
    title: "Enjoy Your Meal",
    description: "Sit back, relax and enjoy your delicious meal delivered to your door",
    color: "bg-purple-500"
  }
];

export function HowItWorks() {
  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Getting your favorite food delivered is easy as 1-2-3-4
          </p>
        </div>

        <div className="relative">
          {/* Connection Line */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-200 transform -translate-y-1/2 hidden lg:block"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div key={step.id} className="relative text-center">
                  {/* Step Number */}
                  <div className="absolute -top-4 -right-4 bg-orange-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold z-10">
                    {step.id}
                  </div>
                  
                  {/* Icon Container */}
                  <div className={`${step.color} w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 relative z-10 bg-white shadow-lg`}>
                    <div className={`${step.color} w-16 h-16 rounded-xl flex items-center justify-center`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Statistics */}
        <div className="mt-16 bg-white rounded-3xl shadow-lg p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-orange-500 mb-2">15min</div>
              <div className="text-gray-600">Average Delivery Time</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-500 mb-2">99%</div>
              <div className="text-gray-600">Customer Satisfaction</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-500 mb-2">24/7</div>
              <div className="text-gray-600">Service Available</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-500 mb-2">500+</div>
              <div className="text-gray-600">Restaurant Partners</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
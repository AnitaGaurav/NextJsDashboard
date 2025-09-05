import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function PartnershipSection() {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Partner with us Card */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-gray-900 to-gray-700">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1698653223689-24b0bfd5150b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwY2hlZiUyMGNvb2tpbmd8ZW58MXx8fHwxNzU2OTU3MDE2fDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Chef cooking"
              className="absolute inset-0 w-full h-full object-cover opacity-60"
            />
            <div className="relative z-10 p-8 h-80 flex flex-col justify-end">
              <h3 className="text-3xl font-bold text-white mb-4">
                Partner with us
              </h3>
              <p className="text-white opacity-90 mb-6">
                Grow your restaurant business with Order.com
              </p>
              <Button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl w-fit">
                Get Started
              </Button>
            </div>
          </div>

          {/* Ride with us Card */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-yellow-400 to-orange-500">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1588560107833-167198a53677?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwYnVzaW5lc3MlMjBwYXJ0bmVyc2hpcHxlbnwxfHx8fDE3NTY5NjY1NzR8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Delivery partnership"
              className="absolute inset-0 w-full h-full object-cover opacity-60"
            />
            <div className="relative z-10 p-8 h-80 flex flex-col justify-end">
              <h3 className="text-3xl font-bold text-white mb-4">
                Ride with us
              </h3>
              <p className="text-white opacity-90 mb-6">
                Become a delivery partner and earn on your schedule
              </p>
              <Button className="bg-white hover:bg-gray-100 text-gray-900 px-6 py-3 rounded-xl w-fit">
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
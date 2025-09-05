import { Star, Quote } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Card, CardContent } from './ui/card';

const reviews = [
  {
    id: 1,
    name: "Sarah Johnson",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b7c7536c?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    review: "Amazing service! The food arrived hot and fresh, exactly as ordered. The delivery was super fast and the driver was very polite. Will definitely order again!",
    orderCount: 24,
    date: "2 days ago"
  },
  {
    id: 2,
    name: "Michael Chen",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    review: "Love this app! So convenient and the restaurant selection is fantastic. The tracking feature is great - I always know when my food will arrive.",
    orderCount: 67,
    date: "1 week ago"
  },
  {
    id: 3,
    name: "Emma Wilson",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    rating: 4,
    review: "Great variety of restaurants and cuisines. The ordering process is smooth and payment is secure. Only minor issue is sometimes delivery takes a bit longer during peak hours.",
    orderCount: 15,
    date: "3 days ago"
  },
  {
    id: 4,
    name: "David Rodriguez",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    review: "Excellent customer service! Had an issue with my order and they resolved it immediately with a full refund and free meal. Very impressed with their support team.",
    orderCount: 43,
    date: "1 week ago"
  },
  {
    id: 5,
    name: "Lisa Thompson",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    review: "Best food delivery service I've used! The app is user-friendly, prices are reasonable, and the food quality is consistently good. Highly recommend!",
    orderCount: 89,
    date: "4 days ago"
  },
  {
    id: 6,
    name: "James Park",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    rating: 4,
    review: "Good service overall. Wide selection of restaurants and fair delivery fees. The app could use some improvements but it gets the job done well.",
    orderCount: 31,
    date: "5 days ago"
  }
];

export function CustomerReviews() {
  const averageRating = reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length;
  const totalReviews = reviews.reduce((acc, review) => acc + review.orderCount, 0);

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            What Our Customers Say
          </h2>
          <div className="flex items-center justify-center space-x-4 mb-4">
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  className={`w-5 h-5 ${i < Math.floor(averageRating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} 
                />
              ))}
            </div>
            <span className="text-xl font-semibold">{averageRating.toFixed(1)}</span>
            <span className="text-gray-600">based on {totalReviews}+ orders</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <Card key={review.id} className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                {/* Quote Icon */}
                <Quote className="w-8 h-8 text-orange-500 opacity-50 mb-4" />
                
                {/* Rating */}
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-4 h-4 ${i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} 
                    />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-gray-700 mb-6 leading-relaxed">
                  "{review.review}"
                </p>

                {/* Customer Info */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={review.avatar} alt={review.name} />
                      <AvatarFallback>{review.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium text-gray-900">{review.name}</div>
                      <div className="text-sm text-gray-500">{review.orderCount} orders</div>
                    </div>
                  </div>
                  <div className="text-sm text-gray-500">
                    {review.date}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-12 bg-gray-50 rounded-2xl p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-2xl font-bold text-gray-900 mb-2">4.8/5</div>
              <div className="text-sm text-gray-600">Average Rating</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900 mb-2">50K+</div>
              <div className="text-sm text-gray-600">Happy Customers</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900 mb-2">1M+</div>
              <div className="text-sm text-gray-600">Orders Completed</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900 mb-2">99.5%</div>
              <div className="text-sm text-gray-600">On-Time Delivery</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
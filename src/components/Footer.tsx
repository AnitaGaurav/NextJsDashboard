import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, Download } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Statistics Section */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-white mb-2">1000+</div>
              <div className="text-white opacity-90">Delivery Partners</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-2">1.2M+</div>
              <div className="text-white opacity-90">Orders Delivered</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-2">750+</div>
              <div className="text-white opacity-90">Restaurant Partners</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-2">25K+</div>
              <div className="text-white opacity-90">Food Items</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <div className="text-2xl font-bold text-orange-500 mb-6 flex items-center">
                🍔 Ordra
              </div>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Your favorite food delivery service. Order from the best restaurants in your area and get it delivered fresh and fast to your doorstep.
              </p>
              
              {/* Newsletter Signup */}
              <div className="mb-6">
                <h5 className="font-semibold mb-3">Stay Updated</h5>
                <div className="flex">
                  <Input 
                    placeholder="Enter your email" 
                    className="bg-gray-800 border-gray-700 text-white placeholder-gray-400 rounded-l-lg rounded-r-none"
                  />
                  <Button className="bg-orange-500 hover:bg-orange-600 rounded-l-none rounded-r-lg px-6">
                    Subscribe
                  </Button>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex space-x-4">
                <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors cursor-pointer">
                  <Facebook className="w-5 h-5" />
                </div>
                <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors cursor-pointer">
                  <Twitter className="w-5 h-5" />
                </div>
                <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors cursor-pointer">
                  <Instagram className="w-5 h-5" />
                </div>
                <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors cursor-pointer">
                  <Linkedin className="w-5 h-5" />
                </div>
              </div>
            </div>

            {/* Company Links */}
            <div>
              <h4 className="font-semibold mb-6">Company</h4>
              <ul className="space-y-3 text-gray-300">
                <li><a href="#" className="hover:text-orange-500 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Our Team</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Press</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Blog</a></li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-semibold mb-6">Services</h4>
              <ul className="space-y-3 text-gray-300">
                <li><a href="#" className="hover:text-orange-500 transition-colors">Food Delivery</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Restaurant Partners</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Become a Rider</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Corporate Catering</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Gift Cards</a></li>
              </ul>
            </div>

            {/* Support & Contact */}
            <div>
              <h4 className="font-semibold mb-6">Support</h4>
              <ul className="space-y-3 text-gray-300">
                <li><a href="#" className="hover:text-orange-500 transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Track Your Order</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">FAQs</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Contact Us</a></li>
              </ul>
              
              {/* Contact Info */}
              <div className="mt-6 space-y-3">
                <div className="flex items-center space-x-3 text-sm text-gray-300">
                  <Phone className="w-4 h-4 text-orange-500" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-gray-300">
                  <Mail className="w-4 h-4 text-orange-500" />
                  <span>support@ordra.com</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-gray-300">
                  <MapPin className="w-4 h-4 text-orange-500" />
                  <span>New York, NY</span>
                </div>
              </div>
            </div>
          </div>

          {/* App Download Section */}
          <div className="mt-12 pt-8 border-t border-gray-800">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div>
                <h4 className="font-semibold mb-2">Download Our App</h4>
                <p className="text-gray-300 text-sm">Get the best mobile experience</p>
              </div>
              <div className="flex space-x-4 mt-4 md:mt-0">
                <Button variant="outline" className="bg-gray-800 border-gray-700 text-white hover:bg-gray-700">
                  <Download className="w-4 h-4 mr-2" />
                  App Store
                </Button>
                <Button variant="outline" className="bg-gray-800 border-gray-700 text-white hover:bg-gray-700">
                  <Download className="w-4 h-4 mr-2" />
                  Google Play
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2024 Ordra. All rights reserved.
          </div>
          <div className="flex space-x-6 text-gray-400 text-sm">
            <a href="#" className="hover:text-orange-500 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-orange-500 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-orange-500 transition-colors">Cookie Policy</a>
            <a href="#" className="hover:text-orange-500 transition-colors">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
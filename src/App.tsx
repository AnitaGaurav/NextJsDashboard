import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { FoodCategories } from './components/FoodCategories';
import { PopularCategories } from './components/PopularCategories';
import { FeaturedRestaurants } from './components/FeaturedRestaurants';
import { MenuItems } from './components/MenuItems';
import { HowItWorks } from './components/HowItWorks';
import { PopularRestaurants } from './components/PopularRestaurants';
import { CustomerReviews } from './components/CustomerReviews';
import { MobileAppPromo } from './components/MobileAppPromo';
import { PartnershipSection } from './components/PartnershipSection';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <FoodCategories />
      <PopularCategories />
      <FeaturedRestaurants />
      <MenuItems />
      <HowItWorks />
      <PopularRestaurants />
      <CustomerReviews />
      <MobileAppPromo />
      <PartnershipSection />
      <Footer />
      <ScrollToTop />
    </div>
  );
}
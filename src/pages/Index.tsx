import AnnouncementBar from "@/components/AnnouncementBar";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ShopByConcerns from "@/components/ShopByConcerns";
import ShopByCategories from "@/components/ShopByCategories";
import FeaturedProducts from "@/components/FeaturedProducts";
import TrustBadges from "@/components/TrustBadges";
import Testimonials from "@/components/Testimonials";
import FeaturedVideos from "@/components/FeaturedVideos";
import Footer from "@/components/Footer";
import FeaturedProducts2 from "@/components/FeaturedProducts2";
import FeaturedHairFall from "@/components/FeaturedHairFall";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      
      <Header />
      
      <HeroSection />
      
      <ShopByConcerns />
      
      <ShopByCategories />
      
      <FeaturedProducts />

      <FeaturedProducts2 />
      
      {/* <TrustBadges /> */}

      {/* <FeaturedVideos /> */}

      <FeaturedHairFall />

      
      {/* Testimonials */}
      <Testimonials />
      
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;

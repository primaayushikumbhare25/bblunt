import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden">
      {/* Hero Image */}
      <div className=" h-[50vh] md:h-[60vh] lg:h-[80vh]">
        <img
          src="https://bblunt.com/cdn/shop/files/Web_desktop_2999cf5f-cbba-459f-a7c0-acd21e0b739d.jpg?v=1769770119&width=1920"
          alt="BBlunt Hair Care Sale"
          className="w-full h-full object-cover object-center"
        />
      </div>
    </section>
  );
};

export default HeroSection;

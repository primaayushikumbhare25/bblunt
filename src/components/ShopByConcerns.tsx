import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import "./ShopByConcerns.css";

const concerns = [
  {
    name: "Hair Fall Fighters",
    image: "https://bblunt.com/cdn/shop/files/HAIR_FALL_FIGHTERS.png?v=1766554953&width=436",
    href: "#hairfall",
  },
  {
    name: "Frizz Fixers",
    image: "https://bblunt.com/cdn/shop/files/FRIZZ_FIXERS.png?v=1766555099&width=436",
    href: "#frizz",
  },
  {
    name: "Damage Repair",
    image: "https://bblunt.com/cdn/shop/files/DAMAGE_REPAIR_3e9768d3-4c75-474e-8923-718f89ea6d07.png?v=1766555160&width=436",
    href: "#damage",
  },
  {
    name: "Smooth Hair Essentials",
    image: "https://bblunt.com/cdn/shop/files/SMOOTH_HAIR_ESSENTIALS.png?v=1766555345&width=436",
    href: "#smooth",
  },
   {
    name: "Hair Fall Fighters",
    image: "https://bblunt.com/cdn/shop/files/HAIR_FALL_FIGHTERS.png?v=1766554953&width=436",
    href: "#hairfall",
  },
 
];

const ShopByConcerns = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="concerns" className="concerns-section" ref={ref}>
      <div className="concerns-container">

        {/* Title */}
        <div
          className="concerns-header"
        >
          <h2>
            Shop by <span>Concerns</span>
          </h2>
        </div>

        {/* Grid */}
        <div className="concerns-grid">
          {concerns.map((concern, index) => (
            <motion.a
              key={index}
              href={concern.href}
              className="concern-card"
            >
              <img src={concern.image} alt={concern.name} />

              <div className="overlay" />

              <div className="card-title">
                {concern.name}
              </div>

            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ShopByConcerns;

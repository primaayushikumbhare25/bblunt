import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import "./ShopByCategories.css";

const categories = [
  {
    name: "Shampoo",
    image: "https://bblunt.com/cdn/shop/files/Group_1410132311_4.png?v=1763380141&width=228",
    href: "#shampoo",
  },
  {
    name: "Conditioner",
    image: "https://bblunt.com/cdn/shop/files/Group_1410132311_5.png?v=1763380141&width=228",
    href: "#conditioner",
  },
  {
    name: "Hair Spray",
    image: "https://bblunt.com/cdn/shop/files/Group_1410132311_9.png?v=1764235511&width=152",
    href: "#spray",
  },
  {
    name: "Hair Colour",
    image: "https://bblunt.com/cdn/shop/files/Group_1410132311_7.png?v=1763380141&width=228",
    href: "#colour",
  },
  {
    name: "Hair Serum",
    image: "https://bblunt.com/cdn/shop/files/Group_1410132311_6.png?v=1763380141&width=228",
    href: "#serum",
  },
];

const ShopByCategories = () => {
  const ref = useRef(null);

  return (
    <section className="categories-section" ref={ref}>
      <div className="categories-container">

        {/* Heading */}
        <div
          className="categories-header">
          <h2>
            Shop by <span>Categories</span>
          </h2>  
        </div>

        
        <div className="categories-row">
          {categories.map((category, index) => (
            <a
              key={index}
              href={category.href}
              className="category-card"
              
            >
              <div
                className="category-icon"
               
                
              >
                <img src={category.image} alt={category.name} />
              </div>

              <span>{category.name}</span>
            </a>
          ))}
        </div>
      </div>

     
      <div
        className="promo-banner"
        
      >
       
      </div>
    </section>
  );
};

export default ShopByCategories;

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import "./ShopByCategories.css";

const categories = [
  {
    name: "Shampoo",
    image: "https://bblunt.com/cdn/shop/files/Group_1410132320.png?v=1764235269&width=100%20100w,%20//bblunt.com/cdn/shop/files/Group_1410132320.png?v=1764235269&width=200%20200w,%20//bblunt.com/cdn/shop/files/Group_1410132320.png?v=1764235269&width=300%20300w,%20//bblunt.com/cdn/shop/files/Group_1410132320.png?v=1764235269&width=400%20400w",
    href: "#shampoo",
  },
  {
    name: "Conditioner",
    image: "https://bblunt.com/cdn/shop/files/Group_1410132321.png?v=1764235263&width=400",
    href: "#conditioner",
  },
  {
    name: "Hair Spray",
    image: "https://bblunt.com/cdn/shop/files/Group_1410132325.png?v=1764235636&width=100%20100w,%20//bblunt.com/cdn/shop/files/Group_1410132325.png?v=1764235636&width=200%20200w,%20//bblunt.com/cdn/shop/files/Group_1410132325.png?v=1764235636&width=300%20300w",
    href: "#spray",
  },
  {
    name: "Hair Colour",
    image: "https://bblunt.com/cdn/shop/files/Group_1410132324.png?v=1764235268&width=400",
    href: "#colour",
  },
  {
    name: "Hair Serum",
    image: "https://bblunt.com/cdn/shop/files/Group_1410132322.png?v=1764235268&width=400",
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

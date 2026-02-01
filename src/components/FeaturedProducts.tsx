import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Star, ShoppingCart, Heart } from "lucide-react";
import "./FeaturedProducts.css";

const tabs = ["Most Loved", "Shampoo", "Conditioner", "Hair Spray", "Hair Colour", "Hair Mask"];

const products = [
   {
    id: 1,
    name: "Hair Fall Control Shampoo with Pea Protein & Caffeine",
    size: "300ml",
    image: "https://bblunt.com/cdn/shop/files/hair-fall-shampoo_69341926-cb62-4e2d-8239-0fce759cf547.jpg?v=1734415120&width=600",
    hoverImage: "https://bblunt.com/cdn/shop/files/2_24.jpg?v=1734415120&width=600",
    description: "Reduces Up to 93% Hair Fall | Adds Shine",
    rating: 4.8,
    reviews: 588,
    price: 355,
    badge: "B1G1",
    category: "Shampoo",
  },
  {
    id: 2,
    name: "Hair Fall Control Conditioner for Stronger Hair",
    size: "250g",
    image: "https://bblunt.com/cdn/shop/files/hair-fall-control-conditioner_1_7efe3157-53d3-425c-acbc-b08538a148bd.jpg?v=1734417948&width=600",
    hoverImage: "https://bblunt.com/cdn/shop/files/2_25.jpg?v=1734417948&width=600",
    description: "Reduces Up to 93% Hair Fall | Softens Hair & Adds Shine",
    rating: 4.8,
    reviews: 355,
    price: 399,
    badge: "B1G1",
    category: "Conditioner",
  },
  {
    id: 3,
    name: "Hot Shot Heat Protection Mist with Grapeseed Oil",
    size: "150ml",
    image: "https://bblunt.com/cdn/shop/files/hot_shot_mist_4679b1e8-3333-4385-8ac1-b84a4139a8bf.jpg?v=1734354036&width=600",
    hoverImage: "https://bblunt.com/cdn/shop/files/2_bdbcc1f0-83b1-433f-9fc4-613cd926540b.jpg?v=1734354036&width=600",
    description: "Prevents Damage | Upto 230° Celsius Protection",
    rating: 4.8,
    reviews: 312,
    price: 499,
    badge: "B1G1",
    category: "Hair Spray",
  },
  {
    id: 4,
    name: "7 in 1 Repair & Revive Hair Mask for 100% Damage Repair",
    size: "250g",
    image: "https://bblunt.com/cdn/shop/files/1_1_63_3b8f34f7-d438-45e5-8989-5131bc2a9b27.jpg?v=1734338701&width=600",
    hoverImage: "https://bblunt.com/cdn/shop/files/2_69.jpg?v=1734338701&width=600",
    description: "Addresses 7 Signs of Hair Damage | Enriched with Ceramides",
    rating: 4.7,
    reviews: 282,
    price: 499,
    badge: "B1G1",
    category: "Hair Mask",
  },
];

const FeaturedProducts = () => {

  const [activeTab, setActiveTab] = useState("Most Loved");
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const filteredProducts =
    activeTab === "Most Loved"
      ? products
      : products.filter((p) => p.category === activeTab);

  const toggleWishlist = (id: number) => {
    setWishlist((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  return (
    <section className="featured-section" ref={ref}>
      <div className="featured-container">
        
        {/* TITLE */}
        <motion.div
          className="featured-header2"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
        >
          <h2>
            Hair Care <span>BFFs</span>
          </h2>

        </motion.div>

        {/* TABS */}
        <div className="tabs">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={activeTab === tab ? "tab active" : "tab"}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* PRODUCTS GRID */}
        <div className="products-grid">

          {filteredProducts.map((product, index) => (

            <motion.div
              key={product.id}
              className="product-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onMouseEnter={() => setHoveredId(product.id)}
              onMouseLeave={() => setHoveredId(null)}
            >

              {/* IMAGE */}
              <div className="product-image-box">

                {product.badge && (
                  <span className="badge">{product.badge}</span>
                )}

                <span className="size-badge">{product.size}</span>

                <button
                  className="wishlist-btn"
                  onClick={() => toggleWishlist(product.id)}
                >
                  <Heart
                    size={16}
                    className={
                      wishlist.includes(product.id)
                        ? "wish-active"
                        : "wish-normal"
                    }
                  />
                </button>

                <motion.img
                  src={
                    hoveredId === product.id
                      ? product.hoverImage
                      : product.image
                  }
                  alt={product.name}
                />

              </div>

              {/* CONTENT */}
              <div className="product-content">

                <span className="category-text">
                  {product.category}
                </span>

                <h3>{product.name}</h3>

                <p>{product.description}</p>

                <div className="rating-row">
                  <div className="rating">
                    <Star size={14} />
                    <span>{product.rating}</span>
                  </div>
                  <span className="reviews">
                    | {product.reviews} reviews
                  </span>
                </div>

                <div className="price-row">
                  <span className="price">₹{product.price}</span>

                  <motion.button
                    className="add-btn"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <ShoppingCart size={14} />
                    Add
                  </motion.button>
                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default FeaturedProducts;

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Star, ShoppingCart, Heart } from "lucide-react";
import "./FeaturedProducts2.css";

const products = [
   {
    id: 5,
    name: "Intense Moisture Shampoo with Jojoba and Vitamin E",
    size: "300ml",
    image: "https://bblunt.com/cdn/shop/files/1_dc6be4be-5a88-4263-96af-67d665175259.jpg?v=1756459247&width=600",
    hoverImage: "https://bblunt.com/cdn/shop/files/2_copy.jpg?v=1757052801&width=600",
    description: "Moisturizes & Hydrates | Adds Shine",
    rating: 4.8,
    reviews: 493,
    price: 399,
    badge: "B1G1",
    category: "Shampoo",
  },
  {
    id: 6,
    name: "High Shine Conditioning Hair Colour - Dark Brown",
    size: "130g",
    image: "https://bblunt.com/cdn/shop/files/1FOP_1.jpg?v=1753438944&width=600",
    hoverImage: "https://bblunt.com/cdn/shop/files/3FOPwithKM.jpg?v=1753439356&width=600",
    description: "No Ammonia | 100% Grey Coverage | Shine Tonic",
    rating: 4.6,
    reviews: 94,
    price: 399,
    badge: "B1G1",
    category: "Hair Colour",
  },
  {
    id: 7,
    name: "Hot Shot Hold Spray for Instant & Firm Hold",
    size: "300ml",
    image: "https://bblunt.com/cdn/shop/files/hold_spray_2e7a7a86-09f7-4704-835c-ccd1eb4c1821.jpg?v=1734415205&width=600",
    hoverImage: "https://bblunt.com/cdn/shop/files/3_6_1_2.jpg?v=1734415205&width=600",
    description: "Leaves No Residue | No Alcohol",
    rating: 4.8,
    reviews: 164,
    price: 599,
    badge: "B1G1",
    category: "Hair Spray",
  },
  {
    id: 8,
    name: "Intense Moisture Hair Mask with Jojoba Oil",
    size: "250g",
    image: "https://bblunt.com/cdn/shop/files/b9613d35-4c72-4b5b-9cae-4193268aac56_1_201_a_82800b4a-3eb9-485a-91aa-5ad15c694fef.jpg?v=1734414913&width=600",
    hoverImage: "https://bblunt.com/cdn/shop/files/intense_moisture_hair_mask.jpg?v=1734414913&width=600",
    description: "Deeply Nourishes Hair | Adds Shine",
    rating: 4.8,
    reviews: 224,
    price: 499,
    badge: "B1G1",
    category: "Hair Mask",
  },
];

const FeaturedProducts2 = () => {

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
    <section className="featured-section2" ref={ref}>
      <div className="featured-container">
        
        {/* TITLE */}
        <motion.div
          className="featured-header"
        //   initial={{ opacity: 0, y: 20 }}
        //   animate={isInView ? { opacity: 1, y: 0 } : {}}
        >
          <h2>
            For <span>Hair Fall Control</span>
          </h2>

        </motion.div>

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
      <div className="featured-container">
        
        {/* TITLE */}
        <motion.div
          className="featured-header"
        //   initial={{ opacity: 0, y: 20 }}
        //   animate={isInView ? { opacity: 1, y: 0 } : {}}
        >
          <h2>
            For Party Ready Hair at Home <span></span>
          </h2>

        </motion.div>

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

export default FeaturedProducts2;

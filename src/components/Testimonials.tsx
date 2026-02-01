import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    location: "Mumbai",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
    rating: 5,
    review: "The Hair Fall Control Shampoo has been a game changer! My hair feels so much stronger and healthier. Highly recommend!",
    product: "Hair Fall Control Shampoo",
  },
  {
    id: 2,
    name: "Anjali Patel",
    location: "Delhi",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
    rating: 5,
    review: "I love how the Intense Moisture Hair Mask makes my dry hair feel so soft and silky. It's like a spa treatment at home!",
    product: "Intense Moisture Hair Mask",
  },
  {
    id: 3,
    name: "Sneha Reddy",
    location: "Bangalore",
    image: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=150",
    rating: 5,
    review: "The Hot Shot Heat Protection Mist is perfect for styling without damage. My hair stays protected and shiny!",
    product: "Hot Shot Heat Protection Mist",
  },
];

const TestimonialCard = ({ testimonial, index }: { testimonial: typeof testimonials[0]; index: number }) => {
  return (
    <motion.div
      className="bg-card rounded-2xl p-6 border border-border relative"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Quote className="absolute top-4 right-4 text-primary/20" size={40} />
      
      {/* Rating */}
      <div className="flex gap-1 mb-4">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} size={16} className="fill-brand-gold text-brand-gold" />
        ))}
      </div>

      {/* Review */}
      <p className="text-foreground mb-6 leading-relaxed">"{testimonial.review}"</p>

      {/* User info */}
      <div className="flex items-center gap-3">
        <img
          src={testimonial.image}
          alt={testimonial.name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <p className="font-medium text-foreground">{testimonial.name}</p>
          <p className="text-sm text-muted-foreground">{testimonial.location}</p>
        </div>
      </div>

      {/* Product tag */}
      <div className="mt-4 pt-4 border-t border-border">
        <span className="text-xs text-primary font-medium">Reviewed: {testimonial.product}</span>
      </div>
    </motion.div>
  );
};

const Testimonials = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-12 md:py-20" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-2">
            What Our <span className="text-primary">Customers</span> Say
          </h2>
          <p className="text-muted-foreground">Real reviews from real hair transformations</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
          ))}
        </div>

        {/* Trust badges */}
        <motion.div
          className="mt-12 flex flex-wrap justify-center gap-8 md:gap-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-bold text-primary">4.8/5</p>
            <p className="text-sm text-muted-foreground">Average Rating</p>
          </div>
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-bold text-primary">50K+</p>
            <p className="text-sm text-muted-foreground">Happy Customers</p>
          </div>
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-bold text-primary">100%</p>
            <p className="text-sm text-muted-foreground">Safe Ingredients</p>
          </div>
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-bold text-primary">Free</p>
            <p className="text-sm text-muted-foreground">Shipping ₹499+</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Truck, RefreshCw, Shield, Award } from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "Free Shipping",
    description: "On orders above ₹499",
  },
  {
    icon: RefreshCw,
    title: "Easy Returns",
    description: "7 days hassle-free returns",
  },
  {
    icon: Shield,
    title: "100% Genuine",
    description: "Authentic products only",
  },
  {
    icon: Award,
    title: "Expert Formulated",
    description: "By salon professionals",
  },
];

const TrustBadges = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section className="py-10 bg-secondary/50" ref={ref}>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="flex flex-col items-center text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                <feature.icon className="text-primary" size={24} />
              </div>
              <h4 className="font-semibold text-foreground text-sm md:text-base">{feature.title}</h4>
              <p className="text-xs md:text-sm text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBadges;

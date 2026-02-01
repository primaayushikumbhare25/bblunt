import { motion } from "framer-motion";

const AnnouncementBar = () => {
  const messages = [
    "Hair To Dare Sale : Exclusive Pre Access | Buy 1 Get 1 Free | Coupon Code : BOGO",
    "Hair To Dare Sale : Exclusive Pre Access | Buy 1 Get 1 Free | Coupon Code : BOGO",
  ];

  return (
    <div className="bg-black text-primary-foreground overflow-hidden">
      <motion.div
        className="flex whitespace-nowrap py-2.5"
        animate={{ x: [0, -1000] }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {[...messages, ...messages].map((message, index) => (
          <span key={index} className="mx-8 text-sm font-medium">
            {message} <span className="mx-4"></span>
          </span>
        ))}
      </motion.div>
    </div>
  );
};

export default AnnouncementBar;

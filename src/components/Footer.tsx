import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="relative py-12 overflow-hidden">
      {/* Fade Effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-black" />

      <div className="relative z-10 container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-6"
        >
          {/* Copyright Text */}
          <p className="text-muted-foreground text-lg">
            © 2025 Sanya Sinha — Crafted with{" "}
            <motion.span
              className="inline-block"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <Heart className="inline w-5 h-5 text-primary fill-primary" />
            </motion.span>{" "}
            Precision & Passion
          </p>

          {/* Heartbeat Line */}
          <motion.div
            className="relative h-px w-64 mx-auto overflow-hidden"
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-primary to-transparent"
              animate={{
                x: ["-100%", "100%"],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </motion.div>

          {/* Final Fade to Black */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, delay: 0.5 }}
            className="pt-8"
          >
            <p className="text-xs text-muted-foreground/50">
              Designing the future, one pixel at a time.
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Fade to Black Overlay */}
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none" />
    </footer>
  );
};

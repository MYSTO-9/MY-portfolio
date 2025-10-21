import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";

const certificates = [
  {
    id: 1,
    title: "Advanced React Development",
    platform: "Meta Frontend Certificate",
    year: "2024",
    color: "from-primary to-primary-glow",
  },
  {
    id: 2,
    title: "UI/UX Design Specialization",
    platform: "Google Design Certificate",
    year: "2024",
    color: "from-secondary to-secondary-glow",
  },
  {
    id: 3,
    title: "Full Stack Web Development",
    platform: "freeCodeCamp",
    year: "2023",
    color: "from-primary to-secondary",
  },
];

export const Certificates = () => {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/3 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold glow-text-purple mb-6">
            Achievements & Certificates
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-px w-32 mx-auto bg-gradient-to-r from-transparent via-secondary to-transparent"
          />
        </motion.div>

        {/* Certificates Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {certificates.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, scale: 0.8, rotateY: -30 }}
              whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ scale: 1.05, rotateY: 5 }}
              className="group cursor-pointer"
            >
              <div className="glass glass-hover rounded-2xl p-8 h-full relative overflow-hidden">
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-10 group-hover:opacity-20 transition-opacity duration-500`} />

                {/* Icon */}
                <motion.div
                  className="relative mb-6"
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                    <Award className="w-8 h-8 text-primary" />
                  </div>
                </motion.div>

                {/* Content */}
                <div className="relative space-y-3">
                  <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {cert.platform}
                  </p>
                  <div className="flex items-center justify-between pt-4">
                    <span className="text-xs text-muted-foreground">
                      {cert.year}
                    </span>
                    <motion.div
                      whileHover={{ x: 5 }}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <ExternalLink className="w-4 h-4 text-primary" />
                    </motion.div>
                  </div>
                </div>

                {/* Reflection Sweep */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
                  initial={false}
                />

                {/* Border Glow */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none glow-border-purple" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

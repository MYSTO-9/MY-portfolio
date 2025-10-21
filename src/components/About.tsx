import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "Python",
  "C",
  "React",
  "TypeScript",
  "Tailwind CSS",
];

export const About = () => {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-px w-32 mx-auto bg-gradient-to-r from-transparent via-primary to-transparent mb-8"
          />
          <h2 className="text-5xl md:text-6xl font-bold glow-text-purple mb-6">
            The Creator
          </h2>
        </motion.div>

        {/* About Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="max-w-4xl mx-auto"
        >
          <div className="glass glass-hover p-12 rounded-2xl mb-12">
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed text-center">
              I'm <span className="text-primary font-semibold">Sanya Sinha</span> — a developer and designer blending creativity with code.
              I build experiences that are{" "}
              <span className="text-secondary font-semibold">interactive</span>,{" "}
              <span className="text-primary font-semibold">thoughtful</span>, and{" "}
              <span className="text-secondary font-semibold">beautifully engineered</span>.
            </p>
          </div>

          {/* Skills Grid */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            {skills.map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                whileHover={{ y: -5, scale: 1.05 }}
                className="group"
              >
                <Badge
                  variant="outline"
                  className="glass glass-hover px-6 py-3 text-base border-primary/30 cursor-default relative overflow-hidden"
                >
                  <span className="relative z-10">{skill}</span>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity"
                    initial={false}
                  />
                </Badge>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Floating Elements */}
        <div className="absolute top-1/4 left-10 w-2 h-2 bg-primary rounded-full animate-float" />
        <div className="absolute bottom-1/4 right-10 w-2 h-2 bg-secondary rounded-full animate-float" style={{ animationDelay: "1s" }} />
      </div>
    </section>
  );
};

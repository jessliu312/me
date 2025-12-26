import { motion } from "framer-motion";

interface TimelineItemProps {
  year: string;
  title: string;
  description: string;
  align: "left" | "right";
  index: number;
}

export function TimelineItem({ year, title, description, align, index }: TimelineItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, x: align === "left" ? 20 : -20 }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className={`relative flex items-center mb-16 ${
        align === "left" ? "flex-row-reverse" : ""
      }`}
    >
      {/* Content */}
      <div className={`w-[45%] ${align === "left" ? "text-right pr-8" : "pl-8"}`}>
        <span className="inline-block px-3 py-1 mb-2 text-sm font-bold text-primary-foreground bg-primary/80 rounded-full font-display">
          {year}
        </span>
        <h3 className="text-xl font-bold font-display mb-2 text-foreground/90">{title}</h3>
        <p className="text-muted-foreground font-typewriter text-sm leading-relaxed">
          {description}
        </p>
      </div>

      {/* Center Node */}
      <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center justify-center">
        <motion.div 
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, delay: index * 0.2 + 0.3 }}
          className="w-4 h-4 rounded-full bg-secondary border-2 border-primary z-10"
        />
      </div>

      {/* Spacer for other side */}
      <div className="w-[45%]" />
    </motion.div>
  );
}

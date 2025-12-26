import { motion } from "framer-motion";
import { Link } from "wouter";
import background from "@assets/Gemini_Generated_Image_m6pbevm6pbevm6pb_1766778450074.png";

const bubbles = [
  { label: "About Me", href: "/about", x: -140, y: -80, size: 110, delay: 0 },
  { label: "Writings", href: "/writings", x: 140, y: -40, size: 130, delay: 1 },
  { label: "Contact", href: "/contact", x: 0, y: 130, size: 100, delay: 2 },
];

export default function Home() {
  return (
    <div className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-cream">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={background} 
          alt="Watercolor Landscape" 
          className="w-full h-full object-cover opacity-60 mix-blend-multiply"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-white/40" />
      </div>

      <div className="relative z-10 flex flex-col items-center">
        {/* Name Title */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="text-6xl md:text-8xl font-display font-bold text-foreground/80 tracking-tighter mb-4 text-center mix-blend-darken"
        >
          Jessica Liu
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="font-typewriter text-lg text-muted-foreground/80 tracking-widest uppercase mb-12"
        >
          Storyteller • Dreamer • Creator
        </motion.p>

        {/* Orbiting Navigation Bubbles */}
        <div className="relative w-80 h-80 md:w-96 md:h-96">
          {bubbles.map((bubble, i) => (
            <Link key={bubble.href} href={bubble.href}>
              <motion.div
                className="absolute cursor-pointer flex items-center justify-center rounded-full bg-white/40 backdrop-blur-sm border border-white/60 shadow-lg shadow-primary/5 hover:bg-white/60 transition-colors"
                style={{
                  width: bubble.size,
                  height: bubble.size,
                  top: "50%",
                  left: "50%",
                  marginTop: -bubble.size / 2,
                  marginLeft: -bubble.size / 2,
                }}
                initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
                animate={{ 
                  x: bubble.x, 
                  y: bubble.y, 
                  opacity: 1, 
                  scale: 1,
                  rotate: [0, 5, -5, 0],
                }}
                whileHover={{ 
                  scale: 1.1,
                  boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)"
                }}
                transition={{
                  opacity: { delay: 0.5 + i * 0.2, duration: 0.8 },
                  scale: { delay: 0.5 + i * 0.2, duration: 0.8, type: "spring" },
                  rotate: { repeat: Infinity, duration: 6, ease: "easeInOut", delay: i }
                }}
              >
                <span className="font-display font-bold text-foreground/80 text-lg">
                  {bubble.label}
                </span>
              </motion.div>
            </Link>
          ))}

          {/* Center decorative element */}
          <motion.div 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-primary/20 blur-sm"
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0.2, 0.5] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
        </div>
      </div>
    </div>
  );
}

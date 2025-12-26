import { motion } from "framer-motion";
import { Link } from "wouter";
import background from "/background.png";
import foreground from "/foreground.png";
import car from "/car.png";

const bubbles = [
  { label: "About Me", href: "/about", x: -140, y: -80, size: 110, delay: 0 },
  { label: "Writings", href: "/writings", x: 140, y: -40, size: 130, delay: 1 },
  { label: "Contact", href: "/contact", x: 0, y: 130, size: 100, delay: 2 },
];

export default function Home() {
  return (
    <div className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#fdfaf5]">
      {/* Layered Background System */}
      <div className="absolute inset-0 z-0">
        <img 
          src={background} 
          alt="Background" 
          className="w-full h-full object-cover"
        />
      </div>

      <motion.div 
        className="absolute inset-0 z-10"
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
      >
        <img 
          src={foreground} 
          alt="Foreground" 
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Moving Car */}
      <motion.div
        className="absolute bottom-[20%] z-20 w-48 pointer-events-none"
        initial={{ x: "-100vw" }}
        animate={{ x: "100vw" }}
        transition={{ 
          duration: 25, 
          repeat: Infinity, 
          ease: "linear",
          delay: 2
        }}
      >
        <img src={car} alt="Moving Car" className="w-full h-auto" />
      </motion.div>

      {/* Aesthetic Glass Overlay */}
      <div className="relative z-30 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
          animate={{ opacity: 1, backdropFilter: "blur(8px)" }}
          transition={{ duration: 1 }}
          className="p-12 md:p-20 border border-white/30 bg-white/10 rounded-[2rem] shadow-2xl relative overflow-visible"
        >
          {/* Glass Border Accents */}
          <div className="absolute -inset-2 border border-white/20 rounded-[2.5rem] pointer-events-none" />
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="text-7xl md:text-9xl font-display font-black text-foreground tracking-tighter mb-4 text-center drop-shadow-sm"
          >
            Jessica Liu
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="font-typewriter text-xl text-foreground/80 tracking-[0.2em] uppercase mb-0 text-center font-bold"
          >
            Creative Storyteller
          </motion.p>
        </motion.div>

        {/* Orbiting Navigation Bubbles */}
        <div className="absolute inset-0 w-full h-full pointer-events-none">
          {bubbles.map((bubble, i) => (
            <Link key={bubble.href} href={bubble.href}>
              <motion.div
                className="absolute cursor-pointer pointer-events-auto flex items-center justify-center rounded-full bg-white/20 backdrop-blur-md border border-white/40 shadow-xl group overflow-hidden"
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
                  x: bubble.x * 1.5, 
                  y: bubble.y * 1.5, 
                  opacity: 1, 
                  scale: 1,
                }}
                whileHover={{ 
                  scale: 1.15,
                  backgroundColor: "rgba(255, 255, 255, 0.4)",
                }}
                transition={{
                  opacity: { delay: 1.5 + i * 0.2, duration: 0.8 },
                  scale: { delay: 1.5 + i * 0.2, duration: 0.8, type: "spring" },
                  x: { duration: 0.8, type: "spring" },
                  y: { duration: 0.8, type: "spring" }
                }}
              >
                {/* Bubble Glare */}
                <div className="absolute top-2 left-3 w-1/3 h-1/4 bg-white/40 rounded-full blur-[2px] -rotate-45" />
                <div className="absolute bottom-2 right-4 w-1/6 h-1/6 bg-white/20 rounded-full blur-[1px]" />
                
                {/* Float Animation Wrapper */}
                <motion.div
                  className="w-full h-full flex items-center justify-center"
                  animate={{
                    y: [0, -10, 0],
                    rotate: [0, 2, -2, 0]
                  }}
                  transition={{
                    duration: 4 + i,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <span className="font-display font-black text-foreground text-lg tracking-tight">
                    {bubble.label}
                  </span>
                </motion.div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>

      {/* Random Flourishes */}
      <div className="absolute inset-0 pointer-events-none z-40 overflow-hidden">
        {[1, 2, 3].map((id) => (
          <motion.img
            key={id}
            src="/random.png"
            className="absolute opacity-30 w-32"
            style={{
              top: `${id * 25}%`,
              left: id % 2 === 0 ? "5%" : "85%",
            }}
            animate={{
              y: [0, 20, 0],
              rotate: [0, 5, -5, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{
              duration: 8 + id,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>
    </div>
  );
}

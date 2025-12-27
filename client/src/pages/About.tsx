import { motion, useScroll, useTransform } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { PageTransition } from "@/components/PageTransition";
import plant from "/plant.png";
import random from "/random.png";

const timelineEvents = [
  { year: "1998", title: "The Beginning", description: "Born on a rainy Tuesday. My love for stories began with bedtime tales." },
  { year: "2016", title: "First Sprout", description: "Started my creative journey in the digital arts, discovering the power of visual storytelling." },
  { year: "2020", title: "In Bloom", description: "Launched my first major project, a digital anthology of local folklore." },
  { year: "Present", title: "Growing", description: "Ever evolving, exploring the intersection of traditional aesthetics and modern tech." },
];

export default function About() {
  const { scrollYProgress } = useScroll();
  const stemHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const yTranslate = useTransform(scrollYProgress, [0, 1], ["0%", "-100%"]);

  return (
    <PageTransition>
      <div className="min-h-[200vh] bg-[#fdfaf5] pb-40 overflow-hidden">
        <Navigation />
        
        <div className="max-w-4xl mx-auto pt-32 px-4">
          <motion.div className="text-center mb-40">
            <h1 className="text-6xl font-display font-black mb-8 text-foreground">My Journey</h1>
            <p className="font-typewriter text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed italic">
              "Every great forest begins with a single, determined seed."
            </p>
          </motion.div>

          <motion.div 
            className="relative flex flex-col items-center"
            style={{ y: yTranslate }}
          >
            {/* The Timeline Line */}
            <div className="absolute top-0 h-full w-1 bg-gradient-to-b from-primary via-primary/50 to-transparent z-0 overflow-hidden">
              <motion.div 
                className="w-full bg-primary origin-top"
                style={{ height: stemHeight }}
              />
            </div>

            {/* Timeline Nodes */}
            <div className="w-full space-y-[40vh] relative z-10">
              {timelineEvents.map((event, i) => (
                <TimelineNode key={i} event={event} index={i} />
              ))}
            </div>
          </motion.div>
        </div>

        {/* Flourishes */}
        <img src={random} className="fixed bottom-10 right-10 w-40 opacity-20 pointer-events-none" alt="" />
        <img src={random} className="fixed top-20 left-10 w-32 opacity-20 pointer-events-none rotate-180" alt="" />
      </div>
    </PageTransition>
  );
}

function TimelineNode({ event, index }: { event: any, index: number }) {
  return (
    <motion.div 
      className={`flex items-center w-full ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1.2 }}
      viewport={{ once: false, margin: "-100px" }}
      transition={{ duration: 0.8, type: "spring" }}
    >
      <div className="w-1/2 px-12">
        <div className="p-8 bg-white/40 backdrop-blur-xl border border-white/60 rounded-3xl shadow-2xl hover-elevate transition-all">
          <span className="font-typewriter text-primary font-black text-2xl mb-2 block">{event.year}</span>
          <h3 className="text-3xl font-display font-black mb-4">{event.title}</h3>
          <p className="font-typewriter text-lg leading-relaxed text-foreground/80">{event.description}</p>
        </div>
      </div>
      <div className="w-12 h-12 rounded-full bg-primary border-4 border-white shadow-xl z-20 flex-shrink-0" />
      <div className="w-1/2" />
    </motion.div>
  );
}

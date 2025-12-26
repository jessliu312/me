import { motion } from "framer-motion";
import { TimelineItem } from "@/components/TimelineItem";
import { Navigation } from "@/components/Navigation";
import { PageTransition } from "@/components/PageTransition";

export default function About() {
  return (
    <PageTransition>
      <div className="min-h-screen bg-cream pt-24 pb-20 px-4 md:px-8">
        <Navigation />
        
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-20"
          >
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 text-foreground/80">
              My Journey
            </h1>
            <p className="font-typewriter text-muted-foreground max-w-2xl mx-auto leading-loose">
              Like a seed planted in rich soil, my path has been one of steady growth, 
              reaching towards the sunlight of creativity and connection.
            </p>
          </motion.div>

          <div className="relative">
            {/* The Stem/Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary/20 via-primary/40 to-primary/10 rounded-full" />

            {/* Timeline Items */}
            <TimelineItem
              index={0}
              year="1998"
              title="The Beginning"
              description="Born on a rainy Tuesday. My love for stories began with bedtime tales of dragons and distant moons."
              align="left"
            />
            
            <TimelineItem
              index={1}
              year="2016"
              title="Leaving Home"
              description="Packed my bags for university. Discovered the magic of code and how it could paint new worlds on a screen."
              align="right"
            />
            
            <TimelineItem
              index={2}
              year="2020"
              title="First Creation"
              description="Launched my first indie game. It wasn't perfect, but it was mine. A small world filled with my own characters."
              align="left"
            />

            <TimelineItem
              index={3}
              year="Present"
              title="Blooming"
              description="Currently weaving digital tapestries. Exploring the intersection of art, technology, and human emotion."
              align="right"
            />
          </div>
        </div>
      </div>
    </PageTransition>
  );
}

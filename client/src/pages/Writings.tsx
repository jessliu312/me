import { motion } from "framer-motion";
import { usePosts } from "@/hooks/use-posts";
import { Navigation } from "@/components/Navigation";
import { PageTransition } from "@/components/PageTransition";
import { format } from "date-fns";
import { Loader2 } from "lucide-react";
import { Link } from "wouter";

export default function Writings() {
  const { data: posts, isLoading, error } = usePosts();

  return (
    <PageTransition>
      <div className="min-h-screen bg-[#fdfaf5] pt-32 pb-20 px-4 md:px-8">
        <Navigation />

        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-20 text-center"
          >
            <h1 className="text-6xl font-display font-black mb-4 text-foreground">Writings</h1>
            <p className="font-typewriter text-xl text-muted-foreground italic">Archives of the Soul</p>
          </motion.div>

          {isLoading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="w-12 h-12 animate-spin text-primary" />
            </div>
          ) : error ? (
            <div className="text-center text-destructive font-typewriter text-xl">
              Failed to load writings.
            </div>
          ) : (
            <div className="relative h-[800px] w-full bg-[#d4b08c] rounded-[3rem] p-12 shadow-inner border-[12px] border-[#a07855] overflow-hidden">
              {/* Cork texture overlay */}
              <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '4px 4px' }} />
              
              <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 h-full">
                {posts?.map((post, i) => (
                  <Link key={post.slug} href={`/writings/${post.slug}`}>
                    <motion.div
                      drag
                      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                      initial={{ opacity: 0, rotate: (i % 2 === 0 ? 5 : -5) }}
                      animate={{ opacity: 1 }}
                      whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
                      className="cursor-pointer relative bg-[#fffdf0] p-4 pb-12 shadow-2xl border-b-[3px] border-r-[3px] border-black/10 origin-top h-fit"
                      style={{
                        rotate: (i % 2 === 0 ? Math.random() * 5 : -Math.random() * 5),
                      }}
                    >
                      {/* Push Pin */}
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-red-500 shadow-md border border-red-700 z-20">
                        <div className="absolute top-1 left-1 w-2 h-2 rounded-full bg-white/40" />
                      </div>

                      {/* Polaroid Style Image */}
                      <div className="w-full h-48 overflow-hidden mb-4 border-4 border-white">
                        <img 
                          src={post.coverImage || "/random.png"} 
                          alt={post.title}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="space-y-2">
                        <span className="font-typewriter text-[10px] text-muted-foreground uppercase tracking-widest">
                          {post.publishedAt ? format(new Date(post.publishedAt), 'MMM d, yyyy') : 'Draft'}
                        </span>
                        <h2 className="text-xl font-display font-black text-foreground leading-tight">
                          {post.title}
                        </h2>
                        <p className="font-typewriter text-[11px] text-foreground/70 line-clamp-2">
                          {post.summary}
                        </p>
                      </div>
                      
                      {/* Glassy Overlay for card */}
                      <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 backdrop-blur-[1px] transition-opacity" />
                    </motion.div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
}

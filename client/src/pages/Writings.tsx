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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {posts?.map((post, i) => (
                <Link key={post.slug} href={`/writings/${post.slug}`}>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className="group cursor-pointer relative overflow-hidden h-[500px] rounded-[2rem] border border-white/40 bg-white/10 backdrop-blur-md shadow-2xl hover-elevate transition-all flex flex-col"
                  >
                    {/* Cover Image */}
                    <div className="h-64 overflow-hidden relative">
                      <img 
                        src={post.coverImage || "/random.png"} 
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-4 left-6">
                         <span className="text-white font-typewriter text-sm font-bold bg-white/20 backdrop-blur-md px-3 py-1 rounded-full border border-white/30">
                          {post.publishedAt ? format(new Date(post.publishedAt), 'MMM d, yyyy') : 'Draft'}
                        </span>
                      </div>
                    </div>

                    {/* Content Section */}
                    <div className="p-8 flex-1 flex flex-col justify-between">
                      <div>
                        <h2 className="text-3xl font-display font-black text-foreground mb-4 leading-tight group-hover:text-primary transition-colors">
                          {post.title}
                        </h2>
                        <p className="font-typewriter text-foreground/70 line-clamp-3 leading-relaxed">
                          {post.summary}
                        </p>
                      </div>
                      
                      <div className="mt-6 flex items-center gap-2 text-primary font-black uppercase tracking-wider group-hover:gap-4 transition-all">
                        <span>Read Chapter</span>
                        <span>&rarr;</span>
                      </div>
                    </div>

                    {/* Glare effect on card */}
                    <div className="absolute top-0 -left-full w-1/2 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 group-hover:left-full transition-all duration-1000 pointer-events-none" />
                  </motion.div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
}

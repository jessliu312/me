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
      <div className="min-h-screen bg-cream pt-24 pb-20 px-4 md:px-8">
        <Navigation />

        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-16 text-center"
          >
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4 text-foreground/80">
              Quiet Thoughts
            </h1>
            <div className="h-1 w-24 bg-primary/30 mx-auto rounded-full" />
          </motion.div>

          {isLoading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-primary/50" />
            </div>
          ) : error ? (
            <div className="text-center text-destructive font-typewriter">
              Failed to load writings. Please try again later.
            </div>
          ) : posts?.length === 0 ? (
            <div className="text-center text-muted-foreground font-typewriter italic">
              The pages are currently blank...
            </div>
          ) : (
            <div className="space-y-12">
              {posts?.map((post, i) => (
                <Link key={post.slug} href={`/writings/${post.slug}`}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="group cursor-pointer bg-white/40 hover:bg-white/80 p-8 rounded-2xl border border-white/50 shadow-sm hover:shadow-md transition-all duration-300"
                  >
                    <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-4">
                      <h2 className="text-2xl font-bold font-display text-foreground group-hover:text-primary transition-colors">
                        {post.title}
                      </h2>
                      <span className="text-sm font-typewriter text-muted-foreground mt-2 md:mt-0">
                        {post.publishedAt 
                          ? format(new Date(post.publishedAt), 'MMMM d, yyyy') 
                          : 'Draft'}
                      </span>
                    </div>
                    <p className="font-typewriter text-foreground/70 leading-relaxed mb-4">
                      {post.summary}
                    </p>
                    <span className="text-sm text-primary font-bold tracking-wide uppercase group-hover:underline decoration-primary/30 underline-offset-4">
                      Read more &rarr;
                    </span>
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

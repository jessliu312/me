import { usePost } from "@/hooks/use-posts";
import { Navigation } from "@/components/Navigation";
import { PageTransition } from "@/components/PageTransition";
import { useRoute } from "wouter";
import { format } from "date-fns";
import { Loader2, ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";

export default function PostDetail() {
  const [, params] = useRoute("/writings/:slug");
  const slug = params?.slug || "";
  const { data: post, isLoading, error } = usePost(slug);

  return (
    <PageTransition>
      <div className="min-h-screen bg-cream pt-24 pb-20 px-4 md:px-8">
        <Navigation />

        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <Link href="/writings">
              <span className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors cursor-pointer font-typewriter text-sm">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to list
              </span>
            </Link>
          </div>

          {isLoading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-primary/50" />
            </div>
          ) : error || !post ? (
            <div className="text-center py-20">
              <h2 className="text-2xl font-display mb-4">Post not found</h2>
              <p className="font-typewriter text-muted-foreground">This page seems to be missing.</p>
            </div>
          ) : (
            <motion.article 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="prose prose-stone prose-lg max-w-none"
            >
              <header className="mb-10 text-center border-b border-primary/20 pb-10">
                <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4 leading-tight">
                  {post.title}
                </h1>
                <time className="text-muted-foreground font-typewriter text-sm">
                  {post.publishedAt 
                    ? format(new Date(post.publishedAt), 'MMMM d, yyyy')
                    : 'Unpublished'}
                </time>
              </header>

              <div className="font-typewriter leading-loose text-foreground/80 whitespace-pre-wrap">
                {post.content}
              </div>
            </motion.article>
          )}
        </div>
      </div>
    </PageTransition>
  );
}

import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { api, type InsertMessage } from "@shared/routes";
import { useCreateMessage } from "@/hooks/use-messages";
import { Navigation } from "@/components/Navigation";
import { PageTransition } from "@/components/PageTransition";
import { 
  Form, 
  FormControl, 
  FormField, 
  FormItem, 
  FormLabel, 
  FormMessage 
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Send } from "lucide-react";

export default function Contact() {
  const mutation = useCreateMessage();

  const form = useForm<InsertMessage>({
    resolver: zodResolver(api.messages.create.input),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  function onSubmit(data: InsertMessage) {
    mutation.mutate(data, {
      onSuccess: () => form.reset(),
    });
  }

  return (
    <PageTransition>
      <div className="min-h-screen bg-cream pt-24 pb-20 px-4 md:px-8 flex flex-col items-center">
        <Navigation />

        <div className="w-full max-w-md relative">
          {/* Decorative floating elements */}
          <motion.div 
            className="absolute -top-10 -left-10 text-6xl opacity-20 pointer-events-none select-none"
            animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
          >
            ✉️
          </motion.div>
          <motion.div 
            className="absolute top-1/2 -right-16 text-6xl opacity-20 pointer-events-none select-none"
            animate={{ y: [0, 15, 0], rotate: [0, -5, 0] }}
            transition={{ duration: 7, repeat: Infinity, delay: 1 }}
          >
            🌸
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white/60 backdrop-blur-md p-8 md:p-10 rounded-3xl shadow-xl shadow-primary/5 border border-white/80"
          >
            <h1 className="text-3xl font-display font-bold text-center mb-2 text-foreground/90">
              Say Hello
            </h1>
            <p className="text-center font-typewriter text-muted-foreground text-sm mb-8">
              Send a note into the digital wind.
            </p>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-display font-bold text-foreground/80">Name</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="Your name" 
                          {...field} 
                          className="bg-white/50 border-primary/20 focus:border-primary/50 focus:ring-primary/20 rounded-xl font-typewriter"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-display font-bold text-foreground/80">Email</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="hello@example.com" 
                          {...field} 
                          className="bg-white/50 border-primary/20 focus:border-primary/50 focus:ring-primary/20 rounded-xl font-typewriter"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-display font-bold text-foreground/80">Message</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Write your thoughts here..." 
                          className="min-h-[120px] bg-white/50 border-primary/20 focus:border-primary/50 focus:ring-primary/20 rounded-xl font-typewriter resize-none"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  disabled={mutation.isPending}
                  className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-display font-bold tracking-wide shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5"
                >
                  {mutation.isPending ? "Sending..." : (
                    <span className="flex items-center gap-2">
                      Send Message <Send className="w-4 h-4" />
                    </span>
                  )}
                </Button>
              </form>
            </Form>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
}

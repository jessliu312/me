import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Home, User, PenTool, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "/", label: "Home", icon: Home, color: "bg-blue-100" },
  { href: "/about", label: "About Me", icon: User, color: "bg-green-100" },
  { href: "/writings", label: "Writings", icon: PenTool, color: "bg-pink-100" },
  { href: "/contact", label: "Contact", icon: Mail, color: "bg-yellow-100" },
];

export function Navigation() {
  const [location] = useLocation();

  if (location === "/") return null; // Specialized nav for home page

  return (
    <nav className="fixed top-0 left-0 w-full z-50 p-6 flex justify-between items-center bg-gradient-to-b from-white/80 to-transparent backdrop-blur-[2px]">
      <Link href="/">
        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="text-2xl font-display font-bold text-foreground cursor-pointer"
        >
          Jessica Liu
        </motion.div>
      </Link>

      <div className="flex gap-4 md:gap-8">
        {items.map((item) => (
          <Link key={item.href} href={item.href}>
            <motion.div
              whileHover={{ y: -2 }}
              className={cn(
                "relative cursor-pointer group flex flex-col items-center gap-1",
                location === item.href ? "text-primary" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <span className="text-sm font-medium tracking-wide font-display">{item.label}</span>
              {location === item.href && (
                <motion.div
                  layoutId="underline"
                  className="absolute -bottom-2 w-full h-0.5 bg-primary/50 rounded-full"
                />
              )}
            </motion.div>
          </Link>
        ))}
      </div>
    </nav>
  );
}

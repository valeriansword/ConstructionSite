"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import { SunIcon, MoonIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ThemeToggle({
  className,
  ...props
}: React.HTMLAttributes<HTMLButtonElement>) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [checked, setChecked] = useState(false);

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (resolvedTheme) {
      setChecked(resolvedTheme === "dark");
    }
  }, [resolvedTheme]);

  if (!mounted) {
    return (
      <div className={cn(
        "relative inline-flex h-10 w-10 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm border border-border shadow-lg",
        className
      )} />
    );
  }

  return (
    <button
      onClick={() => setTheme(checked ? "light" : "dark")}
      className={cn(
        "relative inline-flex h-10 w-10 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm border border-border shadow-lg hover:shadow-xl transition-all duration-200",
        className
      )}
      aria-label="Toggle theme"
      {...props}
    >
      <motion.div
        key={checked ? "moon" : "sun"}
        initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
        transition={{ duration: 0.3 }}
      >
        {checked ? (
          <MoonIcon className="h-5 w-5 text-foreground" />
        ) : (
          <SunIcon className="h-5 w-5 text-foreground" />
        )}
      </motion.div>
    </button>
  );
}
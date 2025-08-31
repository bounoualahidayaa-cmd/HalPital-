import React, { useEffect, useState } from "react";

function Loading({ children }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#e9e9e7] dark:bg-gradient-to-br dark:from-slate-900 dark:to-slate-950 transition-all duration-300">
      <div
        className={`sticky top-0 z-30 transition-all duration-300 ${
          scrolled
            ? "bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm"
            : "bg-transparent"
        }`}
      >
        {/* Your header/navbar content goes here */}
      </div>

      {/* Main content area */}
      <main className="flex-1">{children}</main>
    </div>
  );
}

export default Loading;

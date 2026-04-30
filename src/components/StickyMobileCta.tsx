"use client";

import { useEffect, useState } from "react";

export function StickyMobileCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = document.getElementById("whitelist");
    if (!target) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Hide when whitelist section is on screen
        setVisible(!entry.isIntersecting && window.scrollY > 400);
      },
      { rootMargin: "0px 0px -40% 0px", threshold: 0 },
    );
    observer.observe(target);

    const onScroll = () => {
      if (window.scrollY < 400) setVisible(false);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-x-3 bottom-3 z-40 md:hidden ${
        visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0 pointer-events-none"
      } transition-all duration-300`}
    >
      <a
        href="#whitelist"
        className="flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 text-sm font-semibold text-white shadow-2xl shadow-orange-500/40"
      >
        📝 Đăng ký whitelist
      </a>
    </div>
  );
}

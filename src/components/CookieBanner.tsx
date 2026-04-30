"use client";

import { useEffect, useState } from "react";

const COOKIE_KEY = "fudy-cookie-consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(COOKIE_KEY);
    if (!stored) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  const accept = () => {
    localStorage.setItem(COOKIE_KEY, "all");
    window.dispatchEvent(new Event("fudy:consent-accepted"));
    setVisible(false);
  };
  const reject = () => {
    localStorage.setItem(COOKIE_KEY, "essential");
    setVisible(false);
  };

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie consent"
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-3xl rounded-2xl border border-border bg-white/95 p-4 shadow-2xl shadow-orange-500/10 backdrop-blur md:p-5"
    >
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-5">
        <p className="text-sm text-foreground md:flex-1">
          Chúng tôi dùng cookie để cải thiện trải nghiệm và đo lường hiệu quả quảng cáo
          (tuân thủ Nghị định 13/2023). Bạn có thể chấp nhận tất cả hoặc chỉ giữ cookie
          cần thiết.{" "}
          <a href="/privacy" className="font-medium text-primary underline">
            Xem chính sách
          </a>
          .
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            onClick={reject}
            className="rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-foreground transition hover:bg-background-alt"
          >
            Chỉ cần thiết
          </button>
          <button
            onClick={accept}
            className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-dark"
          >
            Chấp nhận tất cả
          </button>
        </div>
      </div>
    </div>
  );
}

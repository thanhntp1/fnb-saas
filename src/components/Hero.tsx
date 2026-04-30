"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Check, PlayCircle } from "lucide-react";
import { HeroMockup } from "./HeroMockup";
import { VideoModal } from "./VideoModal";

const bullets = [
  <>
    Đồng bộ menu + tồn kho <strong>2 chiều</strong> với KiotViet (không nhập tay)
  </>,
  <>Web đặt hàng riêng cho shop của bạn — tên miền, logo, màu của bạn</>,
  <>Affiliate KOL/KOC tự động: link tracking + voucher + báo cáo doanh thu</>,
];

export function Hero() {
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24"
    >
      {/* Background */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 gradient-warm-soft"
      />
      <div
        aria-hidden
        className="absolute -top-32 -right-24 -z-10 h-96 w-96 rounded-full bg-primary/15 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-20 -left-20 -z-10 h-80 w-80 rounded-full bg-accent/25 blur-3xl"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 md:px-6 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-white/80 px-4 py-1.5 text-xs font-semibold text-primary backdrop-blur"
          >
            <span className="h-2 w-2 rounded-full bg-primary" />
            Closed Beta — Ưu đãi 50 shop đầu
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="text-balance font-extrabold tracking-tight text-secondary"
            style={{ fontSize: "clamp(36px, 5vw, 56px)", lineHeight: 1.05 }}
          >
            Tạo web Bán hàng F&amp;B đồng bộ{" "}
            <span className="bg-gradient-to-r from-primary to-[#f7931e] bg-clip-text text-transparent">
              Kiot Việt
            </span>{" "}
            cực dễ
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mt-5 max-w-2xl text-pretty text-foreground/80"
            style={{ fontSize: "clamp(16px, 2vw, 19px)" }}
          >
            Tạo web bán hàng đồng bộ sản phẩm, giá bán của bạn &amp; triển khai
            affiliate dễ dàng với KOL, KOCs ngay hôm nay.
          </motion.p>

          <motion.ul
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.08, delayChildren: 0.18 } },
            }}
            className="mt-6 space-y-2.5"
          >
            {bullets.map((b, i) => (
              <motion.li
                key={i}
                variants={{
                  hidden: { opacity: 0, x: -8 },
                  visible: { opacity: 1, x: 0 },
                }}
                className="flex items-start gap-3 text-sm md:text-base"
              >
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-success/15 text-success">
                  <Check className="h-4 w-4" strokeWidth={3} />
                </span>
                <span className="text-foreground/90">{b}</span>
              </motion.li>
            ))}
          </motion.ul>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#whitelist"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-base font-semibold text-white shadow-xl shadow-orange-500/30 transition hover:-translate-y-0.5 hover:bg-primary-dark hover:shadow-2xl"
            >
              <span>📝 Đăng ký whitelist — Ưu tiên onboarding</span>
            </a>
            <button
              type="button"
              onClick={() => setVideoOpen(true)}
              className="inline-flex items-center gap-2 text-sm font-medium text-secondary underline-offset-4 hover:underline"
            >
              <PlayCircle className="h-5 w-5 text-primary" />
              Xem video demo 60s
            </button>
          </motion.div>

          {/* Social proof inline */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <div className="flex -space-x-2">
              {[
                "from-orange-300 to-rose-400",
                "from-amber-300 to-orange-500",
                "from-emerald-300 to-teal-500",
                "from-sky-300 to-indigo-500",
                "from-rose-300 to-pink-500",
              ].map((g, i) => (
                <div
                  key={i}
                  className={`h-9 w-9 rounded-full border-2 border-white bg-gradient-to-br ${g} grid place-items-center text-xs font-bold text-white`}
                  aria-hidden
                >
                  {["BX", "TM", "PT", "HN", "DN"][i]}
                </div>
              ))}
            </div>
            <p className="text-sm text-foreground/80">
              <span className="font-semibold text-secondary">🔥 +50 shop F&amp;B</span>{" "}
              đăng ký whitelist trong tháng đầu
            </p>
          </motion.div>
        </div>

        <div className="lg:col-span-5">
          <HeroMockup />
        </div>
      </div>

      <VideoModal open={videoOpen} onClose={() => setVideoOpen(false)} />
    </section>
  );
}

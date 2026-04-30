"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "./Reveal";

const items = [
  {
    q: "Khi nào sản phẩm release?",
    a: "Cuối Q2/2026. 50 shop trong whitelist được ưu tiên onboard 1-on-1 trước.",
  },
  {
    q: "Tôi không rành kỹ thuật, có dùng được không?",
    a: "Có. Hướng dẫn 30 phút qua Zalo screen-share — chúng tôi click hộ. Bạn chỉ cần đưa thông tin KiotViet.",
  },
  {
    q: "Có mất phí setup không?",
    a: "50 Founding Customer đầu được miễn phí setup. Sau đó tuỳ gói.",
  },
  {
    q: "Đồng bộ KiotViet 2 chiều có thật không, có chậm không?",
    a: "Thật. Đơn từ web về KV trong < 3 giây. Đổi menu / tồn kho KV → web cập nhật < 5 phút.",
  },
  {
    q: "Affiliate KOL/KOC hoạt động thế nào?",
    a: "Bạn tạo link tracking riêng cho từng KOL → KOL share link → khách đặt qua link đó được tag. Dashboard hiển thị doanh thu + auto-tính commission %.",
  },
  {
    q: "Dữ liệu của tôi có an toàn không?",
    a: "Có. Tuân thủ Nghị định 13/2023 về bảo vệ dữ liệu cá nhân. Server đặt tại VN. Mã hoá AES-256-GCM.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <Reveal className="text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
            FAQ
          </p>
          <h2
            className="font-extrabold tracking-tight text-secondary"
            style={{ fontSize: "clamp(28px, 4vw, 40px)", lineHeight: 1.1 }}
          >
            Câu hỏi thường gặp
          </h2>
        </Reveal>

        <div className="mt-10 space-y-3">
          {items.map((it, i) => {
            const isOpen = open === i;
            return (
              <Reveal
                key={it.q}
                delay={i * 0.04}
                className="overflow-hidden rounded-2xl border border-border bg-white"
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-background-alt"
                >
                  <span className="text-base font-semibold text-secondary md:text-lg">
                    {it.q}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-primary transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                    >
                      <div className="px-5 pb-5 text-sm leading-relaxed text-foreground/80 md:text-base">
                        {it.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import {
  RefreshCw,
  Palette,
  HandshakeIcon,
  BarChart3,
  PhoneCall,
  Package,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Reveal } from "./Reveal";

type Feature = {
  icon: LucideIcon;
  title: string;
  desc: string;
};

const features: Feature[] = [
  {
    icon: RefreshCw,
    title: "Đồng bộ KiotViet 2 chiều",
    desc: "Đơn từ web tự sync về KV. Đổi giá / hết hàng KV → web tự cập nhật.",
  },
  {
    icon: Palette,
    title: "Web riêng cho shop của bạn",
    desc: "Tên miền Fudy hoặc mua thêm domain riêng. Logo + màu + nội dung của bạn.",
  },
  {
    icon: HandshakeIcon,
    title: "Affiliate KOL/KOC builtin",
    desc: "Tạo link tracking trong 3 click. Dashboard real-time. Auto-tính commission.",
  },
  {
    icon: BarChart3,
    title: "FB Pixel + GA4 sẵn sàng",
    desc: "Cấu hình 1 click. Track Add-to-cart, Purchase. Sẵn sàng chạy ads.",
  },
  {
    icon: PhoneCall,
    title: "Đặt hàng siêu nhanh",
    desc: "Form đặt < 30s. Tự lưu SĐT + địa chỉ khách quay lại. SMS xác nhận.",
  },
  {
    icon: Package,
    title: "Tenant Success Kit",
    desc: "QR poster A4, FB ad copy template, hướng dẫn chạy ads 300k/ngày — tặng kèm.",
  },
];

export function Features() {
  return (
    <section id="features" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
            Tính năng
          </p>
          <h2
            className="font-extrabold tracking-tight text-secondary"
            style={{ fontSize: "clamp(28px, 4vw, 40px)", lineHeight: 1.1 }}
          >
            Đầy đủ những gì bạn cần — không gì thừa
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <Reveal
                key={f.title}
                delay={(i % 3) * 0.06}
                className="group rounded-2xl border border-border bg-white p-6 transition hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg hover:shadow-orange-500/10"
              >
                <span className="mb-4 inline-grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-primary to-[#f7931e] text-white shadow-md shadow-orange-500/30">
                  <Icon className="h-6 w-6" strokeWidth={2.2} />
                </span>
                <h3 className="mb-2 text-base font-bold text-secondary">
                  {f.title}
                </h3>
                <p className="text-sm leading-relaxed text-foreground/75">
                  {f.desc}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { Check, Lock, X } from "lucide-react";
import { Reveal } from "./Reveal";

type Plan = {
  name: string;
  badge?: string;
  description: string;
  highlight?: boolean;
  cap: string;
  features: { text: string; included: boolean; note?: string }[];
  teaser: string;
};

const plans: Plan[] = [
  {
    name: "Starter",
    description: "Cho shop nhỏ mới mở",
    cap: "Tới 800 đơn/tháng",
    features: [
      { text: "1 web shop + 1 admin", included: true },
      { text: "5 staff", included: true },
      { text: "Đồng bộ KiotViet 2 chiều", included: true },
      { text: "Affiliate KOL/KOC builtin", included: true },
      { text: "Custom domain", included: false, note: "Phase 2" },
    ],
    teaser: "Giá ưu đãi 6 tháng đầu — đăng ký whitelist để biết",
  },
  {
    name: "Pro",
    badge: "Most popular",
    description: "Cho shop đang phát triển",
    highlight: true,
    cap: "Tới 3.000 đơn/tháng",
    features: [
      { text: "1 web shop + 5 admin", included: true },
      { text: "20 staff", included: true },
      { text: "Tất cả tính năng Starter", included: true },
      { text: "Pixel + GA4 multi-account", included: true },
      { text: "Audit log 90 ngày", included: true },
      { text: "Priority support qua Zalo", included: true },
    ],
    teaser: "Giá ưu đãi 6 tháng đầu — đăng ký whitelist để biết",
  },
  {
    name: "Business",
    description: "Cho shop chuỗi nhiều chi nhánh",
    cap: "Tới 10.000 đơn/tháng",
    features: [
      { text: "1 web shop + 10 admin", included: true },
      { text: "50 staff", included: true },
      { text: "Tất cả tính năng Pro", included: true },
      { text: "Audit log 1 năm", included: true },
      { text: "Custom domain", included: true },
      { text: "SLA 99.9% uptime", included: true },
    ],
    teaser: "Giá ưu đãi đặc biệt — đăng ký whitelist tư vấn 1-1",
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="bg-background-alt py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
            Bảng giá
          </p>
          <h2
            className="font-extrabold tracking-tight text-secondary"
            style={{ fontSize: "clamp(28px, 4vw, 40px)", lineHeight: 1.1 }}
          >
            Gói phù hợp với mọi quy mô shop
          </h2>
          <p className="mt-3 text-base text-foreground/75">
            Ưu đãi đặc biệt cho 50 shop đầu — đăng ký whitelist nhận thông báo khi
            release.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal
              key={p.name}
              delay={i * 0.08}
              className={`relative flex flex-col rounded-2xl border p-7 transition hover:-translate-y-1 ${
                p.highlight
                  ? "border-primary bg-white shadow-xl shadow-orange-500/15 md:scale-[1.03]"
                  : "border-border bg-white shadow-sm hover:shadow-lg hover:shadow-orange-500/10"
              }`}
            >
              {p.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-md">
                  {p.badge}
                </span>
              )}
              <div>
                <h3 className="text-2xl font-extrabold text-secondary">{p.name}</h3>
                <p className="mt-1 text-sm text-foreground/70">{p.description}</p>
              </div>

              <div className="mt-5 rounded-xl bg-background-alt p-4">
                <div className="text-xs font-semibold uppercase tracking-wide text-muted">
                  Order cap
                </div>
                <div className="mt-1 text-xl font-bold text-secondary">{p.cap}</div>
              </div>

              <ul className="mt-6 space-y-3">
                {p.features.map((f) => (
                  <li
                    key={f.text}
                    className="flex items-start gap-3 text-sm leading-relaxed"
                  >
                    {f.included ? (
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-success/15 text-success">
                        <Check className="h-3.5 w-3.5" strokeWidth={3} />
                      </span>
                    ) : (
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-error/15 text-error">
                        <X className="h-3.5 w-3.5" strokeWidth={3} />
                      </span>
                    )}
                    <span
                      className={
                        f.included ? "text-foreground/85" : "text-foreground/55"
                      }
                    >
                      {f.text}
                      {f.note && (
                        <span className="ml-1 text-xs text-muted">({f.note})</span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex items-center gap-2 rounded-xl border border-dashed border-primary/40 bg-primary/5 p-3 text-xs font-medium text-primary">
                <Lock className="h-4 w-4 shrink-0" />
                <span>{p.teaser}</span>
              </div>

              <a
                href="#whitelist"
                className={`mt-6 inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition ${
                  p.highlight
                    ? "bg-primary text-white shadow-md shadow-orange-500/30 hover:bg-primary-dark"
                    : "border border-secondary text-secondary hover:bg-secondary hover:text-white"
                }`}
              >
                Đăng ký whitelist
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 rounded-2xl bg-gradient-to-r from-primary to-[#f7931e] p-1">
          <div className="flex flex-col items-center justify-between gap-4 rounded-[14px] bg-white px-6 py-6 text-center md:flex-row md:px-8 md:text-left">
            <p className="text-base font-semibold text-secondary md:text-lg">
              🎁 Founding Customer — 50 shop đầu được khoá giá ưu đãi 24 tháng
            </p>
            <a
              href="#whitelist"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-md shadow-orange-500/30 transition hover:bg-primary-dark"
            >
              Đăng ký whitelist ngay
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

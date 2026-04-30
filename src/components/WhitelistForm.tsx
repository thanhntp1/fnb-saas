"use client";

import {
  type FormEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Loader2, PartyPopper, ShieldCheck } from "lucide-react";
import { site } from "@/lib/site";
import { Reveal } from "./Reveal";

type Status = "idle" | "loading" | "success" | "error";

const RATE_LIMIT_KEY = "fudy-last-submit";
const RATE_LIMIT_MS = 30_000;

const interestOptions = [
  { value: "web-banhang", label: "Web bán hàng" },
  { value: "kv-sync", label: "Đồng bộ KiotViet" },
  { value: "affiliate", label: "Affiliate KOL/KOC" },
  { value: "ads-tracking", label: "Pixel + GA4 ads tracking" },
  { value: "all", label: "Cả gói hoàn chỉnh" },
];

export function WhitelistForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successPhone, setSuccessPhone] = useState<string>("");
  const [utm, setUtm] = useState({
    utm_source: "",
    utm_medium: "",
    utm_campaign: "",
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setUtm({
      utm_source: params.get("utm_source") ?? "",
      utm_medium: params.get("utm_medium") ?? "",
      utm_campaign: params.get("utm_campaign") ?? "",
    });
  }, []);

  const founderZalo = useMemo(
    () =>
      `https://zalo.me/${site.phoneFounderRaw}?text=${encodeURIComponent(
        "Em chào Fudy, em vừa đăng ký whitelist nhưng form lỗi.",
      )}`,
    [],
  );

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "loading") return;
    setErrorMsg(null);

    const form = formRef.current!;
    const data = new FormData(form);

    // Honeypot
    if ((data.get("_gotcha") as string)?.length) {
      setStatus("success");
      return;
    }

    // Client-side rate limit
    try {
      const last = Number(localStorage.getItem(RATE_LIMIT_KEY) ?? "0");
      if (Date.now() - last < RATE_LIMIT_MS) {
        setStatus("error");
        setErrorMsg(
          "Bạn vừa gửi xong rồi — vui lòng đợi vài giây trước khi thử lại.",
        );
        return;
      }
    } catch {
      // ignore
    }

    const phoneRaw = String(data.get("phone") ?? "").replace(/\D/g, "");
    if (!/^0\d{9,10}$/.test(phoneRaw)) {
      setStatus("error");
      setErrorMsg("Số điện thoại chưa đúng. Vui lòng nhập 10–11 số bắt đầu bằng 0.");
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch(site.formspreeEndpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (!res.ok) {
        throw new Error(`Form responded ${res.status}`);
      }

      try {
        localStorage.setItem(RATE_LIMIT_KEY, String(Date.now()));
      } catch {}

      // Tracking events (only if consent granted -> scripts loaded)
      const region = String(data.get("region") ?? "");
      const orderVolume = String(data.get("order_volume") ?? "");
      try {
        window.fbq?.("track", "Lead", {
          content_name: "Whitelist Signup",
          content_category: "F&B SaaS",
          value: 0,
          currency: "VND",
        });
      } catch {}
      try {
        window.gtag?.("event", "generate_lead", {
          source: "landing_whitelist_v1",
          region,
          order_volume: orderVolume,
        });
        window.gtag?.("event", "whitelist_signup", {
          source: "landing_whitelist_v1",
          region,
          order_volume: orderVolume,
        });
      } catch {}

      setSuccessPhone(phoneRaw);
      setStatus("success");
      form.reset();
    } catch (err) {
      console.error(err);
      setStatus("error");
      setErrorMsg(
        "Có lỗi xảy ra, vui lòng thử lại hoặc nhắn Zalo " + site.phoneFounder + ".",
      );
    }
  }

  if (status === "success") {
    return (
      <section
        id="whitelist"
        className="relative overflow-hidden bg-gradient-to-br from-primary via-[#f7931e] to-accent py-20 text-white md:py-28"
      >
        <div className="mx-auto max-w-2xl px-4 text-center md:px-6">
          <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-white text-primary shadow-xl">
            <PartyPopper className="h-8 w-8" />
          </div>
          <h2 className="text-3xl font-extrabold md:text-4xl">
            Cảm ơn bạn! 🎉
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-white/90 md:text-lg">
            Chúng tôi đã nhận thông tin. Sẽ liên hệ Zalo{" "}
            <strong>{successPhone}</strong> trong 24h sau release để hỗ trợ setup
            miễn phí. Hẹn gặp bạn sớm!
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href={site.fbPage}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary shadow-md transition hover:-translate-y-0.5"
            >
              👉 Follow Facebook Page nhận update
            </a>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
            >
              Đăng ký shop khác
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="whitelist"
      className="relative overflow-hidden bg-gradient-to-br from-secondary via-[#003a6a] to-[#001f3f] py-16 text-white md:py-24"
    >
      <div
        aria-hidden
        className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-primary/30 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-accent/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-3xl px-4 md:px-6">
        <Reveal className="text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-accent">
            Whitelist
          </p>
          <h2
            className="font-extrabold tracking-tight"
            style={{ fontSize: "clamp(28px, 4vw, 40px)", lineHeight: 1.1 }}
          >
            Đăng ký whitelist — Ưu tiên onboarding khi release
          </h2>
          <p className="mt-3 text-base text-white/80 md:text-lg">
            Chúng tôi sẽ liên hệ Zalo trong vòng 24h sau release để hỗ trợ setup
            miễn phí.
          </p>
        </Reveal>

        <Reveal
          delay={0.1}
          className="mt-10 rounded-2xl bg-white p-6 text-foreground shadow-2xl shadow-black/30 md:p-8"
        >
          <form
            ref={formRef}
            onSubmit={onSubmit}
            action={site.formspreeEndpoint}
            method="POST"
            noValidate
            className="space-y-5"
          >
            <div className="grid gap-5 md:grid-cols-2">
              <Field
                label="Tên shop / brand"
                required
                name="shop_name"
                placeholder="Ví dụ: Bún Bò Cô Hai"
                autoComplete="organization"
              />
              <Field
                label="Tên của bạn"
                required
                name="owner_name"
                placeholder="Họ và tên"
                autoComplete="name"
              />
              <Field
                label="Số điện thoại / Zalo"
                required
                name="phone"
                type="tel"
                inputMode="tel"
                placeholder="0xxxxxxxxx"
                pattern="^0\d{9,10}$"
                autoComplete="tel"
              />
              <Field
                label="Email"
                required
                name="email"
                type="email"
                inputMode="email"
                placeholder="email@example.com"
                autoComplete="email"
              />
              <SelectField
                label="Khu vực kinh doanh chính"
                required
                name="region"
                options={[
                  { value: "da-nang", label: "Đà Nẵng" },
                  { value: "ho-chi-minh", label: "TP. Hồ Chí Minh" },
                  { value: "ha-noi", label: "Hà Nội" },
                  { value: "other", label: "Khác" },
                ]}
              />
              <SelectField
                label="Bạn đang dùng POS nào?"
                name="current_pos"
                options={[
                  { value: "kiotviet", label: "KiotViet" },
                  { value: "sapo", label: "Sapo" },
                  { value: "haravan", label: "Haravan" },
                  { value: "misa", label: "Misa" },
                  { value: "excel", label: "Excel / sổ tay" },
                  { value: "other", label: "Khác" },
                ]}
              />
            </div>

            <SelectField
              label="Số đơn ước tính / tháng"
              required
              name="order_volume"
              options={[
                { value: "under-500", label: "Dưới 500 đơn" },
                { value: "500-2000", label: "500 – 2.000 đơn" },
                { value: "2000-5000", label: "2.000 – 5.000 đơn" },
                { value: "5000-plus", label: "Trên 5.000 đơn" },
              ]}
            />

            <fieldset>
              <legend className="mb-2 text-sm font-semibold text-secondary">
                Bạn quan tâm tính năng nào?{" "}
                <span className="text-xs font-normal text-muted">(chọn nhiều)</span>
              </legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {interestOptions.map((opt) => (
                  <label
                    key={opt.value}
                    className="flex cursor-pointer items-center gap-3 rounded-xl border border-border bg-white px-4 py-3 text-sm transition hover:border-primary/50 hover:bg-background-alt"
                  >
                    <input
                      type="checkbox"
                      name="interest"
                      value={opt.value}
                      className="h-4 w-4 accent-primary"
                    />
                    <span className="font-medium text-foreground">{opt.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div>
              <label
                htmlFor="notes"
                className="mb-1.5 block text-sm font-semibold text-secondary"
              >
                Câu hỏi / ghi chú{" "}
                <span className="text-xs font-normal text-muted">(tuỳ chọn)</span>
              </label>
              <textarea
                id="notes"
                name="notes"
                rows={3}
                placeholder="VD: Khi nào release? Có hỗ trợ mã giảm giá không?"
                className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/15"
              />
            </div>

            {/* Hidden tracking */}
            <input type="hidden" name="source" value="landing-whitelist-v1" />
            <input type="hidden" name="utm_source" value={utm.utm_source} />
            <input type="hidden" name="utm_medium" value={utm.utm_medium} />
            <input type="hidden" name="utm_campaign" value={utm.utm_campaign} />
            <input
              type="hidden"
              name="_subject"
              value="🔥 Whitelist signup từ landing page"
            />

            {/* Consent */}
            <label className="flex cursor-pointer items-start gap-3 text-sm text-foreground/85">
              <input
                type="checkbox"
                required
                name="consent"
                className="mt-0.5 h-4 w-4 shrink-0 accent-primary"
              />
              <span>
                Tôi đồng ý{" "}
                <a
                  href="/privacy"
                  target="_blank"
                  className="font-semibold text-primary underline"
                >
                  Chính sách bảo mật
                </a>{" "}
                &amp; nhận tin về sản phẩm.
              </span>
            </label>

            {/* Honeypot */}
            <input
              type="text"
              name="_gotcha"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden
              className="!hidden"
            />

            {status === "error" && errorMsg && (
              <div
                role="alert"
                className="rounded-xl border border-error/30 bg-error/10 px-4 py-3 text-sm text-error"
              >
                {errorMsg}{" "}
                <a href={founderZalo} className="font-semibold underline">
                  Mở Zalo founder
                </a>
                .
              </div>
            )}

            <button
              type="submit"
              disabled={status === "loading"}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-base font-semibold text-white shadow-xl shadow-orange-500/30 transition hover:-translate-y-0.5 hover:bg-primary-dark hover:shadow-2xl disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === "loading" ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Đang gửi…
                </>
              ) : (
                <>📝 Đăng ký whitelist — nhận ưu đãi sớm</>
              )}
            </button>

            <p className="flex items-center justify-center gap-2 text-center text-xs text-muted">
              <ShieldCheck className="h-4 w-4 text-success" />
              Tuân thủ Nghị định 13/2023 về bảo vệ dữ liệu cá nhân. Server tại VN.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  required,
  type = "text",
  ...rest
}: {
  label: string;
  name: string;
  required?: boolean;
  type?: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-1.5 block text-sm font-semibold text-secondary"
      >
        {label}{" "}
        {required && (
          <span className="text-error" aria-label="required">
            *
          </span>
        )}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/15"
        {...rest}
      />
    </div>
  );
}

function SelectField({
  label,
  name,
  required,
  options,
}: {
  label: string;
  name: string;
  required?: boolean;
  options: { value: string; label: string }[];
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-1.5 block text-sm font-semibold text-secondary"
      >
        {label}{" "}
        {required && (
          <span className="text-error" aria-label="required">
            *
          </span>
        )}
      </label>
      <select
        id={name}
        name={name}
        required={required}
        defaultValue=""
        className="w-full appearance-none rounded-xl border border-border bg-white bg-[url('data:image/svg+xml;utf8,<svg%20xmlns=%22http://www.w3.org/2000/svg%22%20width=%2216%22%20height=%2216%22%20viewBox=%220%200%2024%2024%22%20fill=%22none%22%20stroke=%22%236b7280%22%20stroke-width=%222%22%20stroke-linecap=%22round%22%20stroke-linejoin=%22round%22><polyline%20points=%226%209%2012%2015%2018%209%22/></svg>')] bg-[length:16px_16px] bg-[right_14px_center] bg-no-repeat px-4 py-3 pr-10 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/15"
      >
        <option value="" disabled>
          -- Chọn --
        </option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

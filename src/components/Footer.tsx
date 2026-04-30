import { site } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <Logo />
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-foreground/70">
              {site.tagline}. SaaS đồng bộ KiotViet + affiliate KOL/KOC cho shop
              F&amp;B Việt Nam.
            </p>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-secondary">
              Sản phẩm
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#features"
                  className="text-foreground/75 hover:text-primary"
                >
                  Tính năng
                </a>
              </li>
              <li>
                <a
                  href="#pricing"
                  className="text-foreground/75 hover:text-primary"
                >
                  Bảng giá
                </a>
              </li>
              <li>
                <a href="#faq" className="text-foreground/75 hover:text-primary">
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="/roadmap"
                  className="text-foreground/75 hover:text-primary"
                >
                  Roadmap
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-secondary">
              Hỗ trợ
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={site.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/75 hover:text-primary"
                >
                  Zalo {site.phoneFounder}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="text-foreground/75 hover:text-primary"
                >
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={site.fbPage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/75 hover:text-primary"
                >
                  Facebook Page
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-secondary">
              Pháp lý
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="/privacy"
                  className="text-foreground/75 hover:text-primary"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms" className="text-foreground/75 hover:text-primary">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="/dpa" className="text-foreground/75 hover:text-primary">
                  DPA
                </a>
              </li>
              <li>
                <a
                  href="/cookies"
                  className="text-foreground/75 hover:text-primary"
                >
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-xs text-muted">
          © 2026 {site.brand}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

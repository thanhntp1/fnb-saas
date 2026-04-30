"use client";

import { useEffect } from "react";
import { site } from "@/lib/site";

type FnAny = (...args: unknown[]) => void;

declare global {
  interface Window {
    fbq?: FnAny;
    _fbq?: unknown;
    gtag?: FnAny;
    dataLayer?: unknown[];
    __fudyAnalyticsLoaded?: boolean;
  }
}

const COOKIE_KEY = "fudy-cookie-consent";

interface FbqShim extends FnAny {
  callMethod?: FnAny;
  queue: unknown[];
  push: FbqShim;
  loaded: boolean;
  version: string;
}

function loadFbPixel(pixelId: string) {
  if (typeof window === "undefined") return;
  if (window.fbq || pixelId.startsWith("<")) return;

  const fbq = function (this: FbqShim, ...args: unknown[]) {
    if (this.callMethod) {
      this.callMethod.apply(this, args);
    } else {
      this.queue.push(args);
    }
  } as unknown as FbqShim;
  fbq.queue = [];
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  window.fbq = fbq;
  window._fbq = fbq;

  const s = document.createElement("script");
  s.async = true;
  s.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(s);

  fbq("init", pixelId);
  fbq("track", "PageView");
}

function loadGa4(measurementId: string) {
  if (typeof window === "undefined") return;
  if (window.gtag || measurementId.startsWith("<")) return;
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script);
  window.dataLayer = window.dataLayer || [];
  const gtag: FnAny = function gtag(...args: unknown[]) {
    window.dataLayer!.push(args);
  };
  window.gtag = gtag;
  gtag("js", new Date());
  gtag("config", measurementId, { send_page_view: true });
}

export function Analytics() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.__fudyAnalyticsLoaded) return;

    const consent = localStorage.getItem(COOKIE_KEY);
    if (consent === "all") {
      loadFbPixel(site.fbPixelId);
      loadGa4(site.ga4MeasurementId);
      window.__fudyAnalyticsLoaded = true;
    }

    const onAccept = () => {
      loadFbPixel(site.fbPixelId);
      loadGa4(site.ga4MeasurementId);
      window.__fudyAnalyticsLoaded = true;
    };
    window.addEventListener("fudy:consent-accepted", onAccept);
    return () => window.removeEventListener("fudy:consent-accepted", onAccept);
  }, []);

  return null;
}

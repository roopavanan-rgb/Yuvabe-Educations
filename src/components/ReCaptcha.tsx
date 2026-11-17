"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";

/** reCAPTCHA v2 "I'm not a robot" checkbox. */

type Grecaptcha = {
  render: (
    el: HTMLElement,
    opts: {
      sitekey: string;
      theme?: "light" | "dark";
      size?: "normal" | "compact";
      callback: (token: string) => void;
      "expired-callback": () => void;
      "error-callback": () => void;
    }
  ) => number;
  reset: (id?: number) => void;
};

declare global {
  interface Window {
    grecaptcha?: Grecaptcha;
    __onRecaptchaLoad?: () => void;
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ?? "";
const SCRIPT_ID = "recaptcha-api";

// One shared loader for every widget on the page.
let loader: Promise<Grecaptcha> | null = null;
function loadRecaptcha(): Promise<Grecaptcha> {
  if (loader) return loader;
  loader = new Promise((resolve, reject) => {
    if (window.grecaptcha?.render) return resolve(window.grecaptcha);
    window.__onRecaptchaLoad = () => resolve(window.grecaptcha!);
    if (!document.getElementById(SCRIPT_ID)) {
      const s = document.createElement("script");
      s.id = SCRIPT_ID;
      s.src = "https://www.google.com/recaptcha/api.js?onload=__onRecaptchaLoad&render=explicit";
      s.async = true;
      s.defer = true;
      s.onerror = () => {
        loader = null;
        reject(new Error("reCAPTCHA failed to load"));
      };
      document.head.appendChild(s);
    }
  });
  return loader;
}

export type ReCaptchaHandle = { reset: () => void };

type Props = {
  /** Called with the token when ticked, and with "" when it expires or errors. */
  onChange: (token: string) => void;
  theme?: "light" | "dark";
  className?: string;
};

const ReCaptcha = forwardRef<ReCaptchaHandle, Props>(function ReCaptcha(
  { onChange, theme = "light", className = "" },
  ref
) {
  const boxRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<number | null>(null);
  const onChangeRef = useRef(onChange);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useImperativeHandle(ref, () => ({
    reset: () => {
      if (widgetId.current !== null) window.grecaptcha?.reset(widgetId.current);
      onChangeRef.current("");
    },
  }));

  useEffect(() => {
    if (!SITE_KEY) return;
    let cancelled = false;
    loadRecaptcha()
      .then((g) => {
        if (cancelled || !boxRef.current || widgetId.current !== null) return;
        widgetId.current = g.render(boxRef.current, {
          sitekey: SITE_KEY,
          theme,
          // The checkbox is 304px wide; use the compact one on very narrow screens
          size: window.innerWidth < 360 ? "compact" : "normal",
          callback: (token) => onChangeRef.current(token),
          "expired-callback": () => onChangeRef.current(""),
          "error-callback": () => onChangeRef.current(""),
        });
      })
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, [theme]);

  if (!SITE_KEY) {
    return (
      <p className={`text-sm text-red-600 ${className}`}>
        reCAPTCHA is not configured (NEXT_PUBLIC_RECAPTCHA_SITE_KEY is missing).
      </p>
    );
  }

  return (
    <div className={className}>
      <div ref={boxRef} className="min-h-[78px]" />
      {failed && (
        <p role="alert" className="mt-1 text-sm text-red-600">
          The security check couldn&apos;t load. Please check your connection or disable
          blockers for this site, then refresh.
        </p>
      )}
    </div>
  );
});

export default ReCaptcha;

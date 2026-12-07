"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function LanguageSwitch({ locale, label, className }) {
  const pathname = usePathname();
  const nextLocale = locale === "fa" ? "en" : "fa";
  const suffix = pathname.slice(locale.length + 1);

  return (
    <Link
      href={`/${nextLocale}${suffix}`}
      hrefLang={nextLocale}
      className={className}
      aria-label={label}
    >
      <span lang={nextLocale} dir={nextLocale === "fa" ? "rtl" : "ltr"}>
        {nextLocale === "fa" ? "فارسی" : "English"}
      </span>
    </Link>
  );
}

import { Providers } from "../providers";
import { getMessages, locales } from "@/i18n/messages";
import "../globals.css";

export const metadata = { icons: { icon: "/oone/brand.svg" } };

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function RootLayout({ children, params }) {
  const { locale } = await params;
  getMessages(locale);

  return (
    <html lang={locale} dir={locale === "fa" ? "rtl" : "ltr"} data-scroll-behavior="smooth">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

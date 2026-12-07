import { Providers } from "./providers";
import "./globals.css";

export const metadata = {
  title: "O·One",
  icons: { icon: "/oone/brand.svg" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

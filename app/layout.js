import { Gilda_Display, Roboto } from "next/font/google";
import "./globals.css";

const gilda = Gilda_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-gilda",
  display: "swap",
});

const roboto = Roboto({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-roboto",
  display: "swap",
});

export const metadata = {
  title: "Life in Amed | Boutique Beach Hotel in East Bali",
  description:
    "Beachfront cottages and villas, ocean-view yoga and thoughtful Balinese food in Lean Village, Amed, East Bali.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${gilda.variable} ${roboto.variable}`}>
      <body>{children}</body>
    </html>
  );
}

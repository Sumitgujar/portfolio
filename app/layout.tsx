import type { Metadata } from "next";
import localFont from "next/font/local";
import { origin, description } from "./site";
import "./styles.css";
const inter = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--body",
  weight: "100 900",
});
const space = localFont({
  src: "../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2",
  variable: "--display",
  weight: "300 700",
});
const mono = localFont({
  src: "../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2",
  variable: "--mono",
  weight: "100 800",
});
const title = "Sumit Gujar | Aspiring DevOps & Cloud Engineer";
export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL(origin),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title,
    description,
    url: "/",
    images: [{ url: "/social.png", width: 1200, height: 630, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/social.png"],
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={[inter.variable, space.variable, mono.variable].join(" ")}
    >
      <body>{children}</body>
    </html>
  );
}

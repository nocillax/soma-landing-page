import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "SOMA Studio | Where Warmth Meets Precision",
  description:
    "Premium interior design & architecture studio. We turn your imagination into top-quality building innovations. 250+ projects finished with 38+ years of experience.",
  keywords: [
    "architecture",
    "interior design",
    "furniture studio",
    "premium design",
    "SOMA",
  ],
};

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} antialiased`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
};

export default RootLayout;

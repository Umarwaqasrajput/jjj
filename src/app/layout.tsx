import "./globals.css";
import React from "react";

export const metadata = {
  title: "GF Purple Project",
  description: "Stylish Purple & White Theme Project",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header>
          <h1>💜 GF PURPLE PROJECT 💜</h1>
          <nav>
            <a href="/">Home</a>
            <a href="/about">About</a>
            <a href="/services">Services</a>
            <a href="/contact">Contact</a>
          </nav>
        </header>
        <main>{children}</main>
        <footer>© 2025 GF Purple Project | Always With Style ✨</footer>
      </body>
    </html>
  );
}

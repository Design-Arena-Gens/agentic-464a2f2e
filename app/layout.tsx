export const metadata = {
  title: "HPRT1 Identifier Agent",
  description: "Identify HPRT1 mentions and classify database entries",
};

import "./globals.css";
import React from "react";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}


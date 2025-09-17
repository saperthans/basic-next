import type { Metadata } from "next";
import Header from "./components/header/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: "Code Academy!",
  description: "Bla bla om Code Academy",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
    <Header/>
      <body className="content">
        {children}
      </body>
    </html>
  );
}

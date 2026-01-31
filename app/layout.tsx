import type { Metadata } from "next";
import "./styles/globals.css";
import { clashDisplay } from "./fonts";
import { NuqsAdapter } from "nuqs/adapters/next";
import Wrapper from "./layouts/Wrapper";
import { Suspense } from "react";
import Loading from "./Components/Loading";

export const metadata: Metadata = {
  title: {
    template: "%s | Nairabnb",
    default: "Nairabnb – Book Homes & Apartments in Nigeria",
  },
  description:
    "Book verified short-stay homes and apartments anywhere in Nigeria. From quick city trips to family vacations, Nairabnb helps you find safe, comfortable and affordable places to stay — Lagos, Abuja, Ibadan, PH and more",
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${clashDisplay.className} antialiased`}>
        <Suspense fallback={<Loading />}>
          <Wrapper>
            <NuqsAdapter>{children}</NuqsAdapter>
          </Wrapper>
        </Suspense>
      </body>
    </html>
  );
}

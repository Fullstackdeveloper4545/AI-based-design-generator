import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
// import { Navbar } from "./components/layout";
import { ReactQueryClientProvider } from "./store/ReactQueryClientProvider";
import ExternalScripts from "./utils/ExternalScripts";
import GoogleTagManagerNoScript from "./utils/GoogleTagManagerNoScript";
import GTMRouteListener from "./utils/GTMRouteListener";
import { Suspense } from "react";

const geistSans = localFont({
	src: "./fonts/GeistVF.woff",
	variable: "--font-geist-sans",
	weight: "100 900",
});
const geistMono = localFont({
	src: "./fonts/GeistMonoVF.woff",
	variable: "--font-geist-mono",
	weight: "100 900",
});

export const metadata: Metadata = {
	title: "Junzi Tech Solutions",
	description: "Take Control of Your Software Journey Plan, Build, and Launch with Confidence",
	icons: {
		icon: "/favicon.png",
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
    <ReactQueryClientProvider>
      <html lang="en">
        <head>
          <link rel="icon" href="/favicon.png" sizes="any" />
          <ExternalScripts />
        </head>

        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased`}
          //   style={{
          //     width: "100vw",
          //     maxWidth: "100%",
          //     overflowX: "hidden",
          //   }}
        >
          <GoogleTagManagerNoScript />
          <Suspense fallback={null}>
            <GTMRouteListener />
          </Suspense>
          {children}
        </body>
      </html>
    </ReactQueryClientProvider>
  );
}

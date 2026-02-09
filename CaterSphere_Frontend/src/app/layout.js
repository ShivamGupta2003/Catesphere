import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Loading from "@/components/Loading";
import { Suspense } from "react";
import { Analytics } from "@vercel/analytics/react"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
	title: "CaterSphere",
	description: "Developed By Shivam Jaiswal"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
		<head>
			<link rel="icon" type="image/png" href="/favicon.png" />
        </head>
		<body
			className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col justify-between min-h-screen`} >
			<Analytics />
			<Navbar/>
			<Suspense fallback={<Loading />}>
				<div className="flex flex-1 pt-[10px]">
					{children}
				</div>
			</Suspense>
			<Footer/>
		</body>
    </html>
  );
}

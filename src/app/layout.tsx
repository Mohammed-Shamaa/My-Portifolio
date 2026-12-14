import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const baseUrl = "https://mohammed-shamaa.vercel.app";
export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: "Mohammed M.M. Shamaa | Full-Stack Developer & Software Engineer",
  description: "Mohammed M.M. Shamaa is a Full-Stack Web Developer and Software Engineer from Gaza, Palestine, building thoughtful web applications and AI-powered products.",
  applicationName: "Mohammed Shamaa Portfolio",
  authors: [{ name: "Mohammed M.M. Shamaa", url: "https://github.com/Mohammed-Shamaa" }],
  alternates: { canonical: "/", languages: { en: "/", ar: "/" } },
  openGraph: { type: "website", locale: "en_US", alternateLocale: "ar_AR", url: baseUrl, title: "Mohammed M.M. Shamaa | Full-Stack Developer", description: "Software Engineer building thoughtful web applications and AI-powered products.", siteName: "Mohammed Shamaa Portfolio", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Mohammed M.M. Shamaa — Full-Stack Developer" }] },
  twitter: { card: "summary_large_image", title: "Mohammed M.M. Shamaa | Full-Stack Developer", description: "Software Engineer building thoughtful web applications and AI-powered products.", images: ["/opengraph-image"] },
  robots: { index: true, follow: true },
  icons: { icon: "/icon.svg", apple: "/icon.svg" }
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: [{ media: "(prefers-color-scheme: dark)", color: "#0a0908" }, { media: "(prefers-color-scheme: light)", color: "#faf7ef" }] };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const personSchema = { "@context": "https://schema.org", "@type": "Person", name: "Mohammed M.M. Shamaa", jobTitle: "Full-Stack Web Developer and Software Engineer", url: baseUrl, image: `${baseUrl}/images/mohammed-shamaa.jpg`, email: "mohammedmomen177@gmail.com", address: { "@type": "PostalAddress", addressLocality: "Gaza", addressCountry: "PS" }, sameAs: ["https://github.com/Mohammed-Shamaa", "https://www.linkedin.com/in/mohammed-sham3a"] };
  return <html lang="en" dir="ltr" suppressHydrationWarning><body><script dangerouslySetInnerHTML={{ __html: `try{if(!sessionStorage.getItem('portfolio-intro'))document.documentElement.setAttribute('data-intro','');var l=localStorage.getItem('portfolio-locale');var t=localStorage.getItem('portfolio-theme');if(l==='ar'){document.documentElement.lang='ar';document.documentElement.dir='rtl'}if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}` }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />{children}<Analytics /></body></html>;
}

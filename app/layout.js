import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { shareMetadata } from "./share-metadata";

export const metadata = shareMetadata("/");
export const viewport = {width:"device-width",initialScale:1,viewportFit:"cover",themeColor:"#f9f1df"};
export default function RootLayout({children}) {
  return <html lang="zh-Hans"><body>{children}{process.env.VERCEL === "1" && <Analytics />}</body></html>;
}

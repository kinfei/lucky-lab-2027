import "./globals.css";
import { shareMetadata } from "./share-metadata";

export const metadata = shareMetadata("/");
export const viewport = {width:"device-width",initialScale:1,viewportFit:"cover",themeColor:"#f9f1df"};
export default function RootLayout({children}) {
  return <html lang="zh-Hans"><body>{children}</body></html>;
}

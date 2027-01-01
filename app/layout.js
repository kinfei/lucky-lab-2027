import "./globals.css";

const title = "2027 新春好运研究所 · Lucky Lab";
const description = "羊年好运抱抱！领养专属好运小羊、拆大马搞笑红包、探索年度关键词，再把好运分享给朋友。";
const origin = process.env.NEXT_PUBLIC_SITE_URL || "https://lucky-lab-2027.vercel.app";
export const metadata = {
  metadataBase: new URL(origin),
  title,
  description,
  applicationName: "Lucky Lab 2027",
  alternates: {canonical:"/"},
  openGraph: {
    title, description, url:"/", siteName:"2027 新春好运研究所",
    type:"website", locale:"zh_MY", alternateLocale:["en_MY"],
    images:[{url:"/share-preview.png",width:1200,height:630,alt:"2027 新春好运研究所，好运小羊与红包"}]
  },
  twitter:{card:"summary_large_image",title,description,images:["/share-preview.png"]},
  icons:{icon:"/icon.png"}
};
export const viewport = {width:"device-width",initialScale:1,viewportFit:"cover",themeColor:"#f9f1df"};
export default function RootLayout({children}) {
  return <html lang="zh-Hans"><body>{children}</body></html>;
}

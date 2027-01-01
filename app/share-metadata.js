const origin = process.env.NEXT_PUBLIC_SITE_URL || "https://lucky-lab-2027.vercel.app";
const image = new URL("/lucky-sheep-preview.jpg", origin).href;

export function shareMetadata(path = "/", lang = "zh") {
  const en = lang === "en";
  const title = en ? "Lucky Lab 2027 · Lunar New Year 🐑" : "2027 新春好运研究所 🐑";
  const description = en ? "Adopt a lucky sheep, open funny Malaysian red packets and discover your New Year luck!" : "领养好运小羊、拆大马搞笑红包，一起来收集羊年好运！";
  const url = new URL(path, origin).href;
  return {
    metadataBase: new URL(origin),
    title,
    description,
    applicationName: "Lucky Lab 2027",
    alternates: { canonical: url, languages: { "zh-MY": "/", "en-MY": "/?lang=en" } },
    openGraph: {
      title, description, url, siteName: en ? "Lucky Lab 2027" : "2027 新春好运研究所",
      type: "website", locale: en ? "en_MY" : "zh_MY", alternateLocale: [en ? "zh_MY" : "en_MY"],
      images: [{
        url: image, secureUrl: image, type: "image/jpeg",
        width: 480, height: 480, alt: en ? "Lucky sheep holding two potions" : "拿着两瓶好运药水的小羊"
      }]
    },
    twitter: { card: "summary", title, description, images: [image] },
    icons: { icon: "/icon.png" }
  };
}

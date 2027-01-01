const origin = process.env.NEXT_PUBLIC_SITE_URL || "https://lucky-lab-2027.vercel.app";
const title = "2027 新春好运研究所 🐑";
const description = "羊年好运抱抱！拆100种大马搞笑红包、领养小羊、探索新年好运。免费玩，无需注册！";
const image = new URL("/lucky-lab-share-2027.jpg", origin).href;

// Each shared entry point has an explicit, publicly fetchable URL and image.
export function shareMetadata(path = "/") {
  const url = new URL(path, origin).href;
  return {
    metadataBase: new URL(origin),
    title,
    description,
    applicationName: "Lucky Lab 2027",
    alternates: { canonical: url },
    openGraph: {
      title, description, url, siteName: "2027 新春好运研究所",
      type: "website", locale: "zh_MY", alternateLocale: ["en_MY"],
      images: [{
        url: image, secureUrl: image, type: "image/jpeg",
        width: 1200, height: 630, alt: "2027 新春好运研究所：可爱的好运小羊拿着两瓶药水"
      }]
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    icons: { icon: "/icon.png" }
  };
}

import Home from "../page";
import { shareMetadata } from "../share-metadata";
export async function generateMetadata({searchParams}) {
  if (process.env.VERCEL !== "1") return shareMetadata("/play/");
  const params = await searchParams;
  const en = params?.lang === "en";
  return shareMetadata(en ? "/play/?lang=en" : "/play/", en ? "en" : "zh");
}
export default Home;

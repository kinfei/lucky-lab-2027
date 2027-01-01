import Home from "../page";
import { shareMetadata } from "../share-metadata";

// Static English metadata for query-aware Vercel rewrites.
export const metadata = shareMetadata("/?lang=en", "en");
export default Home;

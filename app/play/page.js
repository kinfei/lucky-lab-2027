import Home from "../page";
import { shareMetadata } from "../share-metadata";

// A fresh public entry URL for messenger previews. It renders the same game
// without redirecting, so crawlers can read the share metadata immediately.
export const metadata = shareMetadata("/play/");
export default Home;

"use client";

import {useEffect} from "react";

export default function GameClient() {
  useEffect(() => {
    // Wait for the static React UI to hydrate before binding local game interactions.
    if (document.documentElement.dataset.luckyGameInitialized) return;
    document.documentElement.dataset.luckyGameInitialized = "true";
    import("./runtime").then(({initGame}) => initGame()).catch((error) => {
      delete document.documentElement.dataset.luckyGameInitialized;
      console.error("Lucky Lab could not initialize", error);
    });
  }, []);
  return null;
}

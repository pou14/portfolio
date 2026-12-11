"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import { Header, Footer } from "./components/Chrome";
import Overview from "./components/Overview";
import Work from "./components/Work";
import Journey from "./components/Journey";
import Toolkit from "./components/Toolkit";
import LoadingScreen from "./components/LoadingScreen";
import { initPortfolio } from "./interactions";

export default function Home() {
  const [loading, setLoading] = useState(true);

  useLayoutEffect(() => {
    const screen = document.querySelector<HTMLElement>(".loading-screen");
    const coin = screen?.querySelector<HTMLImageElement>("img");
    const logo = document.querySelector<HTMLImageElement>(".mark img");
    if (!screen || !coin || !logo) return;
    const start = coin.getBoundingClientRect();
    const end = logo.getBoundingClientRect();
    screen.style.setProperty("--coin-x", `${end.left + end.width / 2 - (start.left + start.width / 2)}px`);
    screen.style.setProperty("--coin-y", `${end.top + end.height / 2 - (start.top + start.height / 2)}px`);
    screen.style.setProperty("--coin-scale", String(end.width / start.width));
    screen.classList.add("is-measured");
  }, []);

  useEffect(() => {
    const isHome = !window.location.hash || ["#home", "#about"].includes(window.location.hash);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => setLoading(false), isHome && !reducedMotion ? 1500 : 0);
    return () => window.clearTimeout(timer);
  }, []);

  useLayoutEffect(() => {
    const cleanup = initPortfolio();
    document.documentElement.classList.add("portfolio-initialized");
    return () => {
      document.documentElement.classList.remove("portfolio-initialized");
      cleanup();
    };
  }, []);

  return <>
    {loading && <LoadingScreen />}
    <div className={`shell${loading ? "" : " page-ready"}`} inert={loading || undefined} aria-busy={loading}>
      <Header /><main><Overview /><Journey /><Work /><Toolkit /></main><Footer />
    </div>
  </>;
}

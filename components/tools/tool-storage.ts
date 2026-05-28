"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { isKnownToolSlug } from "@/lib/tools/registry";

const FAVORITES_KEY = "mh-tools:favorites:v1";
const RECENTS_KEY = "mh-tools:recent-tools:v1";
const RECENT_LIMIT = 8;

function readSlugs(key: string) {
  if (typeof window === "undefined") return [];
  try {
    const parsed = JSON.parse(window.localStorage.getItem(key) ?? "[]");
    return Array.isArray(parsed) ? parsed.filter((slug): slug is string => typeof slug === "string" && isKnownToolSlug(slug)) : [];
  } catch {
    return [];
  }
}

function writeSlugs(key: string, slugs: string[]) {
  window.localStorage.setItem(key, JSON.stringify(slugs.filter(isKnownToolSlug)));
}

export function useFavoriteTools() {
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    setFavorites(readSlugs(FAVORITES_KEY));
  }, []);

  const toggleFavorite = useCallback((slug: string) => {
    setFavorites((current) => {
      const next = current.includes(slug) ? current.filter((item) => item !== slug) : [slug, ...current];
      writeSlugs(FAVORITES_KEY, next);
      return next;
    });
  }, []);

  return {
    favorites,
    favoriteSet: useMemo(() => new Set(favorites), [favorites]),
    toggleFavorite
  };
}

export function useRecentTools() {
  const [recent, setRecent] = useState<string[]>([]);

  useEffect(() => {
    setRecent(readSlugs(RECENTS_KEY));
  }, []);

  const addRecentTool = useCallback((slug: string) => {
    if (!isKnownToolSlug(slug)) return;
    setRecent((current) => {
      const next = [slug, ...current.filter((item) => item !== slug)].slice(0, RECENT_LIMIT);
      writeSlugs(RECENTS_KEY, next);
      return next;
    });
  }, []);

  return { recent, addRecentTool };
}

import { api } from "./axios";

let cache: { userId: string; ids: Promise<Set<string>> } | null = null;

export function getWishlistIds(userId: string) {
  if (cache?.userId !== userId) {
    cache = {
      userId,
      ids: api
        .get("/api/wishlist/ids")
        .then((r) => new Set<string>(r.data))
        .catch(() => new Set<string>()),
    };
  }
  return cache.ids;
}

export function resetWishlist() {
  cache = null;
}

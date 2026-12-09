import type { SocialPlatform } from "./bento-types";

// 部分一致だと https://evil.example/?u=youtube.com も通るので、ホスト名で比べる
export function hasHost(url: string, host: string): boolean {
  try {
    const hostname = new URL(url).hostname.toLowerCase();
    return hostname === host || hostname.endsWith(`.${host}`);
  } catch {
    return false;
  }
}

export function isYouTubeUrl(url: string): boolean {
  return hasHost(url, "youtube.com") || hasHost(url, "youtu.be");
}

// プレビューや外部の投稿から来た URL を href に入れる前に、javascript: などを落とす
const SAFE_HREF_PROTOCOLS = new Set(["http:", "https:", "mailto:"]);

export function safeHref(url: string): string | undefined {
  // スキームを持たない相対参照（/a・./a・?q・#x）はそのまま返す。// で始まるものは別ホストになるので通さない
  if (/^[/\\]{2}/.test(url.trim())) return undefined;
  try {
    const parsed = new URL(url, "https://relative.invalid/");
    if (parsed.origin === "https://relative.invalid" && !/^[a-z][a-z0-9+.-]*:/i.test(url.trim())) {
      return url;
    }
    return SAFE_HREF_PROTOCOLS.has(parsed.protocol) ? parsed.href : undefined;
  } catch {
    return undefined;
  }
}

// Extract YouTube video ID from URL
export function extractYouTubeVideoId(url: string): string | null {
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?.*v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/i
  );
  return match?.[1] ?? null;
}

// Get favicon URL from domain using Google's favicon service
export function getFaviconUrl(url: string): string {
  try {
    const domain = new URL(url).hostname;
    return `https://www.google.com/s2/favicons?domain=${domain}&sz=64`;
  } catch {
    return "";
  }
}

// Platform hover colors
export const platformColors: Record<SocialPlatform, string> = {
  twitter: "hover:bg-gray-900",
  github: "hover:bg-gray-800",
  devnull: "hover:bg-black",
  youtube: "hover:bg-red-500",
  linkedin: "hover:bg-blue-600",
  instagram:
    "hover:bg-gradient-to-tr hover:from-amber-400 hover:via-pink-500 hover:to-purple-600",
  facebook: "hover:bg-blue-500",
  threads: "hover:bg-gray-900",
  bluesky: "hover:bg-sky-500",
  fedibird: "hover:bg-indigo-500",
  zenn: "hover:bg-sky-400",
  qiita: "hover:bg-green-500",
  speakerdeck: "hover:bg-teal-600",
  gitlab: "hover:bg-orange-500",
  google: "hover:bg-blue-500",
  wantedly: "hover:bg-cyan-500",
  hoyolab: "hover:bg-blue-400",
  hatena: "hover:bg-sky-500",
  lapras: "hover:bg-blue-700",
  gmark: "hover:bg-red-600",
};

// Base card styles
export const cardBase =
  "bg-white rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)] transition-all duration-300 overflow-hidden";

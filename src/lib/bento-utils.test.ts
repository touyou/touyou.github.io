import { describe, it, expect } from "vitest";
import {
  isYouTubeUrl,
  extractYouTubeVideoId,
  getFaviconUrl,
  platformColors,
  cardBase,
  safeHref,
  hasHost,
} from "./bento-utils";

describe("isYouTubeUrl", () => {
  it("returns true for youtube.com URLs", () => {
    expect(isYouTubeUrl("https://www.youtube.com/watch?v=abc123")).toBe(true);
    expect(isYouTubeUrl("https://youtube.com/watch?v=abc123")).toBe(true);
    expect(isYouTubeUrl("http://youtube.com/embed/abc123")).toBe(true);
  });

  it("returns true for youtu.be URLs", () => {
    expect(isYouTubeUrl("https://youtu.be/abc123")).toBe(true);
    expect(isYouTubeUrl("http://youtu.be/abc123")).toBe(true);
  });

  it("returns false for non-YouTube URLs", () => {
    expect(isYouTubeUrl("https://vimeo.com/123456")).toBe(false);
    expect(isYouTubeUrl("https://example.com")).toBe(false);
    expect(isYouTubeUrl("https://github.com/youtube")).toBe(false);
  });

  it("returns false when youtube.com only appears outside the host", () => {
    expect(isYouTubeUrl("https://evil.example/?u=youtube.com")).toBe(false);
    expect(isYouTubeUrl("https://youtube.com.evil.example/watch")).toBe(false);
    expect(isYouTubeUrl("not a url youtu.be")).toBe(false);
  });

  it("returns true for subdomains of youtube.com", () => {
    expect(isYouTubeUrl("https://m.youtube.com/watch?v=abc123")).toBe(true);
  });
});

describe("hasHost", () => {
  it("matches the host itself and its subdomains only", () => {
    expect(hasHost("https://opengraph.githubassets.com/x", "opengraph.githubassets.com")).toBe(true);
    expect(hasHost("https://a.example.com/", "example.com")).toBe(true);
    expect(hasHost("https://notexample.com/", "example.com")).toBe(false);
    expect(hasHost("https://evil.example/opengraph.githubassets.com", "opengraph.githubassets.com")).toBe(false);
    expect(hasHost("::", "example.com")).toBe(false);
  });
});

describe("safeHref", () => {
  it("keeps http, https and mailto links", () => {
    expect(safeHref("https://touyou.dev/")).toBe("https://touyou.dev/");
    expect(safeHref("http://example.com/a")).toBe("http://example.com/a");
    expect(safeHref("mailto:a@example.com")).toBe("mailto:a@example.com");
  });

  it("keeps same-site paths and fragments", () => {
    expect(safeHref("/bento")).toBe("/bento");
    expect(safeHref("#")).toBe("#");
    expect(safeHref("./?view=all")).toBe("./?view=all");
    expect(safeHref("?q=1")).toBe("?q=1");
  });

  it("drops protocol-relative URLs", () => {
    expect(safeHref("//evil.example/")).toBeUndefined();
    expect(safeHref("/\\evil.example/")).toBeUndefined();
  });

  it("drops script and other schemes", () => {
    expect(safeHref("javascript:alert(1)")).toBeUndefined();
    expect(safeHref(" JavaScript:alert(1)")).toBeUndefined();
    expect(safeHref("data:text/html,<script>alert(1)</script>")).toBeUndefined();
    expect(safeHref("java\tscript:alert(1)")).toBeUndefined();
  });
});

describe("extractYouTubeVideoId", () => {
  it("accepts an uppercase host and keeps the id's case", () => {
    expect(extractYouTubeVideoId("https://WWW.YOUTUBE.COM/watch?v=dQw4w9WgXcQ")).toBe("dQw4w9WgXcQ");
  });

  it("extracts video ID from youtube.com/watch URLs", () => {
    expect(
      extractYouTubeVideoId("https://www.youtube.com/watch?v=dQw4w9WgXcQ")
    ).toBe("dQw4w9WgXcQ");
    expect(
      extractYouTubeVideoId("https://youtube.com/watch?v=abc123def45")
    ).toBe("abc123def45");
  });

  it("extracts video ID from youtube.com/watch URLs with extra params", () => {
    expect(
      extractYouTubeVideoId(
        "https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=PLtest"
      )
    ).toBe("dQw4w9WgXcQ");
    expect(
      extractYouTubeVideoId(
        "https://www.youtube.com/watch?t=10&v=dQw4w9WgXcQ"
      )
    ).toBe("dQw4w9WgXcQ");
  });

  it("extracts video ID from youtube.com/embed URLs", () => {
    expect(
      extractYouTubeVideoId("https://www.youtube.com/embed/dQw4w9WgXcQ")
    ).toBe("dQw4w9WgXcQ");
  });

  it("extracts video ID from youtu.be URLs", () => {
    expect(extractYouTubeVideoId("https://youtu.be/dQw4w9WgXcQ")).toBe(
      "dQw4w9WgXcQ"
    );
    expect(extractYouTubeVideoId("http://youtu.be/abc123def45")).toBe(
      "abc123def45"
    );
  });

  it("returns null for invalid URLs", () => {
    expect(extractYouTubeVideoId("https://vimeo.com/123456")).toBeNull();
    expect(extractYouTubeVideoId("https://example.com")).toBeNull();
    expect(extractYouTubeVideoId("not a url")).toBeNull();
  });

  it("returns null for URLs with short video ID", () => {
    // Video IDs must be exactly 11 characters
    expect(extractYouTubeVideoId("https://youtu.be/short")).toBeNull();
    expect(extractYouTubeVideoId("https://youtube.com/watch?v=abc")).toBeNull();
  });
});

describe("getFaviconUrl", () => {
  it("returns Google favicon URL for valid URLs", () => {
    expect(getFaviconUrl("https://github.com/user/repo")).toBe(
      "https://www.google.com/s2/favicons?domain=github.com&sz=64"
    );
    expect(getFaviconUrl("https://twitter.com/user")).toBe(
      "https://www.google.com/s2/favicons?domain=twitter.com&sz=64"
    );
  });

  it("handles URLs with subdomains", () => {
    expect(getFaviconUrl("https://www.example.com/page")).toBe(
      "https://www.google.com/s2/favicons?domain=www.example.com&sz=64"
    );
  });

  it("returns empty string for invalid URLs", () => {
    expect(getFaviconUrl("not a url")).toBe("");
    expect(getFaviconUrl("")).toBe("");
  });
});

describe("platformColors", () => {
  it("has colors for all social platforms", () => {
    expect(platformColors.twitter).toBeDefined();
    expect(platformColors.github).toBeDefined();
    expect(platformColors.devnull).toBeDefined();
    expect(platformColors.youtube).toBeDefined();
    expect(platformColors.linkedin).toBeDefined();
    expect(platformColors.instagram).toBeDefined();
    expect(platformColors.bluesky).toBeDefined();
  });

  it("returns hover classes", () => {
    expect(platformColors.twitter).toContain("hover:");
    expect(platformColors.github).toContain("hover:");
    expect(platformColors.youtube).toContain("hover:");
  });
});

describe("cardBase", () => {
  it("contains essential card styles", () => {
    expect(cardBase).toContain("bg-white");
    expect(cardBase).toContain("rounded-2xl");
    expect(cardBase).toContain("shadow-");
    expect(cardBase).toContain("transition");
  });
});

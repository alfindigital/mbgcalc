/// <reference types="node" />
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { SITE_URL } from "./site";

const html = readFileSync("index.html", "utf8");
const isi = (kunci: string) => html.match(new RegExp(`<meta (?:property|name)="${kunci}" content="([^"]+)"`))?.[1];

describe("alamat situs", () => {
  it("bukan alamat contoh, karena dipakai tombol Link dan gambar PNG", () => {
    expect(SITE_URL).toBe("https://mbgcal.lovable.app");
  });

  it("pratinjau tautan di index.html memakai alamat yang sama", () => {
    expect(html).not.toMatch(/YOUR_/);
    expect(readFileSync(".env.example", "utf8")).not.toMatch(/YOUR_/);
    expect(isi("og:url")).toBe(`${SITE_URL}/`);
    expect(isi("og:image")).toBe(`${SITE_URL}/og-image.png`);
    expect(isi("twitter:image")).toBe(`${SITE_URL}/og-image.png`);
  });

  it("gambar pratinjau 1200x630 dan ringan", () => {
    const png = readFileSync("public/og-image.png");
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630]);
    expect(png.length).toBeLessThan(300_000);
  });
});

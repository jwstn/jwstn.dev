import { expect, it } from "vitest";
import { largestArtworkUrl } from "./music";

const image = (url: string) => ({ "#text": url });

it("picks the largest non-empty artwork", () => {
  const small = image("https://lastfm-img.freetls.fastly.net/i/u/64s/cover.jpg");
  const large = image("https://lastfm-img.freetls.fastly.net/i/u/300x300/cover.jpg");

  expect(largestArtworkUrl([small, large])).toBe(large["#text"]);
});

it("ignores the Last.fm placeholder", () => {
  const placeholder = image("https://lastfm-img.freetls.fastly.net/i/u/300x300/2a96cbd8b46e442fc41c2b86b821562f.png");

  expect(largestArtworkUrl([placeholder])).toBeUndefined();
});

it("returns undefined when there is no usable artwork", () => {
  expect(largestArtworkUrl(undefined)).toBeUndefined();
  expect(largestArtworkUrl([])).toBeUndefined();
  expect(largestArtworkUrl([image("")])).toBeUndefined();
});

import type { bookDetailType } from "./interfaces";

export const toBookSlug = (bookTitle: string): string => {
  return bookTitle
    .normalize("NFD")                   // decompose accented characters (ō -> o + ̄)
    .replace(/\p{Diacritic}/gu, "")     // remove the accent/macron marks
    .toLowerCase()
    .trim()
    .replace(/['’]/g, "")               // remove apostrophes cleanly
    .replace(/[^a-z0-9]+/g, "-")        // replace spaces & punctuation with hyphens
    .replace(/^-+|-+$/g, "");           // trim leading/trailing hyphens
};

export const compareByTitleEn = (a: bookDetailType, b: bookDetailType): number =>
  a.titleen.trim().localeCompare(b.titleen.trim(), undefined, {
    sensitivity: "base",
});

export const compareByDateAdded = (a: bookDetailType, b: bookDetailType): number =>
  b.dateadded.localeCompare(a.dateadded);
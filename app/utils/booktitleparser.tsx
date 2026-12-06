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
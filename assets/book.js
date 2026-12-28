// Registry for chapter content files (content/chXX.js call BOOK.add). Works from file:// (no fetch).
window.BOOK = {
  chapters: [],
  add(ch) { this.chapters.push(ch); this.chapters.sort((a, b) => a.num - b.num); }
};

export default function generateKeywords(title, description) {
  const stopwords = new Set([
    "a","an","the","and","or","but","if","then","else","when",
    "at","by","for","in","of","on","to","up","with","as","is",
    "it","this","that","these","those","from","are","be","was",
    "were","been","has","had","have","will","would","can","could",
    "should","about","into","over","after","before","so","such"
  ]);

  const text = (title + " " + description).toLowerCase();

  const words = text
    .replace(/[^\w\s]/g, "")
    .split(/\s+/)
    .filter(word => word.length > 2 && !stopwords.has(word));

  const keywords = [...new Set(words)];

  return keywords;
}


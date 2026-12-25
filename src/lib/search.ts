// Apply the same spelling and role aliases to the query and the displayed text.
function normalise(text: string): string {
  return text
    .normalize('NFKC')
    .toLowerCase()
    .replace(/\bph\.?\s*d\b/g, 'phd')
    .replace(/\bpost[ -]?doc(?:s|toral)?\b/g, 'postdoc')
    .replace(/\b(?:ras?|research assistants?)\b/g, 'research assistant')
    .replace(/\bintern(?:s|ships?)?\b/g, 'intern')
    .replace(/\bcollaborators?\b/g, 'collaborator')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

/** Require every term, in any order. "intern" should miss "internal" and "Internet". */
export function matchesSearch(text: string, query: string): boolean {
  if (!query) return true;
  const index = normalise(text);
  return normalise(query).replace(/\bcollaborations?\b/g, 'collaborat').split(' ').every((term) =>
    term === 'intern' ? index.split(' ').includes(term) : index.includes(term),
  );
}

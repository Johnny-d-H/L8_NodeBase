export function sortStringsIgnoreSpaces(strings) {
  return [...strings].sort((a, b) => {
    const na = a.replace(/\s+/g, '').toLowerCase();
    const nb = b.replace(/\s+/g, '').toLowerCase();
    if (na < nb) return -1;
    if (na > nb) return 1;
    return 0;
  });
}

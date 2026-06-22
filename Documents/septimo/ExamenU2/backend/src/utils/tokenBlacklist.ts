const blacklist = new Set<string>();

export function addToken(token: string) {
  blacklist.add(token);
}

export function hasToken(token: string) {
  return blacklist.has(token);
}
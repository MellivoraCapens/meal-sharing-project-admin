export function isSubsequence(query: string, target: string): boolean {
  const regex = new RegExp(target, "i");
  return regex.test(query);
}

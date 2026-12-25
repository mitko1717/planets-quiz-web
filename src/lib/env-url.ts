function stripWrappingQuotes(value: string): string {
  const isDoubleQuoted = value.startsWith('"') && value.endsWith('"');
  const isSingleQuoted = value.startsWith("'") && value.endsWith("'");

  return isDoubleQuoted || isSingleQuoted ? value.slice(1, -1).trim() : value;
}

export function normalizeEnvUrl(value: string | undefined): string {
  const trimmed = (value ?? "").trim();
  if (!trimmed) return "";

  return stripWrappingQuotes(trimmed).replace(/\/$/, "");
}

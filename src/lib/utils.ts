export function formatPercent(value: number): string {
  return `${Math.round(value * 100)}%`;
}

export function toErrorMessage(cause: unknown, fallback: string): string {
  return cause instanceof Error ? cause.message : fallback;
}

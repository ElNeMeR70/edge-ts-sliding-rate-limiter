export function evaluateWindow(prevCount, currCount, elapsedRatio, limit) {
  const weight = Math.max(0, Math.min(1, 1 - elapsedRatio));
  const est = Math.floor(prevCount * weight + currCount);
  return { allowed: est < limit, estimated: est, remaining: Math.max(0, limit - est - 1) };
}

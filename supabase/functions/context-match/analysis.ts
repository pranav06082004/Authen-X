export type ContextMatchVerdict = "MATCH" | "MISMATCH" | "UNCERTAIN";

export interface ContextMatchResult {
  kind: "context_match";
  verdict: ContextMatchVerdict;
  confidence: number;
  summary: string;
  observations: string[];
  limitations: string;
}

export function normalizeContextMatch(value: unknown): Omit<ContextMatchResult, "kind"> {
  const record = value && typeof value === "object" ? value as Record<string, unknown> : {};
  const verdict: ContextMatchVerdict =
    record.verdict === "MATCH" || record.verdict === "MISMATCH" || record.verdict === "UNCERTAIN"
      ? record.verdict
      : "UNCERTAIN";
  const rawConfidence = typeof record.confidence === "number" && Number.isFinite(record.confidence)
    ? Math.round(record.confidence)
    : 30;
  const confidence = verdict === "UNCERTAIN"
    ? Math.min(60, Math.max(0, rawConfidence))
    : Math.min(85, Math.max(0, rawConfidence));
  const observations = Array.isArray(record.observations)
    ? record.observations.filter((item): item is string => typeof item === "string").slice(0, 4)
    : [];

  return {
    verdict,
    confidence,
    summary: typeof record.summary === "string" && record.summary.trim()
      ? record.summary.trim().slice(0, 700)
      : "There is not enough clear visual evidence to determine whether this image matches the story.",
    observations,
    limitations: typeof record.limitations === "string" && record.limitations.trim()
      ? record.limitations.trim().slice(0, 700)
      : "This check compares visible image content with the supplied story. It does not verify when or where the image was taken, or whether the reported event happened.",
  };
}
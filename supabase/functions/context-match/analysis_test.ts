import { assertEquals } from "https://deno.land/std@0.224.0/assert/mod.ts";
import { normalizeContextMatch } from "./analysis.ts";

Deno.test("unknown verdict abstains and confidence stays cautious", () => {
  const result = normalizeContextMatch({
    verdict: "REAL",
    confidence: 99,
    summary: "Unsupported certainty.",
    observations: [],
    limitations: "No event verification.",
  });

  assertEquals(result.verdict, "UNCERTAIN");
  assertEquals(result.confidence, 60);
});

Deno.test("uncertain context confidence cannot exceed 60", () => {
  const result = normalizeContextMatch({
    verdict: "UNCERTAIN",
    confidence: 94,
    summary: "The scene is too generic to confirm.",
    observations: [],
    limitations: "No reverse image search was performed.",
  });

  assertEquals(result.verdict, "UNCERTAIN");
  assertEquals(result.confidence, 60);
});

Deno.test("a confident match is still capped below proof", () => {
  const result = normalizeContextMatch({
    verdict: "MATCH",
    confidence: 100,
    summary: "Visible details appear consistent.",
    observations: [],
    limitations: "This does not prove authenticity.",
  });

  assertEquals(result.verdict, "MATCH");
  assertEquals(result.confidence, 85);
});

Deno.test("invalid or missing confidence becomes a low estimate", () => {
  const result = normalizeContextMatch({
    verdict: "MISMATCH",
    confidence: Number.NaN,
    summary: "The visible setting differs.",
    observations: ["The supplied story describes a stadium; the image shows a kitchen."],
    limitations: "No event verification.",
  });

  assertEquals(result.verdict, "MISMATCH");
  assertEquals(result.confidence, 30);
});
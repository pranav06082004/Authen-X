# Phase 3: Image–Story Context Matching

## User experience
- Add a required news-story/incident description for a new “Check Image & Story” action in the Media tab.
- Keep the current image authenticity analysis available as a separate action.
- Show a clear MATCH, MISMATCH, or UNCERTAIN result, confidence, plain-language explanation, and what the image can and cannot establish.
- Save each context check with its image and story so it appears in the signed-in user’s analysis history.

## Technical approach
- Add a protected Edge Function that validates the signed-in user, accepts only their own uploaded `analysis-media` image, and requests structured multimodal analysis through `@lovable.dev/ai-gateway` using the current image-capable model on its supported surface.
- Add an optional `context_match` field to existing analysis records; retain existing owner-only access rules and write through the authenticated Edge Function.
- Add focused result normalization tests, update the Media and History views, and mark Phase 3 complete in the project roadmap.
- Keep the conclusion cautious: compare visible content to the supplied story, abstain when evidence is weak, and never present context matching as proof of authenticity or event verification.

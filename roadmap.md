# AuthenX Upgrade Roadmap

## Done
- [x] News text credibility analysis (REAL / FAKE / UNCERTAIN)
- [x] URL article analysis
- [x] Google OAuth sign-in + email/password auth

## Phase 1 — Image Authenticity Check ✅ (tested end-to-end)
- [x] `analyze-media` edge function: vision model + real EXIF/metadata extraction
- [x] Media tab in Dashboard runs image analysis (uploads are now automatic)
- [x] `MediaAnalysisResult` result card (verdict, confidence, findings, metadata panel)
- [x] Storage access rules fixed (upload previously blocked for all users)
- [x] Verified live: upload → analysis → result card → saved to history

## Phase 2 — Suspicious Region Highlighting ✅ (tested end-to-end)
- [x] Ask the model for bounding boxes of suspicious regions
- [x] Overlay boxes/highlight on the image in the result card (color-coded by severity)
- [x] Store region data alongside the analysis (`analyses.regions`)
- [x] Verified live: doctored test image → "Likely Doctored" verdict with highlighted region

## Sign-in reliability fix (Nov 2026)
- [x] "Temporarily unavailable" was the backend waking up after the site opens (~1 min restart)
- [x] Sign-in/Google sign-in now wait up to 75s for the service instead of failing in ~3s
- [x] Page keeps reconnecting in the background and connects automatically
- [x] Verified: auth service responds to credential checks again

## Phase 3 — Image-vs-Story Consistency ✅
- [x] Add an independent Media-tab flow to compare an uploaded image against a required incident/news description
- [x] Return cautious MATCH / MISMATCH / UNCERTAIN result, confidence, observations, and limitations
- [x] Save the structured comparison with the image and story in the signed-in user's history
- [x] Keep the image-authenticity analysis as a separate action; context match does not prove authenticity or event truth

## Phase 4 — Trained ML classifier (stretch, needs external model hosting)
- [ ] EfficientNet/ConvNeXt manipulation classifier trained on CASIA/Columbia-style datasets
- [ ] Host externally (e.g. Hugging Face Inference API), call from the edge function
- [ ] Evaluate precision/recall/F1/ROC-AUC for the project report

## Recent-news accuracy improvement
- [x] Ground news analysis in live Google Search results and show checked article links
- [x] Force uncertain, low-confidence results when recent claims lack two independent, fresh sources
- [x] Verify old knowledge cannot label a recent death report false
- [x] Separate explicit recent timing from untimed historical facts; keep two independent verified sources for both
- [x] Run a signed-in recent-news example in preview: Dharmendra death claim returned REAL with dated sources

# Project architecture rules

- Call Lovable AI Gateway only from server-side edge functions through `@lovable.dev/ai-gateway`; current-news results must abstain without independently corroborating source links because model knowledge can be stale.
- Store one structured image-versus-story comparison in the existing analysis record's nullable `context_match` JSONB field, and have its Edge Function validate the signed-in owner before writing; this preserves the existing per-user history access rules without duplicating records or broadening access.
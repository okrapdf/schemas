/**
 * Collection — shared schemas for collection-level operations.
 *
 * Two call shapes:
 *   query()   — map-reduce: fan-out prompt → N docs → N independent answers (NDJSON)
 *   stream()  — ai-sdk completions: collection-as-model → 1 synthesized answer (OpenAI SSE)
 */

import { z } from "zod";

// ── Collection ID ────────────────────────────────────────────────────────────

/** Collection identifier: `col-{hex}` */
export const collectionIdSchema = z.string().regex(
  /^col-[a-f0-9]{32}$/,
  "Collection ID must match col-{32 hex chars}",
);

export type CollectionId = z.infer<typeof collectionIdSchema>;

// ── Query request (map-reduce path) ─────────────────────────────────────────

export const collectionQueryRequestSchema = z.object({
  prompt: z.string().min(1).max(4000),
  /** Stream NDJSON events as results arrive. Default: true. */
  stream: z.boolean().default(true),
  /** JSON Schema for structured extraction per document. When present, each
   *  doc result includes a `data` field matching this schema. */
  schema: z.record(z.unknown()).optional(),
  /** Subset of document IDs to query. Omit to query all docs in collection. */
  doc_ids: z.string().array().optional(),
});

export type CollectionQueryRequest = z.infer<typeof collectionQueryRequestSchema>;

// ── Completions request (ai-sdk path) ───────────────────────────────────────
// Follows OpenAI /chat/completions wire format so it can be used as an
// AI SDK model provider without transformation.

export const collectionCompletionMessageSchema = z.object({
  role: z.enum(["system", "user", "assistant"]),
  content: z.string(),
});

export const collectionCompletionsRequestSchema = z.object({
  messages: collectionCompletionMessageSchema.array().min(1),
  /** Model to use for synthesis. */
  model: z.string().optional(),
  stream: z.boolean().default(false),
  /** Limit retrieval to these document IDs. */
  doc_ids: z.string().array().optional(),
  /** Max tokens in the synthesized response. */
  max_tokens: z.number().int().positive().optional(),
});

export type CollectionCompletionMessage = z.infer<typeof collectionCompletionMessageSchema>;
export type CollectionCompletionsRequest = z.infer<typeof collectionCompletionsRequestSchema>;

// ── Completions response (non-streaming) ────────────────────────────────────
// Mirrors OpenAI chat.completion shape.

export const collectionCompletionsResponseSchema = z.object({
  id: z.string(),
  object: z.literal("chat.completion"),
  created: z.number(),
  model: z.string(),
  choices: z.array(z.object({
    index: z.number(),
    message: z.object({
      role: z.literal("assistant"),
      content: z.string(),
    }),
    finish_reason: z.enum(["stop", "length"]),
  })),
  usage: z.object({
    prompt_tokens: z.number(),
    completion_tokens: z.number(),
    total_tokens: z.number(),
  }).optional(),
  /** Document IDs that contributed to the response. */
  sources: z.array(z.object({
    doc_id: z.string(),
    page: z.number().int().optional(),
    snippet: z.string().optional(),
  })).optional(),
});

export type CollectionCompletionsResponse = z.infer<typeof collectionCompletionsResponseSchema>;

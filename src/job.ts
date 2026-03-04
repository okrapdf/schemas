import { z } from "zod";

// -- Job Status --

export const jobStatusSchema = z.enum([
  "queued",
  "downloading",
  "extracting",
  "completed",
  "failed",
  "cancelled",
]);

export const pagePhaseStatusSchema = z.enum([
  "idle",
  "processing",
  "completed",
  "error",
]);

export const queueInfoSchema = z.object({
  position: z.number().nullable(),
  ahead: z.number(),
  executing: z.number(),
  pending_pages: z.number(),
});

export const ocrJobStatusSchema = z.object({
  job_id: z.string(),
  status: jobStatusSchema,
  inserted_at: z.string(),
  updated_at: z.string(),
  total_pages: z.number().optional(),
  pages_done: z.number().optional(),
  current_page: z.number().optional(),
  result_url: z.string().optional(),
  error: z.string().optional(),
  pdf_url: z.string().optional(),
  queue: queueInfoSchema.optional(),
  file_name: z.string().optional(),
  status_source: z.enum(["document_agent", "database"]).optional(),
});

export const ocrJobListItemSchema = z.object({
  id: z.string(),
  status: z.string(),
  file_name: z.string().nullable(),
  total_pages: z.number().nullable(),
  pages_completed: z.number().nullable(),
  inserted_at: z.string(),
  updated_at: z.string(),
  thumbnail_url: z.string().nullable(),
  is_public: z.boolean(),
});

export const ocrJobsListResponseSchema = z.object({
  jobs: ocrJobListItemSchema.array(),
});

// -- Pages --

export const pageMetadataSchema = z
  .object({
    has_tables: z.boolean().optional(),
    has_footnotes: z.boolean().optional(),
    has_incomplete_table: z.boolean().optional(),
    has_figures: z.boolean().optional(),
    table_count: z.number().optional(),
    word_count: z.number().optional(),
    is_sparse: z.boolean().optional(),
  })
  .passthrough(); // allow custom metadata keys

export const textBlockSchema = z.object({
  id: z.string().optional(),
  text: z.string(),
  bbox: z
    .object({
      x: z.number(),
      y: z.number(),
      width: z.number(),
      height: z.number(),
    })
    .optional(),
});

export const pageContentSchema = z.object({
  page: z.number(),
  content: z.string(),
  version: z.number().optional(),
  blocks: textBlockSchema.array().optional(),
  has_tables: z.boolean().optional(),
  metadata: pageMetadataSchema.optional(),
  dimension: z
    .object({
      width: z.number().nullable(),
      height: z.number().nullable(),
    })
    .nullable()
    .optional(),
});

export const pageInfoSchema = z.object({
  page: z.number(),
  status: pagePhaseStatusSchema,
  ocr_status: pagePhaseStatusSchema.optional(),
  ai_status: pagePhaseStatusSchema.optional(),
  url: z.string().optional(),
  has_tables: z.boolean().nullable().optional(),
  metadata: pageMetadataSchema.optional(),
  version: z.number().optional(),
  error: z.string().nullable().optional(),
});

export const pagesListResponseSchema = z.object({
  job_id: z.string(),
  pages: pageInfoSchema.array(),
});

// -- Inferred types --

export type JobStatus = z.infer<typeof jobStatusSchema>;
export type PagePhaseStatus = z.infer<typeof pagePhaseStatusSchema>;
export type QueueInfo = z.infer<typeof queueInfoSchema>;
export type OcrJobStatus = z.infer<typeof ocrJobStatusSchema>;
export type OcrJobListItem = z.infer<typeof ocrJobListItemSchema>;
export type OcrJobsListResponse = z.infer<typeof ocrJobsListResponseSchema>;
export type PageMetadata = z.infer<typeof pageMetadataSchema>;
export type TextBlock = z.infer<typeof textBlockSchema>;
export type PageContent = z.infer<typeof pageContentSchema>;
export type PageInfo = z.infer<typeof pageInfoSchema>;
export type PagesListResponse = z.infer<typeof pagesListResponseSchema>;

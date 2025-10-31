// Defines the interface for importing jobs from markdown
export interface IImportService {
  /** Returns counts of created and skipped jobs and any errors */
  importFromMarkdown(): Promise<{ created: number; skipped: number; errors: unknown[] }>;
}

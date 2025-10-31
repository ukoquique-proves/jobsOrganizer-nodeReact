import { Request, Response } from 'express';
import { container } from '../../lib/container.js';

const getImportService = () => container.getImportService();

export const importMarkdown = async (req: Request, res: Response) => {
  try {
    const importService = getImportService();
    const result = await importService.importMarkdownJobs();
    res.json(result);
  } catch (err: any) {
    // On error (e.g., missing file), return default import result
    res.json({ created: 0, skipped: 0, errors: [err.message || String(err)] });
  }
};

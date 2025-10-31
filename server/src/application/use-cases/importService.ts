import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { IJobRepository } from '../../domain/repositories/IJobRepository.js';
import { jobRepository } from '../../infrastructure/database/prisma/jobRepository.js';

export class ImportService {
  constructor(private jobRepository: IJobRepository) {}

  async importMarkdownJobs() {
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filename);
    const mdPath = path.resolve(__dirname, '../../../JOBS_SOURCE.md');
    const content = await fs.readFile(mdPath, 'utf-8');
    const blocks = content
      .split(/^---$/m)
      .map(b => b.trim())
      .filter(b => b.startsWith('##'));

    let created = 0;
    let skipped = 0;
    const errors: string[] = [];

    for (const block of blocks) {
      try {
        const lines = block
          .split(/\r?\n/)
          .map(l => l.trim())
          .filter(l => l);
        const titleMatch = lines[0].match(/^##\s*(.+)$/);

        if (!titleMatch) continue;
        const title = titleMatch[1].trim();

        let company = '';
        let location = '';
        let contactWebsite = '';
        let description = '';
        let type: string | undefined;
        let comments: string | undefined;

        for (const line of lines.slice(1)) {
          const boldMatch = line.match(/^- \*\*(.+?)\*\*:\s*(.+)$/);

          if (boldMatch) {
            const key = boldMatch[1];
            const value = boldMatch[2];

            switch (key) {
              case 'Company':
                company = value;
                break;
              case 'Location':
                location = value;
                break;
              case 'URL':
                contactWebsite = value;
                break;
              case 'Description':
                description = value;
                break;
              case 'Type':
                type = value;
                break;
              case 'Comments':
                comments = value;
                break;
            }
          }
        }

        const exists = await this.jobRepository.findByTitleAndCompany(title, company);

        if (exists) {
          skipped++;
        } else {
          const createData: any = {
            title,
            company,
            location,
            contactWebsite,
            description,
            type,
            status: 'NEW',
            priority: 'MEDIUM',
            ...(comments ? { comments } : {}),
          };

          await this.jobRepository.create(createData);
          created++;
        }
      } catch (e: any) {
        errors.push(e.message || String(e));
      }
    }

    return { created, skipped, errors };
  }
}

export const importService = new ImportService(jobRepository);

import { PrismaClient, type Job } from '@prisma/client';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { calculatePriority } from '../src/utils/priorityCalculator.js';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Parse JOBS_SOURCE.md to extract job entries
async function parseJobsSource(): Promise<Array<Partial<Job>>> {
  const mdPath = path.resolve(__dirname, '../../JOBS_SOURCE.md');
  const content = await fs.readFile(mdPath, 'utf-8');
  const blocks = content
    .split(/^---$/m)
    .map(b => b.trim())
    .filter(b => b.startsWith('##'));
  const jobs: Array<Partial<Job>> = [];

  for (const block of blocks) {
    const lines = block
      .split(/\r?\n/)
      .map(l => l.trim())
      .filter(l => l);
    const titleMatch = lines[0].match(/^##\s*(.+)$/);

    if (!titleMatch) continue;
    const title = titleMatch[1].trim();
    const job: any = {
      title,
      technologies: [],
      requirements: [],
      benefits: [],
      status: 'NEW',

      dateAdded: new Date().toISOString(),
    };

    for (const line of lines.slice(1)) {
      let key: string, value: string;
      const boldMatch = line.match(/^- \*\*(.+?)\*\*:\s*(.+)$/);
      const bulletMatch = line.match(/^•\s*(.+?):\s*(.+)$/);

      if (boldMatch) {
        key = boldMatch[1];
        value = boldMatch[2];
      } else if (bulletMatch) {
        key = bulletMatch[1];
        value = bulletMatch[2];
      } else {
        continue;
      }
      switch (key) {
        case 'Company':
          job.company = value;
          break;
        case 'Location':
          job.location = value;
          break;
        case 'URL':
          if (/^https?:\/\//i.test(value)) {
            job.contactWebsite = value;
          } else {
            job.comments = job.comments ? `${job.comments}\n${value}` : value;
          }
          break;
        case 'Description':
          job.description = value;
          break;
        case 'Type':
          job.type = value as any;
          break;
        case 'Comments':
          job.comments = value;
          break;
      }
    }
    job.priority = calculatePriority(job);
    jobs.push(job);
  }

  return jobs;
}

const prisma = new PrismaClient();

async function main() {
  // Remove mock Example Software Engineer job
  await prisma.job.deleteMany({
    where: { title: 'Example Software Engineer', company: 'Example Inc.' },
  });
  const jsonPath = path.join(__dirname, '../data/seeds/jobs.json');
  const jsonJobs = JSON.parse(await fs.readFile(jsonPath, 'utf-8')) as Array<Partial<Job>>;
  const sourceJobs = await parseJobsSource();
  const jobs = [...jsonJobs, ...sourceJobs];

  for (const job of jobs.filter(
    j => !(j.title === 'Example Software Engineer' && j.company === 'Example Inc.')
  )) {
    await prisma.job.upsert({
      where: { title_company: { title: job.title!, company: job.company! } },
      update: job,
      create: job as any,
    });
    console.log(`Upserted job: ${job.title} at ${job.company}`);
  }
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

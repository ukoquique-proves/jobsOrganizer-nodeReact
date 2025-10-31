import app from './index.ts';
import { promises as fs } from 'fs';
import path from 'path';
import { AddressInfo } from 'net';
import { fileURLToPath } from 'url';
import { PORT } from './lib/config.ts';
import logger from './lib/logger.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const server = app.listen(PORT);

server.on('listening', async () => {
  const { port } = server.address() as AddressInfo;

  logger.info(`Server running on port ${port}`);
  logger.info(`Environment: ${process.env.NODE_ENV || 'development'}`);

  try {
    const tmpDir = path.resolve(__dirname, '..', '.tmp');

    await fs.mkdir(tmpDir, { recursive: true });
    await fs.writeFile(path.join(tmpDir, '.port'), port.toString());
    logger.info(`Port ${port} written to ${path.join(tmpDir, '.port')}`);
  } catch (err) {
    logger.error('Failed to write port file:', err);
    process.exit(1);
  }
});

server.on('error', (err: NodeJS.ErrnoException) => {
  if (err.code === 'EADDRINUSE') {
    logger.warn(`Port ${PORT} in use, retrying on random free port...`);
    server.listen(0);
  } else {
    logger.error(err);
    process.exit(1);
  }
});

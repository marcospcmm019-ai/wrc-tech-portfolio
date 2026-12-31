import { copyFile, mkdir, rm } from 'node:fs/promises';

const outputDirectory = 'dist';
const publicFiles = ['index.html', 'privacidade.html', 'robots.txt', 'sitemap.xml'];

await rm(outputDirectory, { recursive: true, force: true });
await mkdir(outputDirectory, { recursive: true });
await Promise.all(publicFiles.map((file) => copyFile(file, `${outputDirectory}/${file}`)));

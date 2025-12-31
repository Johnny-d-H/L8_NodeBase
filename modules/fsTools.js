import fs from 'fs';
import path from 'path';

// Вспомогательные функции
function resolve(p) {
  return path.isAbsolute(p) ? p : path.join(process.cwd(), p);
}

function isService(name) {
  const service = [
    'node_modules', '.git', '.gitignore',
    '.env', '.env.development', '.env.production', '.env.domain'
  ];
  return service.includes(name);
}

export const writeFileSync = (filePath, content) =>
  fs.writeFileSync(resolve(filePath), content, 'utf-8');

export const readFileSync = (filePath) =>
  fs.readFileSync(resolve(filePath), 'utf-8');

export const overwriteFileSync = (filePath, content) =>
  fs.writeFileSync(resolve(filePath), content, 'utf-8');

export const clearFileSync = (filePath) =>
  fs.writeFileSync(resolve(filePath), '', 'utf-8');

export const copyFileSync = (src, dest) =>
  fs.copyFileSync(resolve(src), resolve(dest));

export const makeDirSync = (dirPath) =>
  fs.mkdirSync(resolve(dirPath), { recursive: true });

export const removeDirSync = (dirPath) =>
  fs.rmSync(resolve(dirPath), { recursive: true, force: true });

export const deleteFileSync = (filePath) =>
  fs.rmSync(resolve(filePath), { force: true });

export const cleanTextSync = (filePath) => {
  const text = readFileSync(filePath);
  const cleaned = text.replace(/\d+/g, '').toLowerCase();
  writeFileSync(filePath, cleaned);
  return cleaned;
};

export const listProjectFilesSync = (baseDir = process.cwd()) => {
  const result = [];
  function walk(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const e of entries) {
      if (isService(e.name)) continue;
      const full = path.join(dir, e.name);
      if (e.isDirectory()) walk(full);
      else result.push(full);
    }
  }
  walk(resolve(baseDir));
  return result;
};

export const purgeProjectSync = (baseDir = process.cwd()) => {
  const entries = fs.readdirSync(baseDir, { withFileTypes: true });
  for (const e of entries) {
    if (isService(e.name)) continue;
    const full = path.join(baseDir, e.name);
    fs.rmSync(full, { recursive: true, force: true });
  }
};


export const writeFile = (filePath, content) =>
  fs.promises.writeFile(resolve(filePath), content, 'utf-8');

export const readFile = (filePath) =>
  fs.promises.readFile(resolve(filePath), 'utf-8');

export const overwriteFile = (filePath, content) =>
  fs.promises.writeFile(resolve(filePath), content, 'utf-8');

export const clearFile = (filePath) =>
  fs.promises.writeFile(resolve(filePath), '', 'utf-8');

export const copyFile = (src, dest) =>
  fs.promises.copyFile(resolve(src), resolve(dest));

export const makeDir = (dirPath) =>
  fs.promises.mkdir(resolve(dirPath), { recursive: true });

export const removeDir = (dirPath) =>
  fs.promises.rm(resolve(dirPath), { recursive: true, force: true });

export const deleteFile = (filePath) =>
  fs.promises.rm(resolve(filePath), { force: true });

export const cleanText = async (filePath) => {
  const text = await readFile(filePath);
  const cleaned = text.replace(/\d+/g, '').toLowerCase();
  await writeFile(filePath, cleaned);
  return cleaned;
};

export const listProjectFiles = async (baseDir = process.cwd()) => {
  const result = [];
  async function walk(dir) {
    const entries = await fs.promises.readdir(dir, { withFileTypes: true });
    for (const e of entries) {
      if (isService(e.name)) continue;
      const full = path.join(dir, e.name);
      if (e.isDirectory()) await walk(full);
      else result.push(full);
    }
  }
  await walk(resolve(baseDir));
  return result;
};

export const purgeProject = async (baseDir = process.cwd()) => {
  const entries = await fs.promises.readdir(baseDir, { withFileTypes: true });
  for (const e of entries) {
    if (isService(e.name)) continue;
    const full = path.join(baseDir, e.name);
    await fs.promises.rm(full, { recursive: true, force: true });
  }
};

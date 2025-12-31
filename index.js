import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { guardedOSInfo, hasMoreThan4GBFree } from './os/index.js';
import { makeDirSync, writeFileSync, readFileSync, cleanTextSync } from './modules/fsTools.js';
import bcrypt from 'bcrypt';


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const dotenvFile = process.env.DOTENV_FILE || '.env';
dotenv.config({ path: path.join(__dirname, dotenvFile) });

console.log('--- User info from .env ---');
console.log('Имя:', process.env.NAME);
console.log('Фамилия:', process.env.SURNAME);
console.log('Группа:', process.env.GROUP);
console.log('Номер:', process.env.INDEX);
console.log('Режим:', process.env.MODE);
console.log('Текущий режим приложения:', process.env.MODE || 'development');
hasMoreThan4GBFree();
guardedOSInfo(process.env.MODE);
makeDirSync('tmp');
writeFileSync('tmp/test.txt', 'Hello123 WORLD');
console.log('До очистки:', readFileSync('tmp/test.txt'));
console.log('После очистки:', cleanTextSync('tmp/test.txt'));

async function hashPasswords() {
  const passwords = Array.from({ length: 13 }, (_, i) => `pass_${i + 1}_${Date.now()}`);
  const rounds = 10; 

  console.log('--- Hashing 13 passwords in parallel ---');
  const start = Date.now();

  const tasks = passwords.map(async (p, idx) => {
    const t0 = Date.now();
    const hash = await bcrypt.hash(p, rounds);
    const t1 = Date.now();
    console.log(`Пароль #${idx + 1} зашифрован за ${t1 - t0} ms`);
    return { password: p, hash, ms: t1 - t0 };
  });

  const results = await Promise.all(tasks);
  const total = Date.now() - start;
  console.log(`Итого (параллельно): ${total} ms`);
  console.log('Вывод: времена различаются из-за распределения задач планировщиком ОС и конкуренции за ресурсы CPU. Bcrypt использует вычислительно затратные раунды, поэтому параллельное выполнение не даёт одинаковых длительностей.');
  return results;
}


await hashPasswords();

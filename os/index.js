import os from 'os';


export function printOSInfo() {
  const info = {
    platform: os.platform(),              
    freeMemGB: (os.freemem() / (1024 ** 3)).toFixed(2), 
    homeDir: os.homedir(),               
    hostname: os.hostname(),              
    networkInterfaces: os.networkInterfaces()
  };
  console.log('--- OS info ---');
  console.log(info);
  return info;
}

export function hasMoreThan4GBFree() {
  const freeMemGB = os.freemem() / (1024 ** 3);
  const ok = freeMemGB > 4;
  console.log(`Свободной памяти: ${freeMemGB.toFixed(2)} GB → > 4 GB? ${ok}`);
  return ok;
}

export function guardedOSInfo(mode) {
  if (mode !== 'admin') {
    console.log('Доступ запрещён: требуется MODE=admin');
    return null;
  }
  return printOSInfo();
}

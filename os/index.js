const os = require('os');

function getOSInfo() {
  const osInfo = {
    Платформа: os.platform(),
    'Свободная память': `${(os.freemem() / 1024 / 1024 / 1024).toFixed(2)} GB`,
    'Главная директория': os.homedir(),
    'Имя компьютера': os.hostname()
  };

  console.log('=== Информация об ОС ===');

  for (const key in osInfo) {
    console.log(`${key}: ${osInfo[key]}`);
  }

  console.log('Сетевые интерфейсы:');
  const networkInterfaces = os.networkInterfaces();
  Object.keys(networkInterfaces).forEach(name => {
    console.log(`  ${name}:`);
    networkInterfaces[name].forEach(iface => {
      console.log(`    ${iface.family}: ${iface.address}`);
    });
  });

  console.log('========================\n');
}

function checkFreeMemory() {
  const freeMemoryGB = os.freemem() / 1024 / 1024 / 1024;
  const result = freeMemoryGB > 4;
  console.log(`Свободная память: ${freeMemoryGB.toFixed(2)} GB`);
  console.log(`> 4 ГБ: ${result ? 'Да' : 'Нет'}\n`);
  return result;
}

function displayOSInfoWithAccessControl() {
  const mode = process.env.MODE;
  if (mode === 'admin') {
    console.log('Доступ разрешён (режим: admin)\n');
    getOSInfo();
  } else {
    console.log(`Доступ запрещён. Текущий режим: ${mode}. Требуется admin.\n`);
  }
}

module.exports = {
  getOSInfo,
  checkFreeMemory,
  displayOSInfoWithAccessControl
};

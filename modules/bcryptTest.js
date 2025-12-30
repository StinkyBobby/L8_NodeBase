const bcrypt = require('bcryptjs');

async function hashMultiplePasswords() {
  const passwords = Array.from({ length: 13 }, (_, i) => `password${i + 1}`);
  const saltRounds = 10;

  const startTime = Date.now();

  const hashPromises = passwords.map(async (password, index) => {
    const start = Date.now();
    const hash = await bcrypt.hash(password, saltRounds);
    const time = Date.now() - start;
    console.log(`Пароль ${index + 1}: ${password}`);
    console.log(`Хеш: ${hash}`);
    console.log(`Время: ${time} мс\n`);
    return { password, hash, time };
  });

  const results = await Promise.all(hashPromises);
  const totalTime = Date.now() - startTime;

  console.log(`Общее время: ${totalTime} мс`);
  console.log(`Среднее время: ${(totalTime / 13).toFixed(2)} мс\n`);

  return results;
}

module.exports = { hashMultiplePasswords };

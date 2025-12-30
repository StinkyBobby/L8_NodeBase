const loadData = require('./modules/dataLoader');
const sortStringIgnoreSpaces = require('./modules/sortString');
const fsModule = require('./modules/fsModule');

async function main() {
  console.log('=== Использование модулей ===\n');
  console.log('1. Загрузка пользователей...');
  const result = await loadData('https://jsonplaceholder.typicode.com/users');
  if (result.error) {
    console.error('Ошибка:', result.error);
    return;
  }

  console.log('2. Сортировка по именам...');
  const sortedUsers = result.data.sort((a, b) => {
    const nameA = sortStringIgnoreSpaces(a.name);
    const nameB = sortStringIgnoreSpaces(b.name);
    return nameA.localeCompare(nameB);
  });

  console.log('3. Создание структуры...');
  await fsModule.createDir('users');

  const names = sortedUsers.map(u => u.name).join('\n');
  const emails = sortedUsers.map(u => u.email).join('\n');

  await fsModule.writeFile('users/names.txt', names);
  await fsModule.writeFile('users/emails.txt', emails);

  console.log('Файлы созданы: users/names.txt, users/emails.txt');
}

main().catch(console.error);

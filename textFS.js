const fsModule = require('./filesystem/fileOperations');

console.log('=== Тест файловых операций ===\n');

console.log('1. Создание папки testDir...');
fsModule.createDirSync('testDir');

console.log('\n2. Запись в файл testDir/test.txt...');
fsModule.writeFileSync('testDir/test.txt', 'Test content 456 XYZ');

console.log('\n3. Чтение из файла testDir/test.txt...');
const content = fsModule.readFileSync('testDir/test.txt');
console.log('Содержимое:', content);

console.log('\n4. Изменение информации в файле...');
fsModule.updateFileSync('testDir/test.txt', 'Updated content 789');

console.log('\n5. Очистка содержимого файла...');
fsModule.clearFileSync('testDir/test.txt');

console.log('\n6. Удаление шума из testFiles/test.txt...');
fsModule.removeNoiseSync('testFiles/test.txt');
const cleaned = fsModule.readFileSync('testFiles/test.txt');
console.log('После удаления шума:', cleaned);

console.log('\n7. Копирование testFiles/test.txt в testDir/copy.txt...');
fsModule.copyFileSync('testFiles/test.txt', 'testDir/copy.txt');

console.log('\n8. Создание папки testDir/subdir...');
fsModule.createDirSync('testDir/subdir');

console.log('\n9. Удаление папки testDir/subdir...');
fsModule.removeDirSync('testDir/subdir');

console.log('\n10. Все файлы проекта (без node_modules и .git):');
const allFiles = fsModule.getAllFilesSync();
allFiles.forEach(file => console.log('  -', file));

console.log('\n=== Тест завершён ===');

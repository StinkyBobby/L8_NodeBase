require('dotenv').config();

const studentInfo = {
  Имя: process.env.FIRST_NAME,
  Фамилия: process.env.LAST_NAME,
  'Номер группы': process.env.GROUP_NUMBER,
  'Номер по списку': process.env.STUDENT_NUMBER,
  'Режим работы': process.env.MODE
};

console.log('=== Информация о студенте ===');
for (const key in studentInfo) {
  console.log(`${key}: ${studentInfo[key]}`);
}
console.log('=============================\n');

const osModule = require('./os/index');
osModule.getOSInfo();

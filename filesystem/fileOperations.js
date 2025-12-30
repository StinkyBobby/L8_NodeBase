const fs = require('fs');
const path = require('path');

function writeFileSync(filePath, content) {
  try {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`[SYNC] Файл записан: ${filePath}`);
  } catch (error) {
    console.error(`[SYNC] Ошибка записи файла: ${error.message}`);
  }
}

function readFileSync(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    console.log(`[SYNC] Файл прочитан: ${filePath}`);
    return content;
  } catch (error) {
    console.error(`[SYNC] Ошибка чтения файла: ${error.message}`);
    return null;
  }
}

function updateFileSync(filePath, newContent) {
  try {
    fs.writeFileSync(filePath, newContent, 'utf8');
    console.log(`[SYNC] Файл обновлен: ${filePath}`);
  } catch (error) {
    console.error(`[SYNC] Ошибка обновления файла: ${error.message}`);
  }
}

function clearFileSync(filePath) {
  try {
    fs.writeFileSync(filePath, '', 'utf8');
    console.log(`[SYNC] Содержимое файла удалено: ${filePath}`);
  } catch (error) {
    console.error(`[SYNC] Ошибка очистки файла: ${error.message}`);
  }
}

function removeNoiseSync(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    content = content.replace(/\d/g, '').toLowerCase();
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`[SYNC] Шум удален из файла: ${filePath}`);
  } catch (error) {
    console.error(`[SYNC] Ошибка удаления шума: ${error.message}`);
  }
}

function copyFileSync(sourcePath, destPath) {
  try {
    fs.copyFileSync(sourcePath, destPath);
    console.log(`[SYNC] Файл скопирован: ${sourcePath} -> ${destPath}`);
  } catch (error) {
    console.error(`[SYNC] Ошибка копирования файла: ${error.message}`);
  }
}

function createDirSync(dirPath) {
  try {
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
      console.log(`[SYNC] Папка создана: ${dirPath}`);
    } else {
      console.log(`[SYNC] Папка уже существует: ${dirPath}`);
    }
  } catch (error) {
    console.error(`[SYNC] Ошибка создания папки: ${error.message}`);
  }
}

function removeDirSync(dirPath) {
  try {
    if (fs.existsSync(dirPath)) {
      fs.rmSync(dirPath, { recursive: true, force: true });
      console.log(`[SYNC] Папка удалена: ${dirPath}`);
    }
  } catch (error) {
    console.error(`[SYNC] Ошибка удаления папки: ${error.message}`);
  }
}

function getAllFilesSync(dirPath = '.', filesList = []) {
  const serviceFiles = ['node_modules', '.git', '.env', 'package-lock.json'];
  
  try {
    const items = fs.readdirSync(dirPath);
    
    items.forEach(item => {
      if (serviceFiles.some(sf => item.includes(sf))) return;
      
      const fullPath = path.join(dirPath, item);
      const stat = fs.statSync(fullPath);
      
      if (stat.isDirectory()) {
        getAllFilesSync(fullPath, filesList);
      } else {
        filesList.push(fullPath);
      }
    });
  } catch (error) {
    console.error(`[SYNC] Ошибка чтения директории: ${error.message}`);
  }
  
  return filesList;
}

function cleanProjectSync(dirPath = '.') {
  const serviceItems = ['node_modules', '.git', '.env', 'package.json', 'package-lock.json'];
  
  try {
    const items = fs.readdirSync(dirPath);
    
    items.forEach(item => {
      if (serviceItems.includes(item)) return;
      
      const fullPath = path.join(dirPath, item);
      const stat = fs.statSync(fullPath);
      
      if (stat.isDirectory()) {
        fs.rmSync(fullPath, { recursive: true, force: true });
        console.log(`[SYNC] Папка удалена: ${fullPath}`);
      } else if (!item.startsWith('.env')) {
        fs.unlinkSync(fullPath);
        console.log(`[SYNC] Файл удален: ${fullPath}`);
      }
    });
  } catch (error) {
    console.error(`[SYNC] Ошибка очистки проекта: ${error.message}`);
  }
}

// асинхронные функции
async function writeFileAsync(filePath, content) {
  try {
    await fs.promises.writeFile(filePath, content, 'utf8');
    console.log(`[ASYNC] Файл записан: ${filePath}`);
  } catch (error) {
    console.error(`[ASYNC] Ошибка записи файла: ${error.message}`);
  }
}

async function readFileAsync(filePath) {
  try {
    const content = await fs.promises.readFile(filePath, 'utf8');
    console.log(`[ASYNC] Файл прочитан: ${filePath}`);
    return content;
  } catch (error) {
    console.error(`[ASYNC] Ошибка чтения файла: ${error.message}`);
    return null;
  }
}

async function updateFileAsync(filePath, newContent) {
  try {
    await fs.promises.writeFile(filePath, newContent, 'utf8');
    console.log(`[ASYNC] Файл обновлен: ${filePath}`);
  } catch (error) {
    console.error(`[ASYNC] Ошибка обновления файла: ${error.message}`);
  }
}

async function clearFileAsync(filePath) {
  try {
    await fs.promises.writeFile(filePath, '', 'utf8');
    console.log(`[ASYNC] Содержимое файла удалено: ${filePath}`);
  } catch (error) {
    console.error(`[ASYNC] Ошибка очистки файла: ${error.message}`);
  }
}

async function removeNoiseAsync(filePath) {
  try {
    let content = await fs.promises.readFile(filePath, 'utf8');
    content = content.replace(/\d/g, '').toLowerCase();
    await fs.promises.writeFile(filePath, content, 'utf8');
    console.log(`[ASYNC] Шум удален из файла: ${filePath}`);
  } catch (error) {
    console.error(`[ASYNC] Ошибка удаления шума: ${error.message}`);
  }
}

async function copyFileAsync(sourcePath, destPath) {
  try {
    await fs.promises.copyFile(sourcePath, destPath);
    console.log(`[ASYNC] Файл скопирован: ${sourcePath} -> ${destPath}`);
  } catch (error) {
    console.error(`[ASYNC] Ошибка копирования файла: ${error.message}`);
  }
}

async function createDirAsync(dirPath) {
  try {
    await fs.promises.mkdir(dirPath, { recursive: true });
    console.log(`[ASYNC] Папка создана: ${dirPath}`);
  } catch (error) {
    if (error.code !== 'EEXIST') {
      console.error(`[ASYNC] Ошибка создания папки: ${error.message}`);
    }
  }
}

async function removeDirAsync(dirPath) {
  try {
    await fs.promises.rm(dirPath, { recursive: true, force: true });
    console.log(`[ASYNC] Папка удалена: ${dirPath}`);
  } catch (error) {
    console.error(`[ASYNC] Ошибка удаления папки: ${error.message}`);
  }
}

async function getAllFilesAsync(dirPath = '.', filesList = []) {
  const serviceFiles = ['node_modules', '.git', '.env', 'package-lock.json'];
  
  try {
    const items = await fs.promises.readdir(dirPath);
    
    for (const item of items) {
      if (serviceFiles.some(sf => item.includes(sf))) continue;
      
      const fullPath = path.join(dirPath, item);
      const stat = await fs.promises.stat(fullPath);
      
      if (stat.isDirectory()) {
        await getAllFilesAsync(fullPath, filesList);
      } else {
        filesList.push(fullPath);
      }
    }
  } catch (error) {
    console.error(`[ASYNC] Ошибка чтения директории: ${error.message}`);
  }
  
  return filesList;
}

async function cleanProjectAsync(dirPath = '.') {
  const serviceItems = ['node_modules', '.git', '.env', 'package.json', 'package-lock.json'];
  
  try {
    const items = await fs.promises.readdir(dirPath);
    
    for (const item of items) {
      if (serviceItems.includes(item)) continue;
      
      const fullPath = path.join(dirPath, item);
      const stat = await fs.promises.stat(fullPath);
      
      if (stat.isDirectory()) {
        await fs.promises.rm(fullPath, { recursive: true, force: true });
        console.log(`[ASYNC] Папка удалена: ${fullPath}`);
      } else if (!item.startsWith('.env')) {
        await fs.promises.unlink(fullPath);
        console.log(`[ASYNC] Файл удален: ${fullPath}`);
      }
    }
  } catch (error) {
    console.error(`[ASYNC] Ошибка очистки проекта: ${error.message}`);
  }
}

module.exports = {
  writeFileSync,
  readFileSync,
  updateFileSync,
  clearFileSync,
  removeNoiseSync,
  copyFileSync,
  createDirSync,
  removeDirSync,
  getAllFilesSync,
  cleanProjectSync,
  writeFileAsync,
  readFileAsync,
  updateFileAsync,
  clearFileAsync,
  removeNoiseAsync,
  copyFileAsync,
  createDirAsync,
  removeDirAsync,
  getAllFilesAsync,
  cleanProjectAsync
};


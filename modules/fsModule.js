const fs = require('fs');
const path = require('path');

const fsModule = {
  async writeFile(filePath, content) {
    await fs.promises.writeFile(filePath, content, 'utf8');
  },
  async readFile(filePath) {
    return await fs.promises.readFile(filePath, 'utf8');
  },
  async createDir(dirPath) {
    await fs.promises.mkdir(dirPath, { recursive: true });
  },
  async removeDir(dirPath) {
    await fs.promises.rm(dirPath, { recursive: true, force: true });
  },
  async getAllFiles(dirPath = '.', filesList = []) {
    const serviceFiles = ['node_modules', '.git', '.env', 'package-lock.json'];
    const items = await fs.promises.readdir(dirPath);

    for (const item of items) {
      if (serviceFiles.some(sf => item.includes(sf))) continue;

      const fullPath = path.join(dirPath, item);
      const stat = await fs.promises.stat(fullPath);

      if (stat.isDirectory()) {
        await this.getAllFiles(fullPath, filesList);
      } else {
        filesList.push(fullPath);
      }
    }

    return filesList;
  }
};

module.exports = fsModule;

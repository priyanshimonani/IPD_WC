const fs = require('fs');
const path = require('path');

const ROOT_DIRS = ['app', 'components', 'store', 'theme', 'constants', 'data', 'utils', 'services', 'hooks'];

function getAllFiles(dirPath, arrayOfFiles = []) {
  if (!fs.existsSync(dirPath)) return arrayOfFiles;
  const files = fs.readdirSync(dirPath);

  files.forEach((file) => {
    const fullPath = path.join(dirPath, file);
    if (fs.statSync(fullPath).isDirectory()) {
      if (file !== 'node_modules' && file !== '.git' && file !== '.expo') {
        getAllFiles(fullPath, arrayOfFiles);
      }
    } else if (fullPath.endsWith('.js') || fullPath.endsWith('.jsx')) {
      arrayOfFiles.push(fullPath);
    }
  });

  return arrayOfFiles;
}

const allFiles = [];
ROOT_DIRS.forEach((dir) => {
  getAllFiles(path.join(__dirname, dir), allFiles);
});

let totalReplacements = 0;
let filesModified = 0;

allFiles.forEach((filePath) => {
  let content = fs.readFileSync(filePath, 'utf8');
  const original = content;

  // 1. Replace any relative import/export that navigates up to one of our ROOT_DIRS
  // e.g. from '../../theme' -> from '@/theme'
  // e.g. from '../../../components/ui' -> from '@/components/ui'
  // e.g. from '../../store/authStore' -> from '@/store/authStore'
  content = content.replace(
    /from\s+['"](\.\.\/)+(theme|components|store|constants|data|utils|services|hooks|app)([\/a-zA-Z0-9_-]*)['"]/g,
    (match, p1, p2, p3) => {
      totalReplacements++;
      return `from '@/${p2}${p3}'`;
    }
  );

  // 2. Handle special case: in components/ui/PasswordInput/index.jsx: import Input from '../Input' -> import Input from '@/components/ui/Input'
  content = content.replace(
    /from\s+['"]\.\.\/Input['"]/g,
    () => {
      totalReplacements++;
      return `from '@/components/ui/Input'`;
    }
  );

  if (content !== original) {
    fs.writeFileSync(filePath, content, 'utf8');
    filesModified++;
    console.log(`Updated: ${path.relative(__dirname, filePath)}`);
  }
});

console.log(`\nSuccess! Modified ${filesModified} files with ${totalReplacements} replacements.`);




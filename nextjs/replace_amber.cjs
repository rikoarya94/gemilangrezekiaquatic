const fs = require('fs');
const path = require('path');

const dirs = [
  './app',
  './components'
];

function walk(dir) {
  let results = [];
  if (!fs.existsSync(dir)) return results;
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(file));
    } else if (file.endsWith('.tsx') || file.endsWith('.ts')) {
      results.push(file);
    }
  });
  return results;
}

const files = dirs.flatMap(walk);

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let original = content;

  // Replace text-amber-xxx/xx with text-primary/xx
  content = content.replace(/text-amber-\d{3}(\/\d+)?/g, (match, opacity) => {
    return 'text-primary' + (opacity || '');
  });

  // Replace border-amber-xxx/xx with border-primary/xx
  content = content.replace(/border-amber-\d{3}(\/\d+)?/g, (match, opacity) => {
    return 'border-primary' + (opacity || '');
  });

  // Replace bg-amber-xxx/xx with bg-primary/xx
  content = content.replace(/bg-amber-\d{3}(\/\d+)?/g, (match, opacity) => {
    return 'bg-primary' + (opacity || '');
  });

  // Replace ring-amber-xxx/xx with ring-primary/xx
  content = content.replace(/ring-amber-\d{3}(\/\d+)?/g, (match, opacity) => {
    return 'ring-primary' + (opacity || '');
  });
  
  // Replace from-amber-xxx/xx with from-primary/xx
  content = content.replace(/from-amber-\d{3}(\/\d+)?/g, (match, opacity) => {
    return 'from-primary' + (opacity || '');
  });
  
  // Replace via-amber-xxx/xx with via-primary/xx
  content = content.replace(/via-amber-\d{3}(\/\d+)?/g, (match, opacity) => {
    return 'via-primary' + (opacity || '');
  });

  if (content !== original) {
    fs.writeFileSync(file, content, 'utf8');
    console.log('Updated:', file);
  }
});

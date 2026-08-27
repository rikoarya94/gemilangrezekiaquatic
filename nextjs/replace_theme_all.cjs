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
  // skip emails folder if it was in there, wait, emails are not in app or components
  let content = fs.readFileSync(file, 'utf8');
  let original = content;

  // Backgrounds
  content = content.replace(/bg-black\b/g, 'bg-background transition-colors duration-500');
  content = content.replace(/bg-black\/(\d+)/g, 'bg-background/$1');
  content = content.replace(/bg-neutral-950\b/g, 'bg-background transition-colors duration-500');
  content = content.replace(/bg-zinc-950\b/g, 'bg-background transition-colors duration-500');
  content = content.replace(/bg-zinc-950\/(\d+)/g, 'bg-background/$1');
  
  // Text
  content = content.replace(/text-white\b/g, 'text-foreground transition-colors duration-500');
  content = content.replace(/text-white\/(\d+)/g, 'text-foreground/$1');
  content = content.replace(/text-zinc-100\b/g, 'text-foreground transition-colors duration-500');
  
  // Borders
  content = content.replace(/border-white\/(\d+)/g, 'border-border');
  content = content.replace(/border-zinc-900\b/g, 'border-border');
  content = content.replace(/border-zinc-800\b/g, 'border-border');
  content = content.replace(/border-white\b/g, 'border-border');

  // Fix up specific text-white elements that are meant to be light muted text
  content = content.replace(/text-foreground\/[567]0/g, 'text-muted-foreground');
  content = content.replace(/text-foreground\/[34]0/g, 'text-muted-foreground/70');

  // Clean up double transition-colors duration-500
  content = content.replace(/(transition-colors duration-500)+/g, 'transition-colors duration-500');
  content = content.replace(/transition-colors duration-500\s+transition-colors duration-500/g, 'transition-colors duration-500');
  content = content.replace(/bg-background transition-colors duration-500 text-foreground transition-colors duration-500/g, 'bg-background text-foreground transition-colors duration-500');

  if (content !== original) {
    fs.writeFileSync(file, content, 'utf8');
    console.log('Updated:', file);
  }
});

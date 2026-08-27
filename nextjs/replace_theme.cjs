const fs = require('fs');
const path = require('path');

const dirs = [
  './app/(customer)',
  './components/customer',
  './components/ui'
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

  // Backgrounds
  content = content.replace(/bg-black\b/g, 'bg-background');
  content = content.replace(/bg-black\/(\d+)/g, 'bg-background/$1');
  content = content.replace(/bg-neutral-950\b/g, 'bg-background');
  content = content.replace(/bg-zinc-950\b/g, 'bg-background');
  content = content.replace(/bg-zinc-950\/(\d+)/g, 'bg-background/$1');
  
  // Text
  content = content.replace(/text-white\b/g, 'text-foreground');
  content = content.replace(/text-white\/(\d+)/g, 'text-foreground/$1');
  content = content.replace(/text-zinc-100\b/g, 'text-foreground');
  
  // Borders
  content = content.replace(/border-white\/(\d+)/g, 'border-border');
  content = content.replace(/border-zinc-900\b/g, 'border-border');
  content = content.replace(/border-zinc-800\b/g, 'border-border');
  content = content.replace(/border-white\b/g, 'border-border');

  // Specific to prose
  content = content.replace(/prose-invert\b/g, 'dark:prose-invert');

  // Fix up specific text-white elements that are meant to be light muted text
  content = content.replace(/text-foreground\/[567]0/g, 'text-muted-foreground');
  content = content.replace(/text-foreground\/[34]0/g, 'text-muted-foreground/70');

  // Remove next-themes isLight logic if easy (we did it manually for Hero)

  if (content !== original) {
    fs.writeFileSync(file, content, 'utf8');
    console.log('Updated:', file);
  }
});

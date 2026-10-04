const fs = require('fs');
let content = fs.readFileSync('src/data/projects.ts', 'utf8');

const desiredIds = ['whatsapp-scheduler', 'curl-diary', 'civic-voice', 'medislot', 'nexus-admin', 'my-vetry-tamil-nadu'];

const matches = [];
let currentIndex = content.indexOf('export const projects: Project[] = [');
let start = content.indexOf('  {', currentIndex);
while (start !== -1 && start < content.lastIndexOf('];')) {
  let end = content.indexOf('  },', start);
  if (end === -1) {
    end = content.indexOf('  }', start);
  }
  if (end !== -1) {
    const chunk = content.slice(start, end + 4);
    matches.push(chunk);
    start = content.indexOf('  {', end);
  } else {
    break;
  }
}

if (matches.length === 6) {
  const dict = {};
  matches.forEach(m => {
    const idMatch = m.match(/id:\s*\"([^\"]+)\"/);
    if (idMatch) dict[idMatch[1]] = m;
  });

  const newArrayStr = desiredIds.map(id => dict[id]).join('\n');
  const before = content.slice(0, content.indexOf('export const projects: Project[] = [') + 'export const projects: Project[] = [\n'.length);
  const after = content.slice(content.lastIndexOf('];'));
  
  fs.writeFileSync('src/data/projects.ts', before + newArrayStr + '\n' + after);
  console.log('Reordered projects.ts');
} else {
  console.log('Could not parse correctly, matches found:', matches.length);
}

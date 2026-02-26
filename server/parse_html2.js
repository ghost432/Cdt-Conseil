import fs from 'fs';

const html = fs.readFileSync('/tmp/belgique.html', 'utf8');

const hRegex = /<h[1-6][^>]*>(.*?)<\/h[1-6]>/g;
const pRegex = /<p[^>]*>(.*?)<\/p>/g;

let match;
console.log("--- HEADERS ---");
while ((match = hRegex.exec(html)) !== null) {
    const text = match[1].replace(/<[^>]*>?/gm, ' ').replace(/\s+/g, ' ').trim();
    if (text) console.log(text);
}

console.log("\n--- PARAGRAPHS ---");
while ((match = pRegex.exec(html)) !== null) {
    const text = match[1].replace(/<[^>]*>?/gm, ' ').replace(/\s+/g, ' ').trim();
    if (text) console.log(text);
}

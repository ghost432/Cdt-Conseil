import fs from 'fs';

const html = fs.readFileSync('/tmp/transfert.html', 'utf8');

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

// Find images
const imgRegex = /<img[^>]+src="([^"]+)"[^>]*>/g;
const images = [];
while ((match = imgRegex.exec(html)) !== null) {
    images.push(match[1]);
}

console.log("\n--- IMAGES ---");
console.log([...new Set(images)]);

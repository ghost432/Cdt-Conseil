import fs from 'fs';

const html = fs.readFileSync('/tmp/belgique.html', 'utf8');

// Simple regex to extract text within elementor text editors
const textMatches = html.match(/<div class="elementor-widget-container">(.*?)<\/div>/gs) || [];
const cleanText = textMatches.map(m => m.replace(/<[^>]*>?/gm, ' ').replace(/\s+/g, ' ').trim()).join('\n\n');

// Find images
const imgMatches = html.match(/https?:\/\/[^"']+\.(jpg|png|webp)/g) || [];
const uniqueImages = [...new Set(imgMatches)];

console.log("--- TEXT CONTENT ---");
console.log(cleanText.substring(0, 1500) + '...');
console.log("--- IMAGES ---");
console.log(uniqueImages.join('\n'));

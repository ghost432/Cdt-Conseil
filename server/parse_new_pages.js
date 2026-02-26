import fs from 'fs';

// Function to extract text from HTML tags
function extractText(html, tag) {
    const regex = new RegExp(`<${tag}[^>]*>(.*?)<\/${tag}>`, 'gs');
    let match;
    const results = [];
    while ((match = regex.exec(html)) !== null) {
        results.push(match[1].replace(/<[^>]*>?/gm, '').replace(/\s+/g, ' ').trim());
    }
    return results.filter(t => t.length > 0);
}

// Parse Transfert FAQ
const transfertHtml = fs.readFileSync('/tmp/transfert_full.html', 'utf8');
console.log("--- TRANSFERT FAQ ---");
// Look for questions (usually in strong or specific classes, let's look for common patterns)
const faqMatches = transfertHtml.match(/<div class="elementor-toggle-item">(.*?)<\/div>/gs) || [];
faqMatches.forEach(item => {
    const q = item.match(/<a class="elementor-toggle-title"[^>]*>(.*?)<\/a>/s);
    const a = item.match(/<div class="elementor-tab-content"[^>]*>(.*?)<\/div>/s);
    if (q && a) {
        console.log(`Q: ${q[1].trim()}`);
        console.log(`A: ${a[1].replace(/<[^>]*>?/gm, ' ').replace(/\s+/g, ' ').trim()}`);
        console.log("---");
    }
});

// Parse Verification Form
const verificationHtml = fs.readFileSync('/tmp/verification.html', 'utf8');
console.log("\n--- VERIFICATION FORM ---");
// Look for form labels and inputs
const labels = extractText(verificationHtml, 'label');
console.log("Labels:", labels);

const inputs = verificationHtml.match(/<input[^>]*>/g) || [];
console.log("Inputs:", inputs);

const textareas = verificationHtml.match(/<textarea[^>]*>/g) || [];
console.log("Textareas:", textareas);

// Look for images in verification
const images = verificationHtml.match(/<img[^>]+src="([^"]+)"[^>]*>/g) || [];
console.log("Images:", [...new Set(images.map(img => img.match(/src="([^"]+)"/)[1]))]);

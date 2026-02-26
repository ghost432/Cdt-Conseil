import fs from 'fs';

const html = fs.readFileSync('/tmp/transfert_full.html', 'utf8');

// Regex to find things within elementor text widgets
const widgetMatches = html.match(/<div class="elementor-widget-container">(.*?)<\/div>/gs) || [];

const faq = [];
let lastQuestion = "";

widgetMatches.forEach(widget => {
    const text = widget.replace(/<[^>]*>?/gm, ' ').replace(/\s+/g, ' ').trim();
    if (text.endsWith('?') || text.startsWith('A qui') || text.startsWith('Comment') || text.startsWith('Est-ce')) {
        lastQuestion = text;
    } else if (lastQuestion && text.length > 20) {
        faq.push({ q: lastQuestion, a: text });
        lastQuestion = "";
    }
});

console.log(JSON.stringify(faq, null, 2));

import fs from 'fs';

const html = fs.readFileSync('/tmp/transfert_full.html', 'utf8');

// Strip tags but preserve some spacing
const text = html.replace(/<[^>]*>/g, (match) => {
    return match.startsWith('<p') || match.startsWith('<h') || match.startsWith('<li') ? '\n' : ' ';
});

const lines = text.split('\n').map(l => l.trim()).filter(l => l.length > 0);

const faq = [];
for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('?')) {
        // Find the full question if it's split
        let question = lines[i];
        let answer = "";

        // The answer is usually the following line(s)
        if (i + 1 < lines.length) {
            answer = lines[i + 1];
            // If the next line is very short, maybe it's part of the question or something else
            if (answer.length < 10 && i + 2 < lines.length) {
                answer += " " + lines[i + 2];
            }
        }

        if (answer && !answer.includes('?')) {
            faq.push({ q: question, a: answer });
        }
    }
}

console.log(JSON.stringify(faq, null, 2));

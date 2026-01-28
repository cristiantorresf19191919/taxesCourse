const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'p4012.html');
const outPath = path.join(__dirname, 'course_intro_extracted.txt');

try {
    const html = fs.readFileSync(filePath, 'utf8');

    let startIdx = html.search(/>\s*Course Introduction\s*(?:&#xad;)?\s*</i);
    if (startIdx === -1) startIdx = html.indexOf('Course Introduction');

    let endIdx = html.search(/>\s*Temporary Provisions\s*(?:&#xad;)?\s*</i);
    if (endIdx === -1) endIdx = html.indexOf('Temporary Provisions');

    console.log(`Start Index: ${startIdx}, End Index: ${endIdx}`);

    if (startIdx !== -1 && endIdx !== -1) {
        const sectionHtml = html.substring(startIdx, endIdx);
        // Be less aggressive with cleanup to keep structure potentially
        // Just save it
        fs.writeFileSync(outPath, sectionHtml);
        console.log('Saved to course_intro_extracted.txt');
    } else {
        console.log('Could not find markers');
    }

} catch (e) {
    console.error(e);
}

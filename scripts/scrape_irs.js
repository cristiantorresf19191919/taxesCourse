const axios = require('axios');
const cheerio = require('cheerio');
const TurndownService = require('turndown');
const fs = require('fs');
const path = require('path');

const turndownService = new TurndownService();
const BASE_URL = 'https://apps.irs.gov/app/vita/';
const SITEMAP_URL = 'https://apps.irs.gov/app/vita/sitemap.jsp';

// Common tax acronyms to look for if not explicitly found
const KNOWN_ACRONYMS = [
    'VITA', 'TCE', 'EIC', 'AGI', 'MFJ', 'MFS', 'HOH', 'QW', 'SSN', 'ITIN', 'ATIN', 'PTIN'
];

async function fetchPage(url) {
    try {
        const { data } = await axios.get(url);
        return cheerio.load(data);
    } catch (error) {
        console.error(`Error fetching ${url}:`, error.message);
        return null;
    }
}

async function scrapeSitemap() {
    console.log('Fetching sitemap...');
    const $ = await fetchPage(SITEMAP_URL);
    if (!$) return [];

    const modules = [];
    const processedUrls = new Set();

    // Select all links in the main content area
    // The structure seems to be lists under h2 headers

    // We'll traverse the structure to find "Basic Menu" and "Advanced Menu"
    // Since the HTML structure might be a bit loose, we'll look for headers and then links following them.

    const columns = $('td[valign="top"]'); // It seems to be a table layout based on visual separation

    // Iterate over H2s to classify sections
    $('h2').each((i, el) => {
        const sectionTitle = $(el).text().trim().replace(':', '');
        let difficulty = 'General';

        if (sectionTitle.includes('Basic')) difficulty = 'Basic';
        else if (sectionTitle.includes('Advanced')) difficulty = 'Advanced';
        else if (sectionTitle.includes('Military')) difficulty = 'Military';
        else if (sectionTitle.includes('International')) difficulty = 'International';

        // Find the next UL or links until the next H2
        let nextEl = $(el).next();

        // Sometimes there are divs or other wrappers. 
        // We will just look for all 'a' tags that are siblings until the next h2
        // Or contained in the next sibling element if it is a container

        // Simplified approach: Find all links in the following elements that are not H2
        // But cheerio 'nextUntil' is useful here

        // Actually, looking at the raw content provided earlier, it seems the links are directly following or in a list.
        // Let's grab all links and categorize them if possible, or just grab them all.

        // Refined approach: Grab links that look like workouts (contain 'Workout' text or similar)
        // and assign difficulty based on the preceding header.

        // However, the text might be just "Filing Status Workout".

    });

    // Fallback: Just grab all links that look like course content and categorize by URL or text
    const links = $('a');

    let currentSection = 'General';

    // We need to be more robust. Let's find h2s and the links after them.
    $('body').find('*').each((i, el) => {
        if (el.tagName === 'h2') {
            const text = $(el).text();
            if (text.includes('Basic')) currentSection = 'Basic';
            else if (text.includes('Advanced')) currentSection = 'Advanced';
            else if (text.includes('Military')) currentSection = 'Military';
            else if (text.includes('International')) currentSection = 'International';
        } else if (el.tagName === 'a') {
            const linkText = $(el).text().trim();
            const href = $(el).attr('href');

            if (href && href.includes('.jsp') && (linkText.includes('Workout') || linkText.includes('Completing the Return'))) {

                const fullUrl = href.startsWith('http') ? href : BASE_URL + href;

                // Avoid duplicates
                if (processedUrls.has(fullUrl)) return;

                // Identify ID from URL (e.g., 14_01_005.jsp)
                const idMatch = href.match(/(\d{2}_\d{2}_\d{3})/);
                const id = idMatch ? idMatch[1] : `custom-${Math.random().toString(36).substr(2, 9)}`;

                modules.push({
                    id,
                    title: linkText,
                    difficulty: currentSection,
                    url: fullUrl,
                    content_en: '',
                    glossary_terms: [],
                });

                processedUrls.add(fullUrl);
            }
        }
    });

    console.log(`Found ${modules.length} modules.`);
    return modules;
}

async function scrapeModuleContent(module) {
    console.log(`Scraping ${module.title} (${module.url})...`);
    const $ = await fetchPage(module.url);
    if (!$) return module;

    // Content is usually in a specific div or standard body text. 
    // We'll convert the whole body or main content div to markdown.
    // Based on typical government sites, looking for a main content container.
    // We will try to exclude nav bars.

    // Removing navigation specific elements if identifiable
    $('script').remove();
    $('style').remove();
    $('nav').remove();
    $('.header').remove();
    $('.footer').remove();

    // Select body text. refine selector if needed after first run.
    const contentHtml = $('body').html();
    let markdown = turndownService.turndown(contentHtml);

    // Clean up IRS specific links to internal app links
    // Convert 01_01_005.jsp?level=basic -> 01_01_005
    markdown = markdown.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (match, text, url) => {
        if (url && url.includes('.jsp')) {
            const idMatch = url.match(/(\d{2}_\d{2}_\d{3})/);
            if (idMatch) {
                return `[${text}](${idMatch[1]})`;
            }
        }
        return match;
    });

    module.content_en = markdown;

    // --- Scrape Spanish Content ---
    let esUrl = module.url;
    if (module.url.includes('level=basic')) esUrl = module.url.replace('level=basic', 'level=basic_es');
    else if (module.url.includes('level=advanced')) esUrl = module.url.replace('level=advanced', 'level=advanced_es');
    else if (module.url.includes('level=military')) esUrl = module.url.replace('level=military', 'level=military_es');
    else if (module.url.includes('level=international')) esUrl = module.url.replace('level=international', 'level=international_es');

    if (esUrl !== module.url) {
        console.log(`Scraping Spanish version (${esUrl})...`);
        const $es = await fetchPage(esUrl);
        if ($es) {
            // Clean Spanish content
            $es('script').remove();
            $es('style').remove();
            $es('nav').remove();
            $es('.header').remove();
            $es('.footer').remove();

            let esMarkdown = turndownService.turndown($es('body').html());
            esMarkdown = esMarkdown.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (match, text, url) => {
                if (url && url.includes('.jsp')) {
                    const idMatch = url.match(/(\d{2}_\d{2}_\d{3})/);
                    if (idMatch) {
                        return `[${text}](${idMatch[1]})`;
                    }
                }
                return match;
            });
            module.content_es = esMarkdown;
        } else {
            console.log("Spanish content not found, using placeholder.");
            module.content_es = `[Translation missing for this module] \n\n ${module.content_en}`;
        }
    } else {
        module.content_es = module.content_en;
    }

    // Extract potential glossary terms (simulated)
    // In a real scenario we'd look for specific patterns or a glossary page.
    // Here we'll just check for our known acronyms in the text
    const foundTerms = KNOWN_ACRONYMS.filter(term => module.content_en.includes(term));
    module.glossary_terms = [...new Set(foundTerms)];

    return module;
}

async function scrapeGlossary() {
    // There isn't a direct glossary link in the sitemap, but we can infer or create one.
    // For now, we'll create a static set of definitions based on the task description "glossary_terms".
    // We can expand this if we find a real glossary page.
    return {
        "VITA": "Volunteer Income Tax Assistance. A program offering free tax help to people who generally make $60,000 or less, persons with disabilities and limited English speaking taxpayers.",
        "TCE": "Tax Counseling for the Elderly. A program that offers free tax help for all taxpayers, particularly those who are 60 years of age and older.",
        "EIC": "Earned Income Credit. A refundable tax credit for low- to moderate-income working individuals and couples, particularly those with children.",
        "AGI": "Adjusted Gross Income. Gross income minus adjustments to income.",
        "MFJ": "Married Filing Jointly. A filing status for married couples who agree to file a joint return.",
        "MFS": "Married Filing Separately. A filing status for married couples who choose to file separate returns.",
        "HOH": "Head of Household. A filing status for unmarried individuals who pay more than half the cost of keeping up a home for a qualifying person.",
        "QW": "Qualifying Widow(er). A filing status for a surviving spouse with a dependent child.",
        "SSN": "Social Security Number. A nine-digit number issued to U.S. citizens, permanent residents, and temporary (working) residents.",
        "ITIN": "Individual Taxpayer Identification Number. A tax processing number issued by the Internal Revenue Service.",
        "ATIN": "Adoption Taxpayer Identification Number. A temporary nine-digit number issued by the IRS to individuals who are in the process of legally adopting a U.S. citizen or resident child.",
        "PTIN": "Preparer Tax Identification Number. An identification number that all paid tax return preparers must use on U.S. federal tax returns or claims for refund."
    };
}

async function main() {
    const modules = await scrapeSitemap();

    // Limit to first 5 for testing/speed if needed, but let's try all since there aren't too many
    // const limitedModules = modules.slice(0, 5); 

    for (const mod of modules) {
        await scrapeModuleContent(mod);
        // Be nice to the server
        await new Promise(resolve => setTimeout(resolve, 500));
    }

    const glossary = await scrapeGlossary();

    const dataDir = path.join(__dirname, '../src/data');
    if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
    }

    fs.writeFileSync(path.join(dataDir, 'curriculum.json'), JSON.stringify({ modules }, null, 2));
    fs.writeFileSync(path.join(dataDir, 'definitions.json'), JSON.stringify(glossary, null, 2));

    console.log('Scraping complete. Data saved to src/data/');
}

main();

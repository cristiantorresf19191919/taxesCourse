const axios = require('axios');

const base = 'https://apps.irs.gov/app/vita/content/01s/01_01_005';
const urls = [
    `${base}.jsp?level=basic&lang=es`,
    `${base}_es.jsp?level=basic`,
    `${base}.jsp?level=basic_es`,
    'https://apps.irs.gov/app/vita/sitemap_es.jsp',
    'https://apps.irs.gov/app/vita/sitemap_sp.jsp'
];

async function check() {
    for (const url of urls) {
        try {
            console.log(`Checking ${url}...`);
            const res = await axios.get(url, { validateStatus: () => true });
            console.log(`${url}: ${res.status}`);
            if (res.status === 200 && !res.data.includes('Page Not Found')) {
                console.log("FOUND POSSIBLE MATCH!");
            }
        } catch (e) {
            console.log(`${url}: Error ${e.message}`);
        }
    }
}
check();

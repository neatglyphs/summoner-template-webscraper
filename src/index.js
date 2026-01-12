import { fetchPage } from './scraper.js';

async function main() {
    try {
        console.log(`Starting to scrape`);
        const html = await fetchPage('http://example.com', false);
        console.log(html);
    } catch (err) {
        console.error(`Scraping failed: ${err.message}`);
    }
}

main();
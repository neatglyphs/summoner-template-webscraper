import axios from 'axios';
import puppeteer from 'puppeteer';

export async function fetchPage(url, usePuppeteer = false) {
    try {
        if (usePuppeteer) {
            const browser = await puppeteer.launch({ headless: true });
            const page = await browser.newPage();
            await page.goto(url, { waitUntil: 'networkidle2' });
            const content = await page.content();
            await browser.close();
            return content();
        } else {
            const res = await axios.get(url, {
                timeout: 10000,
            });
            return res.data;
        }
    } catch (err) {
        console.error('ERROR:', err.message);
    }

    throw new Error(`Failed to fetch ${url}`);
}
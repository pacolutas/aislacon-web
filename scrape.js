const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

const baseURL = 'https://aislacon.com.mx';
const downloadDir = path.join(__dirname, 'public', 'scraped_assets');

// Create directory if not exists
if (!fs.existsSync(downloadDir)) {
    fs.mkdirSync(downloadDir, { recursive: true });
}

function downloadFile(url, dest) {
    return new Promise((resolve, reject) => {
        const file = fs.createWriteStream(dest);
        const lib = url.startsWith('https') ? https : http;
        lib.get(url, (response) => {
            if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
                // follow redirect
                downloadFile(response.headers.location.startsWith('http') ? response.headers.location : new URL(response.headers.location, baseURL).href, dest).then(resolve).catch(reject);
                return;
            }
            if (response.statusCode !== 200) {
                return reject(new Error(`Failed to get '${url}' (${response.statusCode})`));
            }
            response.pipe(file);
            file.on('finish', () => {
                file.close(resolve);
            });
        }).on('error', (err) => {
            fs.unlink(dest, () => {});
            reject(err);
        });
    });
}

function getFileName(url) {
    const urlObj = new URL(url, baseURL);
    const pathname = urlObj.pathname;
    const basename = path.basename(pathname);
    return basename.split('?')[0]; // remove query params
}

async function scrape() {
    try {
        console.log('Fetching homepage HTML...');
        const res = await fetch(baseURL);
        const html = await res.text();

        // Very basic regex to find src="..." within img or video/source
        const srcRegex = /<(?:img|video|source)[^>]*src=["']([^"']+)["'][^>]*>/gi;
        const matches = [...html.matchAll(srcRegex)];

        const urls = matches.map(m => m[1])
            .filter(url => url && !url.startsWith('data:'))
            // handle relative URLs
            .map(url => {
                try {
                    return new URL(url, baseURL).href;
                } catch {
                    return null;
                }
            })
            .filter(Boolean);

        const uniqueUrls = [...new Set(urls)];

        console.log(`Found ${uniqueUrls.length} media URLs. Downloading...`);

        // We also want potentially background images but it's harder with regex, let's just do basic elements.
        for (const url of uniqueUrls) {
            const fileName = getFileName(url);
            if (!fileName) continue;
            const dest = path.join(downloadDir, Array.from(Buffer.from(url).toString('base64').substring(0, 10)) + '_' + fileName);
            try {
                await downloadFile(url, dest);
                console.log(`Downloaded: ${fileName}`);
            } catch (err) {
                console.error(`Failed to download ${url}:`, err.message);
            }
        }
        console.log('Scraping complete.');
    } catch (err) {
        console.error('Scraping failed:', err);
    }
}

scrape();

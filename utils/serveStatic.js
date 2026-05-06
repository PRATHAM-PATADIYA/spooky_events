import path from 'path';
import fs from 'fs/promises';
import { sendResponse } from "./sendResponse.js";
import { getContentType } from "./getContentType.js";

export async function serveStatic(req, res, basedir) {
    const publicDir = path.join(basedir, 'public');
    const filePath = path.join(
        publicDir, 
        req.url === '/' ? 'index.html' : req.url.startsWith('/') ? req.url.slice(1) : req.url
    );

    const ext = path.extname(filePath);
    const contentType = getContentType(ext);

    try {
        const content = await fs.readFile(filePath);
        return sendResponse(res, 200, contentType, content);
    } catch (err) {
        if (err.code === 'ENOENT') {
            const content = await fs.readFile(path.join(publicDir, '404.html'));
            return sendResponse(res, 404, 'text/html', content);
        } else {
            return sendResponse(res, 500, 'text/html', 'Internal Server Error');
        }
    }
}
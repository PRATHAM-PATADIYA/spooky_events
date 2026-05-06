import sanitize from "sanitize-html";
import { getData } from "../utils/getData.js";
import parseJSONBody from "../utils/parseJSONBody.js";
import { sendResponse } from "../utils/sendResponse.js";
import { sightingEvents } from "../events/sightingEvents.js";
import { sanitizeInput } from "../utils/sanitizeInput.js";
import { addNewSighting } from "../utils/addNewSighting.js";
import { stories } from "../data/stories.js";

export async function handleGet(req, res){
    const data = await getData();
    const content = JSON.stringify(data);
    return sendResponse(res, 200, 'application/json', content);  
}

export async function handlePost(req, res){
    try{
        const parsedBody = await parseJSONBody(req);
        const sanitizedBody = sanitizeInput(parsedBody);
        await addNewSighting(sanitizedBody);
        sightingEvents.emit('sightingAdded', sanitizedBody);
        
        return sendResponse(res, 201, 'application/json', JSON.stringify(sanitizedBody));
    } catch (error) {
        return sendResponse(res, 400, 'application/json', JSON.stringify({ error: error.message }));
    }
}

export async function handleNews(req, res){
    res.statusCode = 200;
    
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Content-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    
    setInterval(() => {
        let randomIndex = Math.floor(Math.random() * stories.length);

        res.write(
            `data: ${JSON.stringify({
                event: 'news-update',
                story: stories[randomIndex]
            })}\n\n`
        );
    }, 5000);
}

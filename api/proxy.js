import dotenv from "dotenv";
process.env.DOTENV_CONFIG_QUIET = "true";
dotenv.config({path: "../.env.local" });

export default async function handleReq(req, res) {
    const { type, query } = req.query;
    let searchUrl = ""; 

    const API_KEY = process.env.API_KEY;

    if (!type && !query) {
        // default
        searchUrl = `https://api.harvardartmuseums.org/object?size=10&apikey=${API_KEY}`;
    } else if (type === "artist") {
        searchUrl = `https://api.harvardartmuseums.org/object?person=${encodeURIComponent(query)}&apikey=${API_KEY}`
    } else if (type === "title") {
        searchUrl = `https://api.harvardartmuseums.org/object?title=${encodeURIComponent(query)}&apikey=${API_KEY}`
    } else {
        return res.status(400).json({ error: "Invalid or missing search parameters" });
    }

    try {
        const searchRes = await fetch(searchUrl);
        const searchData = await searchRes.json();

        if (!searchData.records || searchData.records.length === 0){
            // error
            return res.status(404).json({ error: "Not found" });
        }

        return res.status(200).json(searchData.records);
    } catch (error) {
        console.error("Proxy error:", error);
        return res.status(500).json({
            error: "Failed to communicate with API",
            details: error.message
        });
    }
}
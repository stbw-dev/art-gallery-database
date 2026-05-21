export default async function handleReq(req, res) {
    const { type, query, page = 1, id } = req.query;
    let searchUrl = "";

    // node backend proxy for serving API requests from the frontend, don't want to expose API key

    const API_KEY = process.env.API_KEY;

    if (!type && !query && !id) {
        searchUrl = `https://api.harvardartmuseums.org/object?page=${page}&size=24&apikey=${API_KEY}`; // default
    } else if (type === "artist") {
        searchUrl = `https://api.harvardartmuseums.org/object?q=people.name:${encodeURIComponent(query)}&page=${page}&size=24&apikey=${API_KEY}`;
    } else if (type === "title") {
        searchUrl = `https://api.harvardartmuseums.org/object?title=${encodeURIComponent(query)}&page=${page}&size=24&apikey=${API_KEY}`;
    } else if (id) {
        searchUrl = `https://api.harvardartmuseums.org/object/${id}?apikey=${API_KEY}`; // for retrieving individual entities
    } else {
        return res.status(400).json({ error: "Invalid or missing search parameters" });
    }

    try {
        const searchRes = await fetch(searchUrl);

        if (!searchRes.ok) {
            return res.status(searchRes.status).json({
                error: "Harvard API request failed",
            });
        }

        const searchData = await searchRes.json();

        if (id) {
            return res.status(200).json(searchData);
        }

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
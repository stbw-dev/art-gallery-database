import dotenv from "dotenv";
process.env.DOTENV_CONFIG_QUIET = "true";
dotenv.config({path: "../.env.local" });

export default async function handleReq(req, res) {
    const { artist } = req.query;

    const API_KEY = process.env.API_KEY;

    if (!artist) {
        return res.status(400).json({ error: "Missing 'artist' search parameter" });
    }

    try {
        const persUrl = `https://api.harvardartmuseums.org/object?person=${encodeURIComponent(artist)}&apikey=${API_KEY}`
        
        const persRes = await fetch(persUrl);
        const persData = await persRes.json();

        if (!persData.records || persData.records.length === 0){
            // error
            return res.status(404).json({ error: "Not found" });
        }

        return res.status(200).json(persData.records);
    } catch (error) {
        return res.status(500).json({ error: "Failed to communicate with API" })
    }
}
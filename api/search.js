import dotenv from "dotenv";
process.env.DOTENV_CONFIG_QUIET = "true";
dotenv.config({path: "../.env.local" });

export default async function handleReq(req, res) {
    const { artist } = req.query;

    const API_KEY = process.env.API_KEY;

    if (!artist) {
        console.log("entered '!artist, returning");
        // return res.status(400).son({ error: "Missing 'artist' search parameter" });
        return;
    }

    try {
        const persUrl = `https://api.harvardartmuseums.org/person?q=displayname:${encodeURIComponent(artist)}&apikey=${API_KEY}`
        
        const persRes = await fetch(persUrl);
        const persData = await persRes.json();

        if (!persData.records || persData.records.length === 0){
            console.log("no record found, returning");
            // error
            return;
        }

        for (const data of persData.records) {
            console.log(data.displayname);
        }

        return persData.records;
    } catch (error) {
        // return res.status(500).json({ error: "Failed to communicate with API" })
        console.log("entered catch error, returning");
        return;
    }
}

const name = "Picasso";
let res = "";

handleReq(name, res);

// console.log(process.env.API_KEY)
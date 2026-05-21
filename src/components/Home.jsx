import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import placeholder from '/camera.png'
import '../home.css'

// component for rendering the gallery home page

export default function Home() {
    const [results, setResults] = useState([]); // for storing / managing state of retrieved data
    const [status, setStatus] = useState(""); // search status
    const [searchType, setSearchType] = useState("artist");
    const [searchParams, setSearchParams] = useSearchParams();
    const [query, setQuery] = useState("");

    useEffect(() => {
        async function fetchData() {
            const type = searchParams.get("type");
            const term = searchParams.get("query");
            const page = searchParams.get("page") || 1;

            let url = "/api/proxy";

            if (type && term) {
                url += `?type=${type}&query=${encodeURIComponent(term)}&page=${page}`;
            } else {
                // fallback when no search is made / initial default
                url += `?page=${page}`;
            }

            const req = await fetch(url);

            if (!req.ok) {
                setStatus("No results found");
                setResults([]);
                return;
            }

            const res = await req.json();

            setStatus("");
            setResults(res);
        }

        fetchData();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, [searchParams]);

    // called when setting the search state
    async function handleSearch() {
        if(!query.trim()) {
            setStatus("Enter a search term");
            setResults([]);
            return;
        };

        setSearchParams({
            type: searchType,
            query: query.trim(),
            page: 1
        });
    }

    // pagination, move to the next page
    function incrementPage() {
        const currentPage = Number(searchParams.get("page") || 1);

        setSearchParams({
            type: searchParams.get("type") || searchType,
            query: searchParams.get("query") || query,
            page: String(currentPage + 1)
        });
    }

    // pagination, move to the prev page
    function decrementPage() {
        const currentPage = Number(searchParams.get("page") || 1);

        setSearchParams({
            type: searchParams.get("type") || searchType,
            query: searchParams.get("query") || query,
            page: String(Math.max(1, currentPage - 1))
        });
    }

    return (
        <div className="home">
            <div className="top">
                <h1>Art Viewer App</h1>

                <div className="searchbar">
                    <select value={searchType} onChange={(e) => setSearchType(e.target.value)}>
                        <option value="artist">Artist</option>
                        <option value="title">Title</option>
                    </select>

                    <input type="text" value={query} placeholder={`Search by ${searchType}`} onChange={(e) => {setQuery(e.target.value)}}></input>
                    <button type="button" onClick={handleSearch}>Search</button>
                </div>
            </div>

            {status && <p className="status">{status}</p>}

            <div className="gallery">
                {Array.isArray(results) && results.map((item) => (
                <div  className="entitycard" key={item.id}>
                    <Link to={`/entity/${item.id}`}>
                        <img
                            src={item.primaryimageurl || placeholder}
                            alt={item.title || "Artwork image"}
                        />
                    </Link>
                    <h3>{item.title || "Untitled work"}</h3>
                </div>
                ))}
            </div>

            <div className="pagination">
                <button type="button" onClick={decrementPage}>Previous Page</button>
                <button type="button" onClick={incrementPage}>Next Page</button>
            </div>

            <footer>
                <small>Created by Stafford Winn</small><br />
                <small>Made possible by <a href="https://harvardartmuseums.org/collections/api">Harvard Art Museum's API</a></small>
            </footer>
        </div>
    )
}
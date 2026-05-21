import { useState, useEffect} from 'react'
import { useParams, Link } from 'react-router-dom';
import placeholder from '/camera.png'
import '../entity.css'

// component for rendering the entity (in this case a piece of art)

export default function Entity() {
    const { id } = useParams();
    const [data, setData] = useState(null);

    useEffect(() => {
        async function getReq() {
            try {
            const req = await fetch(`/api/proxy?id=${id}`);
            const res = await req.json();

            setData(res);
            } catch (error) {
                console.error(error)
            }
        }

        getReq();
    }, [id])

    // placeholder when data is being pulled in so everything doesn't show as "not provided"
    if (!data) {
        return <p className ="status">Loading...</p>;
    }

    return (
        <div className="entity">
            <Link className="back" to="/">Back to gallery home</Link>

            <div className="layout">
                <div className="imagewrap">
                    <img className="entityimg" src={data.primaryimageurl || placeholder} alt={data.title || "Artwork image"}/>
                </div>
            </div>

            <div className="details">
                <h1>{data.title || "Untitled work"}</h1>

                <div className="artistlist">
                    {data.people?.length ? data.people.map((person) => (
                        <p key={person.personid}>
                            <strong>{person.role}:</strong> {person.name}
                        </p>
                    )) : <p>No artist provided.</p>}
                </div>

                <div className="metadata">
                    <p><strong>Dated:</strong> {data.dated || "No date provided."}</p>
                    <p><strong>Century:</strong> {data.century || "No century provided."}</p>
                    <p><strong>Culture:</strong> {data.culture || "No culture provided."}</p>
                    <p><strong>Medium:</strong> {data.medium || "No medium provided."}</p>
                    <p><strong>Description:</strong> {data.description || "No description provided."}</p>
                    <p><strong>Dimensions:</strong> {data.dimensions || "No dimensions provided."}</p>
                </div>

                <div classname="description">
                    <h2>Description</h2>
                    <p>{data.description || "No description provided."}</p>
                </div>
            </div>

            <footer>
                <small>Created by Stafford Winn</small><br />
                <small>Made possible by <a href="https://harvardartmuseums.org/collections/api">Harvard Art Museum's API</a></small>
            </footer>
        </div>
    )
}
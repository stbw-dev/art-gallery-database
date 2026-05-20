import { useState, useEffect } from 'react'
import placeholder from '/camera.png'

export default function Home() {
    const [pieces, setPieces] = useState([]);
    const [artist, setArtist] = useState("");
    const [title, setTitle] = useState("");

    useEffect(() => {
        async function getData() {
            try {
            const req = await fetch("/api/proxy")
            const res = await req.json();

            setPieces(res);
            } catch (error) {
                console.error(error);
            }
        }

        getData();
    }, []);

    return (
        <div>
            <h1>Test check</h1>
            {pieces.map((piece) => (<p key={piece.id}>{piece.title}</p>))}
        </div>
    )
}
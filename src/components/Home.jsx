import { useState, useEffect } from 'react'

export default function Home() {
    const [pieces, setPieces] = useState([]);

    useEffect(() => {
        async function getData() {
            try {
            const req = await fetch("/api/proxy?artist=picasso")
            const res = await req.json();

            setPieces(res);
            } catch (error) {
                error.log("error");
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
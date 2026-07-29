import { useEffect, useState } from "react";
import type { Artist } from "../../types/types";
import getArtists from "../../api/getArtists";
import ArtistSmallCard from "./artist/ArtistSmallCard";
import './artists.css';

export default function Artists() {
    const [artists, setArtists] = useState<Artist[]>([]);

    useEffect(() => {
        getArtists().then(artists => { setArtists(artists) })
    }, [])

    return (
        <div className="artists">
            <ul>
                {
                    artists.map(artist => <ArtistSmallCard key={artist.id} artist={artist} />)
                }
            </ul>

        </div>
    )
}
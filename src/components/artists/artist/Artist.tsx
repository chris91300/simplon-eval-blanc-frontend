import { useEffect, useState } from "react"
import type { Artist } from "../../../types/types"
import getArtist from "../../../api/getArtist";

type Props = {
    id: string
}

export default function Artist({ id }: Props) {

    const [artist, setArtist] = useState<Artist>();

    useEffect(() => {
        getArtist(id).then(artist => setArtist(artist));
    }, [])



    return (
        artist &&
        <article>
            <h2>
                {artist.name}
            </h2>
            <p>
                {artist.genre}
            </p>
            <img src={`/${artist.image}`} alt={`image de l'artiste ${artist.name}`} />
            <p>
                {artist.shortBio}
            </p>
            <p>
                activité: {artist.yearsActive}
            </p>
        </article>
    )
}
import type { Artist } from "../../../types/types";
import './artistSmallCard.css';

type Props = {
    artist: Artist
}

export default function ArtistSmallCard({ artist }: Props) {

    const href = `/details/${artist.id}`;
    return (
        <li>
            <a className="artistSmallCard" href={href}>
                <p>
                    {artist.name}
                </p>
            </a>
        </li>
    )


}
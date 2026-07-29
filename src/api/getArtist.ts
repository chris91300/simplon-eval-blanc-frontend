import type { Artist } from "../types/types";


export default async function getArtist(id: string) {
    const response = await fetch(`https://music.hackeuse.fr/artists/${id}`);
    const artist: Artist = await response.json();
    return artist;
}
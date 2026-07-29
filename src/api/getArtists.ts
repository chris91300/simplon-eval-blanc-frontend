import type { Artist } from "../types/types";


export default async function getArtists() {
    const response = await fetch("https://music.hackeuse.fr/artists");
    const artists: Artist[] = await response.json();
    return artists;
}
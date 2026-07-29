import { redirect, useParams } from "react-router"
import Artist from '../components/artists/artist/Artist'


export default function ArtistDetailsPage() {
    const params = useParams();
    const id = params.id

    if (!id) {
        throw redirect("/not-found");
    }
    return (
        <main>
            <h1>DETAILS D'UN ARTISTE</h1>
            <Artist id={id!} />
        </main>
    )
}
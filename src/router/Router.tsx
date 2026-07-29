import { BrowserRouter, Route, Routes } from "react-router";
import ListOfArtistsPage from "../pages/ListOfArtistsPage";
import ArtistDetailsPage from "../pages/ArtistDetailsPage";
import NotFoundPage from "../pages/NotFoundPage";



export default function Router() {
    console.log("on appel router")
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<ListOfArtistsPage />} />
                <Route path="/details/:id" element={<ArtistDetailsPage />} />
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </BrowserRouter>
    )
}
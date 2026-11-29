import { createBrowserRouter } from "react-router";
import MainLayout from "@/layouts/MainLayout/MainLayout";
import { HomePage, MoviesPage, MovieDetailsPage } from "@/modules/movies";

import { NotFoundPage } from "@/pages/NotFoundPage";



export const router = createBrowserRouter([
    {
        Component: MainLayout,
        children: [
            { path: '/', Component: HomePage },
            { path: '/movies', Component: MoviesPage },
            { path: '/movie/:id', Component: MovieDetailsPage },
            { path: '*', Component: NotFoundPage },
        ]
    }
])

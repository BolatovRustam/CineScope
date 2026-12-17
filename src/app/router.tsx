import { createBrowserRouter } from "react-router";
import MainLayout from "@/layouts/MainLayout/MainLayout";
import { HomePage, MoviesPage, MovieDetailsPage } from "@/modules/movies";
import { ContactsPage } from "@/modules/contacts";

import  NotFoundPage  from "@/pages/NotFoundPage";
import  PrivacyPage  from "@/pages/PrivacyPage";
import  AboutPage  from "@/pages/AboutPage";



export const router = createBrowserRouter([
    {
        Component: MainLayout,
        children: [
            { path: '/', Component: HomePage },
            { path: '/movies', Component: MoviesPage },
            { path: '/movie/:id', Component: MovieDetailsPage },
            { path: '/contacts', Component: ContactsPage },
            { path: '/about', Component: AboutPage },
            { path: '/privacy', Component: PrivacyPage },
            { path: '*', Component: NotFoundPage },
        ]
    }
])

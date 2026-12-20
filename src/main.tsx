import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router/dom'
import { router } from './app/router'
import './index.css'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
  
)

console.log('запрос пошёл', Boolean(import.meta.env.VITE_TMDB_TOKEN));

fetch('https://api.themoviedb.org/3/movie/popular?language=ru-RU', {
  headers: { Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}` },
})
  .then((res) => res.json())
  .then((data) => {
    console.log(data);
    console.table(data.results);
  });

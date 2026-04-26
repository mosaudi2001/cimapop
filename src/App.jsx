import { useEffect, useState } from "react";
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom";
import Layout from './component/Layout';
import Home from "./component/pages/home/Home";
import Contact from './component/pages/contact/Contact';
import Blog from './component/pages/blog/Blog';
import Movie from './component/pages/movie/Movie';
import Pricing from './component/pages/pricing/Pricing';
import Show from './component/pages/tvshow/Show';
import SearchPage from "./component/pages/search/SearchPage";
import MovieDetails from "./component/moviedetails/MovieDetails";

function App() {
  const [film, setfilm] = useState([]);

  useEffect(() => {
    getFilms();
  }, []);

  async function getFilms() {
    try {
      const response = await fetch('https://omdbapi.com/?s=star%20wars&apikey=d7d275b8');
      const data = await response.json();

      if (data.Search) {
        const datatransform = data.Search.map(item => ({
          id: item.imdbID,
          title: item.Title,
          year: item.Year,
          type: item.Type,
          poster: item.Poster
        }));
        setfilm(datatransform);
      } else {
        setfilm([]);
      }
    } catch (error) {
      console.error("Error fetching movies:", error);
      setfilm([]);
    }
  }

  // إعداد الـ Routes
  const routes = createBrowserRouter(createRoutesFromElements(
    <Route path="/" element={<Layout film={film}/>} errorElement={<h1>Coming Soon</h1>}>
      <Route path="/" element={<Home film={film} />} />
      <Route path="/contacts" element={<Contact />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/tvshow" element={<Show />} />
      <Route path="/pricing" element={<Pricing />} />
      <Route path="/movie/:id" element={<MovieDetails film={film} />} />
      <Route path="/movie" element={<Movie film={film} />} />
      <Route path="/search" element={<SearchPage film={film} />} />
    </Route>
  ));

  return <RouterProvider router={routes} />;
}

export default App;
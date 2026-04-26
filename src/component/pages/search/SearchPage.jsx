import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./SearchPage.css";

const SearchPage = ({ film }) => {
  const query = new URLSearchParams(useLocation().search).get("q");

  const results = film.filter(movie =>
    movie.title.toLowerCase().includes(query?.toLowerCase())
  );

  return (
    <section className="search-section">
        <div className="search-page container ">
            <h2>Results for: "{query}"</h2>
            {results.length > 0 ? (
                <div className="row">
                    {results.map(movie => (
                    <div className="col-lg-3 col-md-4 col-sm-6 mb-4" key={movie.id}>
                        <div className="movie-card">
                            <Link to={`/movie/${movie.id}`}><img src={movie.poster} alt={movie.title} /></Link>
                            <Link to={`/movie/${movie.id}`}><h5>{movie.title}</h5></Link> 
                            <span>{movie.year}</span>
                        </div>
                    </div>
                    ))}
                </div>
                    ) : 
                    (<h4 className="no-results">No results found 😢</h4>

            )}
        </div>
    </section>
    
  );
};

export default SearchPage;
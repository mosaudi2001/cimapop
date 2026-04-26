import React, { useState } from 'react';
import Productfilm from '../product/Productfilm';
import './Movie.css';

const Movie = ({ film }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const filmsPerPage = 8; // 2 صفوف × 4 أفلام لكل صف

  // حساب الأفلام الحالية في الصفحة
  const indexOfLastFilm = currentPage * filmsPerPage;
  const indexOfFirstFilm = indexOfLastFilm - filmsPerPage;
  const currentFilms = film.slice(indexOfFirstFilm, indexOfLastFilm);

  const totalPages = Math.ceil(film.length / filmsPerPage);

  return (
    <section className="movie">
      <div className="container">
        <div className="row">
          {currentFilms.length > 0 ? (
            currentFilms.map(f => (
              <Productfilm
                key={f.id}
                id={f.id}
                type={f.type}
                poster={f.poster}
                title={f.title}
                year={f.year}
              />
            ))
          ) : (
            <h2 style={{ color: '#fff', textAlign: 'center', width: '100%', padding: '50px 0' }}>
              No movies found
            </h2>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="pagination">
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i + 1}
                className={currentPage === i + 1 ? 'active' : ''}
                onClick={() => setCurrentPage(i + 1)}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Movie;
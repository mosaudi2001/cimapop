import React, { useRef, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./StoriesMovies.css";

const StoriesMovies = ({ movies, type = "netflix" }) => {
  const scrollRef = useRef();
  const navigate = useNavigate();
  const [hoveredIndex, setHoveredIndex] = useState(null);

  // Continuous scroll speed
  const speed = 1;

  // Continuous Auto Scroll
  useEffect(() => {
    if (type !== "auto") return;

    let animationFrame;

    const scroll = () => {
      if (scrollRef.current) {
        scrollRef.current.scrollLeft += speed;

        // Seamless loop: لو وصلنا منتصف العناصر المكررة، نرجع للنقطة الأولية بلا Flash
        const container = scrollRef.current;
        const totalScroll = container.scrollWidth / 2;
        if (container.scrollLeft >= totalScroll) {
          container.scrollLeft -= totalScroll;
        }
      }
      animationFrame = requestAnimationFrame(scroll);
    };

    animationFrame = requestAnimationFrame(scroll);

    return () => cancelAnimationFrame(animationFrame);
  }, [type]);

  // Scroll Buttons: seamless مثل Auto
  const scrollLeft = () => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    container.scrollLeft -= 300;
    const totalScroll = container.scrollWidth / 2;
    if (container.scrollLeft < 0) {
      container.scrollLeft += totalScroll;
    }
  };

  const scrollRight = () => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    container.scrollLeft += 300;
    const totalScroll = container.scrollWidth / 2;
    if (container.scrollLeft >= totalScroll) {
      container.scrollLeft -= totalScroll;
    }
  };

  const goToMovie = (id) => {
    navigate(`/movie/${id}`);
  };

  return (
    <div className="stories-wrapper">
      <button className="scroll-btn left" onClick={scrollLeft}>‹</button>

      <div className={`stories-container ${type}`} ref={scrollRef}>
        {/* Duplicate movies twice for seamless infinite scroll */}
        {[...movies, ...movies].map((movie, index) => (
          <div
            key={movie.id + index}
            className={`story-item ${type}`}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            onClick={() => goToMovie(movie.id)}
            style={{ cursor: "pointer" }}
          >
            <img
              src={
                movie.poster && movie.poster !== "N/A"
                  ? movie.poster
                  : "https://via.placeholder.com/300x450?text=No+Image"
              }
              alt={movie.title}
            />
            <p>{movie.title}</p>

            {hoveredIndex === index && (
              <div className="movie-info">
                <p>Year: {movie.year}</p>
                <p>Type: {movie.type}</p>
                <p>Rating: {movie.imdbRating || "N/A"}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      <button className="scroll-btn right" onClick={scrollRight}>›</button>
    </div>
  );
};

export default StoriesMovies;
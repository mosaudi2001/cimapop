import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./SearchDropdown.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";

const SearchDropdownPro = ({ film, placeholder }) => {
  const [search, setSearch] = useState("");
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [loading, setLoading] = useState(false);
  const [overlay, setOverlay] = useState(false);
  const [dropdownVisible, setDropdownVisible] = useState(false);

  const navigate = useNavigate();
  const wrapperRef = useRef(null);
  const itemsRef = useRef([]); // 👈 مهم للسكرول

  // فلترة البحث
  useEffect(() => {
    if (!search) {
      setFilteredMovies([]);
      setActiveIndex(-1);
      setLoading(false);
      setOverlay(false);
      setDropdownVisible(false);
      return;
    }

    setLoading(true);
    setOverlay(true);
    setDropdownVisible(true);

    const timeout = setTimeout(() => {
      const results = film.filter((movie) =>
        movie.title.toLowerCase().includes(search.toLowerCase())
      );

      setFilteredMovies(
        results.length
          ? results.slice(0, 20)
          : [{ id: "notfound", title: "Not Found" }]
      );

      setActiveIndex(-1);
      setLoading(false);
    }, 200);

    return () => clearTimeout(timeout);
  }, [search, film]);

  // ✅ السكرول مع الكيبورد
  useEffect(() => {
    if (activeIndex >= 0 && itemsRef.current[activeIndex]) {
      itemsRef.current[activeIndex].scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [activeIndex]);

  // Keyboard navigation
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (activeIndex >= 0 && filteredMovies[activeIndex].id !== "notfound") {
        handleSelect(filteredMovies[activeIndex]);
      } else if (search.trim() !== "") {
        navigate(`/search?q=${encodeURIComponent(search)}`);
        setSearch("");
        closeDropdown();
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (filteredMovies.length > 0)
        setActiveIndex((prev) => (prev + 1) % filteredMovies.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (filteredMovies.length > 0)
        setActiveIndex(
          (prev) => (prev - 1 + filteredMovies.length) % filteredMovies.length
        );
    } else if (e.key === "Escape") {
      closeDropdown();
    }
  };

  const handleSelect = (movie) => {
    if (movie.id === "notfound") return;
    setSearch("");
    navigate(`/movie/${movie.id}`);
    closeDropdown();
  };

  const closeDropdown = () => {
    setOverlay(false);
    setDropdownVisible(false);
    setFilteredMovies([]);
    setActiveIndex(-1);
  };

  // Highlight
  const highlightMatch = (title) => {
    const index = title.toLowerCase().indexOf(search.toLowerCase());
    if (index === -1) return title;

    const before = title.slice(0, index);
    const match = title.slice(index, index + search.length);
    const after = title.slice(index + search.length);

    return (
      <>
        {before}
        <span className="pro-highlight">{match}</span>
        {after}
      </>
    );
  };

  // إغلاق عند الضغط بره
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        closeDropdown();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      {overlay && <div className="pro-overlay" onClick={closeDropdown} />}

      <div className="pro-wrapper" ref={wrapperRef}>
        <div className="pro-input-container">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder || "Find your favorite movie"}
            className="pro-input"
          />

          <button
            className="pro-btn-search"
            onClick={() => {
              if (!search.trim()) return;
              navigate(`/search?q=${encodeURIComponent(search)}`);
              setSearch("");
              closeDropdown();
            }}
          >
            {loading ? "⏳" : <FontAwesomeIcon icon={faSearch} />}
          </button>
        </div>

        {dropdownVisible && (
          <div className="pro-dropdown show">
            {filteredMovies.map((movie, index) => (
              <button
                key={movie.id}
                ref={(el) => (itemsRef.current[index] = el)} // 👈 هنا السحر
                className={`pro-dropdown-item ${
                  index === activeIndex ? "active" : ""
                }`}
                onClick={() => handleSelect(movie)}
              >
                <div className="pro-movie-item">
                  {movie.id !== "notfound" ? (
                    <>
                      <img
                        src={
                          movie.poster !== "N/A"
                            ? movie.poster
                            : "https://via.placeholder.com/50x70"
                        }
                        alt={movie.title}
                      />
                      <div className="pro-movie-info">
                        <h6>{highlightMatch(movie.title)}</h6>
                        <span>{movie.year}</span>
                      </div>
                    </>
                  ) : (
                    <div className="pro-movie-info">
                      <h6>{movie.title}</h6>
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default SearchDropdownPro;
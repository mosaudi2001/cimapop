// MovieDetails.jsx
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import MoviePlayer from "../movieplayer/MoviePlayer";
import './MovieDetails.css';

const MovieDetails = ({ film }) => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [showPlayer, setShowPlayer] = useState(false);

    // البحث عن الفيلم (بدون تحويل id لأي رقم)
    const movie = film.find(f => f.id === id);

    if (!movie) {
        return (
            <div className="movie-details container">
                <h2>Movie not found</h2>
                <button onClick={() => navigate(-1)}>Go Back</button>
            </div>
        );
    }

    return (
        <div className="movie-background">
            <div className="container">
                <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
                <div className="movie-details">
                    <div className="poster">
                        <img src={movie.poster} alt={movie.title} />
                    </div>
                    <div className="info">
                        <h1>{movie.title}</h1>
                        <p><strong>Year:</strong> {movie.year}</p>
                        <p><strong>Type:</strong> {movie.type}</p>
                        <p><strong>Description:</strong> {movie.description || "Lorem ipsum dolor sit amet, consectetur adipiscing elit."}</p>
                        <div className="download">
                            {!showPlayer ? (
                                <button onClick={() => setShowPlayer(true)}>▶️ Watch Now</button>
                            ) : (
                                <MoviePlayer 
                                    src={movie.video || "https://samplefile.com/samples/video/mp4/mp4_60s_sample_file_3.4MB.mp4"} 
                                    poster={movie.poster}
                                />
                            )}

                            <a href={movie.video || "https://samplefile.com/samples/video/mp4/mp4_60s_sample_file_3.4MB.mp4"} download>
                                <button>Download</button>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MovieDetails;
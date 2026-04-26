import React from "react";
import './Productfilm.css';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClock, faHeart } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom"; // مهم

const Productfilm = (props) => {
    return (
        <div className="col-lg-3 col-md-6 item">
            <div className="poster">
                <Link to={`/movie/${props.id}`}><img src={props.poster} alt={props.title} /></Link>
            </div>
            <div className="text">
                <div className="info-1">
                    {/* استخدم Link بدل a */}
                    <h4>
                        <Link to={`/movie/${props.id}`}>{props.title}</Link>
                    </h4>
                    <span className="movie-year">{props.year}</span>
                </div>

                <div className="info-2">
                    <h5 className="type">{props.type}</h5>
                    <ul>
                        <li>
                            <span><FontAwesomeIcon icon={faHeart} /></span>3.5
                        </li>
                        <li>
                            <span><FontAwesomeIcon icon={faClock} /></span>128 min
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Productfilm;
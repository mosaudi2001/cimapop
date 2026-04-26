import React from "react";
import './Part1.css';
import logo from '../../../assets/logo2.png';
import { Link } from "react-router-dom";
import SearchDropdown from "../../searchdropdown/SearchDropdown";

const Part1 = ({ film }) => {
  return (
    <footer>
      <div className="container">
        <div className="row">
          {/* شعار الموقع */}
          <div className="logo col-lg-3 col-md-3">
            <div className="web-logo">
              <img src={logo} alt="logo" />
            </div>
            <div className="web-name">
              <h3>cima pop</h3>
            </div>
          </div>

          {/* روابط الفوتر */}
          <div className="list col-lg-6 col-md-6">
            <ul className="d-flex justify-content-end">
              <li><Link to="/">home</Link></li>
              <li><Link to="/movie">movie</Link></li>
              <li><Link to="/tvshow">tv show</Link></li>
              <li><Link to="/pricing">pricing</Link></li>
              <li><Link to="/blog">blog</Link></li>
            </ul>
          </div>

          {/* SearchDropdown */}
          <div className="search col-lg-3 col-md-3">
            <SearchDropdown film={film} className='drpodown'/>
          </div>
        </div>

        <div className="row mt-3">
          <div className="line col-lg-12"><span></span></div>
        </div>
      </div>
    </footer>
  );
};

export default Part1;
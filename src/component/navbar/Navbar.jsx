import './Navbar.css';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import logo from '../../assets/logo2.png';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEarth, faSearch } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import SearchDropdown from "../searchdropdown/SearchDropdown";

const Navigation = ({ film }) => {
  return (
    <Navbar expand="lg">
      <Container>
        <div className="logo">
          <img src={logo} alt="logo" />
        </div>
        <div className="navbar-brand">
          <h3>cima pop</h3>
        </div>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Link to="/">Home</Link>
            <Link to='/movie'>Movie</Link>
            <Link to="/tvshow">TV Show</Link>
            <Link to="/pricing">Pricing</Link>
            <Link to="/blog">Blog</Link>
            <Link to="/contacts">Contacts</Link>
          </Nav>
          <div className="right-nav">
            <SearchDropdown film={film} placeholder="Search Movie... "/>
            <div className="options">
              <button className="earth"><FontAwesomeIcon icon={faEarth} /></button>
              <select>
                <option>EN</option>
                <option>AR</option>
                <option>FR</option>
              </select>
            </div>
            <div className="login">
              <button>Sign In</button>
            </div>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navigation;
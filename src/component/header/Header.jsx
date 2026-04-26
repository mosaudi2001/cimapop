import React from "react";
import './Header.css'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendar, faCartArrowDown, faCartFlatbed, faCartShopping, faClock, faPlay } from "@fortawesome/free-solid-svg-icons";


const Header =()=>{
    return(
        <>
        <header className="head ">
            <section className="container ">
                <div className="row text" >
                    <div className="col-lg-12 col-md-12">

                        <h4>cima pop</h4>
                        <h1>unlimited <span>movies</span>, tvs shows,& more.</h1>
                        <ul className="list">
                            <li>pG18</li>
                            <li>HD</li>
                            <li>romance, drama</li>
                            <li><span><FontAwesomeIcon icon={faCalendar}/></span> 2026</li>
                            <li><span><FontAwesomeIcon icon={faClock}/></span>  128 min</li>
                        </ul>
                    </div>
                    
                </div>
                <div className="watch col-lg-4">
                    <button className='watch-btn'>
                        <span><FontAwesomeIcon icon={faPlay}/></span>
                        <span className="black">watch now</span>
                        <div className="overlay"></div>
                    </button>
                </div>

            </section>
            
           
        </header>
        </>
    )
}
export default Header
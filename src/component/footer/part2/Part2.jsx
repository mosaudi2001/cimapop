import React from "react";
import './Part2.css'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngry } from "@fortawesome/free-solid-svg-icons";

const Part2 =()=>{
    return(
        <>
        <section className="part2">
            <div className="container">
                <div className="row">
                    <div className="left-list col-lg-6 col-md-6">
                        <ul>
                            <li><a href="#">faq</a></li>
                            <li><a href="#">help center</a></li>
                            <li><a href="#">terms of use</a></li>
                            <li><a href="#">privacy</a></li>
                        </ul>
                    </div>
                    <div className="right-list col-lg-6 col-md-6">
                        <ul>
                            <li><a href="#"><FontAwesomeIcon icon={faAngry}/></a></li>
                            <li><a href="#"><FontAwesomeIcon icon={faAngry}/></a></li>
                            <li><a href="#"><FontAwesomeIcon icon={faAngry}/></a></li>
                            <li><a href="#"><FontAwesomeIcon icon={faAngry}/></a></li>
                        </ul>
                    </div>
                </div>
            </div>

        </section>
       
        </>
    )
}
export default Part2;
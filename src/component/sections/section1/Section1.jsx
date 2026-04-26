import React from "react";
import './Section1.css'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlay } from "@fortawesome/free-solid-svg-icons";


const Section1 =()=>{
    return(
        <>
        <section className="live ">
            <div className="container">
                <div className="row  main">
                    <div className="col-lg-6 col-md-6 content" >
                        <div className="title">
                            <span></span>
                            <h3>online streaming</h3>
                        </div>
                        
                        <h1>live movie & tv shows for freinds & family</h1>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                        Laboriosam soluta eligendi temporibus cum quos id commodi cupiditate voluptate, ipsa incidunt?</p>
                        <div className="quality">
                            <span>hd 4k</span>
                            <ul>
                                <li>20k+</li>
                                <li>active customer</li>
                            </ul>
                        </div>
                        <button><span><FontAwesomeIcon icon={faPlay}/></span>watch now</button>
                    </div>
                </div>

            </div>

        </section>
        </>
    )
}
export default Section1
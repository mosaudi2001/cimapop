import React from "react";
import './Part3.css'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCopyright } from "@fortawesome/free-solid-svg-icons";

const Part3 =()=>{
    return(
        <>
        <section className="owner">
            <div className="container">
                <div className="row">
                    <div className="creator col-lg-12">
                        <p>copy right <FontAwesomeIcon icon={faCopyright}/> 2026. all rights reservedby<span>  mohamed alsaudi</span></p>

                    </div>
                </div>
            </div>
        </section>
        </>
    )
}
export default Part3;
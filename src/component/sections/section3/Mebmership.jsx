import React from "react";
import './Membership.css';


const Member =()=>{
    return(
        <>
        <section className="member">
            <div className="container">
                <div className="row mail-form ">
                    <div className="text col-lg-6 col-md-6">
                        <h1>trial start first 30 days.</h1>
                        <h4>enter your email to create or restart your membership.</h4>
                    </div>
                    <div className="sign col-lg-6 col-md-6">
                        <input placeholder="Enter Your Email" type="email" />
                        <label>
                            <button>get started</button>
                        </label>
                    </div> 
                </div>
            </div>
        </section>
        </>
    )
}
export default Member;
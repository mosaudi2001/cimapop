import React from "react";
import './Movies.css';
import Productfilm from "../pages/product/Productfilm";



const Movies =(props)=>{
    const myfilm =props.film.map((film)=>{
        return(
            <Productfilm key={film.id} id={film.id} type={film.type} poster={film.poster} title={film.title} year={film.year} />
        )
    }
)

    return(
        <>
        <section className="home">
            <div className="container">
                <div className="row">
                    <div className="col-lg12 title">
                        <span>online streaming</span>
                        <h2>upcoming movies</h2>
                    </div>
                </div>
                <div className='row' >{myfilm}</div>
            </div>
        </section>


        </>
    )
}

export default Movies;


import React from "react";
import './Section-best.css';
import Productfilm from "../../pages/product/Productfilm";



const Best =(props)=>{
    const bestmovie=props.bestfilm.slice(1,5,6,0).map((item)=>{
        return(
            <Productfilm key={item.id} id={item.id} type={item.type} poster={item.poster} title={item.title} year={item.year} />
        )
    })

    return(
        <>
        <section className="best">
            <div className="container">
                <div className="row title">
                    <h6>best tv series</h6>
                    <h1>world best tv series</h1>
                </div>
                <div className="row">
                    {bestmovie}
                </div>

            </div>
        </section>

        </>
    )
}
export default Best;
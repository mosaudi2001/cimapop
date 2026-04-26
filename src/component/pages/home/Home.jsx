import React from "react";
import './Home.css'
import Header from "../../header/Header";
import Movies from "../../movies/Movies";
import Best from "../../sections/section-best/Section-best";
import Section1 from "../../sections/section1/Section1";
import Member from "../../sections/section3/Mebmership";
import StoriesMovies from "../../storiesmovie/StoriesMovies";

const Home = (props) => {
    return (
        <>
            <Header />
            <StoriesMovies movies={props.film} />
            {/* <StoriesMovies movies={props.film} type="story" /> */}
            {/* <StoriesMovies movies={props.film} type="netflix" /> */}
            <StoriesMovies movies={props.film} type="auto" />
            <Movies film={props.film} />
            
            <Section1 />
            <Best bestfilm={props.film} />
            <Member />
        </>
    )
}

export default Home;
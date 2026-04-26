import React from "react";
import './Footer.css'
import Part1 from "./part1/Part1";
import Part2 from './part2/Part2';
import Part3 from './part3/Part3'

const Footer =(props)=>{
    return(
        <>
        <Part1 film={props.film}/>
        <Part2/>
        <Part3/>
        </>
    )
}
export default Footer;
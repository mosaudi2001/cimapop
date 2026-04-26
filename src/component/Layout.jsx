import { Outlet } from "react-router-dom";
import Navigation from './navbar/Navbar';
import Footer from './footer/Footer';
import ScrollButtons from "./scrollbuttons/ScrollButtons";

const Layout =(props)=>{
    return(
        <>
        <Navigation film={props.film}/>
        <Outlet/>
        <ScrollButtons/>
        <Footer film={props.film}/>
        </>
    )
}
export default Layout;
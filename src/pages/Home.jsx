import './styles/Home.css'
import { NavLink } from "react-router-dom";
import { BellIcon, CameraIcon, ChatIcon, ComunityIcon, TeamsIcon } from "../components/Icons";
import { NavOptions } from '../components/NavOptions';

export function Home () {
    return (
        <section className="container-home">
            <NavOptions />
        </section>
    )
}
import { NavLink } from "react-router-dom"
import { TeamsIcon, ChatIcon, CameraIcon, ComunityIcon, BellIcon } from "./Icons"
import './styles/NavOptions.css'
export function NavOptions () {
    return (
        <nav className="nav-options">
            <TeamsIcon />
            <div>
                <NavLink to={'/chat'}>
                    <ChatIcon />
                </NavLink>
                <span>Chat</span>
            </div>
            <div>
                <NavLink to={'/meeting'}>
                    <CameraIcon />
                </NavLink>
                <span>Reunirse</span>
            </div>
            <div>
                <NavLink to={'/comunities'}>
                    <ComunityIcon />
                </NavLink>
                <span>Comunidades</span>
            </div>
            <div>
                <NavLink to={'/activity'}>
                    <BellIcon />
                </NavLink>
                <span>Actividad</span>
            </div>
        </nav>
    )
}
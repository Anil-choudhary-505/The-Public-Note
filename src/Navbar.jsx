import './Navbar.css';
import logoImg from './assets/logo.svg';
function Navbar(){ 
    return (
        <div className="Navbar">
            <button className="logo">
                <img src={logoImg} alt="logo" />
                <b className='gradient-text'>The Public Note</b>
            </button>   
            <nav>
            <ul className="nav-links">
                <li id="Home"><a href="/" >Home</a></li>
                <li id="About" ><a href="/about" >About</a></li>
                <li id="Contact"><a href="">Contact</a></li>
            </ul>
        </nav>
        </div>
    );
}


export default Navbar;
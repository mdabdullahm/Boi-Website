import { NavLink } from "react-router-dom";

const Navbar = () => {
    const getNavLinkClass = ({ isActive }) => {
        return isActive 
            ? "text-[#23BE0A] font-bold border-2 border-[#23BE0A] rounded-lg px-4 py-2"
            : "px-4 py-2";
    };

    const links = <>
        <li><NavLink to="/" className={getNavLinkClass}>Home</NavLink></li>
        <li><NavLink to="/listed-books" className={getNavLinkClass}>Listed Books</NavLink></li>
        <li><NavLink to="/dashboard" className={getNavLinkClass}>Pages to read</NavLink></li> 
    </>

    return (
        <div className="navbar bg-base-100 py-4">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /></svg>
                    </div>
                    <ul tabIndex={0} className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow space-y-2">
                        {links}
                    </ul>
                </div>
                <a className="btn btn-ghost text-2xl lg:text-3xl font-bold">Book Vibe</a>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal space-x-4">
                    {links}
                </ul>
            </div>
            <div className="navbar-end space-x-2">
                <a className="btn bg-[#23BE0A] hover:bg-[#1e9d09] text-white px-6">Sign In</a>
                <a className="btn bg-[#59C6D2] hover:bg-[#4aa9b6] text-white px-6">Sign Up</a>
            </div>
        </div>
    );
};

export default Navbar;
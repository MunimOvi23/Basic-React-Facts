import React from 'react';
import { FaReact } from "react-icons/fa6";

const Navbar = () => {
    return (
        <div>
            
            <div className="navbar bg-neutral text-neutral-content">
                <div className='w-7 h-7 flex justify-center items-center text-[#61DAFB] cursor-pointer'><FaReact /></div>
                <button className="text-xl text-[#61DAFB] font-bold flex justify-center items-center cursor-pointer">ReactFacts</button>
            </div>
        </div>
    );
};

export default Navbar;


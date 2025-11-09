import React from 'react';

const Body = () => {
    return (
        <div className="relative bg-[#282D35] min-h-screen w-screen overflow-hidden p-0 pl-14 pt-16">
            {/* 200x200 background image with color base */}
            <div className="absolute top-20 -right-0 w-[200px] h-[400px] bg-[#282D3505]">
                <div
                    className="w-full h-full bg-[url('./assets/reactjs-icon.png')] bg-cover bg-center"
                ></div>
            </div>

            {/* Content */}
            <div className="relative z-10 text-white">
                <h1 className="text-4xl font-bold mb-6">Fun Facts About React</h1>
                <div className="p-6">
                    <ul className="list-disc list-inside space-y-4 text-lg">
                        <li className="text-[#61DAFB]"><span className="text-white">Was first released in 2013</span></li>
                        <li className="text-[#61DAFB]"><span className="text-white">Was originally created by Jordan Walke</span></li>
                        <li className="text-[#61DAFB]"><span className="text-white">Has well over 200K stars on GitHub</span></li>
                        <li className="text-[#61DAFB]"><span className="text-white">Is maintained by Meta</span></li>
                        <li className="text-[#61DAFB]"><span className="text-white">Powers thousands of enterprise apps, including mobile apps</span></li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Body;

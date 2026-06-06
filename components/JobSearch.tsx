"use client";

import React from "react";
import { Search, MapPin } from "lucide-react";


const JobSearch = () => {
    return (
        <section className="w-full flex justify-center px-4 mt-12 mb-7">

            {/* Container */}
            <div className="w-full max-w-5xl rounded-3xl p-6 md:p-8 
        bg-linear-to-r from-blue-100 via-cyan-100 to-green-100
        border border-cyan-200 shadow-lg">

                {/* Search Row */}
                <div className="flex flex-col md:flex-row gap-4">

                    {/* Job Input */}
                    <div className="flex items-center gap-2 bg-white rounded-full px-4 py-3 flex-1 border border-gray-200">
                        <Search className="w-5 h-5 text-cyan-600" />
                        <input
                            type="text"
                            placeholder="Job title, skills, or company"
                            className="w-full outline-none text-sm"
                        />
                    </div>

                    {/* Location Input */}
                    <div className="flex items-center gap-2 bg-white rounded-full px-4 py-3 flex-1 border border-gray-200">
                        <MapPin className="w-5 h-5 text-cyan-600" />
                        <input
                            type="text"
                            placeholder="Location or remote"
                            className="w-full outline-none text-sm"
                        />
                    </div>

                    {/* Button */}
                    <button className="px-6 py-3 rounded-full text-white font-medium 
            bg-linear-to-r from-blue-600 to-cyan-500 
            hover:opacity-90 transition shadow-md">
                        Search
                    </button>

                </div>
            </div>
        </section>
    );
};

export default JobSearch;
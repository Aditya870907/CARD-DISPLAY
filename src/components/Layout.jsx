import React from "react";
import Navbar from "./Navbar";
import Home from "../pages/Home";

// This component now controls the overall page layout.
function Layout() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Main content area */}
      <div className="mt-24 px-20 pb-20">
        {/* 1. The Home component (main image card) is rendered here. */}
        <Home />

        {/* 2. The Stats Bar is now here, sitting OUTSIDE and BELOW the Home component. */}
        <div className="mt-12">
          {" "}
          {/* mt-12 creates space between the card above and this stats bar */}
          <div className="bg-black rounded-2xl px-12 py-3 w-full">
            <div className="grid grid-cols-4 gap-8">
              {/* Students Assisted */}
              <div className="text-center">
                <div className="text-3xl font-bold text-[#E85749] mb-2">
                  20K+
                </div>
                <div className="text-white text-sm font-medium leading-tight">
                  Students Assisted
                </div>
              </div>
              {/* Years of Combined Experience */}
              <div className="text-center">
                <div className="text-3xl font-bold text-[#E85749] mb-2">
                  30+
                </div>
                <div className="text-white text-sm font-medium leading-tight">
                  Years of Combined Experience
                </div>
              </div>
              {/* Industry Experts */}
              <div className="text-center">
                <div className="text-3xl font-bold text-[#E85749] mb-2">
                  100+
                </div>
                <div className="text-white text-sm font-medium leading-tight">
                  Industry Experts
                </div>
              </div>
              {/* Universities */}
              <div className="text-center">
                <div className="text-3xl font-bold text-[#E85749] mb-2">
                  500+
                </div>
                <div className="text-white text-sm font-medium leading-tight">
                  Universities
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Layout;

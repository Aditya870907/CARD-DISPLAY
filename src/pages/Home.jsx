import React from "react";
import CardAnimation from "../components/CardAnimation";

function Home() {
  return (
    <div
      className="h-[80vh] bg-cover bg-center bg-no-repeat px-20 shadow-2xl rounded-2xl"
      style={{
        backgroundImage: "url('/Mask group (2).png')",
        boxShadow: "0 0 50px rgba(0, 0, 0, 0.3)",
      }}
    >
      <div className="w-full mx-auto px-4 sm:px-6">
        <div className="flex items-start justify-between pt-20">
          {/* Left side - Text content */}
          <div className="flex-1 max-w-2xl">
            <div className="flex items-center mb-4">
              <img
                src="/Rocket.png"
                alt="Rocket Icon"
                className="w-5 h-5 mr-2"
              />
              <span className="text-[#E85749] font-medium text-sm">
                Exclusively Created Programs
              </span>
            </div>

            <h1 className="text-7xl font-bold text-gray-900">
              <span className="text-black">India's</span>{" "}
              <span className="text-[#E85749]">#1</span>
              <span className="text-black text-4xl block mt-2">
                Career Accelerator
              </span>
            </h1>

            <p className="text-sm text-[#737373] mt-4">
              We offer industry-leading & career-focused training, internship to
              enhance your skills, secure a meaningful career, and bring your
              study-abroad dream a reality.
            </p>

            <button className="bg-[#E85749] hover:bg-red-600 text-white px-6 py-2.5 rounded-xl text-sm font-medium transition-colors duration-200 mt-10">
              Start Your Journey
            </button>
          </div>

          {/* Right side - Cards */}
          <div className="flex-1 ml-12">
            <div className="max-w-md mx-auto">
              <CardAnimation />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;

import React from "react";
import { Outlet } from "react-router-dom";
import Header from "@/components/header";
import { FaLinkedin, FaGithub, FaTwitter } from "react-icons/fa";

const AppLayout = () => {
  return (
    <div>
      {/* Background Grid or Design */}
      <div className="grid-background"></div>

      {/* Main Content */}
      <main className="min-h-screen container">
        <Header />
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="w-full bg-gradient-to-b from-transparent to-[#0a0a0a] text-gray-400 py-4 px-4 border-t border-gray-800 mt-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
          <div className="text-center md:text-left">
            <img
              src="/logo.png"
              alt="HireHub Logo"
              className="h-14 w-auto object-contain hover:scale-110 transition-transform duration-300"
            />
            <p className="text-gray-500 text-xs mt-1">Dream. Apply. Achieve.</p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-gray-400">
            <a href="/jobs" className="hover:text-white transition-colors">
              Jobs
            </a>
            <a href="/post-job" className="hover:text-white transition-colors">
              Post Job
            </a>
            <a href="/about" className="hover:text-white transition-colors">
              About
            </a>
            <a href="/contact" className="hover:text-white transition-colors">
              Contact
            </a>
          </div>

          <div className="flex items-center gap-5 text-gray-400 text-2xl">
            <FaLinkedin className="hover:text-blue-400 hover:scale-110 transition-transform" />
            <FaGithub className="hover:text-blue-400 hover:scale-110 transition-transform" />
            <FaTwitter className="hover:text-blue-400 hover:scale-110 transition-transform" />
          </div>
        </div>

        <div className="p-4 text-center mt-6 text-sm text-gray-500">
          {"<Reimagined /> with ♥️ by Team Talentico"}
        </div>
      </footer>
    </div>
  );
};

export default AppLayout;

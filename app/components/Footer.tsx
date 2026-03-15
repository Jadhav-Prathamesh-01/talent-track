import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Large Background Text */}
      <div className="absolute -bottom-20 left-0 right-0 pointer-events-none">
        <h2 className="text-[200px] sm:text-[250px] md:text-[300px] lg:text-[350px] font-bold text-gray-200 opacity-40 leading-none whitespace-nowrap overflow-hidden select-none">
          Talent
        </h2>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Desktop Layout */}
        <div className="hidden md:flex justify-between gap-8">
          {/* Left Section */}
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-6">
              <Image
                src="/talentrack-logo.svg"
                alt="TalentTrack Logo"
                width={150}
                height={40}
                className="h-8 w-auto"
              />
              <span className="text-gray-500 text-sm hidden sm:inline">
                | Streamline Hiring, Empower Teams.
              </span>
            </div>

            {/* Social Icons */}
            <div className="flex gap-4 mb-8">
              <a
                href="https://www.linkedin.com/in/mangesh-hogale-a2a472314/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
            </div>

            {/* Copyright */}
            <p className="text-gray-500 text-sm">
              © 2025 TalentTrack | Webdesigned by <span className="font-semibold">Mangesh</span> | All rights reserved
            </p>
          </div>

          {/* Right Section */}
          <div className="flex flex-col gap-4 text-right">
            <h3 className="font-bold text-gray-900 text-lg mb-2">Quick Links</h3>
            <Link href="/dashboard" className="text-gray-600 hover:text-gray-900 transition-colors">
              Dashboard
            </Link>
            <Link href="/add-candidate" className="text-gray-600 hover:text-gray-900 transition-colors">
              Add Candidate
            </Link>
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="md:hidden">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-6">
            <Image
              src="/talentrack-logo.svg"
              alt="TalentTrack Logo"
              width={150}
              height={40}
              className="h-8 w-auto"
            />
          </div>

          {/* Social Icons and Quick Links */}
          <div className="flex items-start justify-between mb-8">
            {/* LinkedIn Icon */}
            <a
              href="https://www.linkedin.com/in/mangesh-hogale-a2a472314/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors flex-shrink-0"
              aria-label="LinkedIn"
            >
              <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>

            {/* Quick Links */}
            <div className="flex flex-col gap-3 ml-6">
              <h3 className="font-bold text-gray-900 text-base">Quick Links</h3>
              <Link href="/dashboard" className="text-gray-600 hover:text-gray-900 transition-colors text-sm">
                Dashboard
              </Link>
              <Link href="/add-candidate" className="text-gray-600 hover:text-gray-900 transition-colors text-sm">
                Add Candidate
              </Link>
            </div>
          </div>

          {/* Copyright */}
          <p className="text-gray-500 text-xs">
            © 2025 TalentTrack | Webdesigned by <span className="font-semibold">Mangesh</span> | All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
}

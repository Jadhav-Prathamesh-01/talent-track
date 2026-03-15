'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

export default function Navbar() {
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  // Check authentication status
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch('/api/auth/me');
        const data = await response.json();
        
        if (data.success) {
          setUser(data.user);
        } else {
          setUser(null);
        }
      } catch (error) {
        console.error('Auth check error:', error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  // Handle scroll
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down
        setIsVisible(false);
        setIsMenuOpen(false);
        setShowProfileMenu(false);
      } else {
        // Scrolling up
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollY]);

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      setUser(null);
      setShowProfileMenu(false);
      router.push('/');
      router.refresh();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className="bg-white/80 backdrop-blur-md shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <Link href="/">
                <Image
                  src="/talentrack-logo.svg"
                  alt="TalentTrack Logo"
                  width={150}
                  height={40}
                  className="h-8 w-auto cursor-pointer"
                />
              </Link>
            </div>

            {/* Desktop Buttons */}
            <div className="hidden md:flex items-center gap-4">
              {loading ? (
                <div className="px-6 py-2 text-gray-400">Loading...</div>
              ) : user ? (
                <>
                  {/* Show Dashboard only for admin */}
                  {user.role === 'admin' && (
                    <Link href="/dashboard" className="px-6 py-2 text-gray-900 font-medium hover:text-gray-600 transition-colors">
                      Dashboard
                    </Link>
                  )}
                  
                  {/* Show Add Candidate for all logged-in users */}
                  <Link href="/add-candidate" className="px-6 py-2.5 bg-[#b4ff39] hover:bg-[#a3ef28] text-gray-900 font-semibold rounded-full transition-colors duration-200">
                    Add Candidate
                  </Link>

                  {/* Profile Circle with Dropdown */}
                  <div className="relative">
                    <button
                      onClick={() => setShowProfileMenu(!showProfileMenu)}
                      className="w-10 h-10 rounded-full bg-[#b4ff39] text-gray-900 font-semibold flex items-center justify-center hover:bg-[#a3ef28] transition-colors"
                    >
                      {getInitials(user.name)}
                    </button>

                    {/* Dropdown Menu */}
                    {showProfileMenu && (
                      <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 border border-gray-200">
                        <div className="px-4 py-2 border-b border-gray-200">
                          <p className="font-semibold text-gray-900">{user.name}</p>
                          <p className="text-sm text-gray-600">{user.email}</p>
                        </div>
                        <button
                          onClick={handleLogout}
                          className="w-full text-left px-4 py-2 text-gray-900 hover:bg-gray-100 transition-colors"
                        >
                          Logout
                        </button>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <>
                  {/* Show Login button when not logged in */}
                  <Link href="/login" className="px-6 py-2.5 bg-[#b4ff39] hover:bg-[#a3ef28] text-gray-900 font-semibold rounded-full transition-colors duration-200">
                    Login
                  </Link>
                </>
              )}
            </div>

            {/* Hamburger Menu Button */}
            <button
              className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              <span
                className={`w-6 h-0.5 bg-gray-900 transition-all duration-300 ${
                  isMenuOpen ? 'rotate-45 translate-y-2' : ''
                }`}
              ></span>
              <span
                className={`w-6 h-0.5 bg-gray-900 transition-all duration-300 ${
                  isMenuOpen ? 'opacity-0' : ''
                }`}
              ></span>
              <span
                className={`w-6 h-0.5 bg-gray-900 transition-all duration-300 ${
                  isMenuOpen ? '-rotate-45 -translate-y-2' : ''
                }`}
              ></span>
            </button>
          </div>

          {/* Mobile Menu */}
          <div
            className={`md:hidden overflow-hidden transition-all duration-300 ${
              isMenuOpen ? 'max-h-96 py-4' : 'max-h-0'
            }`}
          >
            <div className="flex flex-col gap-3">
              {loading ? (
                <div className="px-6 py-2 text-gray-400">Loading...</div>
              ) : user ? (
                <>
                  {/* Profile Info */}
                  <div className="px-6 py-2 border-b border-gray-200">
                    <p className="font-semibold text-gray-900">{user.name}</p>
                    <p className="text-sm text-gray-600">{user.email}</p>
                  </div>

                  {/* Show Dashboard only for admin */}
                  {user.role === 'admin' && (
                    <Link href="/dashboard" className="w-full px-6 py-2 text-gray-900 font-medium hover:bg-gray-100 transition-colors rounded-lg text-left">
                      Dashboard
                    </Link>
                  )}
                  
                  {/* Show Add Candidate for all logged-in users */}
                  <Link href="/add-candidate" className="w-full px-6 py-2.5 bg-[#b4ff39] hover:bg-[#a3ef28] text-gray-900 font-semibold rounded-full transition-colors duration-200 text-center">
                    Add Candidate
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="w-full px-6 py-2 text-gray-900 font-medium hover:bg-gray-100 transition-colors rounded-lg text-left"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  {/* Show Login button when not logged in */}
                  <Link href="/login" className="w-full px-6 py-2.5 bg-[#b4ff39] hover:bg-[#a3ef28] text-gray-900 font-semibold rounded-full transition-colors duration-200 text-center">
                    Login
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

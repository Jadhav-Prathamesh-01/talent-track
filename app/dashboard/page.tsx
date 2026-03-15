'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

interface Candidate {
  _id: string;
  candidateName: string;
  department: string;
  mobileNumber: string;
  emailId: string;
  interviewDate: string;
  createdAt: string;
  expectedCTC: number;
  registrationFee: number;
}

export default function Dashboard() {
  const router = useRouter();
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(true);
  const [authLoading, setAuthLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    today: 0,
    interviewsToday: 0,
  });

  // Check authentication and authorization
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch('/api/auth/me');
        const data = await response.json();
        
        if (!data.success || data.user.role !== 'admin') {
          // Not authenticated or not admin, redirect to login
          router.push('/login');
          return;
        }
        
        setAuthLoading(false);
      } catch (error) {
        console.error('Auth check error:', error);
        router.push('/login');
      }
    };

    checkAuth();
  }, [router]);

  useEffect(() => {
    if (!authLoading) {
      fetchCandidates();
    }
  }, [authLoading]);

  const fetchCandidates = async () => {
    try {
      const response = await fetch('/api/candidates');
      const data = await response.json();
      
      if (data.success) {
        const candidateList = data.data;
        setCandidates(candidateList);
        
        // Calculate stats
        const today = new Date().toDateString();
        const addedToday = candidateList.filter((c: Candidate) => 
          new Date(c.createdAt).toDateString() === today
        ).length;
        
        const interviewsToday = candidateList.filter((c: Candidate) => 
          new Date(c.interviewDate).toDateString() === today
        ).length;
        
        setStats({
          total: candidateList.length,
          today: addedToday,
          interviewsToday: interviewsToday,
        });
      }
    } catch (error) {
      console.error('Error fetching candidates:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  if (authLoading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-white text-gray-900 px-4 sm:px-6 lg:px-8 py-8 pt-24">
          <div className="max-w-7xl mx-auto">
            <p className="text-gray-600">Checking access...</p>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-white text-gray-900 px-4 sm:px-6 lg:px-8 py-8 pt-24">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold mb-2 text-gray-900">Dashboard</h1>
            <p className="text-gray-600">Candidate Management Overview</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Total Candidates */}
            <div className="p-6">
              <h3 className="text-gray-700 text-sm font-semibold mb-4">Total Candidates</h3>
              <p className="text-4xl font-bold text-gray-900">{stats.total}</p>
              <p className="text-gray-600 text-sm mt-2">All registered candidates</p>
            </div>

            {/* Candidates Added Today */}
            <div className="p-6">
              <h3 className="text-gray-700 text-sm font-semibold mb-4">Candidates Added Today</h3>
              <p className="text-4xl font-bold text-gray-900">{stats.today}</p>
              <p className="text-gray-600 text-sm mt-2">New registrations today</p>
            </div>

            {/* Interviews Today */}
            <div className="p-6">
              <h3 className="text-gray-700 text-sm font-semibold mb-4">Interviews Today</h3>
              <p className="text-4xl font-bold text-gray-900">{stats.interviewsToday}</p>
              <p className="text-gray-600 text-sm mt-2">Scheduled for today</p>
            </div>
          </div>

          {/* Candidate List */}
          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Candidate List</h2>
              <p className="text-gray-600 text-sm mt-1">All registered candidates</p>
            </div>
            
            <div className="overflow-x-auto">
              {loading ? (
                <div className="flex items-center justify-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#b4ff39]"></div>
                </div>
              ) : candidates.length === 0 ? (
                <div className="text-center py-12">
                  <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                  </svg>
                  <p className="text-gray-600 text-lg">No candidates registered yet</p>
                  <p className="text-gray-500 text-sm mt-2">Start by adding your first candidate</p>
                </div>
              ) : (
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Candidate Name
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Department
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Mobile Number
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Entry Date
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Interview Date
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {candidates.map((candidate, index) => (
                      <tr 
                        key={candidate._id}
                        className="hover:bg-gray-50 transition-colors duration-150"
                      >
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-10 w-10 bg-gradient-to-br from-[#b4ff39] to-[#a3ef28] rounded-full flex items-center justify-center text-gray-900 font-bold">
                              {candidate.candidateName.charAt(0).toUpperCase()}
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">
                                {candidate.candidateName}
                              </div>
                              <div className="text-sm text-gray-600">
                                {candidate.emailId}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{candidate.department}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{candidate.mobileNumber}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{formatDate(candidate.createdAt)}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{formatDate(candidate.interviewDate)}</div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

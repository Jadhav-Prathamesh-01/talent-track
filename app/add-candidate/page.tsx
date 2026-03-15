'use client';

import { useState, useEffect, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Lottie = dynamic(() => import('lottie-react'), { ssr: false });
import animationData from '../../public/candidate.json';

export default function AddCandidate() {
  const router = useRouter();
  const [authLoading, setAuthLoading] = useState(true);
  const [formData, setFormData] = useState({
    candidateName: '',
    department: '',
    address: '',
    mobileNumber: '',
    emailId: '',
    qualification: '',
    currentCompany: '',
    interviewDate: '',
    currentCTC: '',
    expectedCTC: '',
    registrationFee: '',
    employeeName: '',
    collegeAgencySource: '',
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  // Check authentication
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch('/api/auth/me');
        const data = await response.json();
        
        if (!data.success) {
          // Not authenticated, redirect to login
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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      console.log('Submitting form data:', formData);
      
      const response = await fetch('/api/candidates', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      console.log('Response:', data);

      if (data.success) {
        setMessage({ type: 'success', text: 'Candidate registered successfully!' });
        // Reset form
        setFormData({
          candidateName: '',
          department: '',
          address: '',
          mobileNumber: '',
          emailId: '',
          qualification: '',
          currentCompany: '',
          interviewDate: '',
          currentCTC: '',
          expectedCTC: '',
          registrationFee: '',
          employeeName: '',
          collegeAgencySource: '',
        });
      } else {
        setMessage({ type: 'error', text: data.message || 'Failed to add candidate. Please check server logs.' });
      }
    } catch (error) {
      console.error('Submission error:', error);
      setMessage({ type: 'error', text: 'Network error. Please check your connection and server logs.' });
    } finally {
      setLoading(false);
    }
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
      <div className="relative w-full min-h-screen bg-gradient-to-br from-gray-50 via-white to-[#b4ff39]/10 px-4 sm:px-6 lg:px-8 py-12 pb-16 pt-24">
        <div className="max-w-7xl mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Form Section */}
              <div>
                {message.text && (
                  <div
                    className={`mb-6 p-4 rounded-xl font-medium ${
                      message.type === 'success'
                        ? 'bg-[#b4ff39]/20 text-green-800 border border-[#b4ff39]'
                        : 'bg-red-50 text-red-800 border border-red-200'
                    }`}
                  >
                    {message.text}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Candidate Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="candidateName"
                        value={formData.candidateName}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#b4ff39] focus:border-[#b4ff39] transition-all outline-none text-gray-900"
                        placeholder="Enter full name"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Department / Job Role <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="department"
                        value={formData.department}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#b4ff39] focus:border-[#b4ff39] transition-all outline-none text-gray-900"
                        placeholder="e.g., Software Engineer"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Address <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        required
                        rows={2}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#b4ff39] focus:border-[#b4ff39] transition-all outline-none resize-none text-gray-900"
                        placeholder="Full address"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Mobile Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        name="mobileNumber"
                        value={formData.mobileNumber}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#b4ff39] focus:border-[#b4ff39] transition-all outline-none text-gray-900"
                        placeholder="10-digit number"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Email ID <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        name="emailId"
                        value={formData.emailId}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#b4ff39] focus:border-[#b4ff39] transition-all outline-none text-gray-900"
                        placeholder="email@example.com"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Qualification <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="qualification"
                        value={formData.qualification}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#b4ff39] focus:border-[#b4ff39] transition-all outline-none text-gray-900"
                        placeholder="e.g., B.Tech, MBA"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Current Company
                      </label>
                      <input
                        type="text"
                        name="currentCompany"
                        value={formData.currentCompany}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#b4ff39] focus:border-[#b4ff39] transition-all outline-none text-gray-900"
                        placeholder="Company name"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Interview Date <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="date"
                        name="interviewDate"
                        value={formData.interviewDate}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#b4ff39] focus:border-[#b4ff39] transition-all outline-none text-gray-900"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Current CTC
                      </label>
                      <input
                        type="number"
                        name="currentCTC"
                        value={formData.currentCTC}
                        onChange={handleChange}
                        placeholder="In LPA"
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#b4ff39] focus:border-[#b4ff39] transition-all outline-none text-gray-900"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Expected CTC <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="number"
                        name="expectedCTC"
                        value={formData.expectedCTC}
                        onChange={handleChange}
                        required
                        placeholder="In LPA"
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#b4ff39] focus:border-[#b4ff39] transition-all outline-none text-gray-900"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Registration Fee <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="number"
                        name="registrationFee"
                        value={formData.registrationFee}
                        onChange={handleChange}
                        required
                        placeholder="Amount"
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#b4ff39] focus:border-[#b4ff39] transition-all outline-none text-gray-900"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Employee Name (HR) <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="employeeName"
                        value={formData.employeeName}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#b4ff39] focus:border-[#b4ff39] transition-all outline-none text-gray-900"
                        placeholder="HR name"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        College / Agency Source <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="collegeAgencySource"
                        value={formData.collegeAgencySource}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#b4ff39] focus:border-[#b4ff39] transition-all outline-none text-gray-900"
                        placeholder="Source"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 bg-gradient-to-r from-[#b4ff39] to-[#a3ef28] hover:from-[#a3ef28] hover:to-[#92de17] text-gray-900 font-bold rounded-full transition-all duration-300 text-lg disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
                  >
                    {loading ? 'Submitting...' : 'Register Candidate'}
                  </button>
                </form>
              </div>

              {/* Animation Section */}
              <div className="hidden lg:flex items-center justify-center">
                <div className="w-full max-w-md">
                  <Lottie animationData={animationData} loop={true} />
                </div>
              </div>
            </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

import Image from "next/image";
import Link from "next/link";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <div className="relative w-full min-h-screen bg-white px-4 sm:px-6 lg:px-8 py-8 pb-16 pt-24">
        {/* Header Section */}
        <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-8 mb-8">
          {/* Left: Main Heading */}
          <div className="flex-1 max-w-3xl">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-6">
              Reach for smarter, faster<br />hiring with our applicant<br />tracking system
            </h1>
            <Link href="/dashboard" className="inline-block bg-[#b4ff39] hover:bg-[#a3ef28] text-gray-900 font-semibold px-6 py-2.5 rounded-full transition-colors duration-200 text-sm sm:text-base">
              Product Overview
            </Link>
          </div>
          
          {/* Right: Subheading */}
          <div className="lg:max-w-sm">
            <p className="text-lg text-gray-700 leading-relaxed">
              An ATS recruitment system designed by experts, built to your specifications.
            </p>
          </div>
        </div>

        {/* Video Section with Curved Corners */}
        <div className="relative w-full rounded-3xl overflow-hidden shadow-2xl mb-16" style={{ paddingBottom: '56.25%' }}>
          <iframe
            src="https://player.vimeo.com/video/1045162709?autoplay=1&loop=1&background=1&muted=1&autopause=false"
            className="absolute top-0 left-0 w-full h-full"
            style={{
              border: 'none',
            }}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            title="Background Video"
          />
        </div>

        {/* What is Reach ATS Section */}
        <div className="mb-16 text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            What is Reach ATS?
          </h2>
          <p className="text-lg sm:text-xl text-gray-700 leading-relaxed max-w-5xl mx-auto">
            Reach ATS is a powerful and intuitive applicant tracking system designed to accelerate hiring, reduce admin, and provide clear oversight of all live vacancies. With built-in automation and ethical AI at its core, Reach ATS helps teams attract top talent, streamline workflows, and reduce costs without ever compromising on quality.
          </p>
        </div>

        {/* Features Section */}
        <div className="mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-8">
            Flexible, feature-rich software
          </h2>
          
          {/* Features Container */}
          <div className="rounded-3xl p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left: Features List */}
              <div className="space-y-3">
                <Link href="/add-candidate" className="block p-4 cursor-pointer">
                  <span className="font-semibold text-gray-900 border-b-2 border-gray-900 pb-1">Job Requisitions</span>
                </Link>

                <div className="rounded-2xl p-4 hover:bg-white hover:shadow-md transition-all cursor-pointer">
                  <span className="font-medium text-gray-900">Vacancy Management</span>
                </div>

                <Link href="/dashboard" className="block rounded-2xl p-4 hover:bg-white hover:shadow-md transition-all cursor-pointer">
                  <span className="font-medium text-gray-900">Candidate Management Software</span>
                </Link>

                <div className="rounded-2xl p-4 hover:bg-white hover:shadow-md transition-all cursor-pointer">
                  <span className="font-medium text-gray-900">Interview Management</span>
                </div>

                <div className="rounded-2xl p-4 hover:bg-white hover:shadow-md transition-all cursor-pointer">
                  <span className="font-medium text-gray-900">Employee Onboarding Software</span>
                </div>

                <div className="rounded-2xl p-4 hover:bg-white hover:shadow-md transition-all cursor-pointer">
                  <span className="font-medium text-gray-900">Reporting and Analytics</span>
                </div>

                <div className="rounded-2xl p-4 hover:bg-white hover:shadow-md transition-all cursor-pointer">
                  <span className="font-medium text-gray-900">AI Tools</span>
                </div>
              </div>

              {/* Right: Content with Image */}
              <div className="flex flex-col">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Building great teams, together
                </h3>
                <p className="text-gray-700 mb-6">
                  Powerful collaborative tools for a more efficient requisition process.
                </p>
                <Link href="/add-candidate" className="inline-block bg-[#b4ff39] hover:bg-[#a3ef28] text-gray-900 font-semibold px-6 py-2.5 rounded-full transition-colors duration-200 text-sm sm:text-base mb-6 self-start">
                  Job Requisitions
                </Link>
                <div className="relative flex-1 min-h-[400px] rounded-2xl overflow-hidden">
                  <Image
                    src="/Job-Requistions.jpg"
                    alt="Team collaboration"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Find Best People Section */}
        <div className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Image */}
            <div className="relative h-[400px] lg:h-[500px] rounded-3xl overflow-hidden">
              <Image
                src="/Find-Best-People.jpg"
                alt="Find the best people"
                fill
                className="object-cover"
              />
            </div>

            {/* Right: Content */}
            <div className="flex flex-col">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Find the best people for the job every time
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                Elevate your recruitment process with a hiring platform that offers preferential ad rates and unfettered access to candidate attraction experts.
              </p>
              <Link href="/dashboard" className="inline-block bg-[#b4ff39] hover:bg-[#a3ef28] text-gray-900 font-semibold px-8 py-3 rounded-full transition-colors duration-200 text-base self-start">
                Candidate Management
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action Section */}
      <div className="w-full bg-white">
        <div className="relative w-full" style={{ aspectRatio: '16/9' }}>
          <Image
            src="/sucess.avif"
            alt="Start Growth with Talent Track"
            fill
            className="object-contain"
          />
        </div>
        <div className="text-center py-6">
          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight" style={{
            color: '#e5e7eb'
          }}>
            Start The Growth with Talent Track
          </h2>
        </div>
      </div>
    </div>
    <Footer />
    </>
  );
}

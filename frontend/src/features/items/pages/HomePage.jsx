import { Icon } from '@iconify-icon/react'
import { Link, useNavigate } from 'react-router'
import { useState } from 'react'
import Categories from '../components/Categories'
import FeaturedItems from '../components/FeaturedItems'

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/catalogue?search=${encodeURIComponent(searchQuery)}`)
    }
  }

  const backgroundPattern = 'data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23f3e8ff" fill-opacity="0.1"%3E%3Ccircle cx="30" cy="30" r="2"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E'

  return (
    <div>
      {/* Hero Section with Animation */}
      <div className="bg-[#D3D3F1] h-[550px] bg-[url(home-hero-brush.svg)] bg-no-repeat bg-size-[auto_500px] bg-center relative flex justify-center items-center overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          {/* Floating brush strokes animation */}
          <div className="absolute top-10 left-10 w-20 h-20 bg-lavender-200 rounded-full opacity-30 animate-pulse"></div>
          <div className="absolute top-32 right-20 w-16 h-16 bg-lavender-300 rounded-full opacity-40 animate-bounce" style={{animationDelay: '0.5s'}}></div>
          <div className="absolute bottom-32 left-1/4 w-12 h-12 bg-lavender-400 rounded-full opacity-50 animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute bottom-20 right-1/3 w-8 h-8 bg-lavender-500 rounded-full opacity-60 animate-bounce" style={{animationDelay: '1.5s'}}></div>
          
          {/* Animated brush stroke effect */}
          <div className="absolute inset-0 bg-[url(home-hero-brush.svg)] bg-no-repeat bg-size-[auto_500px] bg-center animate-pulse opacity-70"></div>
        </div>

        <div className="relative z-10 animate-fade-in">
          <h1 className="font-display-7xl text-center">
            What's on
            {' '}
            <br></br>
            your
            {' '}
            <i className="text-lavender-500 animate-pulse"> Shelf</i>
            {' '}
            today Buddy?
          </h1>
          <p className="mt-8 mb-10 text-center animate-fade-in" style={{animationDelay: '0.3s'}}>
            Buy/Sell/Rent books, tools, and games within the community and connect with each other.
          </p>
          
          {/* Search Box */}
          <div className="mb-8 animate-fade-in" style={{animationDelay: '0.6s'}}>
            <form onSubmit={handleSearch} className="relative flex items-center max-w-md mx-auto">
              <input
                type="text"
                placeholder="Search books, tools, games..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full border-2 border-white bg-white/90 backdrop-blur-sm pl-4 pr-12 py-3 rounded-xl focus:outline-none focus:border-lavender-500 focus:bg-white transition-all shadow-lg"
              />
              <button 
                type="submit"
                className="absolute right-2 p-2 text-lavender-500 hover:text-lavender-600 transition-colors"
              >
                <Icon icon="heroicons:magnifying-glass" className="text-xl" />
              </button>
            </form>
          </div>

          <div className="flex justify-center animate-fade-in" style={{animationDelay: '0.9s'}}>
            <Link
              to="/catalogue"
              type="button"
              className="rounded-lg w-fit bg-lavender-500 px-6 py-3 text-white flex flex-row items-center justify-center gap-2 hover:bg-lavender-600 transition-all transform hover:scale-105 shadow-lg"
            >
              <span>View listings</span>
              <Icon icon="heroicons:arrow-right" />
            </Link>
          </div>
        </div>
        
        <img
          src="home-hero-illustration.svg"
          className="ml-[-40px] h-[400px] relative z-10 animate-float"
        />
      </div>

      <div className="flex flex-row justify-center mt-8">
        <main className="w-[1280px] flex flex-col gap-10">
          <Categories />
          <FeaturedItems />
        </main>
      </div>

      {/* About Us Section: Icons and Text Only */}
      <section className="py-20 mt-16 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          {/* Subtle Organic Background */}
          <div 
            className="absolute inset-0 opacity-50"
            style={{ backgroundImage: `url(${backgroundPattern})` }}
          ></div>
          
          {/* Header with a Dash of Personality */}
          <div className="text-center mb-16 relative z-10">
            <h2 className="text-5xl font-bold text-gray-900 mb-4 inline-block relative pb-4 after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:transform after:-translate-x-1/2 after:w-20 after:h-1 after:bg-gradient-to-r after:from-lavender-500 after:to-purple-500">
              Hey, Meet CollegeBuddy
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed italic">
              CollegeBuddy is your go-to spot on campus for trading stuff like books, tools, and games. It's easy to buy, sell, or rent at low prices. Plus, chat with classmates and alumni to make new friends and get advice.
            </p>
          </div>

          {/* Balanced Grid with Icons and Text */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
            <div className="group bg-white p-8 rounded-2xl shadow-md text-center cursor-pointer transform transition-all duration-500 hover:shadow-xl hover:-translate-y-2 border border-gray-100 animate-wobble-in" style={{animationDelay: '0.1s'}}>
              <div className="w-16 h-16 bg-gradient-to-br from-lavender-100 to-lavender-200 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:rotate-6 transition-transform">
                <Icon icon="heroicons:book-open" className="w-8 h-8 text-lavender-600 group-hover:scale-110 transition-transform" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-lavender-600 transition-colors">Trade Your Items</h3>
              <p className="text-gray-600 leading-relaxed px-4">
                List books, tools, or games you don't need. Someone else can buy, rent, or borrow them for a small fee.
              </p>
            </div>
            
            <div className="group bg-white p-8 rounded-2xl shadow-md text-center cursor-pointer transform transition-all duration-500 hover:shadow-xl hover:-translate-y-2 border border-gray-100 animate-wobble-in" style={{animationDelay: '0.2s'}}>
              <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:rotate-6 transition-transform">
                <Icon icon="heroicons:users" className="w-8 h-8 text-blue-600 group-hover:scale-110 transition-transform" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">Connect Easily</h3>
              <p className="text-gray-600 leading-relaxed px-4">
                Find classmates or alumni nearby. Share tips, make study groups, or just chat about campus life.
              </p>
            </div>
            
            <div className="group bg-white p-8 rounded-2xl shadow-md text-center cursor-pointer transform transition-all duration-500 hover:shadow-xl hover:-translate-y-2 border border-gray-100 animate-wobble-in" style={{animationDelay: '0.3s'}}>
              <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-green-200 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:rotate-6 transition-transform">
                <Icon icon="heroicons:currency-dollar" className="w-8 h-8 text-green-600 group-hover:scale-110 transition-transform" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-green-600 transition-colors">Save Some Cash</h3>
              <p className="text-gray-600 leading-relaxed px-4">
                Get what you need without spending much. Rent for cheap or buy used items from trusted folks on campus.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Simplified and Creative Contribute Section: Minimalist with Playful Touches - Lavender Theme */}
      <section className="py-4 mt-16 bg-gradient-to-br from-lavender-50 via-white to-lavender-100 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          {/* Whimsical Floating Icons */}
          <div className="absolute top-10 left-1/4 w-12 h-12 text-lavender-400 animate-bounce">
            <Icon icon="heroicons:code-bracket" className="w-full h-full" />
          </div>
          <div className="absolute bottom-10 right-1/4 w-10 h-10 text-lavender-500 animate-pulse" style={{animationDelay: '1s'}}>
            <Icon icon="heroicons:light-bulb" className="w-full h-full" />
          </div>
          
          <div className="mb-12 animate-fade-in-up">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Join the Fun—Contribute!</h2>
            <p className="text-xl text-gray-700 leading-relaxed max-w-2xl mx-auto">
              We're just getting started, and your ideas could shape CollegeBuddy. Dive into our GitHub repo, share your magic, and let's build something awesome together.
            </p>
          </div>
          
          {/* Simple Creative Cards: Stacked with Subtle Hover */}
          <div className="grid md:grid-cols-3 gap-6 mb-5">
            <div className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 border border-lavender-100 animate-wobble-in" style={{animationDelay: '0.1s'}}>
              <Icon icon="heroicons:code-bracket" className="w-12 h-12 mx-auto mb-3 text-lavender-600 group-hover:rotate-12 transition-transform" />
              <h3 className="text-xl font-semibold mb-2 text-gray-800">Code Away</h3>
              <p className="text-sm text-gray-600">Add features, fix quirks—your code sparks change.</p>
            </div>
            
            <div className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 border border-lavender-100 animate-wobble-in" style={{animationDelay: '0.2s'}}>
              <Icon icon="heroicons:document-text" className="w-12 h-12 mx-auto mb-3 text-lavender-600 group-hover:rotate-12 transition-transform" />
              <h3 className="text-xl font-semibold mb-2 text-gray-800">Write Guides</h3>
              <p className="text-sm text-gray-600">Help others join—docs make it easy for all.</p>
            </div>
            
            <div className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 border border-lavender-100 animate-wobble-in" style={{animationDelay: '0.3s'}}>
              <Icon icon="heroicons:bug-ant" className="w-12 h-12 mx-auto mb-3 text-lavender-600 group-hover:rotate-12 transition-transform" />
              <h3 className="text-xl font-semibold mb-2 text-gray-800">Hunt Bugs</h3>
              <p className="text-sm text-gray-600">Spot issues, test vibes—keep it smooth sailing.</p>
            </div>
          </div>
        
          {/* Clean CTA with Creative Button */}
          <div className="flex flex-col sm:flex-row gap-2 justify-center items-center animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            <a
              href="https://github.com/pie-1/AAD_project.git"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 bg-lavender-500 text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-lavender-500/50 transition-all duration-300 transform hover:scale-105 hover:bg-lavender-600"
            >
              <Icon icon="logos:github-icon" className="w-5 h-5 group-hover:rotate-360 transition-transform" />
              <span>Explore Repo</span>
            </a>
            
            <a
              href="https://github.com/pie-1/AAD_project/issues"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 bg-transparent border-2 border-lavender-500 text-lavender-500 px-8 py-4 rounded-full font-semibold hover:bg-lavender-500 hover:text-white transition-all duration-300 transform hover:scale-105"
            >
              <Icon icon="heroicons:plus-circle" className="w-5 h-5 group-hover:animate-ping" />
              <span>Add Idea</span>
            </a>
          </div>
          
          <div className="mt-8 text-sm text-gray-500 italic">
            <p>Your spark could light up campuses everywhere! 🚀</p>
          </div>
        </div>
      </section>

      {/* Updated Custom CSS for More Organic Animations */}
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes wobble-in {
          0% {
            opacity: 0;
            transform: translateY(20px) rotate(-2deg);
          }
          50% {
            transform: translateY(-5px) rotate(1deg);
          }
          100% {
            opacity: 1;
            transform: translateY(0) rotate(0deg);
          }
        }

        @keyframes float-slow {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-15px) rotate(5deg);
          }
        }

        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(-3deg); }
        }
        
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
          opacity: 0;
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        .animate-fade-in-up {
          animation: fade-in-up 1s ease-out forwards;
          opacity: 0;
        }

        .animate-wobble-in {
          animation: wobble-in 0.8s ease-out forwards;
          opacity: 0;
        }

        .animate-float-slow {
          animation: float-slow 6s ease-in-out infinite;
        }

        .animate-bounce-slow {
          animation: bounce-slow 5s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}

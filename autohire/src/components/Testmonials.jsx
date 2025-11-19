import Dummyprofile from "../assets/Dummyprofile.png";

function Testmonials() {
  return (
    <>
      <section
        id="testimonials"
        className="py-16 sm:py-24 bg-gray-900 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-glow mb-6">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Trusted by Industry Leaders
              </span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto">
              See how companies are revolutionizing their hiring with our AI
              technology.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="glass rounded-2xl p-8 card-3d">
              <div className="flex items-center mb-6">
                <div className="flex text-yellow-400 text-lg">
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                </div>
              </div>
              <p className="text-gray-300 mb-6 leading-relaxed">
                "ResumeAI has completely transformed our hiring process. We're
                now screening candidates 15x faster with better accuracy than
                ever before."
              </p>
              <div className="flex items-center">
                <img
                  className="h-12 w-12 rounded-full border-2 border-cyan-400"
                  src={Dummyprofile}
                  alt="Sarah Chen"
                />
                <div className="ml-4">
                  <p className="text-white font-semibold">Sarah Chen</p>
                  <p className="text-gray-400 text-sm">
                    VP of Talent, TechCorp
                  </p>
                </div>
              </div>
            </div>
            <div className="glass rounded-2xl p-8 card-3d">
              <div className="flex items-center mb-6">
                <div className="flex text-yellow-400 text-lg">
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                </div>
              </div>
              <p className="text-gray-300 mb-6 leading-relaxed">
                "The AI accuracy is phenomenal. It consistently identifies top
                candidates that we would have missed in manual screening."
              </p>
              <div className="flex items-center">
                <img
                  className="h-12 w-12 rounded-full border-2 border-purple-500"
                  src={Dummyprofile}
                  alt="Marcus Rodriguez"
                />
                <div className="ml-4">
                  <p className="text-white font-semibold">Marcus Rodriguez</p>
                  <p className="text-gray-400 text-sm">Head of HR, InnovateLab</p>
                </div>
              </div>
            </div>
            <div className="glass rounded-2xl p-8 card-3d">
              <div className="flex items-center mb-6">
                <div className="flex text-yellow-400 text-lg">
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                </div>
              </div>
              <p className="text-gray-300 mb-6 leading-relaxed">
                "ROI was immediate. Our time-to-hire decreased by 70% and
                candidate quality improved dramatically."
              </p>
              <div className="flex items-center">
                <img
                  className="h-12 w-12 rounded-full border-2 border-green-400"
                  src={Dummyprofile}
                  alt="Emily Watson"
                />
                <div className="ml-4">
                  <p className="text-white font-semibold">Emily Watson</p>
                  <p className="text-gray-400 text-sm">
                    Chief People Officer, ScaleUp
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Testmonials;

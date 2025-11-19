
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBrain,
  faBolt,
  faChartLine,
  faShieldAlt,
  faCogs,
  faUsers,
} from '@fortawesome/free-solid-svg-icons';

function Features() {
  return (
    <section id="features" className="py-16 sm:py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-glow mb-6">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Next-Gen AI Features
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto">
            Powered by advanced machine learning algorithms and neural networks for unparalleled accuracy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
    
          <div className="glass rounded-2xl p-8 card-3d hover:glow transition-all duration-300">
            <div className="w-16 h-16 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl flex items-center justify-center mb-6 glow">
              <FontAwesomeIcon icon={faBrain} className="text-black text-2xl" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">Neural AI Matching</h3>
            <p className="text-gray-300 leading-relaxed">
              Advanced deep learning models analyze skills, experience, and cultural fit with superhuman precision and speed.
            </p>
          </div>

          <div className="glass rounded-2xl p-8 card-3d hover:glow-purple transition-all duration-300">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6 glow-purple">
              <FontAwesomeIcon icon={faBolt} className="text-white text-2xl" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">Lightning Processing</h3>
            <p className="text-gray-300 leading-relaxed">
              Process thousands of resumes in seconds with our optimized AI infrastructure and real-time analysis.
            </p>
          </div>

          <div className="glass rounded-2xl p-8 card-3d hover:glow-green transition-all duration-300">
            <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center mb-6 glow-green">
              <FontAwesomeIcon icon={faChartLine} className="text-black text-2xl" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">Predictive Analytics</h3>
            <p className="text-gray-300 leading-relaxed">
              Get insights into candidate success probability and performance predictions with advanced analytics.
            </p>
          </div>

          <div className="glass rounded-2xl p-8 card-3d hover:glow transition-all duration-300">
            <div className="w-16 h-16 bg-gradient-to-r from-orange-400 to-red-500 rounded-2xl flex items-center justify-center mb-6">
              <FontAwesomeIcon icon={faShieldAlt} className="text-white text-2xl" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">Bias Elimination</h3>
            <p className="text-gray-300 leading-relaxed">
              Ensure fair hiring with AI that focuses purely on qualifications, eliminating unconscious human bias.
            </p>
          </div>

     
          <div className="glass rounded-2xl p-8 card-3d hover:glow-purple transition-all duration-300">
            <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center mb-6 glow-purple">
              <FontAwesomeIcon icon={faCogs} className="text-white text-2xl" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">Smart Customization</h3>
            <p className="text-gray-300 leading-relaxed">
              Tailor AI models to your specific industry, role requirements, and company culture preferences.
            </p>
          </div>

          <div className="glass rounded-2xl p-8 card-3d hover:glow transition-all duration-300">
            <div className="w-16 h-16 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl flex items-center justify-center mb-6 glow">
              <FontAwesomeIcon icon={faUsers} className="text-black text-2xl" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">Team Collaboration</h3>
            <p className="text-gray-300 leading-relaxed">
              Seamless collaboration tools with real-time sharing, comments, and decision tracking across teams.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Features;

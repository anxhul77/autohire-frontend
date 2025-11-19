

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faRocket,
  faPlay,
  faShieldAlt,
  faClock,
  faUsers,
  faBolt,
  faBullseye,
  faBrain,
} from "@fortawesome/free-solid-svg-icons";

function Herosection() {
  return (
    <>
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-black">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-20 h-20 bg-purple-500/20 rounded-full blur-xl animate-pulse"></div>
          <div
            className="absolute top-40 right-20 w-32 h-32 bg-blue-500/20 rounded-full blur-xl animate-pulse"
            style={{ animationDelay: "-2s" }}
          ></div>
          <div
            className="absolute bottom-40 left-20 w-24 h-24 bg-pink-500/20 rounded-full blur-xl animate-pulse"
            style={{ animationDelay: "-4s" }}
          ></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                AI-Powered
                <span className="block gradient-text">Resume Screening</span>
                <span className="block text-white">Revolution</span>
              </h1>
              <p className="text-lg sm:text-xl text-gray-300 leading-relaxed mb-8 max-w-2xl">
                Transform your hiring process with cutting-edge artificial intelligence. Screen thousands of resumes in
                seconds and discover the perfect candidates with unprecedented accuracy.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <a
                  href="#"
                  className="btn-primary text-white px-8 py-4 rounded-xl text-lg font-semibold flex items-center justify-center"
                >
                  <FontAwesomeIcon icon={faRocket} className="mr-2" />
                  Get Started
                </a>
                <a
                  href="#"
                  className="btn-secondary text-white px-8 py-4 rounded-xl text-lg font-semibold flex items-center justify-center"
                >
                  <FontAwesomeIcon icon={faPlay} className="mr-2" />
                  Start Free Trial
                </a>
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-6 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <FontAwesomeIcon icon={faShieldAlt} className="text-green-400" />
                  <span>Enterprise Security</span>
                </div>
                <div className="flex items-center gap-2">
                  <FontAwesomeIcon icon={faClock} className="text-green-400" />
                  <span>Real-time Processing</span>
                </div>
                <div className="flex items-center gap-2">
                  <FontAwesomeIcon icon={faUsers} className="text-green-400" />
                  <span>10,000+ Companies</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="floating-dashboard">
                <div className="dashboard-main">
                  <div className="dashboard-content">
                    <div className="dashboard-header">
                      <div className="dashboard-title">AI Resume Analytics</div>
                      <div className="dashboard-controls">
                        <div className="control-dot"></div>
                        <div className="control-dot"></div>
                        <div className="control-dot"></div>
                      </div>
                    </div>

                    <div className="dashboard-grid">
                      <div className="dashboard-widget">
                        <div className="widget-title">Processed Today</div>
                        <div className="widget-value">1,247</div>
                        <div className="widget-chart">
                          <div className="chart-bar"></div>
                          <div className="chart-bar"></div>
                          <div className="chart-bar"></div>
                          <div className="chart-bar"></div>
                          <div className="chart-bar"></div>
                          <div className="chart-bar"></div>
                        </div>
                      </div>

                      <div className="dashboard-widget">
                        <div className="widget-title">Match Rate</div>
                        <div className="widget-value">94.2%</div>
                        <svg className="progress-ring">
                          <circle className="progress-circle" cx="30" cy="30" r="25"></circle>
                          <circle className="progress-circle-fill" cx="30" cy="30" r="25"></circle>
                        </svg>
                      </div>

                      <div className="dashboard-widget">
                        <div className="widget-title">Top Skills</div>
                        <div className="widget-value">React</div>
                        <div
                          style={{
                            color: "rgba(255, 255, 255, 0.6)",
                            fontSize: "12px",
                            marginTop: "5px",
                          }}
                        >
                          Python, Node.js, AWS
                        </div>
                      </div>

                      <div className="dashboard-widget">
                        <div className="widget-title">Avg. Score</div>
                        <div className="widget-value">8.7</div>
                        <div
                          style={{
                            color: "#00f5ff",
                            fontSize: "12px",
                            marginTop: "5px",
                          }}
                        >
                          ↗ +12% this week
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="floating-card floating-card-1">
                  <div className="card-icon">
                    <FontAwesomeIcon icon={faBolt} className="text-white text-lg" />
                  </div>
                  <div className="card-title">Processing Speed</div>
                  <div className="card-value">2.3s</div>
                  <div className="card-subtitle">per resume</div>
                </div>

                <div className="floating-card floating-card-2">
                  <div className="card-icon">
                    <FontAwesomeIcon icon={faBullseye} className="text-white text-lg" />
                  </div>
                  <div className="card-title">Accuracy Rate</div>
                  <div className="card-value">99.1%</div>
                  <div className="card-subtitle">skill matching</div>
                </div>

                <div className="floating-card floating-card-3">
                  <div className="card-icon">
                    <FontAwesomeIcon icon={faBrain} className="text-white text-lg" />
                  </div>
                  <div className="card-title">AI Models</div>
                  <div className="card-value">12</div>
                  <div className="card-subtitle">active neural networks</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Herosection;

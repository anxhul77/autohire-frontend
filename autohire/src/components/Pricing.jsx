function Pricing(){
return(
    <>
   <section id="pricing" className="py-16 sm:py-24 bg-black">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center mb-16">
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-glow mb-6">
        <span className="bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent">
          Transparent Pricing
        </span>
      </h2>
      <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto">
        Choose the perfect plan for your hiring needs. All plans include core AI features.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
  
      <div className="glass rounded-2xl p-8 card-3d">
        <div className="text-center mb-8">
          <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">Starter</h3>
          <div className="mb-4">
            <span className="text-4xl sm:text-5xl font-bold text-glow bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              $79
            </span>
            <span className="text-gray-400">/month</span>
          </div>
          <p className="text-gray-400">Perfect for small teams</p>
        </div>
        <ul className="space-y-4 mb-8">
          <li className="flex items-center">
            <i className="fas fa-check text-green-400 mr-3"></i>
            <span className="text-gray-300">Up to 200 resumes/month</span>
          </li>
          <li className="flex items-center">
            <i className="fas fa-check text-green-400 mr-3"></i>
            <span className="text-gray-300">Basic AI screening</span>
          </li>
          <li className="flex items-center">
            <i className="fas fa-check text-green-400 mr-3"></i>
            <span className="text-gray-300">Email support</span>
          </li>
          <li className="flex items-center">
            <i className="fas fa-check text-green-400 mr-3"></i>
            <span className="text-gray-300">Basic analytics</span>
          </li>
        </ul>
        <a href="#" className="w-full btn-secondary text-white px-6 py-3 rounded-xl font-semibold text-center block">
          Get Started
        </a>
      </div>

      <div className="relative pt-8"> 
        <div
          className="absolute -top-6 left-1/2 transform -translate-x-1/2 z-20"
        >
          <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
            Most Popular
          </span>
        </div>

        <div className="gradient-border card-3d relative z-10">
          <div className="gradient-border-inner p-8">
            <div className="text-center mb-8">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">Professional</h3>
              <div className="mb-4">
                <span className="text-4xl sm:text-5xl font-bold text-glow bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  $199
                </span>
                <span className="text-gray-400">/month</span>
              </div>
              <p className="text-gray-400">Ideal for growing companies</p>
            </div>

            <ul className="space-y-4 mb-8">
              <li className="flex items-center">
                <i className="fas fa-check text-green-400 mr-3"></i>
                <span className="text-gray-300">Up to 1,000 resumes/month</span>
              </li>
              <li className="flex items-center">
                <i className="fas fa-check text-green-400 mr-3"></i>
                <span className="text-gray-300">Advanced AI screening</span>
              </li>
              <li className="flex items-center">
                <i className="fas fa-check text-green-400 mr-3"></i>
                <span className="text-gray-300">Priority support</span>
              </li>
              <li className="flex items-center">
                <i className="fas fa-check text-green-400 mr-3"></i>
                <span className="text-gray-300">Advanced analytics</span>
              </li>
              <li className="flex items-center">
                <i className="fas fa-check text-green-400 mr-3"></i>
                <span className="text-gray-300">Team collaboration</span>
              </li>
            </ul>
            <a href="#" className="w-full btn-purple text-white px-6 py-3 rounded-xl font-semibold text-center block">
              Get Started
            </a>
          </div>
        </div>
      </div>

     
      <div className="glass rounded-2xl p-8 card-3d">
        <div className="text-center mb-8">
          <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">Enterprise</h3>
          <div className="mb-4">
            <span className="text-4xl sm:text-5xl font-bold text-glow bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
              $499
            </span>
            <span className="text-gray-400">/month</span>
          </div>
          <p className="text-gray-400">For large organizations</p>
        </div>
        <ul className="space-y-4 mb-8">
          <li className="flex items-center">
            <i className="fas fa-check text-green-400 mr-3"></i>
            <span className="text-gray-300">Unlimited resumes</span>
          </li>
          <li className="flex items-center">
            <i className="fas fa-check text-green-400 mr-3"></i>
            <span className="text-gray-300">Custom AI models</span>
          </li>
          <li className="flex items-center">
            <i className="fas fa-check text-green-400 mr-3"></i>
            <span className="text-gray-300">Dedicated support</span>
          </li>
          <li className="flex items-center">
            <i className="fas fa-check text-green-400 mr-3"></i>
            <span className="text-gray-300">Advanced integrations</span>
          </li>
          <li className="flex items-center">
            <i className="fas fa-check text-green-400 mr-3"></i>
            <span className="text-gray-300">White-label options</span>
          </li>
        </ul>
        <a href="#" className="w-full btn-orange text-white px-6 py-3 rounded-xl font-semibold text-center block">
          Contact Sales
        </a>
      </div>
    </div>
  </div>
</section>

    </>
)
}
export default Pricing
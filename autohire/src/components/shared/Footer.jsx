function Footer(){
    
    return(<>
<footer className="bg-black border-t border-gray-800 py-12  static bottom-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                    <div className="logo-container mb-6">
                        <div className="logo-icon">
                            <i className="fas fa-brain text-white text-lg font-bold"></i>
                        </div>
                        <span className="logo-text">ResumeAI</span>
                    </div>
                    <p className="text-gray-400 leading-relaxed">Next-generation AI-powered resume screening for the modern workplace.</p>
                </div>
                <div>
                    <h3 className="text-lg font-semibold text-white mb-4">Product</h3>
                    <ul className="space-y-3">
                        <li><a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">Features</a></li>
                        <li><a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">Pricing</a></li>
                        <li><a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">API</a></li>
                        <li><a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">Integrations</a></li>
                    </ul>
                </div>
                <div>
                    <h3 className="text-lg font-semibold text-white mb-4">Company</h3>
                    <ul className="space-y-3">
                        <li><a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">About</a></li>
                        <li><a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">Blog</a></li>
                        <li><a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">Careers</a></li>
                        <li><a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">Contact</a></li>
                    </ul>
                </div>
                <div>
                    <h3 className="text-lg font-semibold text-white mb-4">Support</h3>
                    <ul className="space-y-3">
                        <li><a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">Help Center</a></li>
                        <li><a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">Documentation</a></li>
                        <li><a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">Privacy</a></li>
                        <li><a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">Terms</a></li>
                    </ul>
                </div>
            </div>
            <div className="border-t border-gray-800 mt-12 pt-8 text-center">
                <p className="text-gray-400">&copy; 2024 AutoHire. All rights reserved. Powered by advanced AI technology.</p>
            </div>
        </div>
    </footer>
    </>)
}
export default Footer;
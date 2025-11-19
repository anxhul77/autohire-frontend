function Stats(){
    return(
 <section className="py-16 sm:py-24 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="text-center card-3d">
                    <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-glow bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-2">99.2%</div>
                    <div className="text-sm sm:text-base text-gray-400">AI Accuracy Rate</div>
                </div>
                <div className="text-center card-3d">
                    <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-glow bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">1.8s</div>
                    <div className="text-sm sm:text-base text-gray-400">Processing Time</div>
                </div>
                <div className="text-center card-3d">
                    <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-glow bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent mb-2">150K+</div>
                    <div className="text-sm sm:text-base text-gray-400">Resumes Analyzed</div>
                </div>
                <div className="text-center card-3d">
                    <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-glow bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent mb-2">1,200+</div>
                    <div className="text-sm sm:text-base text-gray-400">Happy Companies</div>
                </div>
            </div>
        </div>
    </section>
    )
}
export default Stats
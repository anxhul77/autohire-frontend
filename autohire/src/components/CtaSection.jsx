function CtaSection(){
return(
    <>
    <section className="py-16 sm:py-24 bg-gradient-to-r from-gray-900 via-black to-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-mesh opacity-30"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-glow mb-6">
                <span className="text-white">Ready to Transform</span><br></br>
                <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Your Hiring Process?</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto mb-8">
                Join thousands of companies using AI to hire better, faster, and more efficiently than ever before.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="#" className="btn-sexy-trial text-white px-8 py-4 rounded-xl text-lg font-semibold">
                    Start Free Trial
                </a>
                <a href="#" className="btn-secondary text-white px-8 py-4 rounded-xl text-lg font-semibold">
                    Schedule Demo
                </a>
            </div>
        </div>
    </section>
    </>
)
}
export default CtaSection
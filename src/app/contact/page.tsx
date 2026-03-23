import Navbar from '@/components/layout/Navbar';

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 py-24">
        <div className="text-center mb-24">
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-black via-gray-900 to-blue-900 bg-clip-text text-transparent mb-6">
            Contact
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Let's talk about your next project. I'm available for new opportunities.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
          <div className="space-y-8">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Get in touch
              </h3>
              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                I'm always interested in new opportunities and collaborations. 
                Feel free to reach out with any questions or project ideas.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="group p-6 rounded-2xl bg-white/50 dark:bg-black/50 backdrop-blur-sm border border-gray-200/50 dark:border-gray-800/50 hover:shadow-xl hover:shadow-black/10 transition-all">
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.27 7.27c.883.883 2.317.883 3.2 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Email</h4>
                    <p className="text-gray-600 dark:text-gray-400">lucas@example.com</p>
                  </div>
                </div>
              </div>
              
              <div className="group p-6 rounded-2xl bg-white/50 dark:bg-black/50 backdrop-blur-sm border border-gray-200/50 dark:border-gray-800/50 hover:shadow-xl hover:shadow-black/10 transition-all">
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 01 1.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Phone</h4>
                    <p className="text-gray-600 dark:text-gray-400">+1 (555) 123-4567</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-50/50 to-transparent dark:from-gray-900/50 rounded-3xl p-12 border border-gray-200/30 dark:border-gray-800/30 backdrop-blur-sm">
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Name
                </label>
                <input 
                  type="text" 
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-black/50 backdrop-blur-sm focus:ring-4 focus:ring-black/10 dark:focus:ring-white/10 focus:border-transparent transition-all placeholder-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Email
                </label>
                <input 
                  type="email" 
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-black/50 backdrop-blur-sm focus:ring-4 focus:ring-black/10 dark:focus:ring-white/10 focus:border-transparent transition-all placeholder-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Message
                </label>
                <textarea 
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-black/50 backdrop-blur-sm focus:ring-4 focus:ring-black/10 dark:focus:ring-white/10 focus:border-transparent transition-all placeholder-gray-500 resize-vertical"
                />
              </div>
              <button className="w-full bg-gradient-to-r from-black to-gray-900 text-white py-4 px-6 rounded-2xl font-semibold text-lg hover:shadow-xl hover:shadow-black/25 hover:scale-[1.02] transition-all duration-300">
                Send Message
              </button>
            </form>
          </div>
        </div>

        <div className="text-center mt-24 pt-24 border-t border-gray-200/50 dark:border-gray-800/50">
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Or find me on social media
          </p>
        </div>
      </main>
    </>
  );
}


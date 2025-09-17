export default function Contact() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-gray-800 text-white relative overflow-hidden">
      
      {/* 🔹 Top Right Navigation */}
      <nav className="absolute top-6 right-10 flex space-x-6 text-lg font-semibold">
        <a href="/" className="hover:text-yellow-400 transition">Home</a>
        <a href="/about" className="hover:text-yellow-400 transition">About</a>
        <a href="/contact" className="text-yellow-400 font-bold">Contact</a>
      </nav>

      {/* 🔹 Contact Section */}
      <section className="flex flex-col items-center justify-center text-center h-[100vh] px-6">
        
        {/* Title */}
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 drop-shadow-[0_0_20px_rgba(255,255,0,0.4)]">
          Get in <span className="text-yellow-400">Touch</span>
        </h1>
        
        {/* Description */}
        <p className="max-w-2xl text-lg md:text-xl text-gray-300 mb-10 leading-relaxed">
          Have questions or need support? We are always here to help you.  
          Contact us anytime via email, phone, or our support channels.
        </p>

        {/* Action Buttons */}
        <div className="flex space-x-6">
          <a
            href="/"
            className="px-8 py-4 rounded-2xl bg-yellow-400 text-black font-bold shadow-lg hover:shadow-yellow-400/50 hover:scale-105 transition duration-300"
          >
            🏠 Back to Home
          </a>
          <a
            href="mailto:support@mystore.com"
            className="px-8 py-4 rounded-2xl border border-yellow-400 text-yellow-400 font-bold hover:bg-yellow-400 hover:text-black shadow-lg hover:scale-105 transition duration-300"
          >
            📧 Email Us
          </a>
        </div>
      </section>

      {/* 🔹 Decorative Clouds */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-gray-700/40 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-gray-600/30 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute top-1/3 right-1/3 w-80 h-80 bg-yellow-500/10 rounded-full blur-3xl animate-pulse"></div>
    </main>
  );
}

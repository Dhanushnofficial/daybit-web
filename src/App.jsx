import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Features from "./components/Features";
import Showcase from "./components/Showcase";
import Footer from "./components/Footer";
import FAQ from "./components/FAQ";
import Support from "./components/Support";

function App() {
  return (
    <div
      className="
      min-h-screen
      bg-[#050505]
      text-white
      overflow-hidden
      relative
      "
    >
      {/* Main Background */}

      <div className="absolute inset-0">

        {/* Orange Glow */}

        <div
          className="
          absolute
          top-0
          left-1/2
          -translate-x-1/2
          w-[1200px]
          h-[1200px]
          bg-orange-500/10
          blur-[250px]
          "
        />

        {/* Bottom Glow */}

        <div
          className="
          absolute
          bottom-0
          right-0
          w-[700px]
          h-[700px]
          bg-orange-500/10
          blur-[180px]
          "
        />

        {/* Grid */}

        <div
          className="
          absolute
          inset-0
          bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)]
          bg-[size:80px_80px]
          "
        />

      </div>

      {/* Floating Particles */}

      <div
        className="
        absolute
        top-20
        left-20
        w-3
        h-3
        bg-orange-500
        rounded-full
        blur-sm
        animate-pulse
        "
      />

      <div
        className="
        absolute
        top-80
        right-32
        w-2
        h-2
        bg-orange-400
        rounded-full
        animate-ping
        "
      />

      <div
        className="
        absolute
        bottom-32
        left-1/4
        w-2
        h-2
        bg-orange-500
        rounded-full
        animate-pulse
        "
      />

      {/* Website Content */}

      <main className="relative z-10">

        <Navbar />

        <Hero />    

        <Features />

        <Showcase />

        <FAQ />
        
        <Support />

        <Footer />

      </main>
    </div>
  );
}

export default App;
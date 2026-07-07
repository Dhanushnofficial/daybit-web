import { FaGithub, FaLinkedin, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { ArrowUpRight } from "lucide-react";
import { useTheme } from "../ThemeContext";
import Logo from "../assets/Daybit_final.png";

export default function Footer() {
  const { darkMode } = useTheme();

  const socialLinks = [
    { icon: FaGithub, href: "https://github.com/Dhanushnofficial" },
    { icon: FaLinkedin, href: "https://www.linkedin.com/in/dhanush-n-7b6917266?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" },
    { icon: FaInstagram, href: "https://www.instagram.com/dhanushd6/profilecard/?igsh=MW4zYms0NDR2eThxeg==" },
    { icon: FaWhatsapp, href: "https://wa.me/917708534804?text=Hello Dhanush, I need support regarding DayBit App" },
  ];
  const currentYear = new Date().getFullYear();

  return (
    <footer className={`relative overflow-hidden pt-24 pb-12 ${darkMode ? "bg-[#050505] text-white" : "bg-[#F8F6F2] text-black"}`}>
      
      {/* Subtle Background Glow */}
      <div className="absolute bottom-0 left-0 w-full h-[400px] bg-gradient-to-t from-bg-orange-500/5 to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        
        {/* Main Footer Bento Grid */}
        <div className={`grid lg:grid-cols-4 gap-8 p-12 rounded-[3rem] border backdrop-blur-xl ${darkMode ? "bg-white/[0.02] border-white/5" : "bg-white/50 border-black/5"}`}>
          
          {/* Brand Column */}
          <div className="lg:col-span-2 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className=" rounded-2xl bg-bg-orange-500 ">
                  <img src={Logo} alt="DayBit Logo" style={{height:'60px', width: '60px'}} />
                </div>
                <h2 className="text-4xl font-black">DayBit</h2>
              </div>
              <p className={`max-w-sm text-lg ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                Empowering your personal growth through intentional journaling, finance, and productivity tracking.
              </p>
            </div>
            <button className="mt-8 lg:mt-0 w-fit px-8 py-4 rounded-2xl bg-bg-orange-500 hover:bg-orange-600 text-white font-bold flex items-center gap-2 transition-all hover:scale-105">
              Download App <ArrowUpRight size={18} />
            </button>
          </div>

          {/* Socials & Links */}
          <div className="lg:col-span-2 grid grid-cols-2 gap-8">
            <div className="space-y-4">
              <h4 className="font-bold opacity-50 uppercase tracking-widest text-xs">Navigation</h4>
              {["Features", "Showcase", "FAQ", "Download"].map((link) => (
                <a key={link} href="#" className="block text-lg font-medium hover:text-bg-orange-500 transition-colors">{link}</a>
              ))}
            </div>

            <div className="space-y-4">
              <h4 className="font-bold opacity-50 uppercase tracking-widest text-xs">Connect</h4>
              <div className="flex gap-4">
                {socialLinks.map((s, i) => (
                  <a key={i} href={s.href} className="w-12 h-12 rounded-2xl bg-black/5 hover:bg-bg-orange-500 hover:text-white flex items-center justify-center transition-all">
                    <s.icon size={20} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Developer Branding - Footer Bottom */}
        <div className="mt-20 flex flex-col items-center justify-center text-center">
          <p className="uppercase tracking-[0.2em] text-xs font-bold opacity-40 mb-2">Designed & Developed by</p>
          <h2 className="text-6xl md:text-8xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500">
            Dhanush N
          </h2>
          <div className="mt-12 flex flex-col items-center gap-4">
            <p className="text-sm opacity-50">
              © {new Date().getFullYear()} DayBit Ecosystem. All Rights Reserved.
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
}
import { motion } from "framer-motion";
import { Mail, MessageCircle, Headphones, ArrowRight, Clock3, Star, Zap } from "lucide-react";
import { useTheme } from "../ThemeContext";

export default function Support() {
  const { darkMode } = useTheme();
  
  const cardStyles = `relative p-10 rounded-[32px] border transition-all duration-500 overflow-hidden group
    ${darkMode ? "bg-[#0A0A0A] border-[#1A1A1A] hover:border-bg-orange-500/30" : "bg-white border-black/5 hover:border-bg-orange-500/20 shadow-sm"}`;

  return (
    <section className={`py-12 ${darkMode ? "bg-[#050505] text-white" : "bg-[#F9F7F2] text-black"}`}>
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <div className="text-center mb-24">
          <h2 className="text-6xl md:text-8xl font-black tracking-tight">Need a Hand?</h2>
          <p className="mt-6 text-xl opacity-60 max-w-lg mx-auto">
            Our expert team is available round-the-clock to ensure your DayBit experience is seamless.
          </p>
        </div>

        {/* Support Options Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {[
            { icon: Mail, label: "Email", title: "Support Ticket", link: "mailto:dhanushnofficial@gmail.com" },
            { icon: MessageCircle, label: "WhatsApp", title: "Instant Chat", link: "https://wa.me/917708534804?text=Hello Dhanush, I need support regarding DayBit App" },
            { icon: Headphones, label: "Live", title: "Priority Help", link: "#" }
          ].map((item, i) => (
            <motion.div key={i} whileHover={{ y: -5 }} className={cardStyles}>
              <div className="w-12 h-12 mb-8 flex items-center justify-center rounded-2xl bg-orange-500/10 text-bg-orange-500">
                <item.icon size={24} />
              </div>
              <span className="text-xs uppercase tracking-widest opacity-50 font-bold">{item.label}</span>
              <h3 className="text-3xl font-bold mt-2 mb-6">{item.title}</h3>
              <a href={item.link} className="flex items-center gap-2 font-semibold text-bg-orange-500 hover:gap-4 transition-all">
                Get started <ArrowRight size={16} />
              </a>
            </motion.div>
          ))}
        </div>

        {/* Stats Bento Grid */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-6">
          {[
            { title: "< 2 Hours", desc: "Response time", icon: Clock3 },
            { title: "24/7", desc: "Available", icon: Zap },
            { title: "99%", desc: "Satisfaction", icon: Star }
          ].map((stat, i) => (
            <div key={i} className={`${cardStyles} flex flex-col items-center justify-center text-center`}>
              <stat.icon className="text-bg-orange-500 mb-4" size={28} />
              <h4 className="text-4xl font-black">{stat.title}</h4>
              <p className="text-sm opacity-50 mt-1">{stat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
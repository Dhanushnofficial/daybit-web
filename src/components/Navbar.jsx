
import { useState } from "react";
import {
  Sun,
  Moon,
  Menu,
  X,
} from "lucide-react";

import { useTheme } from "../ThemeContext";
import Logo from "../assets/Daybit_final.png";

export default function Navbar() {
  const { darkMode, setDarkMode } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav
      className={`
      fixed top-0 left-0 w-full z-50
      backdrop-blur-2xl
      border-b
      transition-all duration-500
      ${
        darkMode
          ? "bg-black/40 border-white/10 text-white"
          : "bg-white/70 border-black/10 text-black"
      }
      `}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* Logo */}

        <div className="flex items-center gap-3">

          <div
            className="
           
            "
          >
            <img src={Logo} alt="DayBit Logo" className="w-15 h-15 border-1 border-bg-orange-500 rounded-xl" />
          </div>

          <h1 className="text-2xl font-black">
            DayBit
          </h1>

        </div>

        {/* Desktop Menu */}

        <div className="hidden lg:flex items-center gap-10">

          {[
            "Features",
            "Showcase",
            "FAQ",
            "Download",
          ].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="
              relative
              font-medium
              hover:text-orange-400
              transition-all
              duration-300
              "
            >
              {item}
            </a>
          ))}

        </div>

        {/* Right Side */}

        <div className="flex items-center gap-4">

          {/* Theme Toggle */}

          <button
            onClick={() =>
              setDarkMode(!darkMode)
            }
            className="
            w-12 h-12
            rounded-full
            border
            flex items-center justify-center
            backdrop-blur-xl
            transition-all
            duration-300
            hover:scale-110
            hover:border-bg-orange-500
            "
          >
            {darkMode ? (
              <Sun
                size={20}
                className="text-yellow-400"
              />
            ) : (
              <Moon
                size={20}
                className="text-slate-700"
              />
            )}
          </button>

          {/* CTA */}

          <button
            className="
            hidden md:flex
            items-center
            px-6 py-3
            rounded-2xl
            bg-orange-500
            hover:bg-orange-600
            text-black
            font-semibold
            transition-all
            duration-300
            hover:scale-105
            shadow-[0_0_40px_rgba(255,176,0,0.3)]
            "
          >
            Get Started
          </button>

          {/* Mobile Menu */}

          <button
            onClick={() =>
              setMenuOpen(!menuOpen)
            }
            className="lg:hidden"
          >
            {menuOpen ? (
              <X size={26} />
            ) : (
              <Menu size={26} />
            )}
          </button>

        </div>

      </div>

      {/* Mobile Menu */}

      {menuOpen && (
        <div
          className={`
          lg:hidden
          border-t
          backdrop-blur-2xl
          p-6
          ${
            darkMode
              ? "bg-black/95 border-white/10"
              : "bg-white/95 border-black/10"
          }
          `}
        >
          <div className="flex flex-col gap-6">

            <a href="#features">Features</a>

            <a href="#showcase">Showcase</a>

            <a href="#faq">FAQ</a>

            {/* <a href="#download">Download</a> */}

            <a
              href="/app-release.apk"
              download
              className="
                mt-3
                px-6
                py-3
                rounded-xl
                bg-orange-500
                text-black
                font-semibold
                inline-flex
                justify-center
                items-center
              "
            >
              Get Started
            </a>

          </div>
        </div>
      )}
    </nav>
  );
}

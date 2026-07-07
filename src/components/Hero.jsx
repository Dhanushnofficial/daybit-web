
import { motion } from "framer-motion";
import {
  Wallet,
  BookOpen,
  Heart,
  CheckCircle,
} from "lucide-react";

import { useTheme } from "../ThemeContext";

import PhoneImage from "../assets/phone_1.png";

import { useState, useEffect } from "react";
import { collection, getCountFromServer } from "firebase/firestore";
import { db } from "../services/firebase";

export default function Hero() {
  const { darkMode } = useTheme();

  const [userCount, setUserCount] = useState(0);

useEffect(() => {
  const fetchUserCount = async () => {
    try {
      const snapshot = await getCountFromServer(
        collection(db, "users")
      );

      setUserCount(snapshot.data().count);
    } catch (error) {
      console.error("User Count Error:", error);
    }
  };

  fetchUserCount();
}, []);

  return (
    <section
      className={`
      relative
      min-h-screen
      overflow-hidden
      transition-all
      duration-500
      ${
        darkMode
          ? "bg-[#050505] text-white"
          : "bg-[#f8f8f8] text-black"
      }
      `}
    >
      {/* Background */}

      <div className="absolute inset-0">

        <div
          className={`
          absolute
          top-20
          left-20
          w-96
          h-96
          rounded-full
          blur-[160px]
          ${
            darkMode
              ? "bg-orange-500/20"
              : "bg-orange-300/40"
          }
          `}
        />

        <div
          className={`
          absolute
          bottom-0
          right-0
          w-[600px]
          h-[600px]
          rounded-full
          blur-[200px]
          ${
            darkMode
              ? "bg-orange-500/10"
              : "bg-orange-300/20"
          }
          `}
        />

        <div
          className={`
          absolute
          inset-0
          ${
            darkMode
              ? "bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)]"
              : "bg-[linear-gradient(rgba(0,0,0,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.04)_1px,transparent_1px)]"
          }
          bg-[size:60px_60px]
          `}
        />

      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-36">

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* LEFT */}

          <div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="
              inline-flex
              items-center
              gap-2
              px-5
              py-2
              rounded-full
              border
              border-bg-orange-500/20
              bg-orange-500/10
              text-orange-400
              "
            >
              🚀 Personal Growth Platform
            </motion.div>

            <h1 className="mt-8 text-[48px] md:text-[65px] lg:text-[78px] font-black leading-[1]">

              Capture Every

              <span className="block bg-gradient-to-r from-orange-400 via-bg-orange-500 to-yellow-400 bg-clip-text text-transparent">
                Memory.
              </span>

              Track Every

              <span className="block">
                Rupee.
              </span>

            </h1>

            <p
              className={`mt-8 text-xl max-w-xl ${
                darkMode
                  ? "text-gray-400"
                  : "text-gray-600"
              }`}
            >
              Journals, memories, expenses,
              mood tracking, goals and personal
              growth in one beautiful platform.
            </p>

            {/* Buttons */}

            <div className="flex flex-wrap gap-5 mt-10">
               <div className="flex flex-wrap gap-5 mt-10">
                  <a
                    href="https://github.com/Dhanushnofficial/daybit-web/releases/download/V1.0.1-beta/app-release.apk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      px-8
                      py-4
                      rounded-2xl
                      bg-orange-500
                      hover:bg-orange-600
                      text-black
                      font-semibold
                      transition-all
                      duration-300
                      shadow-[0_0_50px_rgba(255,176,0,0.35)]
                      inline-flex
                      items-center
                      justify-center
                    "
                  >
                    Download App
                  </a>
                </div>
            </div>
            {/* Stats */}

            <div className="flex gap-10 mt-16">

              <div>
                <h3 className="text-4xl font-black text-orange-400">
                  53+
                </h3>

                <p
                  className={
                    darkMode
                      ? "text-gray-500"
                      : "text-gray-600"
                  }
                >
                  Memories
                </p>
              </div>

              <div>
                <h3 className="text-4xl font-black text-orange-400">
                  100+
                </h3>

                <p
                  className={
                    darkMode
                      ? "text-gray-500"
                      : "text-gray-600"
                  }
                >
                  Journals
                </p>
              </div>

            <div>
              <h3 className="text-4xl font-black text-orange-400">
                {userCount.toLocaleString()}+
              </h3>

              <p
                className={
                  darkMode
                    ? "text-gray-500"
                    : "text-gray-600"
                }
              >
                Users
              </p>
            </div>

            </div>

          </div>

          {/* RIGHT */}

          <div className="relative flex justify-center">

            {/* Card 1 */}

            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{
                repeat: Infinity,
                duration: 4,
              }}
              className={`
              absolute
              top-20
              left-14
              rounded-3xl
              p-5
              backdrop-blur-2xl
              border
              z-10
              ${
                darkMode
                  ? "bg-white/5 border-white/10"
                  : "bg-white/80 border-black/10"
              }
              `}
            >
              <BookOpen className="text-orange-400" />

              <p className="mt-2 text-sm">
                Daily Journal
              </p>
            </motion.div>

            {/* Card 2 */}

            <motion.div
              animate={{ y: [0, 15, 0] }}
              transition={{
                repeat: Infinity,
                duration: 5,
              }}
              className={`
              absolute
              bottom-40
              left-0
              rounded-3xl
              p-5
              backdrop-blur-2xl
              border
              z-10
              ${
                darkMode
                  ? "bg-white/5 border-white/10"
                  : "bg-white/80 border-black/10"
              }
              `}
            >
              <Wallet className="text-orange-400" />

              <p className="mt-2 text-sm">
                Expense Tracker
              </p>
            </motion.div>

            {/* Card 3 */}

            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{
                repeat: Infinity,
                duration: 3,
              }}
              className={`
              absolute
              top-10
              right-10
              rounded-3xl
              p-5
              backdrop-blur-2xl
              border
              z-10
              ${
                darkMode
                  ? "bg-white/5 border-white/10"
                  : "bg-white/80 border-black/10"
              }
              `}
            >
              <Heart className="text-orange-400" />

              <p className="mt-2 text-sm">
                Memory Vault
              </p>
            </motion.div>

            {/* Phone */}

            <motion.div
              animate={{
                y: [0, -15, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 5,
              }}
            >
              <img
                src={PhoneImage}
                alt="DayBit"
                className="
                w-[320px]
                hover:scale-105
                transition-all
                duration-700
                drop-shadow-[0_0_100px_rgba(255,176,0,0.35)]
                z-10
                "
              />
            </motion.div>

            {/* Card 4 */}

            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{
                repeat: Infinity,
                duration: 6,
              }}
              className={`
              absolute
              bottom-10
              right-5
              rounded-3xl
              p-5
              backdrop-blur-2xl
              border
              ${
                darkMode
                  ? "bg-white/5 border-white/10"
                  : "bg-white/80 border-black/10"
              }
              `}
            >
              <CheckCircle className="text-green-400" />

              <p className="mt-2 text-sm">
                Goals Completed
              </p>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
}
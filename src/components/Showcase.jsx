
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../ThemeContext";

import Phone_2 from "../assets/phone_2.png";
import Phone_3 from "../assets/phone_3.png";
import Phone_4 from "../assets/phone_4.png";
import Phone_5 from "../assets/phone_5.png";
import Phone_6 from "../assets/phone_6.png";

export default function Showcase() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [spread, setSpread] = useState(false);

  const { darkMode } = useTheme();

  const screenshots = [
    Phone_6,
    Phone_5,
    Phone_4,
    Phone_3,
    Phone_2,
  ];

  return (
    <section
      id="showcase"
      className={`
      relative
      py-32
      overflow-hidden
      transition-all
      duration-500
      ${
        darkMode
          ? "bg-[#050505] text-white"
          : "bg-[#f8f6f2] text-black"
      }
      `}
    >
      {/* Background Glow */}

      <div className="absolute inset-0">

        <div
          className="
          absolute
          left-1/2
          top-0
          -translate-x-1/2
          w-[1000px]
          h-[600px]
          bg-orange-500/10
          blur-[200px]
          "
        />

        {/* Grid Pattern */}

        <div
          className={`
          absolute
          inset-0
          ${
            darkMode
              ? "bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)]"
              : "bg-[linear-gradient(rgba(0,0,0,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.04)_1px,transparent_1px)]"
          }
          bg-[size:70px_70px]
          `}
        />

      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-24">

          <span
            className="
            px-5
            py-2
            rounded-full
            border
            border-bg-orange-500/20
            bg-orange-500/10
            text-orange-400
            "
          >
            APP SHOWCASE
          </span>

          <h2 className="mt-8 text-6xl md:text-8xl font-black">
            Interactive
            <span className="text-bg-orange-500">
              {" "}Experience
            </span>
          </h2>

          <p
            className={`
            mt-6
            max-w-2xl
            mx-auto
            text-lg
            ${
              darkMode
                ? "text-gray-400"
                : "text-gray-600"
            }
            `}
          >
            Hover over the cards to explore
            the DayBit application.
          </p>

        </div>

        {/* Cards */}

        <div
          className="
          relative
          h-[750px]
          flex
          items-center
          justify-center
          "
          onMouseEnter={() => setSpread(true)}
          onMouseLeave={() => setSpread(false)}
        >

          {screenshots.map((img, index) => {

            const spreadPositions = [
              { x: -500, rotate: -25 },
              { x: -250, rotate: -12 },
              { x: 0, rotate: 0 },
              { x: 250, rotate: 12 },
              { x: 500, rotate: 25 },
            ];

            const stackPositions = [
              { x: -60, rotate: -10 },
              { x: -30, rotate: -5 },
              { x: 0, rotate: 0 },
              { x: 30, rotate: 5 },
              { x: 60, rotate: 10 },
            ];

            const pos = spread
              ? spreadPositions[index]
              : stackPositions[index];

            return (
              <motion.div
                key={index}
                animate={{
                  x: pos.x,
                  rotate: pos.rotate,
                  y: spread ? -20 : 0,
                }}
                transition={{
                  duration: 0.6,
                }}
                whileHover={{
                  scale: 1.08,
                  y: -50,
                  rotate: 0,
                  zIndex: 999,
                }}
                onClick={() =>
                  setSelectedImage(img)
                }
                className="absolute cursor-pointer"
                style={{
                  zIndex: index + 1,
                }}
              >
                <img
                  src={img}
                  alt=""
                  className={`
                  w-[250px]
                  md:w-[320px]
                  rounded-[40px]
                  border
                  shadow-[0_20px_100px_rgba(0,0,0,0.35)]
                  ${
                    darkMode
                      ? "border-white/10"
                      : "border-black/10"
                  }
                  `}
                />
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Popup */}

      <AnimatePresence>

        {selectedImage && (

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() =>
              setSelectedImage(null)
            }
            className="
            fixed
            inset-0
            z-[999]
            backdrop-blur-xl
            flex
            items-center
            justify-center
            p-10
            "
            style={{
              background:
                darkMode
                  ? "rgba(0,0,0,0.85)"
                  : "rgba(255,255,255,0.85)",
            }}
          >

            <motion.img
              initial={{
                scale: 0.7,
                opacity: 0,
              }}
              animate={{
                scale: 1,
                opacity: 1,
              }}
              exit={{
                scale: 0.7,
                opacity: 0,
              }}
              src={selectedImage}
              alt=""
              className={`
              max-w-[90vw]
              max-h-[90vh]
              rounded-[40px]
              border
              shadow-[0_0_120px_rgba(255,176,0,0.25)]
              ${
                darkMode
                  ? "border-white/10"
                  : "border-black/10"
              }
              `}
            />

          </motion.div>

        )}

      </AnimatePresence>

    </section>
  );
}
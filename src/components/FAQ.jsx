
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { useTheme } from "../ThemeContext";

export default function FAQ() {
  const [active, setActive] = useState(null);
  const { darkMode } = useTheme();

  const faqs = [
    {
      q: "What is DayBit?",
      a: "DayBit is an all-in-one platform for journals, memories, expenses, productivity, habits and personal growth."
    },
    {
      q: "How secure is my data?",
      a: "Your information is protected with encrypted cloud storage, secure authentication and privacy-first architecture."
    },
    {
      q: "Can I track expenses?",
      a: "Yes. DayBit includes income tracking, expense categorization, budgeting tools and analytics."
    },
    {
      q: "Can I save memories?",
      a: "Absolutely. Save photos, notes and life moments in a beautiful timeline experience."
    },
    {
      q: "Does DayBit work offline?",
      a: "Yes. Core functionality works offline and automatically syncs when internet becomes available."
    },
    {
      q: "Is there a premium version?",
      a: "Yes. Premium unlocks advanced analytics, cloud backup, AI insights and productivity tools."
    }
  ];

  return (
    <section
      id="faq"
      className={`
      relative
      py-12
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

      <div className="absolute inset-0 overflow-hidden">

        <div
          className="
          absolute
          left-1/2
          top-0
          -translate-x-1/2
          w-[900px]
          h-[700px]
          bg-orange-500/10
          blur-[250px]
          "
        />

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

      <div className="relative z-10 max-w-6xl mx-auto px-6">

        {/* Header */}

        <div className="text-center mb-24">

          <span
            className="
            inline-flex
            items-center
            px-5
            py-2
            rounded-full
            border
            border-bg-orange-500/20
            bg-orange-500/10
            text-orange-400
            "
          >
            FREQUENTLY ASKED QUESTIONS
          </span>

          <h2 className="mt-8 text-[12px] md:text-8xl font-black tracking-tight">
            Need
            <span className="text-bg-orange-500">
              {" "}Answers?
            </span>
          </h2>

          <p
            className={`
            mt-6
            text-lg
            max-w-2xl
            mx-auto
            ${
              darkMode
                ? "text-gray-400"
                : "text-gray-600"
            }
            `}
          >
            Everything you need to know about
            DayBit and how it helps improve your
            daily life.
          </p>

        </div>

        {/* FAQ Grid */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          <AnimatePresence mode="popLayout">

            {faqs.map((faq, index) => (

              <motion.div
                key={index}
                layout
                whileHover={{
                  y: -5,
                }}
                onClick={() =>
                  setActive(
                    active === index
                      ? null
                      : index
                  )
                }
                className={`
                cursor-pointer
                rounded-[35px]
                p-8
                backdrop-blur-2xl
                border
                transition-all
                duration-500
                overflow-hidden

                ${
                  active === index
                    ? darkMode
                      ? "bg-white text-black border-white md:col-span-2"
                      : "bg-black text-white border-black md:col-span-2"
                    : darkMode
                    ? "bg-white/5 border-white/10 hover:border-bg-orange-500/30"
                    : "bg-white border-black/10 shadow-xl hover:border-bg-orange-500/30"
                }
                `}
              >

                <div className="flex items-center justify-between">

                  <h3 className="text-xl md:text-2xl font-bold">
                    {faq.q}
                  </h3>

                  <motion.div
                    animate={{
                      rotate:
                        active === index
                          ? 45
                          : 0,
                    }}
                    transition={{
                      duration: 0.3,
                    }}
                    className={`
                    w-10
                    h-10
                    rounded-full
                    flex
                    items-center
                    justify-center
                    ${
                      active === index
                        ? "bg-orange-500 text-white"
                        : darkMode
                        ? "bg-white/10"
                        : "bg-black/5"
                    }
                    `}
                  >
                    <Plus size={20} />
                  </motion.div>

                </div>

                <AnimatePresence>

                  {active === index && (

                    <motion.div
                      initial={{
                        opacity: 0,
                        height: 0,
                      }}
                      animate={{
                        opacity: 1,
                        height: "auto",
                      }}
                      exit={{
                        opacity: 0,
                        height: 0,
                      }}
                      transition={{
                        duration: 0.35,
                      }}
                      className="overflow-hidden"
                    >

                      <p className="mt-6 text-lg leading-relaxed opacity-80 max-w-3xl">
                        {faq.a}
                      </p>

                    </motion.div>

                  )}

                </AnimatePresence>

              </motion.div>

            ))}

          </AnimatePresence>

        </div>


      </div>
    </section>
  );
}

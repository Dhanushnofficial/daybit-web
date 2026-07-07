
import "./Features.css";
import { motion } from "framer-motion";
import {
  BookOpen,
  Shield,
  CheckCircle2,
  ImageIcon,
  BarChart3,
} from "lucide-react";

import { useTheme } from "../ThemeContext";

export default function Features() {
  const { darkMode } = useTheme();

  return (
    <section
      id="features"
      className={`features-section ${
        darkMode ? "dark-theme" : "light-theme"
      }`}
    >
      <div className="features-glow"></div>

      <div className="features-container">

        <div className="features-header">
          <span className="features-badge">
            DAYBIT FEATURES
          </span>

          <h2>
            Everything
            <span> In One Place</span>
          </h2>

          <p>
            Journals, Memories, Productivity,
            Expenses and AI Insights beautifully
            connected together.
          </p>
        </div>

        <div className="features-grid">

          {/* Smart Journal */}

          <motion.div
            whileHover={{ y: -10 }}
            className="card journal-card"
          >
            <BookOpen
              size={38}
              color="#ff8c00"
            />

            <h3>Smart Journal</h3>

            <p>
              Capture daily thoughts and
              experiences beautifully.
            </p>

            <img
              src="https://picsum.photos/500/700?random=1"
              alt=""
            />

            <div className="stats">
              <div>
                <h4>100K+</h4>
                <span>Entries</span>
              </div>

              <div>
                <h4>50K+</h4>
                <span>Memories</span>
              </div>
            </div>
          </motion.div>

          {/* Analytics */}

          <motion.div
            whileHover={{ y: -10 }}
            className="card analytics-card"
          >
            <BarChart3
              size={34}
              color="#3b82f6"
            />

            <h3>Growth Analytics</h3>

            <div className="analytics-stats">
              <div>
                <h4>87%</h4>
                <span>Productivity</span>
              </div>

              <div>
                <h4>92%</h4>
                <span>Goals</span>
              </div>
            </div>
          </motion.div>

          {/* Tasks */}

          <motion.div
            whileHover={{ y: -10 }}
            className="card task-card"
          >
            <CheckCircle2
              size={34}
              color="#22c55e"
            />

            <h3>Tasks</h3>

            <div className="progress">
              <div className="progress-fill"></div>
            </div>
          </motion.div>

          {/* Memory */}

          <motion.div
            whileHover={{ y: -10 }}
            className="card memory-card"
          >
            <ImageIcon
              size={34}
              color="#a855f7"
            />

            <h3>Memory Vault</h3>

            <img
              src="https://picsum.photos/800/250?random=2"
              alt=""
            />
          </motion.div>

          {/* Privacy */}

          <motion.div
            whileHover={{ y: -10 }}
            className="card privacy-card"
          >
            <Shield
              size={34}
              color="#06b6d4"
            />

            <h3>Privacy</h3>

            <p>
              End-to-end encrypted storage
              and cloud sync.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
} from "framer-motion";
import { Link } from "react-router-dom";
import "../styles/heroSection.css";

export default function HeroSection() {
  const { scrollY } = useScroll();

  const opacity = useTransform(scrollY, [0, 300], [1, 0.9]);
  const scale = useTransform(scrollY, [0, 300], [1, 0.97]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <motion.section
      style={{ opacity, scale }}
      onMouseMove={handleMouseMove}
      className="hero-apple d-flex align-items-center justify-content-center text-center"
    >
      {/* Animated background */}
      <div className="hero-bg" />

      {/* Mouse glow */}
      <motion.div
        className="hero-glow"
        style={{ left: mouseX, top: mouseY }}
      />

      {/* Light blobs */}
      <div className="hero-light light-1" />
      <div className="hero-light light-2" />

      {/* Background brand */}
      <div className="hero-back-text">ASILO</div>

      <div className="container">
        <motion.div
          className="hero-main"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          {/* Label */}
          <p className="hero-label">NEW EXPERIENCE</p>

          {/* 🔥 Pyramid Title */}
          <h1 className="hero-title pyramid">

            <span className="hero-line line-1 reveal">
              <span>Minimal.</span>
            </span>

            <span className="hero-line line-2 reveal">
              <span className="hero-strong">Powerful.</span>
            </span>

            <span className="hero-line line-3 reveal">
              <span className="hero-gradient-text">Effortless.</span>
            </span>

          </h1>

          {/* Subtext */}
          <p className="hero-sub mt-3">
            Experience a new era of shopping — where design meets speed,
            and simplicity feels powerful.
          </p>

          {/* Buttons */}
          <div className="mt-4 d-flex justify-content-center gap-3 flex-wrap">
            <button className="btn btn-light rounded-pill px-4">
              Shop Now
            </button>

            <Link
              to="/categories"
              className="btn btn-outline-light rounded-pill px-4"
            >
              Explore
            </Link>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
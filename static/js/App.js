import { useState, useEffect, useRef } from "react";
import "@/App.css";
import { motion, AnimatePresence } from "framer-motion";
import Marquee from "react-fast-marquee";
import { Copy, Check, ExternalLink, ChevronDown } from "lucide-react";
import { Toaster, toast } from "sonner";

// Constants
const CA = "J8PSdNP3QewKq2Z1JJJFDMaqF7KcaiJhR7gbr5KZpump";
const BUY_URL =
  "https://pump.fun/coin/J8PSdNP3QewKq2Z1JJJFDMaqF7KcaiJhR7gbr5KZpump";
const X_URL = "https://x.com/i/communities/2026209182526149110";
const TIKTOK_URL = "https://www.tiktok.com/search?q=triple%20t&t=1771921358673";
const TELEGRAM_URL = "https://t.me/TripleTCommunity";
const LOGO_URL =
  "https://customer-assets.emergentagent.com/job_brain-rot-king/artifacts/126fyov5_image.png";
const VIDEO_BG_URL =
  "https://customer-assets.emergentagent.com/job_brain-rot-king/artifacts/1m6eqk18_animate_this_202604041231.mov";
const LORE_BG_URL =
  "https://customer-assets.emergentagent.com/job_brain-rot-king/artifacts/4ceiliw9_image.png";
const HOWTOBUY_BG_URL =
  "https://customer-assets.emergentagent.com/job_brain-rot-king/artifacts/syplgzwt_image.png";
const FOOTER_BG_URL =
  "https://customer-assets.emergentagent.com/job_brain-rot-king/artifacts/4t1r7twe_IMG_5660.jpeg";
const AUDIO_URL =
  "https://customer-assets.emergentagent.com/job_brain-rot-king/artifacts/8j10t19y_Tung%20Tung%20Tung%20Tung%20Sahur%20Amapiano.mp3";

// Intro Page Component
const IntroPage = ({ onEnter }) => {
  return (
    <motion.div
      className="fixed inset-0 z-50 bg-[#1A1A1A] flex flex-col items-center justify-center"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Background pattern */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1A1A] via-[#3F2B1E]/30 to-[#1A1A1A]" />
      </div>

      {/* Logo */}
      <motion.img
        src={LOGO_URL}
        alt="Triple T"
        className="w-48 h-48 md:w-64 md:h-64 object-contain mb-8 relative z-10"
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", duration: 1.5 }}
      />

      {/* Title */}
      <motion.h1
        className="font-bangers text-5xl md:text-7xl text-[#E5BA7F] text-shadow text-center mb-4 relative z-10"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        $TRIPLET
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        className="font-bangers text-xl md:text-2xl text-[#EFEFEF] text-shadow-sm mb-12 text-center relative z-10"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.7 }}
      >
        TUNG TUNG TUNG SAHUR
      </motion.p>

      {/* Enter Button */}
      <motion.button
        onClick={onEnter}
        className="btn-primary px-12 py-5 text-3xl animate-pulse-glow relative z-10"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: "spring" }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        data-testid="enter-button"
      >
        ENTER TRIPLET
      </motion.button>

      {/* Hint text */}
      <motion.p
        className="font-mono text-sm text-[#C2956A] mt-8 relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        Click to enter and play music
      </motion.p>
    </motion.div>
  );
};

// X (Twitter) Icon Component
const XIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

// TikTok Icon Component
const TikTokIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);

// Telegram Icon Component
const TelegramIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
  </svg>
);

// Scroll Down Arrow Component
const ScrollArrow = () => (
  <div className="flex justify-center py-8">
    <motion.div
      animate={{ y: [0, 10, 0] }}
      transition={{ repeat: Infinity, duration: 1.5 }}
      className="text-[#E5BA7F]"
    >
      <ChevronDown size={40} />
    </motion.div>
  </div>
);

// Hero Section
const HeroSection = () => {
  const [copied, setCopied] = useState(false);

  const copyCA = () => {
    navigator.clipboard.writeText(CA);
    setCopied(true);
    toast.success("Contract Address Copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="min-h-screen relative flex flex-col items-center justify-center px-4 py-20 overflow-hidden bg-[#1A1A1A]">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
          data-testid="video-background"
        >
          <source src={VIDEO_BG_URL} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[#1A1A1A]/60" />
      </div>

      {/* Main Logo */}
      <motion.div
        className="mb-8 z-10"
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", duration: 1 }}
      >
        <img
          src={LOGO_URL}
          alt="Triple T - Tung Tung Tung Sahur"
          className="w-64 h-64 md:w-80 md:h-80 object-contain animate-float"
          data-testid="hero-logo"
        />
      </motion.div>

      {/* Title */}
      <motion.h1
        className="font-bangers text-6xl md:text-8xl lg:text-9xl text-[#E5BA7F] text-shadow text-center z-10"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        data-testid="hero-title"
      >
        TRIPLE T
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        className="font-bangers text-2xl md:text-4xl text-[#EFEFEF] text-shadow-sm mt-4 text-center z-10"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        data-testid="hero-subtitle"
      >
        TUNG TUNG TUNG SAHUR
      </motion.p>

      {/* Tagline */}
      <motion.p
        className="font-mono text-lg md:text-xl text-[#C2956A] mt-6 text-center max-w-xl z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
      >
        THE KING OF BRAIN ROTS DESERVES THE CROWN
      </motion.p>

      {/* CTA Buttons */}
      <motion.div
        className="flex flex-col sm:flex-row gap-4 mt-10 z-10"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.9 }}
      >
        <a
          href={BUY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary px-10 py-4 text-2xl flex items-center gap-3 hover:rotate-0 transition-transform"
          data-testid="buy-button"
        >
          BUY $TRIPLET
        </a>
      </motion.div>

      {/* Social Links */}
      <motion.div
        className="flex gap-6 mt-8 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
      >
        <a
          href={X_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="social-btn border-[#E5BA7F] text-[#E5BA7F] hover:border-[#E5BA7F]"
          data-testid="x-link"
          title="X Community"
        >
          <XIcon className="w-7 h-7" />
        </a>
        <a
          href={TIKTOK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="social-btn border-[#ff0050] text-[#00f2ea] hover:border-[#00f2ea]"
          data-testid="tiktok-link"
          title="TikTok"
        >
          <TikTokIcon className="w-7 h-7" />
        </a>
        <a
          href={TELEGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="social-btn border-[#0088cc] text-[#0088cc] hover:border-[#0088cc]"
          data-testid="telegram-link"
          title="Telegram"
        >
          <TelegramIcon className="w-7 h-7" />
        </a>
      </motion.div>

      {/* Contract Address */}
      <motion.div
        className="mt-12 w-full max-w-2xl px-4 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3 }}
      >
        <div
          className={`ca-box p-4 cursor-pointer transition-all ${
            copied ? "copy-success" : ""
          }`}
          onClick={copyCA}
          data-testid="contract-address"
        >
          <div className="flex items-center justify-between gap-4">
            <p className="font-mono text-xs md:text-sm text-[#C2956A] break-all">
              {CA}
            </p>
            <button className="flex-shrink-0 text-[#E5BA7F] hover:text-[#DDB88C] transition-colors">
              {copied ? <Check size={24} /> : <Copy size={24} />}
            </button>
          </div>
        </div>
      </motion.div>

      {/* Scroll Arrow */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="text-[#E5BA7F]"
        >
          <ChevronDown size={40} />
        </motion.div>
      </div>
    </section>
  );
};

// Marquee Section
const MarqueeSection = () => (
  <div className="marquee-container py-3" data-testid="marquee-section">
    <Marquee gradient={false} speed={60}>
      <span className="font-bangers text-3xl md:text-4xl text-[#1A1A1A] mx-8">
        TUNG TUNG TUNG SAHUR
      </span>
      <span className="font-bangers text-3xl md:text-4xl text-[#1A1A1A] mx-8">
        BRAIN ROT KING
      </span>
      <span className="font-bangers text-3xl md:text-4xl text-[#1A1A1A] mx-8">
        BUY $TRIPLET
      </span>
      <span className="font-bangers text-3xl md:text-4xl text-[#1A1A1A] mx-8">
        PUMP IT
      </span>
      <span className="font-bangers text-3xl md:text-4xl text-[#1A1A1A] mx-8">
        TRIPLE T
      </span>
    </Marquee>
  </div>
);

// Lore Section
const LoreSection = () => (
  <section
    className="py-24 px-4 relative overflow-hidden"
    data-testid="lore-section"
  >
    {/* Background Image */}
    <div className="absolute inset-0 z-0">
      <img src={LORE_BG_URL} alt="" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-[#1A1A1A]/70" />
    </div>

    <div className="relative z-10 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="font-bangers text-5xl md:text-7xl text-[#E5BA7F] text-shadow mb-12 text-left">
          THE LORE
        </h2>

        <div className="card-wood p-8 md:p-12">
          <div className="flex flex-col gap-6">
            <p className="font-mono text-lg md:text-xl text-[#DDB88C] leading-relaxed">
              Memes come and go. That's the nature of internet.
            </p>
            <p className="font-mono text-base md:text-lg text-[#C2956A] leading-relaxed">
              A character blows up on TikTok, floods every timeline for a week,
              and then disappears like it never existed. I've watched this cycle
              play out hundreds of times.
            </p>
            <p className="font-mono text-base md:text-lg text-[#C2956A] leading-relaxed">
              But every now and then, something different happens. A character
              breaks through and stays.
            </p>
            <p className="font-mono text-lg md:text-xl text-[#EFEFEF] leading-relaxed">
              <span className="text-[#E5BA7F] font-bold">
                Tung Tung Tung Sahur
              </span>
              , or <span className="text-[#DDB88C] font-bold">Triple T</span> as
              most of us call him, is that character.
            </p>
            <p className="font-mono text-xl md:text-2xl text-[#E5BA7F] leading-relaxed font-bold">
              And I believe he deserves a token into multi-millions.
            </p>
          </div>
        </div>
      </motion.div>
      <ScrollArrow />
    </div>
  </section>
);

// How to Buy Section
const HowToBuySection = () => {
  const steps = [
    {
      number: "1",
      title: "Create a Wallet",
      description:
        "Download Phantom or Solflare wallet and create a new wallet. Save your seed phrase safely.",
    },
    {
      number: "2",
      title: "Get SOL",
      description:
        "Buy SOL from an exchange like Coinbase or Binance and send it to your wallet address.",
    },
    {
      number: "3",
      title: "Go to PumpFun",
      description:
        "Visit pump.fun and connect your wallet. Search for $TripleT or use our direct link.",
    },
    {
      number: "4",
      title: "Swap for $TripleT",
      description:
        "Enter the amount of SOL you want to swap and confirm the transaction. Welcome aboard!",
    },
  ];

  return (
    <section
      className="py-24 px-4 relative overflow-hidden"
      data-testid="how-to-buy-section"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={HOWTOBUY_BG_URL}
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#1A1A1A]/75" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto">
        <motion.h2
          className="font-bangers text-5xl md:text-7xl text-[#E5BA7F] text-shadow mb-16 text-left"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          HOW TO BUY
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              className="step-card card-wood p-6 pl-20"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              data-testid={`step-${step.number}`}
            >
              <div className="step-number">{step.number}</div>
              <h3 className="font-bangers text-2xl text-[#E5BA7F] mb-3">
                {step.title}
              </h3>
              <p className="font-mono text-sm text-[#C2956A]">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <a
            href={BUY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center gap-3 px-12 py-5 text-2xl"
            data-testid="buy-button-secondary"
          >
            <ExternalLink size={24} />
            BUY ON PUMPFUN
          </a>
        </motion.div>
        <ScrollArrow />
      </div>
    </section>
  );
};

// Footer Section
const FooterSection = () => (
  <footer
    className="py-16 px-4 relative overflow-hidden"
    data-testid="footer-section"
  >
    {/* Background Image */}
    <div className="absolute inset-0 z-0">
      <img src={FOOTER_BG_URL} alt="" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-[#1A1A1A]/70" />
    </div>

    <div className="relative z-10 max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Logo and name */}
        <div className="flex items-center gap-4">
          <img
            src={LOGO_URL}
            alt="Triple T"
            className="w-16 h-16 object-contain"
          />
          <div>
            <h3 className="font-bangers text-3xl text-[#E5BA7F]">TRIPLE T</h3>
            <p className="font-mono text-sm text-[#C2956A]">$TripleT</p>
          </div>
        </div>

        {/* Social links */}
        <div className="flex gap-4">
          <a
            href={X_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary px-6 py-3 flex items-center gap-2"
          >
            <XIcon className="w-5 h-5" />X
          </a>
          <a
            href={TIKTOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary px-6 py-3 flex items-center gap-2 border-[#ff0050] text-[#00f2ea] hover:bg-[#ff0050] hover:text-white"
          >
            <TikTokIcon className="w-5 h-5" />
            TikTok
          </a>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="mt-12 pt-8 border-t border-[#7F4E2C]/30">
        <p className="font-mono text-xs text-[#966B44]/70 text-center max-w-2xl mx-auto">
          $TRIPLET is a meme coin with no intrinsic value or expectation of
          financial return. There is no formal team or roadmap. The coin is
          completely useless and for entertainment purposes only.
        </p>
      </div>

      {/* Copyright */}
      <div className="mt-8 text-center">
        <p className="font-mono text-sm text-[#C2956A]">
          TUNG TUNG TUNG SAHUR - 2026
        </p>
      </div>
    </div>
  </footer>
);

// Main App Component
function App() {
  const [entered, setEntered] = useState(false);
  const audioRef = useRef(null);

  const handleEnter = () => {
    // Start playing audio
    if (audioRef.current) {
      audioRef.current.play().catch((e) => console.log("Audio play error:", e));
    }
    setEntered(true);
  };

  return (
    <div className="App min-h-screen bg-[#1A1A1A]">
      {/* Background Audio */}
      <audio ref={audioRef} src={AUDIO_URL} loop preload="auto" />

      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: "#3F2B1E",
            color: "#E5BA7F",
            border: "2px solid #E5BA7F",
            fontFamily: '"JetBrains Mono", monospace',
          },
        }}
      />

      <AnimatePresence mode="wait">
        {!entered ? (
          <IntroPage key="intro" onEnter={handleEnter} />
        ) : (
          <motion.div
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <HeroSection />
            <MarqueeSection />
            <LoreSection />
            <HowToBuySection />
            <MarqueeSection />
            <FooterSection />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;

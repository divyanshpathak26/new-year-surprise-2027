import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import { ArrowLeft, ArrowRight, Volume2, VolumeX, Sparkles, Heart, Gift, Stars } from "lucide-react";

const gifts = [
  { id: 0, label: "A little memory", eyebrow: "THE FIRST GIFT", title: "Little moments, big meaning.", copy: "", icon: "✦" },
  { id: 1, label: "A note for you", eyebrow: "THE SECOND GIFT", title: "A few words from my heart.", copy: "", icon: "♡" },
  { id: 2, label: "A wish for 2027", eyebrow: "THE THIRD GIFT", title: "May beautiful things find you.", copy: "", icon: "☾" }
];

function burst() {
  confetti({ particleCount: 110, spread: 78, origin: { y: 0.62 }, colors: ["#f8d98b", "#d9a7ff", "#ffffff", "#a9c8ff"] });
}
function Starscape() {
  return <div className="starscape" aria-hidden="true">{Array.from({ length: 65 }, (_, i) => <i key={i} style={{ left: `${(i * 37) % 100}%`, top: `${(i * 61) % 100}%`, animationDelay: `${(i % 9) * -.7}s`, animationDuration: `${2.5 + (i % 5)}s` }} />)}</div>;
}
function GiftBox({ item, opened, onClick, index }) {
  return <motion.button className={`gift-card ${opened ? "opened" : ""}`} onClick={onClick}
    whileHover={{ y: -8, scale: 1.025 }} whileTap={{ scale: .96 }}
    initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * .13 }}>
    <span className="gift-number">0{index + 1}</span>
    <motion.span className="gift-emoji" animate={opened ? { rotate: [0, -12, 12, 0], scale: [1, 1.18, 1] } : { y: [0, -5, 0] }} transition={{ duration: 2.4, repeat: Infinity }}>{item.icon === "✦" ? "🎁" : item.icon === "♡" ? "💝" : "🎁"}</motion.span>
    <span className="gift-ribbon ribbon-v" /><span className="gift-ribbon ribbon-h" />
    <span className="gift-label">{item.label}</span>
    <span className="gift-hint">{opened ? "OPENED · TAP TO REVISIT" : "TAP TO UNWRAP"}</span>
  </motion.button>;
}

export default function App() {
  const [page, setPage] = useState("welcome");
  const [activeGift, setActiveGift] = useState(0);
  const [opened, setOpened] = useState([]);
  const [sound, setSound] = useState(false);
  const [name, setName] = useState("Miss Lazyy");
  const [editingName, setEditingName] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    if (sound && audioRef.current) audioRef.current.play().catch(() => setSound(false));
    else audioRef.current?.pause();
  }, [sound]);

  const openGift = (index) => {
    setActiveGift(index);
    setOpened(prev => prev.includes(index) ? prev : [...prev, index]);
    setPage("letter");
    burst();
  };
  const finish = () => { setPage("final"); burst(); setTimeout(burst, 650); };
  const restart = () => { setPage("welcome"); setOpened([]); setActiveGift(0); };

  return <main className="app-shell">
    <Starscape />
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <audio ref={audioRef} src="/music/your-song.mp3" loop preload="none" />
    <header className="topbar">
      <a className="brand" href="#" onClick={e => { e.preventDefault(); restart(); }}><span className="brand-mark">✧</span> a little surprise</a>
      <button className="sound-toggle" onClick={() => setSound(v => !v)} aria-label={sound ? "Mute music" : "Play music"} style={{ fontSize: "1rem", fontWeight: 900, padding: "0.6rem 1.2rem", letterSpacing: "0.08em", border: "2px solid #fff", borderRadius: "999px", background: sound ? "#fff" : "transparent", color: sound ? "#000" : "#fff", transition: "all 0.3s ease", cursor: "pointer" }}>
        {sound ? <Volume2 size={19} /> : <VolumeX size={19} />}<span>{sound ? "🎵 Music on" : "🎵 Tap for music"}</span>
      </button>
      <motion.div animate={{ x: [0, -6, 0] }} transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }} style={{ textAlign: "center", fontSize: "2.8rem", color: "#fff", lineHeight: 1, fontWeight: 900, marginRight: "120px" }}>←</motion.div>
    </header>

    <AnimatePresence mode="wait">
      {page === "welcome" && <motion.section key="welcome" className="screen welcome-screen" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: .55 }}>
        <div className="eyebrow"><Sparkles size={14} /> A NEW CHAPTER BEGINS</div>
        <motion.div className="moon-wrap" animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
          <div className="moon">✦</div><span className="orbit orbit-a" /><span className="orbit orbit-b" />
        </motion.div>
        <h1>Hey, <em>{name}</em>.<br /><span>the universe saved</span><br />a little magic for you,</h1>
        <h1 style={{ fontSize: "3.5rem", fontWeight: 900, letterSpacing: "0.1em", marginTop: "0.2em" }}>NEHA</h1>
        <p className="intro-copy">Before the year turns a new page, I wanted to give you something small, thoughtful, and just a little magical.</p>
        <div className="welcome-actions">
          <button className="primary-btn" onClick={() => { setPage("gifts"); burst(); }}>Open your surprise <ArrowRight size={17} /></button>
        </div>
        <div className="scroll-note"><span /> MADE WITH A LITTLE EXTRA LOVE</div>
      </motion.section>}

      {page === "gifts" && <motion.section key="gifts" className="screen gifts-screen" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
        <div className="eyebrow"><Stars size={14} /> THREE LITTLE SURPRISES</div>
        <h2>Pick a box.<br /><em>Follow the magic.</em></h2>
        <p className="section-copy">Each one holds a different little piece of this wish for you.</p>
        <div className="gift-grid">{gifts.map((g, i) => <GiftBox key={g.id} item={g} index={i} opened={opened.includes(i)} onClick={() => openGift(i)} />)}</div>
        <div className="progress-line"><span>{opened.length} of 3 opened</span><div><i style={{ width: `${opened.length / 3 * 100}%` }} /></div></div>
        {opened.length === 3 && <button className="primary-btn" onClick={finish}>Celebrate 2027 <Sparkles size={16} /></button>}
        <button className="text-btn back-link" onClick={() => setPage("welcome")}><ArrowLeft size={15} /> Back</button>
      </motion.section>}

      {page === "letter" && <motion.section key={`letter-${activeGift}`} className="screen letter-screen" initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .97 }}>
        <div className="letter-glow" />
        <div className="eyebrow"><Sparkles size={14} /> {gifts[activeGift].eyebrow}</div>
        <motion.div className="letter-card" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: .15 }}>
          <div className="letter-top" style={{ fontWeight: 900, fontSize: "1.3rem", letterSpacing: "0.15em", color: "#fff" }}><span>✧</span><span>JUST FOR YOU</span><span>✧</span></div>
          {activeGift === 0 && <div style={{ background: "#000", color: "#fff", fontWeight: 700, padding: "1.2rem", borderRadius: "10px", filter: "grayscale(1)" }}>
            <p style={{ marginBottom: "1rem" }}>Memory? Hmm, so we don't actually have photos together because of your own rules, but yeah, we definitely still have our own kind of memories, like:</p>
            <ol style={{ paddingLeft: "1.2rem", lineHeight: "2rem" }}>
              <li>Pulling your chair towards me or closer to me — one of my favourite thing to do.</li>
              <li>Taking your phone, or hearing your go-to dialogues like <em>&ldquo;I&rsquo;m so sleepy&rdquo;</em> and <em>&ldquo;I&rsquo;m so hungry.&rdquo;</em></li>
              <li>And just that feeling of, <em>&ldquo;Yeah, I&rsquo;ll get to meet Neha today because I&rsquo;ll be sitting next to her&rdquo;</em> — getting to talk to you every day is honestly my favourite thing in Mysuru.</li>
              <li>Yeah, one more thing — just sitting next to you and getting to look at you. That&rsquo;s it. That&rsquo;s the whole thing.</li>
            </ol>
          </div>}
          {activeGift === 1 && <div style={{ background: "#000", color: "#fff", fontWeight: 700, padding: "1.2rem", borderRadius: "10px", filter: "grayscale(1)" }}>
            <p style={{ marginBottom: "0.8rem" }}>So I won't say any random nonsense—just this: thank you for making me feel what it's like to fall in love for the second time. And yeah, I love you… though I never planned it, but it is what it is.</p>
            <p style={{ marginBottom: "0.8rem" }}>Maybe you'll never choose me, and okay, that's fine—I'll continue to admire you from afar.</p>
            <p>And if someday you feel like there's no one to cheer for you or support you, just come to me. I'll always cheer for you the loudest in the room.</p>
          </div>}
          {activeGift === 2 && <div style={{ background: "#000", color: "#fff", fontWeight: 700, padding: "1.2rem", borderRadius: "10px", filter: "grayscale(1)" }}>
            <p style={{ marginBottom: "0.8rem", fontStyle: "italic" }}>May beautiful things find you.</p>
            <p style={{ marginBottom: "0.8rem" }}>I just hope life treats you kindly and gives you everything you wish for.</p>
            <p style={{ marginBottom: "0.8rem" }}>Thank you for making me feel something so real, even if I had to feel it alone. I'll always care about you, just from a distance.</p>
            <p style={{ fontSize: "2rem", fontWeight: 900, letterSpacing: "0.1em", textAlign: "center", margin: "1.2rem 0 0.5rem" }}>HAPPY NEW YEAR</p>
            <p style={{ textAlign: "center", fontStyle: "italic", fontSize: "0.95rem" }}>wait there is one more thing after you opened all the boxes, Lazyy</p>
          </div>}
          <div className="signature">With warmth, <span>♡</span></div>
        </motion.div>
        <div className="letter-actions">
          <button className="primary-btn" onClick={() => setPage("gifts")}><ArrowLeft size={16} /> Back to gift boxes</button>
        </div>
      </motion.section>}

      {page === "final" && <motion.section key="final" className="screen final-screen" initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
        <div className="rocket"></div>
        <div className="eyebrow"><Sparkles size={14} /> THE COUNTDOWN TO MAGIC</div>
        <h1>HELLO,<br /><span>2027.</span></h1>
        <div className="final-rule" />
        <h2>Happy New Year, {name} <span>♡</span></h2>
        <p>Here's to fresh beginnings, unexpected joy, and a year that feels like it was made for you. Keep shining.</p>
        <div className="firework-row"><span>✦</span><span>✧</span><span>✺</span><span>✧</span><span>✦</span></div>
        <button className="primary-btn" onClick={() => setPage("secret")} style={{ fontSize: "1.2rem", fontWeight: 900, letterSpacing: "0.08em", margin: "1rem 0" }}>one last thing — click here</button>
        <button className="primary-btn" onClick={restart}>Experience it again <Heart size={16} /></button>
      </motion.section>}

      {page === "secret" && <motion.section key="secret" className="screen letter-screen" initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
        <div className="letter-glow" />
        <motion.div className="letter-card" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: .15 }}>
          <div className="letter-top" style={{ fontWeight: 900, fontSize: "1.3rem", letterSpacing: "0.15em", color: "#fff" }}><span>✧</span><span>JUST FOR YOU</span><span>✧</span></div>
          <p style={{ marginBottom: "0.8rem", color: "#000", fontWeight: 900 }}>These 15–20 days have honestly been the best part of this year for me, and I know I'll never forget them. Whether it was annoying you, spending time with you, or even getting hurt by you 😂, every little moment has been special in its own way.</p>
            <p style={{ marginBottom: "0.8rem", color: "#000", fontWeight: 900 }}>But seriously, these days have been the best part of my year. Thank you for existing and for being a part of it. I don't know what happens next or where life takes us, but... 😊</p>
            <p style={{ color: "#000", fontWeight: 900 }}>Thank you, Neha. ❤️</p>
        </motion.div>
        <div className="letter-actions">
          <button className="primary-btn" onClick={() => setPage("final")}><ArrowLeft size={16} /> Go back</button>
        </div>
      </motion.section>}
    </AnimatePresence>
    <footer className="footer"><span>MADE FOR ONE VERY SPECIAL PERSON</span><span>✧ 2027 ✧</span></footer>
  </main>;
}

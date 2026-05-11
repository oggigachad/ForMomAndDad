import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Heart, ArrowDown, Star } from 'lucide-react';
import CircularGallery from '@/components/CircularGallery';
import DomeGallery from '@/components/DomeGallery';
import StaggeredMenu from '@/components/StaggeredMenu';
import MusicPlayer from '@/components/MusicPlayer';
import { cn } from '@/lib/utils';

// Images
const galleryItems = [
  { image: '/images/father/0a523883-b10c-4bb8-b101-f8e984981b3c.jpg', text: 'Dad' },
  { image: '/images/mother/0a6d9889-9dd8-4516-996c-4c93e6801e8e.jpg', text: 'Mom' },
  { image: '/images/together/326fc09d-9efc-4376-a3b2-481d2563163f.jpg', text: 'Love' },
  { image: '/images/father/326fc09d-9efc-4376-a3b2-481d2563163f.jpg', text: 'Strength' },
  { image: '/images/mother/IMG_20200709_091831.jpg', text: 'Grace' },
  { image: '/images/together/IMG_0871.jpg', text: 'Family' },
  { image: '/images/father/5a245927-640e-4375-bcb7-7669cc0eefb1.jpg', text: 'Hero' },
  { image: '/images/mother/abdec4f9-a6cc-4ff3-8566-2633421d487d.jpg', text: 'Angel' },
  { image: '/images/together/IMG_1578.JPG', text: 'Forever' },
  { image: '/images/father/IMG_20200817_221840.jpg', text: 'Guide' },
  { image: '/images/mother/B2520EF6-5624-427A-BB1E-61AD5D0FD349.jpg', text: 'Heart' },
  { image: '/images/together/Screenshot_2021-05-24-18-37-29-65_Original.JPG', text: 'Home' },
];

const fatherImages = [
  '/images/father/0a523883-b10c-4bb8-b101-f8e984981b3c.jpg',
  '/images/father/326fc09d-9efc-4376-a3b2-481d2563163f.jpg',
  '/images/father/5a245927-640e-4375-bcb7-7669cc0eefb1.jpg',
  '/images/father/IMG_20200817_221840.jpg',
  '/images/father/IMG_20200817_222158.jpg',
  '/images/father/IMG_5079.jpg',
  '/images/father/Screenshot_2021-01-24-09-13-55-91_Original.JPG',
];
const motherImages = [
  '/images/mother/0a6d9889-9dd8-4516-996c-4c93e6801e8e.jpg',
  '/images/mother/IMG_20200709_091831.jpg',
  '/images/mother/abdec4f9-a6cc-4ff3-8566-2633421d487d.jpg',
  '/images/mother/B2520EF6-5624-427A-BB1E-61AD5D0FD349.jpg',
];

const menuItems = [
  { label: 'Home', ariaLabel: 'Home - Back to top', link: '#' },
  { label: 'Gallery', ariaLabel: 'Photo Gallery', link: '#gallery' },
  { label: 'Letter', ariaLabel: 'Handwritten Letter', link: '#letter' },
  { label: "Dad's World", ariaLabel: "Dad's Dome Gallery", link: '#dad-dome' },
  { label: "Mom's World", ariaLabel: "Mom's Dome Gallery", link: '#mom-dome' },
  { label: 'Promises', ariaLabel: 'Promises Section', link: '#promises' },
  { label: 'Gratitude', ariaLabel: 'Gratitude Wall', link: '#grateful' },
];

// Particle Component
const Particles = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-primary/30"
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            opacity: Math.random() * 0.5 + 0.2,
            scale: Math.random() * 0.5 + 0.5,
          }}
          animate={{
            y: [null, Math.random() * -100 - 50],
            opacity: [null, 0],
          }}
          transition={{
            duration: Math.random() * 5 + 5,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  );
};

const Note = ({ note }: { note: any }) => {
  const [revealed, setRevealed] = useState(false);
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => setRevealed(true)}
      className={cn(
        "w-48 h-48 p-4 shadow-xl cursor-pointer flex items-center justify-center text-center transition-all duration-500 rounded-sm relative",
        revealed ? note.color : "bg-[#f4ebd0] hover:bg-[#ebdca6]"
      )}
      style={{ transform: `rotate(${note.rotation}deg)` }}
    >
      <div className="absolute top-[-10px] left-1/2 -translate-x-1/2 w-12 h-6 bg-white/40 backdrop-blur-sm -rotate-3" />
      <p className="font-cursive text-2xl text-black/80">
        {revealed ? note.text : "Click to reveal"}
      </p>
      {!revealed && <Heart className="absolute bottom-3 right-3 w-4 h-4 text-primary/50" fill="currentColor" />}
    </motion.div>
  );
};

const GratitudeWall = () => {
  const notes = [
    { text: "Thank you for the bed time stories.", color: "bg-amber-100", rotation: -2 },
    { text: "I love you for your endless patience.", color: "bg-rose-100", rotation: 3 },
    { text: "Your hugs are my safe place.", color: "bg-sky-100", rotation: -1 },
    { text: "Thank you for believing in me.", color: "bg-emerald-100", rotation: 2 },
    { text: "Every sacrifice you made, I see it.", color: "bg-orange-100", rotation: -3 },
    { text: "Best parents in the world.", color: "bg-purple-100", rotation: 1 },
  ];

  return (
    <div className="flex flex-wrap justify-center gap-8 max-w-4xl mx-auto">
      {notes.map((note, i) => <Note key={i} note={note} />)}
    </div>
  );
};

// Floating Lanterns Section
const FloatingLanterns = () => {
  const [lanterns, setLanterns] = useState<{ id: number; x: number; message: string }[]>([]);
  const [wish, setWish] = useState('');
  const messages = [
    "Thank you for everything",
    "I love you endlessly",
    "You are my world",
    "Forever grateful",
    "My heroes forever",
  ];

  const releaseLantern = () => {
    const msg = wish.trim() || messages[Math.floor(Math.random() * messages.length)];
    const newLantern = { id: Date.now(), x: 20 + Math.random() * 60, message: msg };
    setLanterns(prev => [...prev.slice(-8), newLantern]);
    setWish('');
  };

  return (
    <div className="relative w-full h-[500px] overflow-hidden">
      {/* Sky gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a1a] via-[#1a1035] to-[#2d1b69]" />
      
      {/* Stars */}
      {[...Array(40)].map((_, i) => (
        <motion.div
          key={`star-${i}`}
          className="absolute w-[2px] h-[2px] bg-white rounded-full"
          style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 60}%` }}
          animate={{ opacity: [0.2, 0.8, 0.2] }}
          transition={{ duration: Math.random() * 3 + 1, repeat: Infinity }}
        />
      ))}

      {/* Lanterns */}
      {lanterns.map(l => (
        <motion.div
          key={l.id}
          initial={{ y: 400, x: `${l.x}%`, opacity: 0, scale: 0.5 }}
          animate={{ y: -200, opacity: [0, 1, 1, 0.5, 0], scale: [0.5, 1, 1, 0.8] }}
          transition={{ duration: 8, ease: 'easeOut' }}
          className="absolute"
          style={{ left: `${l.x}%` }}
        >
          <div className="relative">
            <div className="w-12 h-16 rounded-full bg-gradient-to-t from-amber-600 via-amber-400 to-yellow-200 opacity-90"
              style={{ boxShadow: '0 0 30px rgba(255, 180, 50, 0.6), 0 0 60px rgba(255, 150, 30, 0.3)' }} />
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-amber-200/70 text-xs font-cursive">
              {l.message}
            </div>
          </div>
        </motion.div>
      ))}

      {/* Input */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3">
        <p className="font-cursive text-amber-200/60 text-lg">Write a wish & release a lantern</p>
        <div className="flex gap-2">
          <input
            type="text"
            value={wish}
            onChange={e => setWish(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && releaseLantern()}
            placeholder="Your wish..."
            className="px-4 py-2 rounded-full bg-white/10 border border-amber-500/30 text-white/80 placeholder:text-white/30 text-sm backdrop-blur-sm outline-none focus:border-amber-400/60 w-56"
          />
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={releaseLantern}
            className="px-5 py-2 rounded-full bg-gradient-to-r from-amber-600 to-amber-500 text-black font-semibold text-sm border-0 cursor-pointer"
            style={{ boxShadow: '0 0 20px rgba(255, 180, 50, 0.3)' }}
          >
            Release
          </motion.button>
        </div>
      </div>
    </div>
  );
};

// Promise Cards Section
const PromiseCards = () => {
  const promises = [
    { text: "I promise to make you proud every single day.", icon: Star },
    { text: "I promise to call you more often, no matter how busy I get.", icon: Heart },
    { text: "I promise to be the person you raised me to be.", icon: Star },
    { text: "I promise to take care of you, just like you took care of me.", icon: Heart },
    { text: "I promise your sacrifices will never be in vain.", icon: Star },
    { text: "I promise to love you unconditionally, forever.", icon: Heart },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
      {promises.map((p, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 30, rotateX: 10 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.15, duration: 0.6 }}
          whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(161, 98, 7, 0.15)' }}
          className="relative p-8 rounded-2xl bg-gradient-to-br from-white to-amber-50/80 border border-amber-200/40 cursor-default"
          style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}
        >
          <p.icon className="w-6 h-6 text-primary/60 mb-4" fill="currentColor" />
          <p className="font-cursive text-2xl text-foreground/80 leading-relaxed">{p.text}</p>
          <div className="absolute top-4 right-4 font-cursive text-4xl text-primary/10">
            {String(i + 1).padStart(2, '0')}
          </div>
        </motion.div>
      ))}
    </div>
  );
};

// Typewriter effect for quotes
const TypewriterQuote = ({ text, author }: { text: string; author: string }) => {
  const [displayText, setDisplayText] = useState('');
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!started) return;
    let i = 0;
    const interval = setInterval(() => {
      setDisplayText(text.slice(0, i + 1));
      i++;
      if (i >= text.length) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, [started, text]);

  return (
    <motion.div
      onViewportEnter={() => setStarted(true)}
      viewport={{ once: true }}
      className="text-center max-w-3xl mx-auto py-8"
    >
      <p className="font-cursive text-3xl md:text-5xl text-primary/80 leading-relaxed min-h-[3em]">
        "{displayText}"
        <motion.span animate={{ opacity: [1, 0] }} transition={{ duration: 0.8, repeat: Infinity }} className="text-primary">|</motion.span>
      </p>
      <motion.p
        initial={{ opacity: 0 }}
        animate={displayText.length === text.length ? { opacity: 1 } : {}}
        transition={{ delay: 0.5 }}
        className="text-foreground/50 mt-4 tracking-widest uppercase text-sm"
      >
        — {author}
      </motion.p>
    </motion.div>
  );
};

export default function App() {

  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  return (
    <div className="relative w-full min-h-screen bg-background text-foreground font-sans selection:bg-primary/30 selection:text-primary-foreground">
      
      {/* Music Player */}
      <MusicPlayer />

      {/* Staggered Menu */}
      <div className="fixed top-0 left-0 w-full h-0 z-40 pointer-events-none">
        <StaggeredMenu 
          items={menuItems}
          accentColor="#a16207"
          colors={['#fffbeb', '#fef3c7', '#fde68a']}
          menuButtonColor="#451a03"
          openMenuButtonColor="#451a03"
          isFixed={true}
          position="left"
          logoUrl=""
        />
      </div>

      {/* HERO SECTION */}
      <motion.section 
        className="relative h-screen flex flex-col items-center justify-center overflow-hidden"
        style={{ opacity: heroOpacity, scale: heroScale }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background z-10" />
        <Particles />
        <div className="vintage-overlay z-10" />
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="relative z-20 text-center px-4 max-w-4xl"
        >
          <h1 className="font-cursive text-6xl md:text-8xl lg:text-9xl text-primary mb-6 text-glow drop-shadow-lg">
            For Mom &amp; Dad
          </h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 2 }}
            className="text-lg md:text-2xl text-foreground/80 tracking-widest uppercase font-light"
          >
            "Everything I am began with you."
          </motion.p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 2 }}
          className="absolute bottom-10 z-20 flex flex-col items-center animate-bounce text-primary/70"
        >
          <span className="text-sm tracking-widest uppercase mb-2">Scroll to remember</span>
          <ArrowDown size={20} />
        </motion.div>
      </motion.section>

      {/* CIRCULAR GALLERY SECTION */}
      <section id="gallery" className="relative h-screen bg-[#111111] overflow-hidden flex items-center justify-center">
        <div className="absolute top-10 left-1/2 -translate-x-1/2 z-10 text-center">
          <h2 className="font-cursive text-5xl text-white/90 drop-shadow-md">Our Precious Memories</h2>
          <p className="text-white/60 tracking-widest text-sm uppercase mt-2">Drag to explore</p>
        </div>
        <div className="w-full h-full relative" style={{ height: '80vh', width: '100vw', marginTop: '10vh' }}>
          <CircularGallery 
            items={galleryItems} 
            bend={2} 
            textColor="#ffffff" 
            borderRadius={0.05} 
            font="bold 30px 'Dancing Script'" 
          />
        </div>
      </section>

      {/* TYPEWRITER QUOTE */}
      <section className="relative py-24 bg-background paper-texture">
        <TypewriterQuote 
          text="The love between parents and children is the only love that is truly selfless, unconditional, and forever"
          author="A grateful child"
        />
      </section>

      {/* HANDWRITTEN LETTER SECTION */}
      <section id="letter" className="relative min-h-screen py-32 flex items-center justify-center bg-background paper-texture">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent pointer-events-none" />
        
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.5 }}
          className="relative max-w-2xl mx-auto p-12 md:p-16 bg-[#Fdfbf7] burned-edges rounded-sm shadow-2xl"
          style={{ transform: 'rotate(-1deg)' }}
        >
          <h2 className="font-cursive text-5xl text-primary mb-10 text-center">Dearest Mom and Dad,</h2>
          
          <div className="space-y-6 font-cursive text-2xl md:text-3xl text-foreground/80 leading-relaxed text-glow">
            <p>
              Thank you for every sacrifice you've made to give me the life I have today. 
            </p>
            <p>
              You stayed strong even when life was hard, and you always made sure our home was filled with love, laughter, and warmth.
            </p>
            <p>
              I may never be able to repay your endless love, but I promise I will always carry it with me, wherever I go.
            </p>
            <p className="pt-8 text-right text-primary text-4xl">
              With all my love,
              <br />
              <span className="text-foreground mt-2 block">Your Child</span>
            </p>
          </div>
        </motion.div>
      </section>

      {/* DAD'S DOME GALLERY */}
      <section id="dad-dome" className="relative h-screen overflow-hidden bg-[#0a0a15]">
        <div className="absolute top-12 left-1/2 -translate-x-1/2 z-10 text-center w-full">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-cursive text-5xl text-white/90 drop-shadow-lg text-glow"
          >
            Dad's World
          </motion.h2>
          <p className="text-amber-200/50 tracking-widest text-sm uppercase mt-2">My strength, my hero</p>
        </div>
        <div className="w-full h-full">
          <DomeGallery
            images={fatherImages}
            overlayBlurColor="#0a0a15"
            fit={0.5}
            imageBorderRadius="16px"
            openedImageBorderRadius="20px"
            openedImageWidth="450px"
            openedImageHeight="450px"
            grayscale={false}
            dragSensitivity={20}
            segments={25}
          />
        </div>
      </section>

      {/* MOM'S DOME GALLERY */}
      <section id="mom-dome" className="relative h-screen overflow-hidden bg-[#150a15]">
        <div className="absolute top-12 left-1/2 -translate-x-1/2 z-10 text-center w-full">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-cursive text-5xl text-white/90 drop-shadow-lg text-glow"
          >
            Mom's World
          </motion.h2>
          <p className="text-amber-200/50 tracking-widest text-sm uppercase mt-2">My heart, my angel</p>
        </div>
        <div className="w-full h-full">
          <DomeGallery
            images={motherImages}
            overlayBlurColor="#150a15"
            fit={0.5}
            imageBorderRadius="16px"
            openedImageBorderRadius="20px"
            openedImageWidth="450px"
            openedImageHeight="450px"
            grayscale={false}
            dragSensitivity={20}
            segments={25}
          />
        </div>
      </section>

      {/* PROMISES SECTION */}
      <section id="promises" className="relative py-32 bg-background">
        <div className="max-w-6xl mx-auto px-6 relative z-10 text-center">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-cursive text-6xl text-primary mb-4 text-glow"
          >
            My Promises to You
          </motion.h2>
          <p className="text-foreground/70 tracking-widest uppercase text-sm mb-16">Words from my heart</p>
          <PromiseCards />
        </div>
      </section>

      {/* FLOATING LANTERNS */}
      <section className="relative overflow-hidden">
        <div className="text-center pt-16 pb-4 bg-[#0a0a1a] relative z-10">
          <h2 className="font-cursive text-5xl text-amber-200/80 text-glow">Sky of Wishes</h2>
          <p className="text-amber-200/40 tracking-widest text-sm uppercase mt-2">Send your love to the sky</p>
        </div>
        <FloatingLanterns />
      </section>

      {/* GRATITUDE WALL SECTION */}
      <section id="grateful" className="relative py-32 bg-background">
        <div className="max-w-6xl mx-auto px-6 relative z-10 text-center">
          <h2 className="font-cursive text-6xl text-primary mb-6 text-glow">Gratitude Wall</h2>
          <p className="text-foreground/70 tracking-widest uppercase text-sm mb-16">Words unspoken, deeply felt</p>
          <GratitudeWall />
        </div>
      </section>

      {/* FINAL EMOTIONAL SECTION */}
      <section className="relative h-screen bg-[#050505] flex flex-col items-center justify-center overflow-hidden">
        {/* Starry background */}
        <div className="absolute inset-0">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{ opacity: [0.2, 1, 0.2] }}
              transition={{ duration: Math.random() * 3 + 2, repeat: Infinity }}
            />
          ))}
        </div>

        {/* Glowing Heart Reveal */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2 }}
          className="relative z-10 text-center"
        >
          <motion.div 
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="flex justify-center mb-8"
          >
            <Heart className="w-24 h-24 text-primary drop-shadow-[0_0_30px_rgba(255,215,0,0.5)]" fill="currentColor" />
          </motion.div>
          
          <h2 className="font-cursive text-5xl md:text-7xl text-white/90 mb-6 tracking-wide text-glow">
            No matter how far life takes me...
          </h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1, duration: 2 }}
            className="text-2xl md:text-4xl font-light text-primary/90 font-cursive"
          >
            I will always be your child.
          </motion.p>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 3, duration: 2 }}
            className="text-xl md:text-2xl text-white/50 tracking-widest uppercase mt-16 flex items-center justify-center gap-2"
          >
            Thank you for everything <Heart className="w-5 h-5 text-primary inline" fill="currentColor" />
          </motion.p>
        </motion.div>
        
        {/* Soft fade to black gradient at bottom */}
        <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-black to-transparent" />
      </section>

    </div>
  );
}

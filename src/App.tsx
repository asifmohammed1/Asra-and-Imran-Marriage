import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import {
  Bus,
  CalendarPlus,
  Car,
  Check,
  ChevronDown,
  Copy,
  Gift,
  MapPin,
  Share2,
  Shirt,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  INVITATION_DATA,
  downloadWeddingIcs,
  getCalendarParts,
} from './data/invitationData';
import { useAmbientAudio } from './components/AmbientAudio';
import { EnvelopeUnboxing } from './components/EnvelopeUnboxing';
import { FallingRosePetals } from './components/FallingRosePetals';
import { HeartScratchCard } from './components/HeartScratchCard';
import { EngagementCountdown } from './components/EngagementCountdown';
import { WeddingTimeline } from './components/WeddingTimeline';
import { RsvpSection } from './components/RsvpSection';

function SectionBlock({
  children,
  className = '',
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={`relative flex flex-col items-center bg-[#FBF0F1] text-[#7C1220] w-full py-10 md:py-12 overflow-hidden ${className}`}
    >
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 md:px-8">{children}</div>
    </section>
  );
}

export default function App() {
  const data = INVITATION_DATA;
  const [isOpened, setIsOpened] = useState(false);
  const [copiedKey, setCopiedKey] = useState<'nikah' | 'valima' | null>(null);
  const [sharedCopied, setSharedCopied] = useState(false);

  const { audioRef, isMuted, startMusic, playMusic, toggleMusic } = useAmbientAudio({
    musicUrl: data.musicUrl,
    useMusic: true,
    isOpen: isOpened,
  });

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const createHeart = (e: PointerEvent) => {
      const heart = document.createElement('div');
      heart.className = 'click-heart';
      heart.style.left = `${e.clientX}px`;
      heart.style.top = `${e.clientY}px`;
      document.body.appendChild(heart);
      window.setTimeout(() => {
        heart.remove();
      }, 1000);
    };
    document.addEventListener('pointerdown', createHeart, { passive: true });
    return () => {
      document.removeEventListener('pointerdown', createHeart);
    };
  }, []);

  const calendarParts = getCalendarParts(data.eventDate);
  const firstPerson = data.swapNames ? data.brideName : data.groomName;
  const secondPerson = data.swapNames ? data.groomName : data.brideName;
  const firstFormalName = data.swapNames ? data.brideFormalName : data.groomFormalName;
  const firstGuardian = data.swapNames ? data.brideGuardianText : data.groomGuardianText;
  const firstParents = data.swapNames ? data.brideParents : data.groomParents;
  const firstLocation = data.swapNames ? data.brideLocation : data.groomLocation;
  const secondFormalName = data.swapNames ? data.groomFormalName : data.brideFormalName;
  const secondGuardian = data.swapNames ? data.groomGuardianText : data.brideGuardianText;
  const secondParents = data.swapNames ? data.groomParents : data.brideParents;
  const secondLocation = data.swapNames ? data.groomLocation : data.brideLocation;

  const maxNameLen = Math.max(data.brideName.length, data.groomName.length);
  const heroNameSize =
    maxNameLen > 15
      ? 'text-[24px] md:text-[30px]'
      : maxNameLen > 10
      ? 'text-[30px] md:text-[38px]'
      : 'text-[42px] md:text-[50px]';
  const heroAmpSize =
    maxNameLen > 15
      ? 'text-[16px] md:text-[20px]'
      : maxNameLen > 10
      ? 'text-[20px] md:text-[24px]'
      : 'text-[26px] md:text-[32px]';

  const coupleNames = `${firstPerson} & ${secondPerson}`;
  const nikahFullAddress = `${data.venueName}, ${data.venueAddress}`;
  const valimaFullAddress = `${data.secondaryMapVenueName}, ${data.secondaryMapAddress}`;

  const handleCopyAddress = async (key: 'nikah' | 'valima', address: string) => {
    try {
      await navigator.clipboard.writeText(address);
    } catch {
      // Fallback visual confirmation
    }
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 2400);
  };

  const handleShare = async () => {
    const text = `You are cordially invited to the Marriage (Nikah) of ${coupleNames} on Sunday, 20th Dec 2026 (11:00 AM) at ${nikahFullAddress}, and Valima Dinner on Monday, 21st Dec 2026 (8:00 PM) at ${valimaFullAddress}.`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${coupleNames} — Nikah & Valima Invitation`,
          text,
          url: window.location.href,
        });
        return;
      }
      await navigator.clipboard.writeText(`${text} ${window.location.href}`);
      setSharedCopied(true);
      window.setTimeout(() => setSharedCopied(false), 2500);
    } catch {
      // User dismissed share
    }
  };

  return (
    <div
      style={{ colorScheme: 'only light' }}
      className={`min-h-screen bg-[#FBF0F1] text-[#7C1220] selection:bg-[#7C1220] selection:text-[#FBF0F1] overflow-x-hidden ${
        !isOpened ? 'h-screen overflow-hidden' : ''
      }`}
    >
      <audio ref={audioRef} src={data.musicUrl} loop playsInline preload="auto" />

      {/* Envelope Unboxing */}
      <AnimatePresence>
        {!isOpened && (
          <EnvelopeUnboxing
            brideName={data.brideName}
            groomName={data.groomName}
            swapNames={data.swapNames}
            envelopeVideoUrl={data.assets.envelopeVideo}
            onStart={startMusic}
            onComplete={() => {
              setIsOpened(true);
              playMusic();
            }}
          />
        )}
      </AnimatePresence>

      {/* Main Invitation Container */}
      {isOpened && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="w-full max-w-[480px] mx-auto relative min-h-screen shadow-2xl bg-[#FBF0F1]"
        >
          {/* Top crimson reading progress indicator */}
          <motion.div
            aria-hidden="true"
            style={{ scaleX, transformOrigin: '0% 50%' }}
            className="fixed top-0 inset-x-0 h-[2.5px] bg-[#9B1B30] z-[1000] pointer-events-none"
          />

          {/* Floating Audio Toggle */}
          <button
            type="button"
            onClick={toggleMusic}
            aria-label={isMuted ? 'Unmute background music' : 'Mute background music'}
            className="fixed top-6 right-6 z-[999] w-12 h-12 bg-[#FBF0F1]/85 backdrop-blur-md border border-[#7C1220]/30 rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition-all cursor-pointer"
          >
            {isMuted ? (
              <VolumeX className="h-5 w-5 text-[#7C1220]" />
            ) : (
              <Volume2 className="h-5 w-5 text-[#7C1220]" />
            )}
          </button>

          {/* 1. Hero Section */}
          <section
            id="nikah-invitation-main"
            style={{ colorScheme: 'only light' }}
            className="relative z-50 w-full aspect-[9/16] flex flex-col items-center justify-start pt-24 bg-[#FBF0F1]"
          >
            <video
              src={data.assets.heroVideo}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="absolute inset-0 w-full h-full object-cover z-0 crimson-video"
            />
            <FallingRosePetals />

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.5 }}
              className="relative z-20 flex flex-col items-center justify-center px-6 text-center text-[#7C1220] mt-[90px] w-full"
            >
              <div className="flex flex-col items-center mb-6">
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.5, delay: 0.5 }}
                  className="whitespace-pre-line gld-cinzel text-[9px] md:text-[10px] tracking-[0.2em] uppercase text-[#7C1220] mb-1 leading-relaxed max-w-[180px] md:max-w-[200px] font-bold"
                >
                  {data.inviteTitle}
                </motion.p>
                <div className="flex flex-col items-center mt-3 relative w-full gap-2 md:gap-3">
                  <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.5, delay: 1.2 }}
                    className={`gld-script ${heroNameSize} leading-none drop-shadow-sm max-w-[90vw] text-center`}
                  >
                    {firstPerson}
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.5, delay: 1.5 }}
                    className={`gld-script ${heroAmpSize} opacity-85 leading-none text-[#9B1B30]`}
                  >
                    &amp;
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.5, delay: 1.8 }}
                    className={`gld-script ${heroNameSize} leading-none drop-shadow-sm max-w-[90vw] text-center`}
                  >
                    {secondPerson}
                  </motion.span>
                </div>
              </div>
            </motion.div>

            <div className="absolute -bottom-6 w-full h-28 md:h-[20%] bg-gradient-to-t from-[#FBF0F1] via-[#FBF0F1]/85 to-transparent z-10 pointer-events-none" />

            <motion.div
              className="absolute -bottom-[3%] -left-[8%] w-[48%] z-50 pointer-events-none"
              animate={{ rotate: [-2, 2, -2], scale: [1, 1.03, 1] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: 'bottom right' }}
            >
              <img
                src={data.assets.flowerCorner3}
                alt="crimson floral corner"
                className="w-full h-auto object-contain crimson-floral"
              />
            </motion.div>
            <motion.div
              className="absolute -bottom-[3%] -right-[8%] w-[48%] z-50 pointer-events-none"
              animate={{ rotate: [2, -2, 2], scale: [1, 1.03, 1] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: 'bottom left' }}
            >
              <img
                src={data.assets.flowerCorner3}
                alt="crimson floral corner"
                className="w-full h-auto object-contain scale-x-[-1] crimson-floral"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.2 }}
              className="absolute bottom-8 flex flex-col items-center gap-1 z-20 text-[#7C1220] drop-shadow-[0_1px_3px_rgba(251,240,241,0.95)]"
            >
              <span className="gld-script text-xl tracking-wide opacity-90 font-bold">
                Scroll down
              </span>
              <motion.div
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <ChevronDown className="w-5 h-5 opacity-90" strokeWidth={2} />
              </motion.div>
            </motion.div>
          </section>

          {/* 2. Quranic Welcome Message Card */}
          <SectionBlock>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="w-full max-w-[95%] mx-auto relative mt-12 mb-8"
            >
              <div className="w-full rounded-[24px] border-[2px] border-[#7C1220]/45 relative z-10 shadow-sm bg-[#FBF0F1] py-7 px-5 flex flex-col items-center justify-center text-center">
                <p
                  dir="rtl"
                  lang="ar"
                  className="font-arabic text-[22px] md:text-[26px] text-[#7C1220] leading-relaxed text-center"
                >
                  {data.welcomeMessageArabic}
                </p>
                <p className="font-sans text-[11px] md:text-xs italic text-[#7C1220]/75 mt-3 max-w-[300px] leading-relaxed">
                  {data.welcomeMessageTranslation}
                </p>
              </div>
              <img
                src={data.assets.cardBorder}
                alt="border top"
                className="absolute -top-[28px] left-1/2 -translate-x-1/2 w-[50%] h-auto object-contain z-20 pointer-events-none crimson-ornament"
              />
              <img
                src={data.assets.cardBorder}
                alt="border bottom"
                className="absolute -bottom-[28px] left-1/2 -translate-x-1/2 w-[50%] h-auto object-contain z-20 pointer-events-none rotate-180 crimson-ornament"
              />
            </motion.div>
          </SectionBlock>

          {/* 3. Couple Welcome Image */}
          <SectionBlock>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="w-full max-w-md mx-auto relative z-10 flex flex-col items-center"
            >
              <div className="w-full max-w-[85%] aspect-[4/5] rounded-[24px] border-[4px] border-[#7C1220]/55 overflow-hidden relative shadow-md bg-[#FBF0F1]">
                <img
                  src={data.assets.welcomeImage}
                  alt="And We created you in pairs — Rings on Quran"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </SectionBlock>

          {/* 4. Formal Royal Crimson Arch Invitation Card */}
          <section className="relative flex flex-col items-center bg-[#FBF0F1] text-[#7C1220] w-full py-10 md:py-12 overflow-hidden">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative w-full mx-auto flex flex-col items-center justify-center"
            >
              <img
                src={data.assets.archFrame}
                alt="crimson arch"
                className="w-full h-auto object-contain z-0 pointer-events-none block crimson-arch"
              />
              <motion.div
                className="absolute bottom-0 -left-[15%] w-[48%] z-30 pointer-events-none"
                animate={{ rotate: [-2, 2, -2], scale: [1, 1.03, 1] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                style={{ transformOrigin: 'bottom right' }}
              >
                <img
                  src={data.assets.flowerCorner2}
                  alt="flower"
                  className="w-full h-auto object-contain -rotate-90 crimson-floral"
                />
              </motion.div>
              <motion.div
                className="absolute bottom-0 -right-[15%] w-[48%] z-30 pointer-events-none"
                animate={{ rotate: [2, -2, 2], scale: [1, 1.03, 1] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                style={{ transformOrigin: 'bottom left' }}
              >
                <img
                  src={data.assets.flowerCorner2}
                  alt="flower"
                  className="w-full h-auto object-contain scale-x-[-1] rotate-90 crimson-floral"
                />
              </motion.div>

              <div className="absolute inset-x-0 top-[18.5%] sm:top-[19%] bottom-[4%] z-20 flex flex-col items-center justify-start w-full text-center px-4">
                <div className="flex flex-col items-center justify-start w-full max-w-[72%] sm:max-w-[68%]">
                  <img
                    src={data.assets.bismillah}
                    alt="Bismillah"
                    className="w-[105px] sm:w-[120px] md:w-[130px] h-auto object-contain mb-1.5 sm:mb-2 opacity-95 crimson-ornament"
                  />
                  <div className="flex flex-col items-center w-full max-w-[225px] sm:max-w-[245px] mx-auto mb-1 sm:mb-1.5">
                    <p className="whitespace-pre-line gld-cinzel text-[8px] sm:text-[9px] tracking-[0.2em] uppercase text-[#7C1220] mb-1 leading-relaxed font-bold">
                      {data.inviteTitle}
                    </p>
                  </div>

                  {/* Asra */}
                  <h3 className="gld-script text-[34px] sm:text-[38px] md:text-[42px] text-[#7C1220] mt-0.5 mb-0 leading-tight drop-shadow-sm">
                    {firstFormalName}
                  </h3>
                  <img
                    src={data.assets.divider}
                    alt="divider"
                    className="w-[45px] h-auto object-contain opacity-80 mb-1 mt-0.5 crimson-ornament"
                  />
                  <p className="gld-cinzel text-[8px] sm:text-[8.5px] uppercase tracking-[0.2em] text-[#7C1220] mb-0.5">
                    {firstGuardian}
                  </p>
                  <p className="gld-cinzel text-[8.5px] sm:text-[9.5px] uppercase tracking-[0.15em] text-[#7C1220] font-bold">
                    {firstParents}
                  </p>
                  <p className="font-sans text-[9.5px] sm:text-[10.5px] text-[#7C1220]/80 mb-1.5">
                    {firstLocation}
                  </p>

                  <p className="gld-script text-[22px] sm:text-[25px] text-[#9B1B30] mb-0.5 opacity-95 drop-shadow-sm">
                    With
                  </p>

                  {/* Imran */}
                  <h3 className="gld-script text-[34px] sm:text-[38px] md:text-[42px] text-[#7C1220] mb-0 leading-tight drop-shadow-sm">
                    {secondFormalName}
                  </h3>
                  <img
                    src={data.assets.divider}
                    alt="divider"
                    className="w-[45px] h-auto object-contain opacity-80 mb-1 mt-0.5 crimson-ornament"
                  />
                  <p className="gld-cinzel text-[8px] sm:text-[8.5px] uppercase tracking-[0.2em] text-[#7C1220] mb-0.5">
                    {secondGuardian}
                  </p>
                  <p className="gld-cinzel text-[8.5px] sm:text-[9.5px] uppercase tracking-[0.15em] text-[#7C1220] font-bold">
                    {secondParents}
                  </p>
                  <p className="font-sans text-[9.5px] sm:text-[10.5px] text-[#7C1220]/80 mb-2">
                    {secondLocation}
                  </p>

                  <p className="gld-script text-[21px] sm:text-[24px] text-[#9B1B30] mb-0.5 opacity-95 drop-shadow-sm">
                    Dear Friends and Family
                  </p>
                  <p className="font-sans text-[10px] sm:text-[11px] text-[#7C1220] leading-relaxed max-w-[95%] opacity-90 whitespace-pre-line">
                    {data.inviteParagraph}
                  </p>
                  <img
                    src={data.assets.divider}
                    alt="divider"
                    className="w-[45px] h-auto object-contain opacity-80 my-1.5 crimson-ornament"
                  />
                  <p className="gld-cinzel italic text-[8.5px] sm:text-[9.5px] text-[#7C1220]/90 leading-relaxed max-w-[92%] tracking-wide">
                    “Barakallahu laka, wa baraka &apos;alayka, wa jama&apos;a baynakuma fi khayr”
                  </p>
                </div>
              </div>
            </motion.div>
          </section>

          {/* 5. Interactive Ruby Heart Scratch-Off Reveal */}
          <SectionBlock>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex flex-col items-center"
            >
              <h2 className="gld-script text-[40px] md:text-[46px] text-center text-[#7C1220] mb-1">
                {data.revealTitle}
              </h2>
              <div className="flex justify-center mb-3 w-full">
                <img
                  src={data.assets.divider}
                  alt="divider"
                  className="h-[20px] md:h-[25px] object-contain opacity-90 drop-shadow-sm crimson-ornament"
                />
              </div>
              <HeartScratchCard
                weekday={calendarParts.weekday}
                day={calendarParts.day}
                monthYear={calendarParts.monthYear}
                onAddToCalendar={() => downloadWeddingIcs(data)}
              />
            </motion.div>
          </SectionBlock>

          {/* 6. Live Countdown to Nikah (Sunday, 20th Dec 2026 · 11:00 AM IST) */}
          <SectionBlock className="!py-8">
            <EngagementCountdown
              targetIso="2026-12-20T11:00:00+05:30"
              dividerSrc={data.assets.divider}
            />
          </SectionBlock>

          {/* 7. Wedding Events Timeline (Manja · Nikah · Valima Dinner) */}
          <SectionBlock>
            <WeddingTimeline
              items={data.programTimeline}
              dividerSrc={data.assets.divider}
              roseSrc={data.assets.whiteRose}
            />
          </SectionBlock>

          {/* 8. Primary Venue (Nikah: G.M.R. Gardens, Parkal, Dist. Hanamkonda) */}
          <SectionBlock>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="w-full flex flex-col items-center text-center"
            >
              <h2 className="gld-script text-[40px] md:text-[46px] text-center text-[#7C1220] mb-1">
                {data.primaryMapTitle}
              </h2>
              <div className="flex justify-center mb-8 w-full">
                <img
                  src={data.assets.divider}
                  alt="divider"
                  className="h-[20px] md:h-[25px] object-contain opacity-90 drop-shadow-sm crimson-ornament"
                />
              </div>

              <div className="mb-8 flex flex-col items-center">
                <h3 className="gld-cinzel font-bold text-2xl md:text-3xl tracking-widest text-[#7C1220] mb-1">
                  {data.venueName}
                </h3>
                <p className="gld-cinzel text-xs uppercase tracking-[0.18em] text-[#7C1220]/75 mb-2 max-w-[310px] leading-relaxed">
                  {data.venueAddress}
                </p>
                <p className="font-sans text-xs md:text-sm text-[#7C1220]/90 tracking-wide font-medium">
                  Sunday, 20th Dec 2026 · {data.eventTime}
                </p>
                <p className="font-sans text-[11px] italic text-[#7C1220]/75 mt-0.5">
                  ({data.eventHijriDate})
                </p>
                <p className="gld-cinzel text-[11px] uppercase tracking-[0.18em] text-[#9B1B30] font-semibold mt-1.5">
                  {data.mealNote}
                </p>
              </div>

              <div className="w-full max-w-[90%] md:max-w-md relative mb-12">
                <div className="w-full aspect-[4/3] rounded-[24px] border-[2px] border-[#7C1220]/50 overflow-hidden relative z-10 shadow-sm bg-[#FBF0F1]">
                  <iframe
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(
                      data.venueCoords
                    )}&ll=${encodeURIComponent(data.venueCoords)}&t=k&z=18&ie=UTF8&output=embed`}
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    title="G.M.R. Gardens Parkal Nikah Venue Satellite Map Preview"
                    className="w-full h-full"
                  />
                </div>
                <img
                  src={data.assets.cardBorder}
                  alt="border top"
                  className="absolute -top-[34px] left-1/2 -translate-x-1/2 w-[55%] h-auto object-contain z-20 pointer-events-none crimson-ornament"
                />
                <img
                  src={data.assets.cardBorder}
                  alt="border bottom"
                  className="absolute -bottom-[34px] left-1/2 -translate-x-1/2 w-[55%] h-auto object-contain z-20 pointer-events-none rotate-180 crimson-ornament"
                />
              </div>

              <div className="flex flex-col items-center gap-3 w-full">
                <a
                  href={data.googleMapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 w-full max-w-[250px] py-4 border border-[#7C1220] text-[#FBF0F1] bg-[#7C1220] hover:bg-transparent hover:text-[#7C1220] transition-colors gld-cinzel text-[13px] uppercase tracking-widest shadow-md"
                >
                  <MapPin className="w-4 h-4" />
                  <span>View Map</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopyAddress('nikah', nikahFullAddress)}
                  className="inline-flex items-center justify-center gap-2 text-[11px] gld-cinzel uppercase tracking-[0.18em] text-[#7C1220]/80 hover:text-[#7C1220] py-1.5 px-3 cursor-pointer"
                >
                  {copiedKey === 'nikah' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#9B1B30]" />
                      <span>Nikah Address Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Nikah Address</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </SectionBlock>

          {/* 9. Secondary Venue (Valima Dinner: N.V.R. Gardens, Thimmapur, Mancherial) */}
          {data.useSecondaryMap && (
            <SectionBlock>
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="w-full flex flex-col items-center text-center"
              >
                <h2 className="gld-script text-[40px] md:text-[46px] text-center text-[#7C1220] mb-1">
                  {data.secondaryMapTitle}
                </h2>
                <div className="flex justify-center mb-8 w-full">
                  <img
                    src={data.assets.divider}
                    alt="divider"
                    className="h-[20px] md:h-[25px] object-contain opacity-90 drop-shadow-sm crimson-ornament"
                  />
                </div>

                <div className="mb-8 flex flex-col items-center">
                  <h3 className="gld-cinzel font-bold text-2xl md:text-3xl tracking-widest text-[#7C1220] mb-1">
                    {data.secondaryMapVenueName}
                  </h3>
                  <p className="gld-cinzel text-xs uppercase tracking-[0.18em] text-[#7C1220]/75 mb-2 max-w-[310px] leading-relaxed">
                    {data.secondaryMapAddress}
                  </p>
                  <p className="font-sans text-xs md:text-sm text-[#7C1220]/90 tracking-wide font-medium">
                    Monday, 21st Dec 2026 · {data.secondaryEventTime}
                  </p>
                  <p className="font-sans text-[11px] italic text-[#7C1220]/75 mt-0.5">
                    ({data.secondaryHijriDate})
                  </p>
                  <p className="gld-cinzel text-[11px] uppercase tracking-[0.18em] text-[#9B1B30] font-semibold mt-1.5">
                    {data.secondaryMealNote}
                  </p>
                </div>

                <div className="w-full max-w-[90%] md:max-w-md relative mb-12">
                  <div className="w-full aspect-[4/3] rounded-[24px] border-[2px] border-[#7C1220]/50 overflow-hidden relative z-10 shadow-sm bg-[#FBF0F1]">
                    <iframe
                      src={`https://maps.google.com/maps?q=${encodeURIComponent(
                        data.secondaryVenueQuery
                      )}&t=k&z=17&ie=UTF8&output=embed`}
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      title="N.V.R. Gardens Mancherial Valima Venue Satellite Map Preview"
                      className="w-full h-full"
                    />
                  </div>
                  <img
                    src={data.assets.cardBorder}
                    alt="border top"
                    className="absolute -top-[34px] left-1/2 -translate-x-1/2 w-[55%] h-auto object-contain z-20 pointer-events-none crimson-ornament"
                  />
                  <img
                    src={data.assets.cardBorder}
                    alt="border bottom"
                    className="absolute -bottom-[34px] left-1/2 -translate-x-1/2 w-[55%] h-auto object-contain z-20 pointer-events-none rotate-180 crimson-ornament"
                  />
                </div>

                <div className="flex flex-col items-center gap-3 w-full">
                  <a
                    href={data.secondaryMapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-3 w-full max-w-[250px] py-4 border border-[#7C1220] text-[#FBF0F1] bg-[#7C1220] hover:bg-transparent hover:text-[#7C1220] transition-colors gld-cinzel text-[13px] uppercase tracking-widest shadow-md"
                  >
                    <MapPin className="w-4 h-4" />
                    <span>Get Directions</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopyAddress('valima', valimaFullAddress)}
                    className="inline-flex items-center justify-center gap-2 text-[11px] gld-cinzel uppercase tracking-[0.18em] text-[#7C1220]/80 hover:text-[#7C1220] py-1.5 px-3 cursor-pointer"
                  >
                    {copiedKey === 'valima' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#9B1B30]" />
                        <span>Valima Address Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Valima Address</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            </SectionBlock>
          )}

          {/* 10. Guest Logistics */}
          <SectionBlock>
            <div className="w-full max-w-2xl mx-auto space-y-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex flex-col items-center text-center"
              >
                <Shirt className="w-8 h-8 mb-4 text-[#7C1220] opacity-85" />
                <h3 className="gld-cinzel font-bold text-xl uppercase tracking-widest mb-3">
                  Attire
                </h3>
                <p className="font-sans text-sm opacity-80 max-w-[260px] leading-relaxed whitespace-pre-line">
                  {data.dressCode}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex flex-col items-center text-center"
              >
                <Bus className="w-8 h-8 mb-4 text-[#7C1220] opacity-85" />
                <h3 className="gld-cinzel font-bold text-xl uppercase tracking-widest mb-3">
                  Directions
                </h3>
                <p className="font-sans text-sm opacity-80 max-w-[260px] leading-relaxed whitespace-pre-line">
                  {data.transportationInfo}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex flex-col items-center text-center"
              >
                <Car className="w-8 h-8 mb-4 text-[#7C1220] opacity-85" />
                <h3 className="gld-cinzel font-bold text-xl uppercase tracking-widest mb-3">
                  Parking &amp; Arrival
                </h3>
                <p className="font-sans text-sm opacity-80 max-w-[260px] leading-relaxed whitespace-pre-line">
                  {data.parkingInfo}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex flex-col items-center text-center"
              >
                <Gift className="w-8 h-8 mb-4 text-[#7C1220] opacity-85" />
                <h3 className="gld-cinzel font-bold text-xl uppercase tracking-widest mb-3">
                  Blessings
                </h3>
                <p className="font-sans text-sm opacity-80 max-w-[260px] leading-relaxed whitespace-pre-line">
                  {data.giftMessage}
                </p>
              </motion.div>
            </div>
          </SectionBlock>

          {/* 11. Smart RSVP & Duas Wall */}
          <SectionBlock className="!pb-24">
            <RsvpSection
              coupleNames={coupleNames}
              mainEventTitle={data.eventType}
              mainEventDate={data.eventDate}
              mainEventTime={data.eventTime}
              mainEventVenue={nikahFullAddress}
              secondaryEventTitle={data.secondaryMapTitle}
              secondaryEventDate={data.secondaryEventDate}
              secondaryEventTime={data.secondaryEventTime}
              secondaryEventVenue={valimaFullAddress}
              preWeddingEvents={data.preWeddingEvents}
              dividerSrc={data.assets.divider}
              initialCount={data.initialRsvpCount}
            />
          </SectionBlock>

          {/* 12. Closing & Footer */}
          <SectionBlock className="!py-24 !pb-36 !overflow-visible">
            <div className="flex flex-col items-center text-center w-full max-w-md mx-auto relative z-10">
              <p className="gld-cinzel text-xs tracking-widest uppercase opacity-85 mb-10 text-center max-w-[280px] leading-relaxed text-[#7C1220] whitespace-pre-line">
                {data.closingMessage}
              </p>

              <div className="space-y-1 w-full mx-auto">
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="flex flex-col items-center justify-center gld-script text-4xl md:text-5xl capitalize text-[#7C1220]"
                >
                  <span>{firstPerson}</span>
                  <span className="text-2xl opacity-85 my-0 gld-cinzel text-[#9B1B30]">&amp;</span>
                  <span>{secondPerson}</span>
                </motion.div>
                <span className="font-sans text-[8px] uppercase tracking-[0.3em] text-[#7C1220]/65 font-black block mt-4">
                  Bound In Pair • {calendarParts.year}
                </span>
              </div>

              <div className="mt-8 flex items-center justify-center gap-3 relative z-10">
                <button
                  type="button"
                  onClick={() => downloadWeddingIcs(data)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#7C1220]/40 text-[10px] gld-cinzel uppercase tracking-[0.18em] text-[#7C1220] hover:bg-[#7C1220] hover:text-[#FBF0F1] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <CalendarPlus className="w-3.5 h-3.5" />
                  <span>Save Dates</span>
                </button>
                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#7C1220]/40 text-[10px] gld-cinzel uppercase tracking-[0.18em] text-[#7C1220] hover:bg-[#7C1220] hover:text-[#FBF0F1] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {sharedCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Link Copied</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Share Invite</span>
                    </>
                  )}
                </button>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="pt-12 flex flex-col items-center gap-4 relative z-10 w-full"
              >
                <div className="h-px w-12 bg-[#7C1220]/30" />
                <p className="gld-script text-2xl sm:text-3xl text-[#7C1220]/90">
                  {data.footerLoveNote}
                </p>
                <p className="pt-4 font-sans text-[11px] tracking-[0.14em] text-[#7C1220]/70">
                  &copy; {calendarParts.year}{' '}
                  <a
                    href="https://risingstar.gt.tc/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gld-cinzel font-semibold uppercase tracking-[0.16em] text-[#7C1220] hover:text-[#9B1B30] underline underline-offset-4 transition-colors"
                  >
                    Rising Star
                  </a>
                </p>
              </motion.div>
            </div>

            <motion.div
              className="absolute bottom-6 -left-[8%] w-[48%] z-50 pointer-events-none"
              animate={{ rotate: [-2, 2, -2], scale: [1, 1.03, 1] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: 'bottom right' }}
            >
              <img
                src={data.assets.flowerCorner3}
                alt="flower"
                className="w-full h-auto object-contain crimson-floral"
              />
            </motion.div>
            <motion.div
              className="absolute bottom-6 -right-[8%] w-[48%] z-50 pointer-events-none"
              animate={{ rotate: [2, -2, 2], scale: [1, 1.03, 1] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: 'bottom left' }}
            >
              <img
                src={data.assets.flowerCorner3}
                alt="flower"
                className="w-full h-auto object-contain scale-x-[-1] crimson-floral"
              />
            </motion.div>
          </SectionBlock>
        </motion.div>
      )}
    </div>
  );
}

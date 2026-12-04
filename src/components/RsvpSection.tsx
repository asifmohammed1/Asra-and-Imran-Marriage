import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Check, Heart, MapPin, Users } from 'lucide-react';
import { formatDisplayDate } from '../data/invitationData';

interface RsvpSectionProps {
  coupleNames: string;
  mainEventTitle: string;
  mainEventDate: string;
  mainEventTime: string;
  mainEventVenue: string;
  dividerSrc: string;
  initialCount: number;
}

interface GuestWish {
  id: string;
  name: string;
  attendance: 'attending' | 'regretfully decline';
  guests: number;
  notes: string;
  createdAt: string;
}

const STORAGE_KEY = 'asra_imran_rsvps_v2';

const DEFAULT_WISHES: GuestWish[] = [
  {
    id: 'family-1',
    name: 'Regonda & Mancherial Families',
    attendance: 'attending',
    guests: 10,
    notes:
      'May Allah bless Asra & Imran with lifelong love, barakah, and togetherness. Ameen!',
    createdAt: 'Family Blessing',
  },
  {
    id: 'family-2',
    name: 'Dear Relatives & Friends',
    attendance: 'attending',
    guests: 6,
    notes:
      'Looking forward to celebrating your Engagement Ceremony at GMR Gardens, Insha Allah.',
    createdAt: 'Warm Wishes',
  },
];

export const RsvpSection: React.FC<RsvpSectionProps> = ({
  coupleNames,
  mainEventTitle,
  mainEventDate,
  mainEventTime,
  mainEventVenue,
  dividerSrc,
  initialCount,
}) => {
  const [name, setName] = useState('');
  const [adultsCount, setAdultsCount] = useState(2);
  const [childrenCount, setChildrenCount] = useState(0);
  const [attendance, setAttendance] = useState<'attending' | 'regretfully decline'>('attending');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [summaryText, setSummaryText] = useState('');
  const [wishes, setWishes] = useState<GuestWish[]>(DEFAULT_WISHES);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as GuestWish[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setWishes(parsed);
        }
      }
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  const confirmedCount = Math.max(
    initialCount,
    wishes.reduce((sum, item) => sum + (item.attendance === 'attending' ? item.guests : 0), 0)
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    setSubmitting(true);

    const totalGuests = attendance === 'attending' ? adultsCount + childrenCount : 0;
    const newEntry: GuestWish = {
      id: `rsvp-${Date.now()}`,
      name: trimmed,
      attendance,
      guests: totalGuests,
      notes:
        notes.trim() ||
        (attendance === 'attending'
          ? 'Joyfully accepting! May Allah bless Asra & Imran always.'
          : 'Unable to attend in person, sending heartfelt duas and warm wishes.'),
      createdAt: 'Just now',
    };

    const next = [newEntry, ...wishes];
    setWishes(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }

    setSummaryText(
      attendance === 'attending'
        ? `JazakAllah Khair, ${trimmed}! We look forward to celebrating with your party of ${totalGuests} at ${mainEventVenue}.`
        : `Thank you for letting us know, ${trimmed}. You will be in our hearts and prayers on our special day.`
    );

    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setName('');
      setNotes('');
    }, 220);
  };

  return (
    <div className="w-full max-w-[390px] mx-auto flex flex-col items-center text-center">
      <h2 className="gld-script text-[42px] md:text-[48px] text-[#7C1220] mb-1">
        Kindly Respond
      </h2>
      <div className="flex justify-center mb-4 w-full">
        <img
          src={dividerSrc}
          alt="divider"
          className="h-[20px] md:h-[24px] object-contain opacity-90 drop-shadow-sm crimson-ornament"
        />
      </div>

      <p className="font-sans text-xs md:text-sm text-[#7C1220]/80 max-w-[290px] leading-relaxed mb-3">
        Your presence would make our day complete. Kindly let us know if you will be joining us.
      </p>

      <div className="flex items-center justify-center gap-1.5 text-[11px] gld-cinzel uppercase tracking-[0.16em] text-[#7C1220]/80 mb-7 tabular-nums">
        <Users className="w-3.5 h-3.5 text-[#9B1B30]" />
        <span>{confirmedCount} Guests Confirmed</span>
      </div>

      {submitted ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full border border-[#7C1220]/35 bg-[#FFF8F8] rounded-2xl p-6 text-center shadow-sm"
        >
          <div className="w-10 h-10 rounded-full bg-[#7C1220] text-[#FBF0F1] flex items-center justify-center mx-auto mb-3">
            <Check className="w-5 h-5" />
          </div>
          <h3 className="gld-cinzel text-sm font-bold uppercase tracking-[0.2em] text-[#7C1220] mb-2">
            Response Saved
          </h3>
          <p className="font-sans text-xs sm:text-sm text-[#7C1220]/85 leading-relaxed mb-5">
            {summaryText}
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="gld-cinzel text-[11px] uppercase tracking-[0.18em] border border-[#7C1220] text-[#7C1220] hover:bg-[#7C1220] hover:text-[#FBF0F1] transition-colors py-2.5 px-5 rounded-lg cursor-pointer"
          >
            Submit Another Response
          </button>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6 w-full mt-1">
          <div className="space-y-5 w-full">
            <div className="space-y-1 w-full text-left">
              <label
                htmlFor="rsvp-name"
                className="text-[11px] uppercase tracking-widest text-[#7C1220] font-semibold opacity-85 pl-1"
              >
                Full Name *
              </label>
              <input
                id="rsvp-name"
                type="text"
                placeholder="Enter your full name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-transparent border-b border-[#7C1220]/35 py-2.5 px-2 text-sm text-[#5C0E18] placeholder-[#7C1220]/40 focus:outline-none focus:border-[#9B1B30]"
              />
            </div>

            {attendance === 'attending' && (
              <div className="grid grid-cols-2 gap-4 pt-1">
                <div className="space-y-1 w-full text-left">
                  <label
                    htmlFor="rsvp-adults"
                    className="text-[11px] uppercase tracking-widest text-[#7C1220] font-semibold opacity-85 pl-1"
                  >
                    Adults
                  </label>
                  <input
                    id="rsvp-adults"
                    type="number"
                    min={1}
                    max={12}
                    value={adultsCount}
                    onChange={(e) =>
                      setAdultsCount(Math.max(1, parseInt(e.target.value, 10) || 1))
                    }
                    className="w-full bg-transparent border-b border-[#7C1220]/35 py-2 px-2 text-sm text-[#5C0E18] focus:outline-none focus:border-[#9B1B30] text-center tabular-nums"
                  />
                </div>
                <div className="space-y-1 w-full text-left">
                  <label
                    htmlFor="rsvp-children"
                    className="text-[11px] uppercase tracking-widest text-[#7C1220] font-semibold opacity-85 pl-1"
                  >
                    Children
                  </label>
                  <input
                    id="rsvp-children"
                    type="number"
                    min={0}
                    max={12}
                    value={childrenCount}
                    onChange={(e) =>
                      setChildrenCount(Math.max(0, parseInt(e.target.value, 10) || 0))
                    }
                    className="w-full bg-transparent border-b border-[#7C1220]/35 py-2 px-2 text-sm text-[#5C0E18] focus:outline-none focus:border-[#9B1B30] text-center tabular-nums"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Attendance Selection Cards matching Shafi-Sana */}
          <div className="space-y-3 pt-2 text-left">
            <p className="text-[11px] uppercase tracking-widest text-[#7C1220] font-semibold opacity-85 pl-1">
              Will you be joining us?
            </p>
            <div className="flex flex-col gap-2.5">
              <label
                className={`flex items-start gap-3.5 p-3.5 border rounded-xl cursor-pointer transition-all ${
                  attendance === 'attending'
                    ? 'border-[#9B1B30] bg-[#9B1B30]/[0.07]'
                    : 'border-[#7C1220]/25 hover:border-[#7C1220]/50 hover:bg-[#7C1220]/[0.03]'
                }`}
              >
                <input
                  type="radio"
                  name="attendance"
                  checked={attendance === 'attending'}
                  onChange={() => setAttendance('attending')}
                  className="sr-only"
                />
                <span
                  className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors ${
                    attendance === 'attending'
                      ? 'bg-[#9B1B30] border-[#9B1B30] text-[#FBF0F1]'
                      : 'border-[#7C1220]/45 bg-transparent'
                  }`}
                >
                  {attendance === 'attending' && <Check className="w-3.5 h-3.5" strokeWidth={2.5} />}
                </span>
                <div className="flex flex-col flex-1 min-w-0">
                  <span className="text-sm font-bold text-[#7C1220]">
                    Joyfully Accepts — {mainEventTitle}
                  </span>
                  <div className="mt-1 space-y-1 text-[11px] text-[#7C1220]/75">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3 h-3 shrink-0" />
                      <span>
                        {formatDisplayDate(mainEventDate)} · {mainEventTime}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3 h-3 shrink-0" />
                      <span className="truncate">{mainEventVenue}</span>
                    </div>
                  </div>
                </div>
              </label>

              <label
                className={`flex items-start gap-3.5 p-3.5 border rounded-xl cursor-pointer transition-all ${
                  attendance === 'regretfully decline'
                    ? 'border-[#9B1B30] bg-[#9B1B30]/[0.07]'
                    : 'border-[#7C1220]/25 hover:border-[#7C1220]/50'
                }`}
              >
                <input
                  type="radio"
                  name="attendance"
                  checked={attendance === 'regretfully decline'}
                  onChange={() => setAttendance('regretfully decline')}
                  className="sr-only"
                />
                <span
                  className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors ${
                    attendance === 'regretfully decline'
                      ? 'bg-[#9B1B30] border-[#9B1B30] text-[#FBF0F1]'
                      : 'border-[#7C1220]/45 bg-transparent'
                  }`}
                >
                  {attendance === 'regretfully decline' && (
                    <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                  )}
                </span>
                <span className="text-sm font-semibold text-[#7C1220]">
                  Regretfully declines — sending all the very best &amp; duas
                </span>
              </label>
            </div>
          </div>

          {/* Duas & Warm Wishes */}
          <div className="space-y-1 w-full text-left">
            <label
              htmlFor="rsvp-notes"
              className="text-[11px] uppercase tracking-widest text-[#7C1220] font-semibold opacity-85 pl-1"
            >
              Duas &amp; Warm Wishes (Optional)
            </label>
            <textarea
              id="rsvp-notes"
              rows={2}
              placeholder={`Write a prayer or message for ${coupleNames}...`}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-transparent border-b border-[#7C1220]/35 py-2 px-2 text-sm text-[#5C0E18] placeholder-[#7C1220]/40 focus:outline-none focus:border-[#9B1B30] resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full border border-[#7C1220] bg-[#7C1220] text-[#FBF0F1] py-4 rounded-xl uppercase tracking-[0.2em] gld-cinzel text-sm hover:bg-transparent hover:text-[#7C1220] transition-colors disabled:opacity-60 shadow-md cursor-pointer"
          >
            {submitting ? 'Sending...' : 'Send RSVP'}
          </button>
        </form>
      )}

      {/* Duas & Warm Wishes Wall */}
      <div className="w-full mt-10 pt-7 border-t border-[#7C1220]/20 text-left">
        <div className="flex items-center justify-between mb-4">
          <h3 className="gld-cinzel text-[11px] uppercase tracking-[0.2em] font-bold text-[#7C1220]">
            Duas &amp; Blessings
          </h3>
          <span className="text-[11px] text-[#7C1220]/65 tabular-nums">
            {wishes.length} {wishes.length === 1 ? 'note' : 'notes'}
          </span>
        </div>
        <div className="divide-y divide-[#7C1220]/15">
          {wishes.slice(0, 4).map((w) => (
            <div key={w.id} className="py-3.5 first:pt-0 last:pb-0">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="gld-cinzel text-[11px] font-bold text-[#7C1220] flex items-center gap-1.5">
                  <Heart className="w-3 h-3 text-[#9B1B30] shrink-0" />
                  {w.name}
                </span>
                <span className="text-[10px] text-[#7C1220]/60 whitespace-nowrap">
                  {w.createdAt}
                </span>
              </div>
              <p className="font-sans text-xs italic text-[#7C1220]/80 leading-relaxed">
                “{w.notes}”
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

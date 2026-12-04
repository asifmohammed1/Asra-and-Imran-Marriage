import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Check, Heart, MapPin, Users } from 'lucide-react';
import type { PreWeddingEvent } from '../data/invitationData';
import { formatDisplayDate } from '../data/invitationData';

interface RsvpSectionProps {
  coupleNames: string;
  mainEventTitle: string;
  mainEventDate: string;
  mainEventTime: string;
  mainEventVenue: string;
  secondaryEventTitle?: string;
  secondaryEventDate?: string;
  secondaryEventTime?: string;
  secondaryEventVenue?: string;
  preWeddingEvents?: PreWeddingEvent[];
  dividerSrc: string;
  initialCount: number;
}

interface GuestWish {
  id: string;
  name: string;
  attendance: 'attending' | 'regretfully decline';
  events: string[];
  guests: number;
  notes: string;
  createdAt: string;
}

const STORAGE_KEY = 'asra_imran_wedding_rsvps_v3';

const DEFAULT_WISHES: GuestWish[] = [
  {
    id: 'family-1',
    name: 'Regonda & Mancherial Families',
    attendance: 'attending',
    events: ['Manja', 'Nikah Ceremony', 'Valima Dinner'],
    guests: 10,
    notes:
      'May Allah bless Asra & Imran with lifelong love, barakah, and togetherness. Ameen!',
    createdAt: 'Family Blessing',
  },
  {
    id: 'family-2',
    name: 'Dear Relatives & Friends',
    attendance: 'attending',
    events: ['Nikah Ceremony', 'Valima Dinner'],
    guests: 6,
    notes:
      'Looking forward to celebrating your Nikah at G.M.R. Gardens and Valima at N.V.R. Gardens, Insha Allah.',
    createdAt: 'Warm Wishes',
  },
];

export const RsvpSection: React.FC<RsvpSectionProps> = ({
  coupleNames,
  mainEventTitle,
  mainEventDate,
  mainEventTime,
  mainEventVenue,
  secondaryEventTitle,
  secondaryEventDate,
  secondaryEventTime,
  secondaryEventVenue,
  preWeddingEvents = [],
  dividerSrc,
  initialCount,
}) => {
  const allEvents = [
    ...preWeddingEvents.map((e) => ({
      title: e.title,
      date: e.date,
      time: e.time,
      venue: e.venue,
    })),
    {
      title: mainEventTitle,
      date: mainEventDate,
      time: mainEventTime,
      venue: mainEventVenue,
    },
    ...(secondaryEventTitle
      ? [
          {
            title: secondaryEventTitle,
            date: secondaryEventDate || '',
            time: secondaryEventTime || '',
            venue: secondaryEventVenue || '',
          },
        ]
      : []),
  ];

  const [name, setName] = useState('');
  const [adultsCount, setAdultsCount] = useState(2);
  const [childrenCount, setChildrenCount] = useState(0);
  const [attendingEvents, setAttendingEvents] = useState<string[]>([
    mainEventTitle,
    ...(secondaryEventTitle ? [secondaryEventTitle] : []),
  ]);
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

  const toggleEvent = (title: string) => {
    setAttendance('attending');
    setAttendingEvents((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  };

  const handleDeclineToggle = (checked: boolean) => {
    if (checked) {
      setAttendance('regretfully decline');
      setAttendingEvents([]);
    } else {
      setAttendance('attending');
      setAttendingEvents([mainEventTitle]);
    }
  };

  const confirmedCount = Math.max(
    initialCount,
    wishes.reduce((sum, item) => sum + (item.attendance === 'attending' ? item.guests : 0), 0)
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    setSubmitting(true);

    const isAttending = attendance === 'attending' && attendingEvents.length > 0;
    const totalGuests = isAttending ? adultsCount + childrenCount : 0;
    const newEntry: GuestWish = {
      id: `rsvp-${Date.now()}`,
      name: trimmed,
      attendance: isAttending ? 'attending' : 'regretfully decline',
      events: isAttending ? attendingEvents : [],
      guests: totalGuests,
      notes:
        notes.trim() ||
        (isAttending
          ? `Joyfully joining for ${attendingEvents.join(' & ')}! May Allah bless Asra & Imran always.`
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
      isAttending
        ? `JazakAllah Khair, ${trimmed}! We look forward to celebrating ${attendingEvents.join(', ')} with your party of ${totalGuests}.`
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
        Your presence would make our celebration complete. Kindly let us know which events you will
        be joining.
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

          {/* Multi-Event Checkboxes matching Shafi-Sana */}
          <div className="space-y-3 pt-2 text-left">
            <p className="text-[11px] uppercase tracking-widest text-[#7C1220] font-semibold opacity-85 pl-1">
              Which celebrations will you be joining?
            </p>
            <div className="flex flex-col gap-2.5">
              {allEvents.map((ev) => {
                const checked = attendance === 'attending' && attendingEvents.includes(ev.title);
                return (
                  <label
                    key={ev.title}
                    className={`flex items-start gap-3.5 p-3.5 border rounded-xl cursor-pointer transition-all ${
                      checked
                        ? 'border-[#9B1B30] bg-[#9B1B30]/[0.07]'
                        : 'border-[#7C1220]/25 hover:border-[#7C1220]/50 hover:bg-[#7C1220]/[0.03]'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleEvent(ev.title)}
                      className="sr-only"
                    />
                    <span
                      className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors ${
                        checked
                          ? 'bg-[#9B1B30] border-[#9B1B30] text-[#FBF0F1]'
                          : 'border-[#7C1220]/45 bg-transparent'
                      }`}
                    >
                      {checked && <Check className="w-3.5 h-3.5" strokeWidth={2.5} />}
                    </span>
                    <div className="flex flex-col flex-1 min-w-0">
                      <span className="text-sm font-bold text-[#7C1220]">{ev.title}</span>
                      {(ev.date || ev.time || ev.venue) && (
                        <div className="mt-1 space-y-1 text-[11px] text-[#7C1220]/75">
                          {(ev.date || ev.time) && (
                            <div className="flex items-center gap-1.5">
                              <Calendar className="w-3 h-3 shrink-0" />
                              <span>
                                {ev.date ? formatDisplayDate(ev.date) : ''}
                                {ev.date && ev.time ? ' · ' : ''}
                                {ev.time}
                              </span>
                            </div>
                          )}
                          {ev.venue && (
                            <div className="flex items-center gap-1.5">
                              <MapPin className="w-3 h-3 shrink-0" />
                              <span className="truncate">{ev.venue}</span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </label>
                );
              })}

              {/* Unable to Attend Option */}
              <label
                className={`flex items-start gap-3.5 p-3.5 border rounded-xl cursor-pointer transition-all mt-1 ${
                  attendance === 'regretfully decline'
                    ? 'border-[#9B1B30] bg-[#9B1B30]/[0.07]'
                    : 'border-[#7C1220]/25 hover:border-[#7C1220]/50'
                }`}
              >
                <input
                  type="checkbox"
                  checked={attendance === 'regretfully decline'}
                  onChange={(e) => handleDeclineToggle(e.target.checked)}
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
                  Thank you! All the very best, unable to attend :)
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

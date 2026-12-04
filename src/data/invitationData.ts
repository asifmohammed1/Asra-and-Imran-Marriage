export interface PreWeddingEvent {
  title: string;
  date: string;
  time: string;
  venue: string;
  message: string;
}

export interface TimelineItem {
  date?: string;
  time: string;
  event: string;
  subtitle?: string;
}

export interface InvitationConfig {
  templateSlug: string;
  eventType: string;
  groomName: string;
  groomFormalName: string;
  groomGuardianText: string;
  groomParents: string;
  groomLocation: string;
  brideName: string;
  brideFormalName: string;
  brideGuardianText: string;
  brideParents: string;
  brideLocation: string;
  swapNames: boolean;
  eventDate: string;
  eventTime: string;
  eventTimeNote: string;
  mealNote: string;
  venueName: string;
  venueAddress: string;
  venueCoords: string;
  primaryMapTitle: string;
  googleMapLink: string;
  useSecondaryMap: boolean;
  inviteTitle: string;
  inviteParagraph: string;
  welcomeMessageArabic: string;
  welcomeMessageTranslation: string;
  revealTitle: string;
  preWeddingEvents: PreWeddingEvent[];
  programTimeline: TimelineItem[];
  dressCode: string;
  prayerInfo: string;
  parkingInfo: string;
  giftMessage: string;
  closingMessage: string;
  footerLoveNote: string;
  initialRsvpCount: number;
  musicUrl: string;
  assets: {
    envelopeVideo: string;
    heroVideo: string;
    welcomeImage: string;
    bismillah: string;
    archFrame: string;
    divider: string;
    cardBorder: string;
    flowerCorner2: string;
    flowerCorner3: string;
    whiteRose: string;
  };
}

export const INVITATION_DATA: InvitationConfig = {
  templateSlug: 'asra-imran-engagement',
  eventType: 'Engagement Ceremony',
  brideName: 'Asra',
  brideFormalName: 'Asra',
  brideGuardianText: 'Daughter of',
  brideParents: 'Ankushavali & Ameena',
  brideLocation: 'Regonda',
  groomName: 'Imran',
  groomFormalName: 'Imran',
  groomGuardianText: 'Son of',
  groomParents: 'Samdani & Hazeera',
  groomLocation: 'Mancherial',
  // Asra first, Imran second — matching asra-imran-engagement.netlify.app
  swapNames: true,
  eventDate: '2026-10-31',
  eventTime: '01:00 PM',
  eventTimeNote: '01:00 PM : Zohar Namaz',
  mealNote: 'Lunch Follows',
  venueName: 'GMR Gardens',
  venueAddress: 'Parkal, Warangal',
  venueCoords: '18.203856,79.7105145',
  primaryMapTitle: 'Engagement',
  googleMapLink: 'https://maps.app.goo.gl/M22hjtfN2Z2LyrYk7',
  useSecondaryMap: false,
  inviteTitle: 'YOU ARE INVITED TO THE ENGAGEMENT CEREMONY OF',
  inviteParagraph:
    'With the blessings of Allah and the love of our families, we cordially invite you to grace the auspicious occasion of our Engagement Ceremony.',
  welcomeMessageArabic: 'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا',
  welcomeMessageTranslation:
    '“And among His signs is that He created for you mates from among yourselves.” — Surah Ar-Rum (30:21)',
  revealTitle: 'The Engagement Date',
  preWeddingEvents: [],
  programTimeline: [
    {
      date: '31st Oct',
      time: '12:30 PM',
      event: 'Guest Welcome',
      subtitle: 'Warm gathering at GMR Gardens',
    },
    {
      date: '31st Oct',
      time: '01:00 PM',
      event: 'Zohar Namaz',
      subtitle: 'Congregational Prayer & Duas',
    },
    {
      date: '31st Oct',
      time: '01:45 PM',
      event: 'Engagement',
      subtitle: 'Ring Exchange & Family Blessings',
    },
    {
      date: '31st Oct',
      time: '02:30 PM',
      event: 'Lunch Follows',
      subtitle: 'Royal Feast with Family & Friends',
    },
  ],
  dressCode:
    'Traditional and festive attire is warmly encouraged. Shades of crimson, ivory, or classic elegance complement the celebration.',
  prayerInfo:
    'Thoughtful Zohar Namaz prayer arrangements will be available at GMR Gardens at 01:00 PM.',
  parkingInfo:
    'Spacious guest parking is available right at the entrance of GMR Gardens, Parkal, Warangal.',
  giftMessage:
    'Your heartfelt duas and gracious presence are the greatest gifts as Asra & Imran begin this blessed journey together.',
  closingMessage: 'JazakAllah Khair — May Allah bless this union, Insha Allah.',
  footerLoveNote: 'With love and warm wishes, Asra & Imran',
  initialRsvpCount: 16,
  musicUrl: '/audio/eternal-duas-song.mp3',
  assets: {
    envelopeVideo: '/unbox-assets/golden-light-envelope/EnvelopeOpeningWithGoldenLight.mp4',
    heroVideo: '/images/invitation/eternal-duas/CoupleHeroStyleBackgroundVideo.mp4',
    welcomeImage: '/images/invitation/eternal-duas/welcome-couple.jpg',
    bismillah: '/images/invitation/eternal-duas/golden-bismillah.webp',
    archFrame: '/images/invitation/eternal-duas/golden-arch-frame.webp',
    divider: '/images/invitation/eternal-duas/golden-divider.webp',
    cardBorder: '/images/invitation/eternal-duas/golden-card-border.webp',
    flowerCorner2: '/images/invitation/eternal-duas/golden-flower-corner-2.webp',
    flowerCorner3: '/images/invitation/eternal-duas/golden-flower-corner-3.webp',
    whiteRose: '/images/invitation/eternal-duas/golden-white-rose.webp',
  },
};

export function formatDisplayDate(dateStr: string): string {
  const parts = dateStr.split('-').map((n) => parseInt(n, 10));
  if (parts.length !== 3 || parts.some(isNaN)) return dateStr;
  const date = new Date(parts[0], parts[1] - 1, parts[2], 12, 0, 0);
  const day = date.getDate().toString().padStart(2, '0');
  const month = date.toLocaleString('en-US', { month: 'short' });
  const year = date.getFullYear();
  return `${day} ${month} ${year}`;
}

export function getCalendarParts(dateStr: string) {
  const parts = dateStr.split('-').map((n) => parseInt(n, 10));
  if (parts.length !== 3 || parts.some(isNaN)) {
    return { weekday: 'Saturday', day: '31', monthYear: 'October 2026', year: '2026' };
  }
  const date = new Date(parts[0], parts[1] - 1, parts[2], 12, 0, 0);
  return {
    weekday: date.toLocaleString('en-US', { weekday: 'long' }),
    day: date.getDate().toString().padStart(2, '0'),
    monthYear: `${date.toLocaleString('en-US', { month: 'long' })} ${date.getFullYear()}`,
    year: date.getFullYear().toString(),
  };
}

export function getTimelineImage(eventTitle: string): string {
  const lower = eventTitle.toLowerCase();
  if (lower.includes('welcome') || lower.includes('arrival')) {
    return '/images/invitation/events/welcome.png';
  }
  if (lower.includes('zohar') || lower.includes('namaz') || lower.includes('dua') || lower.includes('prayer')) {
    return '/images/invitation/events/dua.png';
  }
  if (lower.includes('engagement') || lower.includes('nikah') || lower.includes('ring')) {
    return '/images/invitation/events/nikah.png';
  }
  if (lower.includes('lunch') || lower.includes('feast') || lower.includes('dinner') || lower.includes('valima')) {
    return '/images/invitation/events/valima.png';
  }
  return '/images/invitation/eternal-duas/calendar.webp';
}

export function downloadEngagementIcs(data: InvitationConfig) {
  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Asra and Imran Engagement//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:asra-imran-engagement-20261031@invitation',
    'DTSTAMP:20260101T000000Z',
    'DTSTART:20261031T073000Z',
    'DTEND:20261031T113000Z',
    `SUMMARY:${data.brideName} & ${data.groomName} — ${data.eventType}`,
    `LOCATION:${data.venueName}, ${data.venueAddress}`,
    `DESCRIPTION:${data.eventTimeNote} · ${data.mealNote}. Directions: ${data.googleMapLink}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Asra-and-Imran-Engagement.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

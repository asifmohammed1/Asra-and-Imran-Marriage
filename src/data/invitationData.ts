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
  eventHijriDate: string;
  eventTime: string;
  mealNote: string;
  venueName: string;
  venueAddress: string;
  venueCoords: string;
  primaryMapTitle: string;
  googleMapLink: string;
  useSecondaryMap: boolean;
  secondaryMapTitle: string;
  secondaryMapVenueName: string;
  secondaryMapAddress: string;
  secondaryVenueQuery: string;
  secondaryEventDate: string;
  secondaryHijriDate: string;
  secondaryEventTime: string;
  secondaryMealNote: string;
  secondaryMapLink: string;
  inviteTitle: string;
  inviteParagraph: string;
  welcomeMessageArabic: string;
  welcomeMessageTranslation: string;
  revealTitle: string;
  preWeddingEvents: PreWeddingEvent[];
  programTimeline: TimelineItem[];
  dressCode: string;
  transportationInfo: string;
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
  templateSlug: 'asra-imran-nikah-valima',
  eventType: 'Nikah Ceremony',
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
  swapNames: true,
  eventDate: '2026-12-20',
  eventHijriDate: '10th Rajjabul-Murajjab 1448 Hijri',
  eventTime: '11:00 AM',
  mealNote: 'Lunch Follows',
  venueName: 'G.M.R. Gardens',
  venueAddress: 'Bhupalpally Road, Parkal, Dist. Hanamkonda',
  venueCoords: '18.203856,79.7105145',
  primaryMapTitle: 'Nikah',
  googleMapLink: 'https://maps.app.goo.gl/M22hjtfN2Z2LyrYk7',
  useSecondaryMap: true,
  secondaryMapTitle: 'Valima Dinner',
  secondaryMapVenueName: 'N.V.R. Gardens',
  secondaryMapAddress: 'Function Hall, Padmavathi Colony, Thimmapur, Mancherial',
  secondaryVenueQuery: 'NVR Gardens, Padmavathi Colony, Thimmapur, Mancherial, Telangana',
  secondaryEventDate: '2026-12-21',
  secondaryHijriDate: '11th Rajjabul-Murajjab 1448 Hijri',
  secondaryEventTime: '08:00 PM',
  secondaryMealNote: 'Dinner Follows',
  secondaryMapLink:
    'https://www.google.com/maps/search/?api=1&query=NVR+Gardens,+Padmavathi+Colony,+Thimmapur,+Mancherial,+Telangana',
  inviteTitle: 'YOU ARE INVITED TO THE NIKKAH CEREMONY OF',
  inviteParagraph:
    'With the blessings of Allah and the love of our families, we joyfully invite you to witness the beginning of our forever.',
  welcomeMessageArabic: 'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا',
  welcomeMessageTranslation:
    '“And among His signs is that He created for you mates from among yourselves.” — Surah Ar-Rum (30:21)',
  revealTitle: 'The Nikah Date',
  preWeddingEvents: [
    {
      title: 'Manja',
      date: '2026-12-19',
      time: '07:00 PM',
      venue: '',
      message: 'Traditional Manja celebration on Saturday, 19th December 2026.',
    },
  ],
  programTimeline: [
    {
      date: '19th Dec',
      time: '07:00 PM',
      event: 'Manja',
      subtitle: 'Saturday Evening Celebration',
    },
    {
      date: '20th Dec',
      time: '11:00 AM',
      event: 'Nikah',
      subtitle: '10th Rajjabul-Murajjab 1448 H · Lunch Follows',
    },
    {
      date: '21st Dec',
      time: '08:00 PM',
      event: 'Valima Dinner',
      subtitle: '11th Rajjabul-Murajjab 1448 H · Dinner Follows',
    },
  ],
  dressCode:
    'Traditional and festive attire is warmly encouraged. Shades of crimson, ivory, or classic elegance complement the celebration.',
  transportationInfo:
    'Both G.M.R. Gardens (Bhupalpally Road, Parkal) and N.V.R. Gardens (Thimmapur, Mancherial) are easily accessible via main roads with direct Google Maps navigation.',
  parkingInfo:
    'Spacious guest parking is available right at the entrance of G.M.R. Gardens, Parkal and N.V.R. Gardens, Mancherial.',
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
    return { weekday: 'Sunday', day: '20', monthYear: 'December 2026', year: '2026' };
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
  if (lower.includes('manja') || lower.includes('manjha') || lower.includes('haldi')) {
    return '/images/invitation/events/manjha.png';
  }
  if (lower.includes('mehendi') || lower.includes('mehndi') || lower.includes('henna')) {
    return '/images/invitation/events/mehendi.png';
  }
  if (lower.includes('nikah') || lower.includes('nikkah') || lower.includes('marriage')) {
    return '/images/invitation/events/nikah.png';
  }
  if (lower.includes('valima') || lower.includes('walima') || lower.includes('dinner')) {
    return '/images/invitation/events/valima.png';
  }
  if (lower.includes('welcome') || lower.includes('arrival')) {
    return '/images/invitation/events/welcome.png';
  }
  if (lower.includes('dua') || lower.includes('prayer')) {
    return '/images/invitation/events/dua.png';
  }
  return '/images/invitation/eternal-duas/calendar.webp';
}

export function downloadWeddingIcs(data: InvitationConfig) {
  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Asra and Imran Wedding//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:asra-imran-manja-20261219@invitation',
    'DTSTAMP:20261201T000000Z',
    'DTSTART:20261219T133000Z',
    'DTEND:20261219T163000Z',
    `SUMMARY:${data.brideName} & ${data.groomName} — Manja`,
    'DESCRIPTION:Manja celebration on Saturday, 19th December 2026 at 7:00 PM.',
    'END:VEVENT',
    'BEGIN:VEVENT',
    'UID:asra-imran-nikah-20261220@invitation',
    'DTSTAMP:20261201T000000Z',
    'DTSTART:20261220T053000Z',
    'DTEND:20261220T093000Z',
    `SUMMARY:${data.brideName} & ${data.groomName} — Nikah Ceremony`,
    `LOCATION:${data.venueName}, ${data.venueAddress}`,
    `DESCRIPTION:Sunday, 20th December 2026 (${data.eventHijriDate}) at ${data.eventTime}. ${data.mealNote}. Map: ${data.googleMapLink}`,
    'END:VEVENT',
    'BEGIN:VEVENT',
    'UID:asra-imran-valima-20261221@invitation',
    'DTSTAMP:20261201T000000Z',
    'DTSTART:20261221T143000Z',
    'DTEND:20261221T180000Z',
    `SUMMARY:${data.brideName} & ${data.groomName} — Valima Dinner`,
    `LOCATION:${data.secondaryMapVenueName}, ${data.secondaryMapAddress}`,
    `DESCRIPTION:Monday, 21st December 2026 (${data.secondaryHijriDate}) at ${data.secondaryEventTime}. ${data.secondaryMealNote}.`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Asra-and-Imran-Wedding.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

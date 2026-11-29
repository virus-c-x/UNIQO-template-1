import heroPortrait from '../assets/images/creator_hero_portrait_1795960978545.jpg';
import previewVelvetAtelier from '../assets/images/preview_velvet_atelier_1795960979317.jpg';
import previewAfterHours from '../assets/images/preview_after_hours_1795960980462.jpg';
import previewMonochromeStudy from '../assets/images/preview_monochrome_study_1795960980736.jpg';
import previewParisBalcony from '../assets/images/preview_paris_balcony_1795960981765.jpg';
import previewPrivateStudio from '../assets/images/preview_private_studio_1795960982339.jpg';

export const UNIQO_LOGO_SRC = `${import.meta.env.BASE_URL}assets/aistudio/1795870149391_6bf3511e.png`;
export const UNIQO_URL = 'https://virus-c-x.github.io/UNIQO/';

export const CREATOR_IDENTITY = {
  name: 'Valentina Noir',
  username: '@valentina.noir',
  description:
    'Analog film portraits, sunlit Riviera journals, and private weekly dispatches.',
  portrait: heroPortrait,
  portraitAlt:
    'Editorial studio portrait of Valentina Noir in a black silk dress under soft natural shadows',
  onlyfansBadgeText: 'OF · Verified Member Pass',
};

export const CREATIVE_LINKS = {
  onlyfans: {
    platform: 'OnlyFans',
    subtitle: 'Exclusive Access',
    caption: 'Uncut weekly 35mm lookbooks, private correspondence & studio reels',
    handle: 'onlyfans.com/valentinanoir',
    ctaLabel: 'Enter Private Archive',
  },
  instagram: {
    platform: 'Instagram',
    subtitle: 'Daily Life',
    handle: '@valentina.noir',
    image: previewParisBalcony,
    imageAlt: 'Sunlit Parisian balcony view at twilight',
    meta: 'Paris · Milan',
  },
  tiktok: {
    platform: 'TikTok',
    subtitle: 'Short Videos',
    handle: '@valentina.atelier',
    image: previewVelvetAtelier,
    imageAlt: 'Silhouette by sheer curtains in dusk light',
    duration: '00:24',
  },
  twitter: {
    platform: 'X',
    subtitle: 'Updates',
    handle: '@valentinanoir_',
    dispatchQuote: 'New 35mm contact sheet from Como drops tonight at 21:00 CET.',
    timestamp: '2h ago',
  },
  telegram: {
    platform: 'Telegram',
    subtitle: 'Community',
    handle: 't.me/valentinaprivate',
    note: 'Inner circle announcements & early set previews',
  },
};

export const CONTACT_STRIP_FRAMES = [
  {
    id: 'frame-01',
    code: '01A',
    title: 'After Hours',
    image: previewAfterHours,
    alt: 'Editorial night suite table scene with crystal coupe glass',
  },
  {
    id: 'frame-02',
    code: '02A',
    title: 'Silver Gelatin',
    image: previewMonochromeStudy,
    alt: 'High-contrast monochrome studio portrait profile',
  },
  {
    id: 'frame-03',
    code: '03A',
    title: 'Atelier Set',
    image: previewPrivateStudio,
    alt: 'Medium format camera inside daylight photography studio',
  },
];

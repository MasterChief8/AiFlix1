import { 
  MediaItem, 
  UserProfile, 
  Episode,
  Season 
} from '../types';

export const DEFAULT_USER: UserProfile = {
  id: 'usr_001',
  name: 'Alex Vance',
  email: 'alex.vance@aiphlix.com',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
  subscriptionPlan: 'Premium 4K HDR',
  planStatus: 'active',
  joinedDate: 'January 2025',
  activeProfileId: 'prof_1',
  profiles: [
    {
      id: 'prof_1',
      name: 'Alex (Main)',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
      isKids: false,
      language: 'English'
    },
    {
      id: 'prof_2',
      name: 'Sarah',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80',
      isKids: false,
      language: 'English'
    },
    {
      id: 'prof_3',
      name: 'Kids Zone',
      avatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=200&auto=format&fit=crop&q=80',
      isKids: true,
      language: 'English'
    },
    {
      id: 'prof_4',
      name: 'Living Room TV',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
      isKids: false,
      language: 'English'
    }
  ],
  preferences: {
    autoplayNext: true,
    autoplayPreviews: true,
    defaultQuality: '4K',
    defaultSubtitleLang: 'English [Original]',
    emailAlerts: true
  }
};

export const MOCK_GENRES = [
  'All',
  'Action & Adventure',
  'Sci-Fi & Space',
  'Comedy',
  'Drama',
  'Thriller & Crime',
  'Romance',
  'Horror & Mystery',
  'Documentary'
];

const VIDEO_STREAMS = {
  orbital: '/videos/orbital-trailer.mp4',
  theMartian: '/videos/the-martian-trailer.mp4',
  tearsOfSteel: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
  sintel: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
  bigBuckBunny: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
  elephantsDream: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
  forBiggerBlazes: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4'
};

export const MOCK_MEDIA_ITEMS: MediaItem[] = [
  // 1. The Martian (Official 4K Blockbuster with Trailer)
  {
    id: 'aip-025',
    title: 'The Martian',
    type: 'movie',
    description: 'During a manned mission to Mars, Astronaut Mark Watney is presumed dead after a fierce storm and left behind by his crew. But Watney has survived and finds himself stranded and alone on the hostile planet. With only meager supplies, he must draw upon his ingenuity, wit and spirit to subsist and find a way to signal to Earth that he is alive.',
    logline: 'Bring Him Home.',
    genre: ['Sci-Fi & Space', 'Action & Adventure', 'Drama'],
    tags: ['4K Ultra HD', 'Survival', 'Dolby Vision', 'Academy Award Nominee', 'Blockbuster'],
    releaseYear: 2015,
    contentRating: 'PG-13',
    duration: '2h 24m',
    matchPercentage: 98,
    ratingScore: 4.9,
    totalRatingsCount: 142000,
    backdropUrl: 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=1600&auto=format&fit=crop&q=80',
    landscapePosterUrl: 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=800&auto=format&fit=crop&q=80',
    posterUrl: 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=800&auto=format&fit=crop&q=80',
    videoUrl: VIDEO_STREAMS.theMartian,
    trailerUrl: VIDEO_STREAMS.theMartian,
    director: 'Ridley Scott',
    studio: '20th Century Studios & Scott Free Productions',
    audioFormats: ['Dolby Atmos', '5.1 Surround', 'Stereo 2.0'],
    videoFormats: ['4K UHD', 'HDR10', 'Dolby Vision'],
    aspectRatio: '16:9',
    isTrending: true,
    isFeatured: true,
    isOriginal: false,
    views: 9800000,
    likes: 870000,
    cast: [
      { name: 'Matt Damon', character: 'Mark Watney', avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80' },
      { name: 'Jessica Chastain', character: 'Commander Lewis', avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80' },
      { name: 'Chiwetel Ejiofor', character: 'Vincent Kapoor', avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80' }
    ]
  },

  // 2. Orbital (Official 4K Sci-Fi Thriller with Trailer)
  {
    id: 'aip-026',
    title: 'Orbital',
    type: 'movie',
    description: 'Set in the near future aboard an advanced orbital research outpost, a team of international astronauts faces an unprecedented cosmic event that threatens life on Earth and tests the boundaries of human endurance in deep space.',
    logline: 'In the silence of orbit, survival is the only mission.',
    genre: ['Sci-Fi & Space', 'Action & Adventure', 'Thriller & Crime'],
    tags: ['AIPHLIX Original', '4K UHD', 'Dolby Atmos', 'Deep Space', 'Mind-Bending'],
    releaseYear: 2024,
    contentRating: 'TV-MA',
    duration: '1h 58m',
    matchPercentage: 97,
    ratingScore: 4.8,
    totalRatingsCount: 78500,
    backdropUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1600&auto=format&fit=crop&q=80',
    landscapePosterUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80',
    posterUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80',
    videoUrl: VIDEO_STREAMS.orbital,
    trailerUrl: VIDEO_STREAMS.orbital,
    director: 'Hashem Al-Ghaili',
    studio: 'AIPHLIX Studios & Sci-Fi Vision Labs',
    audioFormats: ['Dolby Atmos', '5.1 Surround', 'Spatial Audio'],
    videoFormats: ['4K UHD', 'Dolby Vision', 'IMAX Enhanced'],
    aspectRatio: '16:9',
    isTrending: true,
    isFeatured: true,
    isOriginal: true,
    views: 5200000,
    likes: 490000,
    cast: [
      { name: 'Elena Rostov', character: 'Commander Anya Kane', avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80' },
      { name: 'Marcus Vance', character: 'Dr. Liam Scott', avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&auto=format&fit=crop&q=80' },
      { name: 'Kenji Sato', character: 'Flight Specialist Hiro', avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80' }
    ]
  },

  // 3. Severance Colony
  {
    id: 'aip-002',
    title: 'Severance Colony',
    type: 'series',
    description: 'Employees at a secretive biotech corporation undergo a surgical procedure to separate their work memories from their personal lives, leading to dark revelations.',
    logline: 'Your work self has no idea who you are outside.',
    genre: ['Sci-Fi & Space', 'Drama', 'Thriller & Crime'],
    tags: ['Mind-Bending', 'Psychological', 'Dolby Vision', 'Critically Acclaimed'],
    releaseYear: 2024,
    contentRating: 'TV-MA',
    matchPercentage: 99,
    ratingScore: 4.9,
    totalRatingsCount: 52100,
    backdropUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1600&auto=format&fit=crop&q=80',
    landscapePosterUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&auto=format&fit=crop&q=80',
    posterUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&auto=format&fit=crop&q=80',
    videoUrl: VIDEO_STREAMS.sintel,
    trailerUrl: VIDEO_STREAMS.sintel,
    director: 'Ben Stiller',
    studio: 'AIPHLIX Studios & Red Hour Productions',
    audioFormats: ['Dolby Atmos', '5.1 Surround'],
    videoFormats: ['4K UHD', 'Dolby Vision'],
    aspectRatio: '16:9',
    isTrending: true,
    isFeatured: true,
    isOriginal: true,
    views: 6450000,
    likes: 540000,
    cast: [
      { name: 'Adam Scott', character: 'Mark Scout', avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80' },
      { name: 'Patricia Arquette', character: 'Harmony Cobel', avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80' },
      { name: 'John Turturro', character: 'Irving Bailiff', avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80' }
    ],
    seasons: [
      {
        seasonNumber: 1,
        title: 'Season 1: Macrodata Refinement',
        episodes: [
          {
            id: 'ep-sc-101',
            seasonNumber: 1,
            episodeNumber: 1,
            title: 'Good News About Hell',
            description: 'Mark Scout leads a team at Lumon Industries whose employees have had their memories divided between their work and personal lives.',
            duration: '57m',
            durationSeconds: 3420,
            thumbnailUrl: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=600&auto=format&fit=crop&q=80',
            videoUrl: VIDEO_STREAMS.sintel,
            progressPercent: 45
          },
          {
            id: 'ep-sc-102',
            seasonNumber: 1,
            episodeNumber: 2,
            title: 'Half Loop',
            description: 'Helly goes through orientation. Mark takes a personal day to meet a mysterious former colleague.',
            duration: '53m',
            durationSeconds: 3180,
            thumbnailUrl: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600&auto=format&fit=crop&q=80',
            videoUrl: VIDEO_STREAMS.sintel
          },
          {
            id: 'ep-sc-103',
            seasonNumber: 1,
            episodeNumber: 3,
            title: 'In Perpetuity',
            description: 'Mark takes the department on an eye-opening field trip down the mysterious severed floor.',
            duration: '54m',
            durationSeconds: 3240,
            thumbnailUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&auto=format&fit=crop&q=80',
            videoUrl: VIDEO_STREAMS.sintel
          }
        ]
      }
    ]
  },

  // 3. Old Bandits
  {
    id: 'aip-003',
    title: 'Old Bandits',
    type: 'movie',
    description: 'Three lifelong retired friends lose their pensions when their corporate bank merges. Desperate, they hatch an audacious scheme to knock off the very bank that robbed them.',
    logline: 'They came out of retirement for one final withdrawal.',
    genre: ['Comedy', 'Action & Adventure', 'Thriller & Crime'],
    tags: ['Heist', 'Feel-Good', 'Laugh Out Loud', '4K UHD'],
    releaseYear: 2024,
    contentRating: 'PG-13',
    duration: '1h 48m',
    matchPercentage: 96,
    ratingScore: 4.7,
    totalRatingsCount: 29400,
    backdropUrl: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=1600&auto=format&fit=crop&q=80',
    landscapePosterUrl: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&auto=format&fit=crop&q=80',
    posterUrl: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&auto=format&fit=crop&q=80',
    videoUrl: VIDEO_STREAMS.bigBuckBunny,
    trailerUrl: VIDEO_STREAMS.bigBuckBunny,
    director: 'Zach Braff',
    studio: 'Warner Bros. & AIPHLIX',
    audioFormats: ['5.1 Surround', 'Stereo'],
    videoFormats: ['4K UHD', 'HDR10'],
    aspectRatio: '2.39:1',
    isTrending: true,
    views: 3180000,
    likes: 215000,
    cast: [
      { name: 'Morgan Freeman', character: 'Willie Davis', avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&auto=format&fit=crop&q=80' },
      { name: 'Michael Caine', character: 'Joe Harding', avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&auto=format&fit=crop&q=80' },
      { name: 'Alan Arkin', character: 'Albert Garner', avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80' }
    ]
  },

  // 4. Pilot: Sky High
  {
    id: 'aip-004',
    title: 'Pilot: Sky High',
    type: 'movie',
    description: 'A star commercial pilot finds himself blacklisted overnight following an emergency landing. In a wild twist of fate, he assumes a new identity to reclaim his wings in the sky.',
    logline: 'To fly again, he had to crash into a whole new life.',
    genre: ['Comedy', 'Drama'],
    tags: ['Korean Cinema', 'Heartfelt', 'Fast-Paced'],
    releaseYear: 2024,
    contentRating: 'PG-13',
    duration: '1h 51m',
    matchPercentage: 95,
    ratingScore: 4.6,
    totalRatingsCount: 18900,
    backdropUrl: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1600&auto=format&fit=crop&q=80',
    landscapePosterUrl: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&auto=format&fit=crop&q=80',
    posterUrl: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&auto=format&fit=crop&q=80',
    videoUrl: VIDEO_STREAMS.elephantsDream,
    trailerUrl: VIDEO_STREAMS.elephantsDream,
    director: 'Kim Han-gyul',
    studio: 'Lotte Entertainment & AIPHLIX International',
    audioFormats: ['5.1 Surround', 'Stereo'],
    videoFormats: ['4K UHD'],
    aspectRatio: '16:9',
    isTrending: true,
    views: 2450000,
    likes: 198000,
    cast: [
      { name: 'Cho Jung-seok', character: 'Han Jung-woo', avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80' },
      { name: 'Lee Joo-myung', character: 'Yoon Seul-gi', avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80' }
    ]
  },

  // 5. Crazy Rich Romance
  {
    id: 'aip-005',
    title: 'Crazy Rich Romance',
    type: 'movie',
    description: 'An economics professor accompanies her longtime boyfriend to Singapore for his best friend’s wedding, only to discover he is the heir to one of Asia’s wealthiest real estate dynasties.',
    logline: 'Love is priceless. Family expectations are astronomical.',
    genre: ['Romance', 'Comedy', 'Drama'],
    tags: ['Opulent', 'Charming', 'Singapore', 'Romantic Comedy'],
    releaseYear: 2023,
    contentRating: 'PG-13',
    duration: '2h 00m',
    matchPercentage: 97,
    ratingScore: 4.8,
    totalRatingsCount: 42300,
    backdropUrl: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=1600&auto=format&fit=crop&q=80',
    landscapePosterUrl: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=800&auto=format&fit=crop&q=80',
    posterUrl: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=800&auto=format&fit=crop&q=80',
    videoUrl: VIDEO_STREAMS.forBiggerBlazes,
    trailerUrl: VIDEO_STREAMS.forBiggerBlazes,
    director: 'Jon M. Chu',
    studio: 'Color Force & AIPHLIX',
    audioFormats: ['Dolby Atmos', '5.1 Surround'],
    videoFormats: ['4K UHD', 'Dolby Vision'],
    aspectRatio: '2.39:1',
    isTrending: true,
    views: 5120000,
    likes: 410000,
    cast: [
      { name: 'Constance Wu', character: 'Rachel Chu', avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80' },
      { name: 'Henry Golding', character: 'Nick Young', avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80' },
      { name: 'Michelle Yeoh', character: 'Eleanor Young', avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80' }
    ]
  },

  // 6. See: The Blind Horizon
  {
    id: 'aip-006',
    title: 'See: The Blind Horizon',
    type: 'series',
    description: 'In a dystopian future where humankind has lost the sense of sight, a warrior chieftain must protect his newborn twins who possess the miraculous ability to see.',
    logline: 'In a world of darkness, sight is a heresy.',
    genre: ['Action & Adventure', 'Sci-Fi & Space', 'Drama'],
    tags: ['Epic Scale', 'Visceral', 'Survival', 'Dolby Atmos'],
    releaseYear: 2024,
    contentRating: 'TV-MA',
    matchPercentage: 94,
    ratingScore: 4.7,
    totalRatingsCount: 31800,
    backdropUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1600&auto=format&fit=crop&q=80',
    landscapePosterUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&auto=format&fit=crop&q=80',
    posterUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&auto=format&fit=crop&q=80',
    videoUrl: VIDEO_STREAMS.tearsOfSteel,
    trailerUrl: VIDEO_STREAMS.tearsOfSteel,
    director: 'Steven Knight',
    studio: 'Chernin Entertainment & AIPHLIX',
    audioFormats: ['Dolby Atmos', '5.1 Surround'],
    videoFormats: ['4K UHD', 'Dolby Vision', 'HDR10'],
    aspectRatio: '2.39:1',
    isTrending: true,
    views: 3890000,
    likes: 289000,
    cast: [
      { name: 'Jason Momoa', character: 'Baba Voss', avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&auto=format&fit=crop&q=80' },
      { name: 'Sylvia Hoeks', character: 'Queen Kane', avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80' }
    ]
  },

  // 7. Presumed Innocent
  {
    id: 'aip-007',
    title: 'Presumed Innocent',
    type: 'series',
    description: 'A horrific murder upends the Chicago Prosecuting Attorney’s office when the chief deputy prosecutor suddenly becomes the prime suspect in the crime.',
    logline: 'The prosecutor who investigated the crime is now accused of committing it.',
    genre: ['Drama', 'Thriller & Crime'],
    tags: ['Courtroom Drama', 'Dark Mystery', 'Gripping'],
    releaseYear: 2024,
    contentRating: 'TV-MA',
    matchPercentage: 98,
    ratingScore: 4.9,
    totalRatingsCount: 46700,
    backdropUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&auto=format&fit=crop&q=80',
    landscapePosterUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&auto=format&fit=crop&q=80',
    posterUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&auto=format&fit=crop&q=80',
    videoUrl: VIDEO_STREAMS.sintel,
    trailerUrl: VIDEO_STREAMS.sintel,
    director: 'David E. Kelley',
    studio: 'Bad Robot & AIPHLIX',
    audioFormats: ['5.1 Surround', 'Stereo'],
    videoFormats: ['4K UHD', 'HDR10'],
    aspectRatio: '16:9',
    isTrending: true,
    views: 4890000,
    likes: 380000,
    cast: [
      { name: 'Jake Gyllenhaal', character: 'Rusty Sabich', avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80' },
      { name: 'Ruth Negga', character: 'Barbara Sabich', avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80' }
    ]
  },

  // 8. Now You See Me: Grand Illusion
  {
    id: 'aip-008',
    title: 'Now You See Me: Grand Illusion',
    type: 'movie',
    description: 'The Four Horsemen resurface with an impossible Robin-Hood style heist on live global television, exposing a corrupt tech mogul while evading Interpol.',
    logline: 'The closer you look, the less you see.',
    genre: ['Thriller & Crime', 'Action & Adventure', 'Comedy'],
    tags: ['Magic Heist', 'Intelligent', 'Twist Ending'],
    releaseYear: 2024,
    contentRating: 'PG-13',
    duration: '2h 10m',
    matchPercentage: 96,
    ratingScore: 4.8,
    totalRatingsCount: 39500,
    backdropUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1600&auto=format&fit=crop&q=80',
    landscapePosterUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&auto=format&fit=crop&q=80',
    posterUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&auto=format&fit=crop&q=80',
    videoUrl: VIDEO_STREAMS.tearsOfSteel,
    trailerUrl: VIDEO_STREAMS.tearsOfSteel,
    director: 'Louis Leterrier',
    studio: 'Lionsgate & AIPHLIX',
    audioFormats: ['Dolby Atmos', '5.1 Surround'],
    videoFormats: ['4K UHD', 'Dolby Vision'],
    aspectRatio: '2.39:1',
    isTrending: true,
    views: 5670000,
    likes: 470000,
    cast: [
      { name: 'Jesse Eisenberg', character: 'J. Daniel Atlas', avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80' },
      { name: 'Mark Ruffalo', character: 'Dylan Rhodes', avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80' },
      { name: 'Woody Harrelson', character: 'Merritt McKinney', avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&auto=format&fit=crop&q=80' }
    ]
  },

  // 9. The Summer Road
  {
    id: 'aip-009',
    title: 'The Summer Road',
    type: 'series',
    description: 'During an idyllic summer on the Atlantic coast, a girl finds herself caught in an unforgettable love triangle between two brothers she has known since childhood.',
    logline: 'One summer can change everything you thought you knew about love.',
    genre: ['Romance', 'Drama'],
    tags: ['Coming-of-Age', 'Sun-Drenched', 'Nostalgic'],
    releaseYear: 2024,
    contentRating: 'TV-14',
    matchPercentage: 95,
    ratingScore: 4.7,
    totalRatingsCount: 28400,
    backdropUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&auto=format&fit=crop&q=80',
    landscapePosterUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80',
    posterUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80',
    videoUrl: VIDEO_STREAMS.forBiggerBlazes,
    trailerUrl: VIDEO_STREAMS.forBiggerBlazes,
    director: 'Jenny Han',
    studio: 'Amazon MGM & AIPHLIX',
    audioFormats: ['5.1 Surround', 'Stereo'],
    videoFormats: ['4K UHD', 'HDR10'],
    aspectRatio: '16:9',
    views: 3780000,
    likes: 290000,
    cast: [
      { name: 'Lola Tung', character: 'Belly Conklin', avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80' },
      { name: 'Christopher Briney', character: 'Conrad Fisher', avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80' }
    ]
  },

  // 10. Vengeance Protocol
  {
    id: 'aip-010',
    title: 'Vengeance Protocol',
    type: 'movie',
    description: 'An ex-special forces operator tracks down the mercenaries who betrayed his platoon in the frozen alpine wilderness of Eastern Europe.',
    logline: 'Revenge is best served cold. Sub-zero cold.',
    genre: ['Action & Adventure', 'Thriller & Crime'],
    tags: ['Gritty', 'Snow Warfare', 'Relentless Action'],
    releaseYear: 2024,
    contentRating: 'R',
    duration: '1h 56m',
    matchPercentage: 93,
    ratingScore: 4.6,
    totalRatingsCount: 22100,
    backdropUrl: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1600&auto=format&fit=crop&q=80',
    landscapePosterUrl: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&auto=format&fit=crop&q=80',
    posterUrl: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&auto=format&fit=crop&q=80',
    videoUrl: VIDEO_STREAMS.tearsOfSteel,
    trailerUrl: VIDEO_STREAMS.tearsOfSteel,
    director: 'Ilya Naishuller',
    studio: '87North Productions & AIPHLIX',
    audioFormats: ['Dolby Atmos', '5.1 Surround'],
    videoFormats: ['4K UHD', 'HDR10'],
    aspectRatio: '2.39:1',
    views: 2980000,
    likes: 240000,
    cast: [
      { name: 'Karl Urban', character: 'Sgt. Alex Cross', avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&auto=format&fit=crop&q=80' },
      { name: 'Iko Uwais', character: 'Razan', avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80' }
    ]
  },

  // 11. Over Your Dead Body
  {
    id: 'aip-011',
    title: 'Over Your Dead Body',
    type: 'movie',
    description: 'A stressed-out married couple takes a weekend getaway to a remote cabin to reignite their spark, only to discover both secretly hired the same assassin to take out the other.',
    logline: 'Till death do us part was taken way too literally.',
    genre: ['Comedy', 'Thriller & Crime', 'Romance'],
    tags: ['Dark Comedy', 'Twist & Turns', 'Witty Dialogue'],
    releaseYear: 2024,
    contentRating: 'R',
    duration: '1h 44m',
    matchPercentage: 94,
    ratingScore: 4.7,
    totalRatingsCount: 19800,
    backdropUrl: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=1600&auto=format&fit=crop&q=80',
    landscapePosterUrl: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800&auto=format&fit=crop&q=80',
    posterUrl: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800&auto=format&fit=crop&q=80',
    videoUrl: VIDEO_STREAMS.bigBuckBunny,
    trailerUrl: VIDEO_STREAMS.bigBuckBunny,
    director: 'Tommy Wirkola',
    studio: 'XYZ Films & AIPHLIX',
    audioFormats: ['5.1 Surround', 'Stereo'],
    videoFormats: ['4K UHD'],
    aspectRatio: '2.39:1',
    views: 2190000,
    likes: 184000,
    cast: [
      { name: 'Noomi Rapace', character: 'Lisa', avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80' },
      { name: 'Aksel Hennie', character: 'Lars', avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80' }
    ]
  },

  // 12. The Orbital Station
  {
    id: 'aip-012',
    title: 'The Orbital Station',
    type: 'series',
    description: 'When communications from Earth go silent without warning, 12 international astronauts aboard the Hermes Lunar Station must cooperate to uncover what happened below.',
    logline: 'They had the best view of the end of the world.',
    genre: ['Sci-Fi & Space', 'Drama', 'Thriller & Crime'],
    tags: ['Claustrophobic', 'Deep Space', 'Survival', 'Dolby Vision'],
    releaseYear: 2024,
    contentRating: 'TV-MA',
    matchPercentage: 97,
    ratingScore: 4.8,
    totalRatingsCount: 34100,
    backdropUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1600&auto=format&fit=crop&q=80',
    landscapePosterUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80',
    posterUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80',
    videoUrl: VIDEO_STREAMS.tearsOfSteel,
    trailerUrl: VIDEO_STREAMS.tearsOfSteel,
    director: 'Alfonso Cuarón',
    studio: 'AIPHLIX Studios',
    audioFormats: ['Dolby Atmos', '5.1 Surround'],
    videoFormats: ['4K UHD', 'Dolby Vision', 'HDR10'],
    aspectRatio: '16:9',
    views: 4120000,
    likes: 360000,
    cast: [
      { name: 'Sandra Bullock', character: 'Dr. Ryan Stone', avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80' },
      { name: 'George Clooney', character: 'Lt. Matt Kowalski', avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80' }
    ]
  },

  // 13. Whispers in the Dark
  {
    id: 'aip-013',
    title: 'Whispers in the Dark',
    type: 'movie',
    description: 'A deaf sculptor living in secluded New England woods discovers an unseen entity in her home that communicates solely through rhythmic vibrations.',
    logline: 'Silence was her sanctuary. Until it spoke.',
    genre: ['Horror & Mystery', 'Thriller & Crime'],
    tags: ['Atmospheric Horror', 'Supernatural', 'Spatial Audio'],
    releaseYear: 2024,
    contentRating: 'R',
    duration: '1h 38m',
    matchPercentage: 92,
    ratingScore: 4.5,
    totalRatingsCount: 16800,
    backdropUrl: 'https://images.unsplash.com/photo-1509114397022-ed747cca3f65?w=1600&auto=format&fit=crop&q=80',
    landscapePosterUrl: 'https://images.unsplash.com/photo-1509114397022-ed747cca3f65?w=800&auto=format&fit=crop&q=80',
    posterUrl: 'https://images.unsplash.com/photo-1509114397022-ed747cca3f65?w=800&auto=format&fit=crop&q=80',
    videoUrl: VIDEO_STREAMS.sintel,
    trailerUrl: VIDEO_STREAMS.sintel,
    director: 'Mike Flanagan',
    studio: 'Intrepid Pictures & AIPHLIX',
    audioFormats: ['Dolby Atmos', '5.1 Surround'],
    videoFormats: ['4K UHD', 'HDR10'],
    aspectRatio: '2.39:1',
    views: 1870000,
    likes: 154000,
    cast: [
      { name: 'Kate Siegel', character: 'Maddie Young', avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80' },
      { name: 'John Gallagher Jr.', character: 'The Intruder', avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80' }
    ]
  },

  // 14. Planet Earth: Frontiers
  {
    id: 'aip-014',
    title: 'Planet Earth: Frontiers',
    type: 'series',
    description: 'Narrated by Sir David Attenborough, journey into the most remote ecological habitats on Earth, filmed with groundbreaking high-speed 8K macro lenses.',
    logline: 'Witness nature at its most breathtaking and untamed.',
    genre: ['Documentary'],
    tags: ['Visual Masterpiece', 'Wildlife', '4K HDR', 'Nature'],
    releaseYear: 2024,
    contentRating: 'G',
    matchPercentage: 99,
    ratingScore: 5.0,
    totalRatingsCount: 68400,
    backdropUrl: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1600&auto=format&fit=crop&q=80',
    landscapePosterUrl: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=800&auto=format&fit=crop&q=80',
    posterUrl: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=800&auto=format&fit=crop&q=80',
    videoUrl: VIDEO_STREAMS.forBiggerBlazes,
    trailerUrl: VIDEO_STREAMS.forBiggerBlazes,
    director: 'Alastair Fothergill',
    studio: 'BBC Studios & AIPHLIX Earth',
    audioFormats: ['Dolby Atmos', '5.1 Surround'],
    videoFormats: ['4K UHD', 'Dolby Vision', 'HDR10'],
    aspectRatio: '16:9',
    views: 6120000,
    likes: 580000,
    cast: [
      { name: 'Sir David Attenborough', character: 'Narrator', avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&auto=format&fit=crop&q=80' }
    ]
  },

  // 15. The Gilded Crown
  {
    id: 'aip-015',
    title: 'The Gilded Crown',
    type: 'series',
    description: 'Inside the halls of European high aristocracy at the dawn of the 20th century, a dynastic family navigates political revolutions and forbidden passions.',
    logline: 'Power is inherited. Survival is negotiated.',
    genre: ['Drama', 'Romance'],
    tags: ['Period Drama', 'Aristocracy', 'Award-Winning', 'Lavish'],
    releaseYear: 2023,
    contentRating: 'TV-MA',
    matchPercentage: 96,
    ratingScore: 4.8,
    totalRatingsCount: 37400,
    backdropUrl: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?w=1600&auto=format&fit=crop&q=80',
    landscapePosterUrl: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?w=800&auto=format&fit=crop&q=80',
    posterUrl: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?w=800&auto=format&fit=crop&q=80',
    videoUrl: VIDEO_STREAMS.sintel,
    trailerUrl: VIDEO_STREAMS.sintel,
    director: 'Peter Morgan',
    studio: 'Left Bank Pictures & AIPHLIX',
    audioFormats: ['5.1 Surround', 'Stereo'],
    videoFormats: ['4K UHD', 'Dolby Vision'],
    aspectRatio: '16:9',
    views: 4320000,
    likes: 370000,
    cast: [
      { name: 'Claire Foy', character: 'Duchess Eleanor', avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80' },
      { name: 'Matt Smith', character: 'Lord Philip', avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80' }
    ]
  },

  // 16. The Spy Who Dumped Me
  {
    id: 'aip-016',
    title: 'The Spy Who Dumped Me',
    type: 'movie',
    description: 'Two best friends unwittingly become entangled in an international conspiracy when one discovers that her ex-boyfriend was actually a top CIA agent pursued by deadly assassins.',
    logline: 'Her ex had secret clearance. Now she has a target on her back.',
    genre: ['Comedy', 'Action & Adventure'],
    tags: ['Buddy Comedy', 'Europe Road Trip', 'High Energy'],
    releaseYear: 2023,
    contentRating: 'R',
    duration: '1h 57m',
    matchPercentage: 93,
    ratingScore: 4.6,
    totalRatingsCount: 26500,
    backdropUrl: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=1600&auto=format&fit=crop&q=80',
    landscapePosterUrl: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=800&auto=format&fit=crop&q=80',
    posterUrl: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=800&auto=format&fit=crop&q=80',
    videoUrl: VIDEO_STREAMS.bigBuckBunny,
    trailerUrl: VIDEO_STREAMS.bigBuckBunny,
    director: 'Susanna Fogel',
    studio: 'Imagine Entertainment & AIPHLIX',
    audioFormats: ['5.1 Surround', 'Stereo'],
    videoFormats: ['4K UHD'],
    aspectRatio: '2.39:1',
    views: 2940000,
    likes: 230000,
    cast: [
      { name: 'Mila Kunis', character: 'Audrey Stockton', avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80' },
      { name: 'Kate McKinnon', character: 'Morgan Freeman', avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80' }
    ]
  },

  // 17. Shadow Operative: Rogue Code
  {
    id: 'aip-017',
    title: 'Shadow Operative: Rogue Code',
    type: 'movie',
    description: 'When a rogue AI infiltrates global satellite defenses, a disavowed field operative and a cyber-warfare specialist must neutralize the rogue network before orbital strikes begin.',
    logline: 'The deadliest weapon is the one you cannot see.',
    genre: ['Action & Adventure', 'Thriller & Crime'],
    tags: ['Cyber Warfare', 'High Octane', 'Explosive Action', 'Dolby Atmos'],
    releaseYear: 2024,
    contentRating: 'PG-13',
    duration: '2h 08m',
    matchPercentage: 98,
    ratingScore: 4.8,
    totalRatingsCount: 41200,
    backdropUrl: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1600&auto=format&fit=crop&q=80',
    landscapePosterUrl: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&auto=format&fit=crop&q=80',
    posterUrl: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&auto=format&fit=crop&q=80',
    videoUrl: VIDEO_STREAMS.tearsOfSteel,
    trailerUrl: VIDEO_STREAMS.tearsOfSteel,
    director: 'Chad Stahelski',
    studio: 'AIPHLIX Studios',
    audioFormats: ['Dolby Atmos', '5.1 Surround'],
    videoFormats: ['4K UHD', 'HDR10'],
    aspectRatio: '2.39:1',
    isTrending: true,
    views: 5210000,
    likes: 460000,
    cast: [
      { name: 'Michael B. Jordan', character: 'Marcus Vance', avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80' },
      { name: 'Ana de Armas', character: 'Elena Cruz', avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80' }
    ]
  },

  // 18. Apex Predator
  {
    id: 'aip-018',
    title: 'Apex Predator',
    type: 'movie',
    description: 'A deep-sea research crew exploring the Mariana Trench disturbs a prehistoric leviathan that hunts using bioluminescent sonar pulses in pitch darkness.',
    logline: 'At 36,000 feet below, fear has no sound.',
    genre: ['Action & Adventure', 'Sci-Fi & Space', 'Horror & Mystery'],
    tags: ['Creature Feature', 'Deep Ocean', 'Suspenseful', '4K UHD'],
    releaseYear: 2024,
    contentRating: 'R',
    duration: '1h 52m',
    matchPercentage: 96,
    ratingScore: 4.7,
    totalRatingsCount: 33800,
    backdropUrl: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1600&auto=format&fit=crop&q=80',
    landscapePosterUrl: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&auto=format&fit=crop&q=80',
    posterUrl: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&auto=format&fit=crop&q=80',
    videoUrl: VIDEO_STREAMS.sintel,
    trailerUrl: VIDEO_STREAMS.sintel,
    director: 'Guillermo del Toro',
    studio: 'Legendary Pictures & AIPHLIX',
    audioFormats: ['Dolby Atmos', '5.1 Surround'],
    videoFormats: ['4K UHD', 'Dolby Vision'],
    aspectRatio: '2.39:1',
    isTrending: true,
    views: 4890000,
    likes: 410000,
    cast: [
      { name: 'Jason Statham', character: 'Jonas Taylor', avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80' },
      { name: 'Li Bingbing', character: 'Suyin', avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80' }
    ]
  },

  // 19. The Manhattan Heist
  {
    id: 'aip-019',
    title: 'The Manhattan Heist',
    type: 'movie',
    description: 'An elite crew of master illusionists and ex-Federal Reserve vault engineers pull off a simultaneous triple-bank robbery across Wall Street in broad daylight.',
    logline: 'The perfect crime is one the victims help you execute.',
    genre: ['Thriller & Crime', 'Action & Adventure'],
    tags: ['Heist', 'Wall Street', 'Cunning', 'Twist Ending'],
    releaseYear: 2024,
    contentRating: 'PG-13',
    duration: '2h 14m',
    matchPercentage: 97,
    ratingScore: 4.8,
    totalRatingsCount: 47900,
    backdropUrl: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=1600&auto=format&fit=crop&q=80',
    landscapePosterUrl: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=800&auto=format&fit=crop&q=80',
    posterUrl: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=800&auto=format&fit=crop&q=80',
    videoUrl: VIDEO_STREAMS.forBiggerBlazes,
    trailerUrl: VIDEO_STREAMS.forBiggerBlazes,
    director: 'Christopher Nolan',
    studio: 'Syncopy & AIPHLIX',
    audioFormats: ['Dolby Atmos', '5.1 Surround'],
    videoFormats: ['4K UHD', 'HDR10'],
    aspectRatio: '2.39:1',
    isTrending: true,
    views: 5740000,
    likes: 512000,
    cast: [
      { name: 'Cillian Murphy', character: 'Julian Croft', avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&auto=format&fit=crop&q=80' },
      { name: 'Florence Pugh', character: 'Sloan Rhodes', avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80' }
    ]
  },

  // 20. Midnight in Kyoto
  {
    id: 'aip-020',
    title: 'Midnight in Kyoto',
    type: 'movie',
    description: 'A travel photojournalist and a classical koto musician cross paths under rainy neon-lit bamboo groves in Kyoto, beginning an unforgettable romantic connection.',
    logline: 'Some souls were meant to meet at the edge of night.',
    genre: ['Romance', 'Drama'],
    tags: ['Atmospheric', 'Visual Poetry', 'Emotional', 'Soundtrack'],
    releaseYear: 2023,
    contentRating: 'PG',
    duration: '1h 48m',
    matchPercentage: 95,
    ratingScore: 4.7,
    totalRatingsCount: 28400,
    backdropUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1600&auto=format&fit=crop&q=80',
    landscapePosterUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&auto=format&fit=crop&q=80',
    posterUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&auto=format&fit=crop&q=80',
    videoUrl: VIDEO_STREAMS.sintel,
    trailerUrl: VIDEO_STREAMS.sintel,
    director: 'Sofia Coppola',
    studio: 'A24 & AIPHLIX',
    audioFormats: ['5.1 Surround', 'Stereo'],
    videoFormats: ['4K UHD', 'Dolby Vision'],
    aspectRatio: '16:9',
    views: 3180000,
    likes: 290000,
    cast: [
      { name: 'Kento Yamazaki', character: 'Ren', avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80' },
      { name: 'Emma Stone', character: 'Clara', avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80' }
    ]
  },

  // 21. Quantum Paradox
  {
    id: 'aip-021',
    title: 'Quantum Paradox',
    type: 'movie',
    description: 'Theoretical physicists operating the world’s most powerful particle collider accidentally fracture local space-time, experiencing multiple divergent futures simultaneously.',
    logline: 'Every choice creates a universe. Every universe demands a sacrifice.',
    genre: ['Sci-Fi & Space', 'Thriller & Crime'],
    tags: ['Mind-Bending', 'Parallel Worlds', 'Sci-Fi Epic', '4K UHD'],
    releaseYear: 2024,
    contentRating: 'PG-13',
    duration: '2h 18m',
    matchPercentage: 99,
    ratingScore: 4.9,
    totalRatingsCount: 56700,
    backdropUrl: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1600&auto=format&fit=crop&q=80',
    landscapePosterUrl: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800&auto=format&fit=crop&q=80',
    posterUrl: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800&auto=format&fit=crop&q=80',
    videoUrl: VIDEO_STREAMS.tearsOfSteel,
    trailerUrl: VIDEO_STREAMS.tearsOfSteel,
    director: 'Denis Villeneuve',
    studio: 'Warner Bros. & AIPHLIX',
    audioFormats: ['Dolby Atmos', '5.1 Surround'],
    videoFormats: ['4K UHD', 'Dolby Vision', 'IMAX Enhanced'],
    aspectRatio: '2.39:1',
    isTrending: true,
    views: 6890000,
    likes: 620000,
    cast: [
      { name: 'Oscar Isaac', character: 'Dr. Aaron Vance', avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&auto=format&fit=crop&q=80' },
      { name: 'Jessica Chastain', character: 'Dr. Rebecca Shaw', avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80' }
    ]
  },

  // 22. The Laugh Track
  {
    id: 'aip-022',
    title: 'The Laugh Track',
    type: 'movie',
    description: 'A washed-up 90s sitcom star is unexpectedly hired as the lead actor in an eccentric indie film shot entirely on an uninhabited tropical island.',
    logline: 'He came for the comeback. He stayed for survival.',
    genre: ['Comedy'],
    tags: ['Hilarious', 'Satire', 'Witty', 'Feel Good'],
    releaseYear: 2024,
    contentRating: 'PG-13',
    duration: '1h 42m',
    matchPercentage: 92,
    ratingScore: 4.5,
    totalRatingsCount: 18900,
    backdropUrl: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1600&auto=format&fit=crop&q=80',
    landscapePosterUrl: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&auto=format&fit=crop&q=80',
    posterUrl: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&auto=format&fit=crop&q=80',
    videoUrl: VIDEO_STREAMS.bigBuckBunny,
    trailerUrl: VIDEO_STREAMS.bigBuckBunny,
    director: 'Taika Waititi',
    studio: 'Searchlight Pictures & AIPHLIX',
    audioFormats: ['5.1 Surround', 'Stereo'],
    videoFormats: ['4K UHD'],
    aspectRatio: '16:9',
    views: 2410000,
    likes: 210000,
    cast: [
      { name: 'Steve Carell', character: 'Buddy Vance', avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80' },
      { name: 'Maya Rudolph', character: 'Donna', avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80' }
    ]
  },

  // 23. Chrono Trigger: Echoes of Time
  {
    id: 'aip-023',
    title: 'Chrono Trigger: Echoes of Time',
    type: 'movie',
    description: 'When an archaeologist in Cairo unearths an ancient Mesopotamian chronometer, it triggers a temporal anomaly that transports a tactical rescue unit into ancient Babylon.',
    logline: 'History isn’t written in stone. It is fought for.',
    genre: ['Sci-Fi & Space', 'Action & Adventure'],
    tags: ['Time Travel', 'Ancient History', 'Epic Battles'],
    releaseYear: 2024,
    contentRating: 'PG-13',
    duration: '2h 10m',
    matchPercentage: 94,
    ratingScore: 4.6,
    totalRatingsCount: 31000,
    backdropUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1600&auto=format&fit=crop&q=80',
    landscapePosterUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=800&auto=format&fit=crop&q=80',
    posterUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=800&auto=format&fit=crop&q=80',
    videoUrl: VIDEO_STREAMS.tearsOfSteel,
    trailerUrl: VIDEO_STREAMS.tearsOfSteel,
    director: 'Roland Emmerich',
    studio: 'Centropolis & AIPHLIX',
    audioFormats: ['Dolby Atmos', '5.1 Surround'],
    videoFormats: ['4K UHD', 'HDR10'],
    aspectRatio: '2.39:1',
    views: 3820000,
    likes: 315000,
    cast: [
      { name: 'Pedro Pascal', character: 'Captain Ramos', avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&auto=format&fit=crop&q=80' },
      { name: 'Rami Malek', character: 'Dr. Al-Mansoor', avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80' }
    ]
  },

  // 24. The Grand Illusionist
  {
    id: 'aip-024',
    title: 'The Grand Illusionist',
    type: 'movie',
    description: 'In 1890s Vienna, a stage magician captivates high society with seemingly supernatural feats while secretly plotting to rescue the crown princess from a corrupt duke.',
    logline: 'Nothing is what it appears. Everything is an illusion.',
    genre: ['Thriller & Crime', 'Drama'],
    tags: ['Victorian Mystery', 'Intrigue', 'Lavish Costumes'],
    releaseYear: 2023,
    contentRating: 'PG-13',
    duration: '1h 50m',
    matchPercentage: 95,
    ratingScore: 4.7,
    totalRatingsCount: 27500,
    backdropUrl: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1600&auto=format&fit=crop&q=80',
    landscapePosterUrl: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800&auto=format&fit=crop&q=80',
    posterUrl: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800&auto=format&fit=crop&q=80',
    videoUrl: VIDEO_STREAMS.sintel,
    trailerUrl: VIDEO_STREAMS.sintel,
    director: 'Neil Burger',
    studio: 'Yari Film Group & AIPHLIX',
    audioFormats: ['5.1 Surround', 'Stereo'],
    videoFormats: ['4K UHD', 'Dolby Vision'],
    aspectRatio: '2.39:1',
    views: 3450000,
    likes: 298000,
    cast: [
      { name: 'Edward Norton', character: 'Eisenheim', avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80' },
      { name: 'Jessica Biel', character: 'Duchess Sophie', avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80' }
    ]
  },

  // 25. Wildfire: Frontier
  {
    id: 'aip-025',
    title: 'Wildfire: Frontier',
    type: 'movie',
    description: 'An elite team of smokejumpers combats an unprecedented blaze threatening a historic mountain town in the Pacific Northwest.',
    logline: 'When the forest burns, courage is forged in the ashes.',
    genre: ['Action & Adventure', 'Drama'],
    tags: ['Heroic', 'Gripping', 'Real-Life Inspiration', '4K UHD'],
    releaseYear: 2024,
    contentRating: 'PG-13',
    duration: '2h 04m',
    matchPercentage: 93,
    ratingScore: 4.6,
    totalRatingsCount: 24900,
    backdropUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600&auto=format&fit=crop&q=80',
    landscapePosterUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&auto=format&fit=crop&q=80',
    posterUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&auto=format&fit=crop&q=80',
    videoUrl: VIDEO_STREAMS.forBiggerBlazes,
    trailerUrl: VIDEO_STREAMS.forBiggerBlazes,
    director: 'Joseph Kosinski',
    studio: 'Black Label Media & AIPHLIX',
    audioFormats: ['Dolby Atmos', '5.1 Surround'],
    videoFormats: ['4K UHD', 'HDR10'],
    aspectRatio: '2.39:1',
    views: 2980000,
    likes: 254000,
    cast: [
      { name: 'Josh Brolin', character: 'Chief Marsh', avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80' },
      { name: 'Miles Teller', character: 'Brendan', avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&auto=format&fit=crop&q=80' }
    ]
  },

  // 26. Deep Ocean 4K
  {
    id: 'aip-026',
    title: 'Deep Ocean 4K',
    type: 'movie',
    description: 'Explore the uncharted abyss of the world’s deepest oceans, filmed with custom high-pressure 4K camera rigs capturing life in perpetual darkness.',
    logline: 'Another planet exists right here on Earth.',
    genre: ['Documentary'],
    tags: ['Nature', 'Oceanic', 'Breathtaking 4K', 'Relaxing'],
    releaseYear: 2024,
    contentRating: 'G',
    duration: '1h 36m',
    matchPercentage: 99,
    ratingScore: 4.9,
    totalRatingsCount: 45000,
    backdropUrl: 'https://images.unsplash.com/photo-1682687220063-4742bd7fd538?w=1600&auto=format&fit=crop&q=80',
    landscapePosterUrl: 'https://images.unsplash.com/photo-1682687220063-4742bd7fd538?w=800&auto=format&fit=crop&q=80',
    posterUrl: 'https://images.unsplash.com/photo-1682687220063-4742bd7fd538?w=800&auto=format&fit=crop&q=80',
    videoUrl: VIDEO_STREAMS.forBiggerBlazes,
    trailerUrl: VIDEO_STREAMS.forBiggerBlazes,
    director: 'James Cameron',
    studio: 'National Geographic & AIPHLIX',
    audioFormats: ['Dolby Atmos', '5.1 Surround'],
    videoFormats: ['4K UHD', 'Dolby Vision'],
    aspectRatio: '16:9',
    views: 4890000,
    likes: 470000,
    cast: [
      { name: 'Sigourney Weaver', character: 'Narrator', avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80' }
    ]
  },

  // SERIES:
  // 27. The Silicon Underworld
  {
    id: 'aip-027',
    title: 'The Silicon Underworld',
    type: 'series',
    description: 'Inside a stealth surveillance startup in Palo Alto, a brilliant cryptographer discovers their algorithms are being used to orchestrate international geopolitical coups.',
    logline: 'Silicon Valley built the future. Now they own the past.',
    genre: ['Thriller & Crime', 'Drama', 'Sci-Fi & Space'],
    tags: ['Tech Noir', 'Cyber Conspiracy', 'High Stakes'],
    releaseYear: 2024,
    contentRating: 'TV-MA',
    matchPercentage: 98,
    ratingScore: 4.9,
    totalRatingsCount: 48200,
    backdropUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1600&auto=format&fit=crop&q=80',
    landscapePosterUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=80',
    posterUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=80',
    videoUrl: VIDEO_STREAMS.sintel,
    trailerUrl: VIDEO_STREAMS.sintel,
    director: 'Sam Esmail',
    studio: 'Anonymous Content & AIPHLIX',
    audioFormats: ['Dolby Atmos', '5.1 Surround'],
    videoFormats: ['4K UHD', 'Dolby Vision'],
    aspectRatio: '16:9',
    isTrending: true,
    views: 5980000,
    likes: 540000,
    cast: [
      { name: 'Rami Malek', character: 'Elliot', avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80' },
      { name: 'Christian Slater', character: 'Mr. Robot', avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80' }
    ]
  },

  // 28. Chronicles of Olympus
  {
    id: 'aip-028',
    title: 'Chronicles of Olympus',
    type: 'series',
    description: 'In a modern world where Greek gods walk among mortals disguised as billionaires and heads of state, an immortal demigod rises to prevent a divine civil war.',
    logline: 'Gods never die. They just adapt.',
    genre: ['Action & Adventure', 'Drama'],
    tags: ['Mythology', 'Urban Fantasy', 'Epic Battles', '4K UHD'],
    releaseYear: 2024,
    contentRating: 'TV-14',
    matchPercentage: 97,
    ratingScore: 4.8,
    totalRatingsCount: 42100,
    backdropUrl: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=1600&auto=format&fit=crop&q=80',
    landscapePosterUrl: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=800&auto=format&fit=crop&q=80',
    posterUrl: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=800&auto=format&fit=crop&q=80',
    videoUrl: VIDEO_STREAMS.tearsOfSteel,
    trailerUrl: VIDEO_STREAMS.tearsOfSteel,
    director: 'Zack Snyder',
    studio: 'Cruel and Unusual Films & AIPHLIX',
    audioFormats: ['Dolby Atmos', '5.1 Surround'],
    videoFormats: ['4K UHD', 'HDR10'],
    aspectRatio: '16:9',
    isTrending: true,
    views: 6340000,
    likes: 578000,
    cast: [
      { name: 'Henry Cavill', character: 'Zeus', avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&auto=format&fit=crop&q=80' },
      { name: 'Gal Gadot', character: 'Athena', avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80' }
    ]
  },

  // 29. Neo Tokyo: 2099
  {
    id: 'aip-029',
    title: 'Neo Tokyo: 2099',
    type: 'series',
    description: 'Amid rain-drenched megatowers and holographic highways, a synthetic cyborg investigator hunts an outlaw hacker whose consciousness exists across the entire net.',
    logline: 'The ghost is in the machine. And the machine is hungry.',
    genre: ['Sci-Fi & Space', 'Action & Adventure', 'Thriller & Crime'],
    tags: ['Cyberpunk', 'Neon Aesthetics', 'Sensory Feast'],
    releaseYear: 2024,
    contentRating: 'TV-MA',
    matchPercentage: 99,
    ratingScore: 4.9,
    totalRatingsCount: 59000,
    backdropUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1600&auto=format&fit=crop&q=80',
    landscapePosterUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=800&auto=format&fit=crop&q=80',
    posterUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=800&auto=format&fit=crop&q=80',
    videoUrl: VIDEO_STREAMS.tearsOfSteel,
    trailerUrl: VIDEO_STREAMS.tearsOfSteel,
    director: 'Shinichiro Watanabe',
    studio: 'MAPPA & AIPHLIX Anime/Cinema',
    audioFormats: ['Dolby Atmos', '5.1 Surround'],
    videoFormats: ['4K UHD', 'Dolby Vision'],
    aspectRatio: '16:9',
    isTrending: true,
    views: 7120000,
    likes: 640000,
    cast: [
      { name: 'Hiroyuki Sanada', character: 'Commander Kenji', avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80' },
      { name: 'Rinko Kikuchi', character: 'Major Sato', avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80' }
    ]
  },

  // 30. Cold Case: Oslo
  {
    id: 'aip-030',
    title: 'Cold Case: Oslo',
    type: 'series',
    description: 'When melting glaciers reveal a preserved vintage vehicle containing cold-war diplomatic files, two Norwegian homicide detectives reopen a 40-year-old murder inquiry.',
    logline: 'The ice remembers what humanity tried to bury.',
    genre: ['Thriller & Crime', 'Drama'],
    tags: ['Nordic Noir', 'Chilling Mystery', 'Atmospheric'],
    releaseYear: 2024,
    contentRating: 'TV-MA',
    matchPercentage: 96,
    ratingScore: 4.8,
    totalRatingsCount: 31200,
    backdropUrl: 'https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?w=1600&auto=format&fit=crop&q=80',
    landscapePosterUrl: 'https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?w=800&auto=format&fit=crop&q=80',
    posterUrl: 'https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?w=800&auto=format&fit=crop&q=80',
    videoUrl: VIDEO_STREAMS.sintel,
    trailerUrl: VIDEO_STREAMS.sintel,
    director: 'Morten Tyldum',
    studio: 'Nordic Film & AIPHLIX',
    audioFormats: ['5.1 Surround', 'Stereo'],
    videoFormats: ['4K UHD', 'HDR10'],
    aspectRatio: '16:9',
    views: 3890000,
    likes: 340000,
    cast: [
      { name: 'Mads Mikkelsen', character: 'Inspector Holger', avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80' },
      { name: 'Alicia Vikander', character: 'Ingrid', avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80' }
    ]
  },

  // 31. Galactic Fleet Academy
  {
    id: 'aip-031',
    title: 'Galactic Fleet Academy',
    type: 'series',
    description: 'Cadets from newly annexed outer star systems compete for prestigious flight command slots at the Sol Planetary Defense Academy while navigating galactic politics.',
    logline: 'Top Gun meets the outer cosmos.',
    genre: ['Sci-Fi & Space', 'Action & Adventure'],
    tags: ['Space Combat', 'Fleet Academy', 'Thrilling'],
    releaseYear: 2024,
    contentRating: 'TV-14',
    matchPercentage: 95,
    ratingScore: 4.7,
    totalRatingsCount: 36700,
    backdropUrl: 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?w=1600&auto=format&fit=crop&q=80',
    landscapePosterUrl: 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?w=800&auto=format&fit=crop&q=80',
    posterUrl: 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?w=800&auto=format&fit=crop&q=80',
    videoUrl: VIDEO_STREAMS.tearsOfSteel,
    trailerUrl: VIDEO_STREAMS.tearsOfSteel,
    director: 'J.J. Abrams',
    studio: 'Bad Robot & AIPHLIX',
    audioFormats: ['Dolby Atmos', '5.1 Surround'],
    videoFormats: ['4K UHD', 'Dolby Vision'],
    aspectRatio: '16:9',
    views: 4560000,
    likes: 390000,
    cast: [
      { name: 'Timothée Chalamet', character: 'Cadet Paul', avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80' },
      { name: 'Zendaya', character: 'Cadet Chani', avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80' }
    ]
  },

  // 32. Silicon Valley After Dark
  {
    id: 'aip-032',
    title: 'Silicon Valley After Dark',
    type: 'series',
    description: 'Four eccentric roommates code by day and throw chaotic underground tech raves by night in an infamous incubator mansion in San Francisco.',
    logline: 'Disrupting industries by day. Disrupting sleep by night.',
    genre: ['Comedy', 'Drama'],
    tags: ['Laugh Out Loud', 'Tech Culture', 'Witty'],
    releaseYear: 2024,
    contentRating: 'TV-MA',
    matchPercentage: 94,
    ratingScore: 4.6,
    totalRatingsCount: 29500,
    backdropUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1600&auto=format&fit=crop&q=80',
    landscapePosterUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&auto=format&fit=crop&q=80',
    posterUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&auto=format&fit=crop&q=80',
    videoUrl: VIDEO_STREAMS.bigBuckBunny,
    trailerUrl: VIDEO_STREAMS.bigBuckBunny,
    director: 'Mike Judge',
    studio: '3 Arts Entertainment & AIPHLIX',
    audioFormats: ['5.1 Surround', 'Stereo'],
    videoFormats: ['4K UHD'],
    aspectRatio: '16:9',
    views: 3410000,
    likes: 298000,
    cast: [
      { name: 'Kumail Nanjiani', character: 'Dinesh', avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&auto=format&fit=crop&q=80' },
      { name: 'Martin Starr', character: 'Gilfoyle', avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80' }
    ]
  },

  // 33. The Kyoto Detective
  {
    id: 'aip-033',
    title: 'The Kyoto Detective',
    type: 'series',
    description: 'A retired police chief and an American expatriate private investigator solve bizarre high-profile cases among Kyoto’s ancient temples and neon alleyways.',
    logline: 'Tradition hides the deepest secrets.',
    genre: ['Thriller & Crime', 'Horror & Mystery'],
    tags: ['Intrigue', 'Atmospheric', 'Cultural Noir'],
    releaseYear: 2024,
    contentRating: 'TV-14',
    matchPercentage: 96,
    ratingScore: 4.8,
    totalRatingsCount: 38200,
    backdropUrl: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=1600&auto=format&fit=crop&q=80',
    landscapePosterUrl: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=800&auto=format&fit=crop&q=80',
    posterUrl: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=800&auto=format&fit=crop&q=80',
    videoUrl: VIDEO_STREAMS.sintel,
    trailerUrl: VIDEO_STREAMS.sintel,
    director: 'Hirokazu Kore-eda',
    studio: 'Toho Studios & AIPHLIX',
    audioFormats: ['5.1 Surround', 'Stereo'],
    videoFormats: ['4K UHD', 'Dolby Vision'],
    aspectRatio: '16:9',
    views: 4120000,
    likes: 375000,
    cast: [
      { name: 'Ken Watanabe', character: 'Inspector Sato', avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80' },
      { name: 'Ansel Elgort', character: 'Jake', avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&auto=format&fit=crop&q=80' }
    ]
  }
];

export const MOCK_PRICING_PLANS = [
  {
    id: 'plan_basic',
    name: 'Basic with Ads',
    priceMonthly: 6.99,
    priceYearly: 69.99,
    description: 'Great entertainment value with minimal commercial interruptions in crisp High Definition.',
    resolution: '1080p Full HD',
    simultaneousStreams: 2,
    downloadsAllowed: false,
    audioQuality: 'Stereo Sound',
    features: [
      'Full catalog of AIPHLIX movies and TV series',
      'Watch on phone, tablet, laptop, and smart TV',
      'Up to 2 devices streaming simultaneously',
      'HD 1080p resolution',
      'Cancel online anytime with no fees'
    ],
    isPopular: false,
    badge: 'Best Value'
  },
  {
    id: 'plan_standard',
    name: 'Standard Ad-Free',
    priceMonthly: 13.99,
    priceYearly: 139.99,
    description: 'Ad-free unlimited cinema with offline downloads for watching on the go.',
    resolution: '1080p Full HD',
    simultaneousStreams: 2,
    downloadsAllowed: true,
    audioQuality: '5.1 Surround Sound',
    features: [
      'Unlimited ad-free movies, series, and documentaries',
      'Full HD 1080p playback across all displays',
      'Download up to 100 titles to watch offline',
      '2 simultaneous streaming screens',
      'Spatial 5.1 surround sound audio'
    ],
    isPopular: true,
    badge: 'Most Popular'
  },
  {
    id: 'plan_premium',
    name: 'Premium 4K HDR',
    priceMonthly: 19.99,
    priceYearly: 199.99,
    description: 'The ultimate cinematic experience with 4K Ultra HD, Dolby Vision, and immersive Dolby Atmos spatial audio.',
    resolution: '4K Ultra HD + HDR10 / Dolby Vision',
    simultaneousStreams: 4,
    downloadsAllowed: true,
    audioQuality: 'Dolby Atmos Spatial Audio',
    features: [
      'Stunning 4K Ultra HD & Dolby Vision picture quality',
      'Immersive Dolby Atmos spatial audio soundscape',
      'Watch on 4 supported devices simultaneously',
      'Download on up to 6 supported devices',
      'Unlimited ad-free movies, TV series, and live specials'
    ],
    isPopular: false,
    badge: 'Ultimate Cinema'
  }
];

// Stage performance schedule, transcribed from the program poster
// (public/performance-programs.pdf). Keep the two in sync.

export const PROGRAM_PDF = "/performance-programs.pdf";

export interface ProgramItem {
  no: number;
  title: string;
  performer: string;
}

/** A change of MCs partway through a block, starting at item `startsAt`. */
export interface McShift {
  time: string;
  mcs: string[];
  startsAt: number;
}

export interface ProgramBlock {
  time: string;
  title: string;
  subtitle?: string;
  /** MCs for the whole block. Blocks whose MCs change use `mcShifts`. */
  mcs?: string[];
  mcShifts?: McShift[];
  items: ProgramItem[];
}

export interface ProgramPart {
  name: string;
  time: string;
  blocks: ProgramBlock[];
}

const FASCA = "Formosa Association of Student Cultural Ambassadors Raleigh Chapter";

export const PROGRAM: ProgramPart[] = [
  {
    name: "Part 1",
    time: "11:00 AM – 3:00 PM",
    blocks: [
      {
        time: "11:00 – 11:25 AM",
        title: "Opening Ceremony",
        mcs: ["Moxuan Zhu"],
        items: [
          { no: 1, title: "Dragon Dance", performer: "Triangle Area Chinese Learning School Dragon Dance Club" },
          { no: 2, title: "Opening remarks & Guest speeches", performer: "Taste of Asia Organizing Committee" },
          { no: 3, title: "U.S. National Anthem", performer: "Enya Jia" },
          { no: 4, title: "Lion Dance", performer: "Triangle Area Chinese American Society (TACAS) Lion Dance Youth Team" },
        ],
      },
      {
        time: "11:30 AM – 1:00 PM",
        title: "Cultural Performances",
        mcShifts: [
          { time: "11:30 – 12:15", mcs: ["Siddu Kamma", "Charlotte Wang"], startsAt: 1 },
          { time: "12:15 – 12:58", mcs: ["Madison Mikel", "Ariel Liu"], startsAt: 8 },
        ],
        items: [
          { no: 1, title: "The Jatheeswaram", performer: "Kalasrushti School of Performing Arts" },
          { no: 2, title: "Mirukumunari", performer: "Fayetteville Okinawa Kenjinkai - Kafuu Daiko" },
          { no: 3, title: "Angel", performer: "Enya Jia" },
          { no: 4, title: "The story of a play", performer: "Golden Years Dance Troupe" },
          { no: 5, title: "Kavuthuvam", performer: "Natyarpana School of Music and Dance" },
          { no: 6, title: "Dance and Sing in Lagang", performer: "Greensboro Dance Fan" },
          { no: 7, title: "“Ode to the Coral”", performer: "NC Sunset Red Vocal and Dance Ensembles" },
          { no: 8, title: "Thiru Thiru Jawarala", performer: "Kalasrishti school of dance" },
          { no: 9, title: "Grace In Bloom", performer: "Sunny Performing Arts group" },
          { no: 10, title: "A Beautiful Jasmine Flower", performer: "Aurora Arts Troupe" },
          { no: 11, title: "The Yellow River Flows Past My Home", performer: "NC Wen Hua Chinese School Dance Team" },
          { no: 12, title: "Bharathanatyam", performer: "Kalasrishti School of Performing Arts" },
          { no: 13, title: "Yangge: A Festive opening", performer: "NC Cary Yangko Troupe" },
        ],
      },
      {
        time: "1:00 – 1:30 PM",
        title: "Parade of Culture",
        subtitle: "One Stage • Many Cultures",
        mcs: ["Siddu Kamma", "Vita Fu", "Madison Mikel"],
        items: [],
      },
      {
        time: "1:35 – 3:00 PM",
        title: "Cultural Performances",
        mcShifts: [
          { time: "1:35 – 2:10", mcs: ["Alex Wang", "JoJo Fu"], startsAt: 14 },
          { time: "2:10 – 2:58", mcs: ["Vita Fu", "Nick Fan"], startsAt: 20 },
        ],
        items: [
          { no: 14, title: "Folk Songs of China & Fishing Boats Singing at Dusk & Galloping Horses", performer: "Lisa Zou’s Music Studio" },
          { no: 15, title: "Vietnam Beauty and Grace", performer: "Hồn Việt Spirit of Vietnam" },
          { no: 16, title: "Children’s chorus", performer: "L’Academy" },
          { no: 17, title: "March of the Elephant King", performer: "Triangle Chinese Dance club" },
          { no: 18, title: "Diabolo Show", performer: "Raleigh Chinese Language School Diabolo Team" },
          { no: 19, title: "Moonlit Courtyard", performer: "Formosa Children’s Dance Group" },
          { no: 20, title: "Awaiting", performer: "NC Cary Yangko Troupe" },
          { no: 21, title: "Wishing", performer: "Jornal of Yinyun" },
          { no: 22, title: "Grandma’s Penghu Bay", performer: "Blue Ridge Melodia Art Ensemble" },
          { no: 23, title: "Hadyn Concertion in G Major", performer: "Jacqueline Li (RISE)" },
          { no: 24, title: "Techno 3rd Princes & Drum show", performer: FASCA },
          { no: 25, title: "Mist and Rain: A Journey of Grace — Tai Chi Dance", performer: "Ping | Peaceful Tai Chi & Dance" },
          { no: 26, title: "Auspicious Lion Bring Good Fortune - Lion Dance", performer: FASCA },
        ],
      },
    ],
  },
  {
    name: "Part 2",
    time: "3:00 PM – 5:30 PM",
    blocks: [
      {
        time: "3:00 – 3:15 PM",
        title: "2026 NC Top 10 Asian Restaurants & Signature Dishes Awards",
        mcs: ["Alex Wang", "Ariel Liu"],
        items: [],
      },
      {
        time: "3:15 – 4:30 PM",
        title: "Cultural Performances",
        mcShifts: [
          { time: "3:15 – 3:55", mcs: ["Charlotte Wang", "Nick Fan"], startsAt: 27 },
          { time: "3:55 – 4:30", mcs: ["Madison Mikel", "Siddu Kamma"], startsAt: 33 },
        ],
        items: [
          { no: 27, title: "The auspicious dragon brings blessings.", performer: FASCA },
          { no: 28, title: "Ganesha Pancharatnam", performer: "Sri Venkatesa Kuchipudi Academy - Ganesha Pancharatnam" },
          { no: 29, title: "Flowers", performer: "Ruby Slippers Chinese Dance Club" },
          { no: 30, title: "Ganesh and Kartikeya Kauthuvam", performer: "Leela School of Dance" },
          { no: 31, title: "In The Moment", performer: "Lenovo Legend Dance Group" },
          { no: 32, title: "Boogie Woogie", performer: "Mo Dollaz" },
          { no: 33, title: "The Divine Dance of Shiva", performer: "Taal Nrity Academy of dance & Music" },
          { no: 34, title: "A Celebration Across the Land", performer: "Ping | Peaceful Tai Chi" },
          { no: 35, title: "Mamavathu Sri Saraswathi", performer: "Sri Venkatesa Kuchipudi Academy" },
          { no: 36, title: "Brush and Ink", performer: "Wen Hua Chinese School" },
          { no: 37, title: "Bhangra and Medley of Desi Dance Music", performer: "Amol & Keshwan" },
          { no: 38, title: "Kimono Fashion Show", performer: "NC Kitsuke Club" },
          { no: 39, title: "Hindi classical songs", performer: "Aishveera Dhanotiya" },
        ],
      },
      {
        time: "4:30 – 5:30 PM",
        title: "Grand Finale Performances",
        mcs: ["Ariel Liu", "Alex Wang"],
        items: [
          { no: 40, title: "Heartbeat of Taiwan", performer: FASCA },
          { no: 41, title: "Dhanasri Thillana", performer: "Sri Venkatesa Kuchipudi Academy - Dhanasri Thillana" },
          { no: 42, title: "Aikido - Traditional Martial Art for Modern Times", performer: "Raleigh Aikikai" },
          { no: 43, title: "Pushpanjali-Saraswati Raga", performer: "Sri Nrityaranjani Fine Arts Academy, NC" },
          { no: 44, title: "Desh Tillana", performer: "Laasya School of Dance" },
        ],
      },
    ],
  },
];

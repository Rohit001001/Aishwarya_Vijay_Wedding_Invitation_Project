export interface WeddingEvent {
  id: string;
  title: string;
  subtitle: string;
  kannadaTitle?: string;
  date: string;
  day: string;
  time: string;
  muhuratNote?: string;
  venue: string;
  address: string;
  dressCode: string;
  dressCodeColor: string;
  description: string;
  mapUrl: string;
  iconName: 'Sparkles' | 'Flower2' | 'Heart' | 'Music' | 'Flame' | 'Crown';
  badge: string;
  isMainMuhurat?: boolean;
}

export interface Wish {
  id: string;
  name: string;
  relation: string;
  city?: string;
  message: string;
  date: string;
  likes: number;
}

export const weddingData = {
  // Couple
  bride: {
    title: "Chi. Kum. Sou.",
    name: "Aishwarya",
    fullName: "Aishwarya Jadhav",
    qualification: "M.Com.",
    relation: "Daughter of",
    parents: "Smt. Jyoti & Late Shri Dayanand Jadhav",
    city: "Dharwad, Karnataka",
    bio: "Accomplished with a Master of Commerce degree, known for her gentle demeanor, devotion to family traditions, and warm radiant smile.",
    image: "/assets/bride.jpg",
  },
  groom: {
    title: "Chi.",
    name: "Vijay Kumar A. G.",
    fullName: "Vijay Kumar Amberkar",
    qualification: "3D Animation Specialist",
    relation: "Son of",
    parents: "Smt. Pushpa & Shri Gurunathrao Amberkar",
    city: "Davangere, Karnataka",
    bio: "A talented 3D Animation professional with creative passion and rooted values, beloved eldest son of the Amberkar family.",
    image: "/assets/groom.jpg",
  },

  // Invocations & Family
  invocations: {
    ganesha: "|| श्री गणेशाय नमः ||",
    kuladevatas: [
      "|| Shri Gajanana Prasanna ||",
      "|| Shri Tulajabhavani Prasanna ||",
      "|| Shri Venkateshwar Prasanna ||"
    ],
    shloka: "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥",
    shlokaTranslation: "O Lord Ganesha of the curved trunk and immense brilliance of a million suns, please make all our endeavors obstacle-free, always.",
    heroBlessing: "मंगलम् भगवान विष्णुः मंगलम् गरुड़ध्वजः ।\nमंगलम् पुण्डरीकाक्षः मंगलाय तनो हरिः ॥",
    heroTagline: "Two Souls, Seven Sacred Vows, Bound for Eternity",
    kannadaPanchanga: "ಸ್ವಸ್ತಿ ಶ್ರೀ ಶಾಲಿವಾಹನ ಶಕೆ ೧೯೪೮ ನೇ ಪರಾಭವನಾಮ ಸಂವತ್ಸರ, ಮಾರ್ಗಶಿರ ಮಾಸ, ಶುಕ್ಲ ಪಕ್ಷ, ಚತುರ್ಥಿ ತಿಥಿ ಭಾನುವಾರ",
    panchangaEnglish: "Shalivahana Shaka 1948, Parabhanama Samvatsara, Margashira Masa, Shukla Paksha, Chaturthi Tithi, Sunday",
  },

  inviters: {
    primary: "Smt. Mangala & Shri Rajendra Jadhav",
    primaryLocation: "Dharwad",
    solicitation: "Solicit your gracious presence with family & friends on the auspicious occasion of the Marriage Ceremony of my brother's daughter.",
    motherContact: "Smt. Jyoti Dayanand Jadhav",
    homeAddress: "Banashankari Nilaya, Near Joshi Mangal Karyalaya, 2nd Bus Stop, Madihal Main Road, Dharwad",
    phones: ["+91 8050511516", "+91 9740419802"],
    whatsapp: "918050511516",
  },

  eldersBlessings: [
    {
      names: "Late Smt. Ushadevi & Late Shri Vasantrao Jadhav",
      location: "Dharwad",
      relation: "Grandparents (Bride's Paternal Side)"
    },
    {
      names: "Late Smt. Shantabai & Late Shri Devendrappa Gitte",
      location: "Savanur",
      relation: "Grandparents (Bride's Maternal Side)"
    }
  ],

  complimentsFrom: [
    "Smt. Divya & Shri Omkar Jadhav",
    "Smt. Suma & Shri Rajesh Gitte",
    "Smt. Gayatri & Shri Prabhakar Gitte",
    "Smt. Leelabai & Shri Bhimrao Gitte",
    "Smt. Shailaja & Shri Umesh Damodar",
    "Smt. Kanchan Ravindranath Achalkar",
    "Jadhav & Amberkar Family, Relatives & Friends"
  ],

  // Main Wedding Muhurat & Countdown Target (IST: UTC+5:30)
  // Sunday, 13 December 2026, 07:30:00 IST
  mainMuhurat: {
    isoDate: "2026-12-13T07:30:00+05:30",
    displayDate: "Sunday, 13th December 2026",
    muhuratTime: "7:30 AM to 8:15 AM (Dhanu Lagna)",
    venueName: "Trishul Kalabhavan",
    venueAddress: "Opp. Trishul Theatre, P.B. Road, Davangere, Karnataka 577002",
    calendarTitle: "Wedding of Aishwarya & Vijay Kumar",
    calendarDescription: "Auspicious wedding ceremony of Aishwarya & Vijay Kumar at Trishul Kalabhavan, Davangere. Muhurat: 7:30 AM - 8:15 AM.",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Trishul+Kalabhavan+PB+Road+Davangere",
  },

  // Events Itinerary
  events: [
    {
      id: "haldi",
      title: "Mangal Snanam & Haldi Ceremony",
      kannadaTitle: "ಅರಿಶಿಣ ಶಾಸ್ತ್ರ (ಹಳದಿ)",
      subtitle: "Auspicious Turmeric & Pithi Rituals",
      date: "Friday, 11th December 2026",
      day: "Friday",
      time: "09:30 AM onwards",
      venue: "Banashankari Nilaya",
      address: "Madihal Main Road, Dharwad",
      dressCode: "Haldi Yellow & Marigold Ochre Attire",
      dressCodeColor: "from-amber-400 to-yellow-500",
      description: "Infusing sacred turmeric pastes, marigold blossoms, holy chants, and heartfelt blessings for the glowing bride and handsome groom.",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Madihal+Main+Road+Dharwad",
      iconName: "Flame",
      badge: "Traditional Joy",
    },
    {
      id: "mehendi-sangeet",
      title: "Mehndi & Sangeet Utsav",
      kannadaTitle: "ಮೆಹಂದಿ ಮತ್ತು ಸಂಗೀತ ಸಂಜೆ",
      subtitle: "Intricate Henna, Melodies & Folk Dances",
      date: "Saturday, 12th December 2026",
      day: "Saturday",
      time: "11:00 AM onwards",
      venue: "Trishul Kalabhavan (Mini Hall)",
      address: "Opp. Trishul Theatre, P.B. Road, Davangere",
      dressCode: "Vibrant Greens, Festive Kurtas & Anarkalis",
      dressCodeColor: "from-emerald-500 to-teal-600",
      description: "A joyful celebration of henna stained hands, folk sangeet performances, dhol beats, laughter, and family celebrations.",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Trishul+Kalabhavan+PB+Road+Davangere",
      iconName: "Music",
      badge: "Celebration",
    },
    {
      id: "reception",
      title: "Grand Wedding Reception",
      kannadaTitle: "ವಿವಾಹ ಸತ್ಕಾರ ಸಮಾರಂಭ",
      subtitle: "An Evening of Royal Welcome & Feasting",
      date: "Saturday, 12th December 2026",
      day: "Saturday",
      time: "07:00 PM onwards",
      venue: "Trishul Kalabhavan",
      address: "Opp. Trishul Theatre, P.B. Road, Davangere",
      dressCode: "Royal Ethnic / Indo-Western Formal",
      dressCodeColor: "from-purple-600 to-maroon-700",
      description: "Join us for an evening of joyous greetings, stage felicitations, royal banquet dinner, and memories to cherish forever.",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Trishul+Kalabhavan+PB+Road+Davangere",
      iconName: "Crown",
      badge: "Gala Evening",
    },
    {
      id: "marriage",
      title: "Vivah Sanskar & Maangalyadharana",
      kannadaTitle: "ಮಾಂಗಲ್ಯಧಾರಣ ಹಾಗೂ ಸಪ್ತಪದಿ ವಿವಾಹ ಸಂಸ್ಕಾರ",
      subtitle: "The Sacred Muhurat & Seven Vows around Agni",
      date: "Sunday, 13th December 2026",
      day: "Sunday",
      time: "07:30 AM to 08:15 AM (Dhanu Lagna)",
      muhuratNote: "Shubha Dhanu Lagna Muhurat (7:30 AM – 8:15 AM)",
      venue: "Trishul Kalabhavan",
      address: "Opp. Trishul Theatre, P.B. Road, Davangere",
      dressCode: "Traditional South Indian Silks / Kanjeevarams & Dhotis",
      dressCodeColor: "from-red-600 to-amber-600",
      description: "The divine solemnization with Kanyadaanam, Maangalyadharana, Akshataropana, and Saptapadi around the sacred sacrificial fire.",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Trishul+Kalabhavan+PB+Road+Davangere",
      iconName: "Heart",
      badge: "Auspicious Muhurat",
      isMainMuhurat: true,
    },
  ] as WeddingEvent[],

  hashtags: [
    "#AishwaryaWedsVijay",
    "#VijayGotAishwarya",
    "#JadhavAmberkarVivah",
    "#AishKiVijay2026",
  ],

  thingsToKnow: [
    {
      title: "Attire Guidelines",
      icon: "Sparkles",
      description: "Traditional Indian attire is warmly encouraged! Bright yellow/orange for Haldi, festive colors for Sangeet, elegant evening wear for Reception, and silk sarees / dhotis / kurtas for the sacred Vivah Sanskar.",
    },
    {
      title: "Davangere Food & Culinary Heritage",
      icon: "Coffee",
      description: "Enjoy traditional North Karnataka royal wedding feast along with Davangere's world-famous Benne Dosa (butter dosa), freshly churned butter, and signature local delicacies.",
    },
    {
      title: "Venue & Valet Parking",
      icon: "Car",
      description: "Trishul Kalabhavan is located prominently on P.B. Road directly opposite Trishul Theatre with dedicated parking and easy drop-off points for four-wheelers and two-wheelers.",
    },
    {
      title: "Outstation Guests & Stay",
      icon: "Building",
      description: "Comfortable rooms and hospitality assistance have been arranged for guests arriving in Davangere and Dharwad. Please get in touch with our family hosts.",
    },
  ],

  initialWishes: [
    {
      id: "1",
      name: "Rajendra & Mangala Jadhav",
      relation: "Uncle & Aunt",
      city: "Dharwad",
      message: "May your new journey together be filled with limitless joy, prosperity, mutual respect, and divine blessings of Lord Venkateshwara and Bhavani Mata!",
      date: "Nov 16, 2026",
      likes: 18,
    },
    {
      id: "2",
      name: "Amberkar Parivar",
      relation: "Groom's Family",
      city: "Davangere",
      message: "Hearty welcome to dear Aishwarya into our family! May the divine bond between Vijay and Aishwarya bloom like a golden lotus forever.",
      date: "Nov 16, 2026",
      likes: 24,
    },
    {
      id: "3",
      name: "Omkar & Divya Jadhav",
      relation: "Cousins",
      city: "Bengaluru",
      message: "So thrilled for our lovely sister Aishwarya and brother-in-law Vijay! Wishing you endless adventures, laughs, and happiness in your married life!",
      date: "Nov 16, 2026",
      likes: 15,
    },
  ] as Wish[],
};

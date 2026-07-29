/* ============================================================
   ROYAL WEDDING INVITE — CLIENT CONFIG
   Everything a new client needs changed lives in this file.
   Edit, save, done. No other file needs touching.
   ============================================================ */
window.WEDDING_CONFIG = {

  couple: {
    groom: "Ankurr",
    bride: "Shalini",
    groomFull: "Ankurr Garg",
    brideFull: "Shalini Goel",
    monogram: "A · S",           // shown in the wax seal + header
    tagline: "Two souls, one sacred fire",
  },

  // Main wedding moment — drives the live countdown
  wedding: {
    dateISO: "2026-07-31T19:00:00+08:00",
    dateDisplay: "Friday, 31 July 2026",
    muhurat: "Wedding Ceremony · 7:00 PM",
  },

  // The celebrations — rendered in order
  events: [
    {
      id: "mehendi",
      name: "Mehendi",
      icon: "haldi",
      date: "Wed, 29 Jul 2026",
      time: "4:00 PM onwards",
      venue: "Grand Balisani Garden",
      line: "Henna, music and tropical celebration",
      accent: "#D99A2B",
    },
    {
      id: "ring",
      name: "Ring Ceremony",
      icon: "sangeet",
      date: "Thu, 30 Jul 2026",
      time: "7:00 PM onwards",
      venue: "Grand Balisani Suites Hotel",
      line: "Two hearts, one promise",
      accent: "#5B3A8E",
    },
    {
      id: "wedding",
      name: "Marriage",
      icon: "wedding",
      date: "Fri, 31 Jul 2026",
      time: "Baraat 5:30 PM · Ceremony 7:00 PM",
      venue: "Grand Balisani Suites Hotel",
      line: "Seven vows around the sacred fire",
      accent: "#7A1F3D",
    },
    {
      id: "reception",
      name: "Reception",
      icon: "reception",
      date: "Sat, 1 Aug 2026",
      time: "7:30 PM onwards",
      venue: "Grand Balisani Suites Hotel",
      line: "Dinner, dancing and island celebration",
      accent: "#B08A3E",
    },
  ],

  venue: {
    name: "Grand Balisani Suites Hotel",
    address: "Jl. Pantai Batu Belig, Seminyak, Kec. Kuta Utara, Kabupaten Badung, Bali 80363, Indonesia",
    // What gets searched when a guest taps "Open in Maps"
    mapsQuery: "Grand Balisani Suites Hotel, Bali, Indonesia",
  },

  rsvp: {
    // Replace with the couple's real Google Form (use the /viewform link)
    formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSe_PLACEHOLDER/viewform?embedded=true",
    deadline: "Please confirm your presence at the earliest",
  },

  // Scratch-card hidden message
  scratch: {
    heading: "A little secret, just for you",
    message: "You hold a special place in our story — join us for a sunset welcome dinner on 29 July. Shhh! 🤫",
  },

  // Theme — the royal palette (matches the origami film)
  theme: {
    maroon:  "#6D1A33",
    maroonDeep: "#4A0F22",
    gold:    "#C9A24B",
    goldSoft:"#E5C878",
    ivory:   "#F4EBDB",
    inkOnIvory: "#3A2230",
  },

  frames: {
    count: 181,                 // scrub frames per tier
    loPath: "assets/frames/lo/",
    hiPath: "assets/frames/hi/",
    prefix: "f_",               // f_001.webp … f_181.webp
    ext: ".webp",
  },

  // The Hidden Moment — scroll-driven film
  sanctum: {
    count: 121,
    path: "assets/frames2/",
    prefix: "s_",               // s_001.webp … s_121.webp
    ext: ".webp",
    heading: "The Hidden Moment",
    eyebrow: "A sacred moment awaits",
    hint: "Scroll gently to unfold this hidden moment",
    veilText: "A sacred moment awaits",
  },
};

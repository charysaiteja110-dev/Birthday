/**
 * ============================================================================
 * STORYBOOK CONFIGURATION — EASY CUSTOMIZATION
 * ============================================================================
 * Edit this file to personalize every name, photo, caption, letter, reason,
 * and music track in your sister's birthday storybook.
 *
 * Tips:
 * - Replace placeholder photos in `assets/photos/` with your own `.jpg`/`.png`
 *   files, then update the `image` paths below.
 * - To use your own background song, place an `.mp3` file in `assets/audio/`
 *   and set `music.customAudioSrc` to `'assets/audio/your-song.mp3'`.
 *   Leave it as `null` to use the built-in soft dreamy music-box melody.
 * ============================================================================
 */

export const STORY_CONFIG = {
  // Names & Titles
  sisterNameHero: "AKKA",       // Shown in Chapter 2: "Happy Birthday, [AKKA]!"
  sisterNickname: "Piggyy",     // Shown in Chapter 7: "Happy Birthday, [Piggyy]!"
  brotherSignature: "Your Brother, Forever ❤️",

  // Music & Sound Settings
  music: {
    // Set to e.g. "assets/audio/our-song.mp3" to use a custom audio file,
    // or keep `null` for the built-in gentle Web Audio music box + warm pad.
    customAudioSrc: null,
    volume: 0.45,
  },

  // Chapter 1 — The Magic Begins
  chapter1: {
    subtitle: "A little surprise for someone special...",
    buttonText: "Open Your Surprise ✨",
  },

  // Chapter 2 — Her Special Day
  chapter2: {
    eyebrow: "Chapter Two • Her Special Day",
    headingPrefix: "Happy Birthday,",
    subtext: "Today is all about the beautiful soul you are.",
    cardNote:
      "Every year you bring more warmth, laughter, and quiet magic into our lives. Turn the page slowly — this little book was written just for you.",
  },

  // Chapter 3 — Our Little World of Memories
  chapter3: {
    eyebrow: "Chapter Three • Our Little World",
    heading: "Memories Woven in Gold",
    intro:
      "Little snapshots, silly faces, and the moments I never want to forget.",
    // Polaroid & Scrapbook Memories (replace `image` with your own photos!)
    memories: [
      {
        id: "mem-1",
        image: "https://res.cloudinary.com/h679cqry/image/upload/f_auto/q_auto/WhatsApp_Image_2026-11-29_at_11.46.35_PM.jpg",
        caption: "The giggles that never seem to end",
        date: "Childhood Days",
        tapeColor: "blush",
        tilt: "-3.5deg",
        doodle: "star",
      },
      {
        id: "mem-2",
        image: "assets/photos/photo-1.jpg",
        caption: "My forever partner-in-crime",
        date: "Always Together",
        tapeColor: "gold",
        tilt: "2.8deg",
        doodle: "heart",
      },
      {
        id: "mem-3",
        image: "assets/photos/photo-2.jpg",
        caption: "Your brightest smile & sweetest moments",
        date: "Celebration Time",
        tapeColor: "lavender",
        tilt: "-2deg",
        doodle: "sparkle",
      },
      {
        id: "mem-4",
        image: "https://res.cloudinary.com/h679cqry/image/upload/f_auto/q_auto/WhatsApp_Image_2026-11-29_at_11.47.58_PM.jpg",
        caption: "Festivals, lights, and your brightest smile",
        date: "Celebrations",
        tapeColor: "peach",
        tilt: "3.2deg",
        doodle: "butterfly",
      },
    ],
    // Film-strip frames (4 frames look great in the vintage film strip)
    filmStrip: [
      {
        image: "assets/photos/photo-1.jpg",
        caption: "Tiny moments, huge memories",
      },
      {
        image: "assets/photos/photo-2.jpg",
        caption: "Always glowing with joy",
      },
      {
        image: "assets/photos/memory-2.svg",
        caption: "Always cheering me on",
      },
      {
        image: "assets/photos/memory-1.svg",
        caption: "Purest heart I know",
      },
    ],
    // Memory Timeline milestones
    timeline: [
      {
        era: "The Beginning",
        title: "My First Best Friend",
        note: "Before I even knew what friendship meant, I already had you by my side.",
      },
      {
        era: "Growing Up",
        title: "Our Secret Language",
        note: "One look across the room and we both knew exactly what the other was thinking.",
      },
      {
        era: "Today & Always",
        title: "Still My Favorite Person",
        note: "No matter how grown up we get, you will always be my Akka and my safe place.",
      },
    ],
  },

  // Chapter 4 — A Letter From The Heart
  chapter4: {
    eyebrow: "Chapter Four • A Letter From The Heart",
    heading: "Sealed With Love",
    envelopePrompt: "Tap the wax seal to open your letter",
    letterGreeting: "Dearest Akka,",
    letterBody: [
      "I don't say it nearly enough, but having you as my sister is one of the greatest gifts life has ever given me.",
      "Thank you for every time you listened without judging, every quiet sacrifice you made with a smile, and every moment you believed in me even when I doubted myself.",
      "You carry so much grace, warmth, and kindness wherever you go. Today, I hope the universe gives back to you tenfold all the love you pour into everyone around you.",
      "May this year bring you gentle mornings, wild laughter, dreams that come true effortlessly, and a heart that always feels deeply loved.",
    ],
    letterClosing: "Happy Birthday once again, Akka.",
    letterSignoff: "With all my love,\nYour Brother ❤️",
  },

  // Chapter 5 — Make a Wish
  chapter5: {
    eyebrow: "Chapter Five • Make a Wish",
    heading: "Close Your Eyes & Wish",
    subtext: "The candles are lit, waiting for your wish...",
    wishButton: "Make a Wish ✨",
    replayButton: "Relight Candles ↻",
    revealedTitle: "Your wish is carried by the stars ✨",
    revealedMessage:
      "May every silent wish you just made bloom into something wonderful this year. You deserve magic in every single chapter ahead.",
  },

  // Chapter 6 — Why You're Irreplaceable
  chapter6: {
    eyebrow: "Chapter Six • Why You're Irreplaceable",
    heading: "Little Notes About You",
    subtext: "Tap each pinned note to read what's written underneath.",
    // Edit or add as many reasons as you like!
    reasons: [
      {
        title: "You always spread happiness.",
        secret:
          "Just walking into a room with your smile makes the whole atmosphere lighter and warmer.",
        color: "blush",
        tilt: "-2.5deg",
      },
      {
        title: "You believe in me.",
        secret:
          "Even on my hardest days, your faith in me gives me the courage to keep going.",
        color: "cream",
        tilt: "2deg",
      },
      {
        title: "You're kind and caring.",
        secret:
          "You notice the little things others miss and care for people with your whole heart.",
        color: "lavender",
        tilt: "-1.5deg",
      },
      {
        title: "You make life brighter.",
        secret:
          "Ordinary days turn into core memories whenever we're laughing together.",
        color: "peach",
        tilt: "2.8deg",
      },
      {
        title: "You're simply irreplaceable.",
        secret:
          "There is nobody else in the world like you — and I'm so lucky you're my sister.",
        color: "gold",
        tilt: "-2deg",
      },
    ],
  },

  // Chapter 7 — The Last Page
  chapter7: {
    eyebrow: "The Final Page",
    leadQuote: "You deserve every beautiful thing this world has to offer.",
    closingLine: "Keep smiling, keep shining. You're truly amazing.",
    giftPrompt: "Tap the gift box for one last secret",
    secretGiftTitle: "A Forever Promise 🎁",
    secretGiftMessage:
      "No matter where life takes us or how many birthdays pass, I'll always be right here cheering the loudest for you, Piggyy. Happy Birthday! 💛",
    replayButton: "Replay Your Surprise ↻",
  },
};


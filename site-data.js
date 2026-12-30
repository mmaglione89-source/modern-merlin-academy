// ============================================================================
// MODERN MERLIN ACADEMY & MODERN MERLIN CO. — EASY CONTENT FILE
// Edit news posts, merch items, prices, and buy links right here!
// ============================================================================

window.MODERN_MERLIN_DATA = {
  brand: {
    amazonBookUrl: "https://a.co/d/07OVsqXn",
    instagramUrl: "https://www.instagram.com/modernmerlinacademy/",
    instagramHandle: "@modernmerlinacademy",
    email: "modernmerlinacademy@gmail.com",
    // Drop your real files into website/assets/ and toggle these to true:
    customLogoPath: "assets/logo.png",
    customBookCoverPath: "assets/book-one-cover.jpg",
  },

  dispatches: [
    {
      date: "Book One",
      tag: "Novel",
      title: "The Search for the Chosen One — KDP Print Edition Ready",
      summary:
        "Twenty chapters, 242 pages, plus a bonus Initiate Record and Quest 001 starter preview bound into the back of the book. Follow Elias, Finn, Mara, and Charles into the Thornwood and beneath Modern Merlin Academy.",
      ctaLabel: "View on Amazon",
      ctaUrl: "https://a.co/d/07OVsqXn",
    },
    {
      date: "In Progress",
      tag: "First Merch Drop",
      title: "Die-Cut Stickers & 5-Panel Wizard Hats Coming Soon",
      summary:
        "Our first two die-cut vinyl stickers—the Antique Gold Modern Merlin Crest and the Arcane Wand—are being ordered now, with collectible Modern Merlin Co. 5-panel rope hats in the works.",
      ctaLabel: "Preview the Gear",
      ctaUrl: "#shop",
    },
    {
      date: "Next Chapter",
      tag: "Book Two & Journal",
      title: "Book Two & The Interactive Adventure Journal",
      summary:
        "The Hollow King gave the Academy one year. Work is underway on Book Two and the Modern Merlin Academy: Adventure Journal—bringing solo-RPG quests, D20 checks, and mage ascension straight to your desk.",
      ctaLabel: "Try Quest 001 Now",
      ctaUrl: "#quest",
    },
  ],

  merch: [
    {
      id: "sticker-crest",
      category: "Stickers",
      name: "Modern Merlin Crest — Die-Cut Sticker",
      rarity: "Signature Loot",
      rarityClass: "rarity-uncommon",
      stats: ["WEATHERPROOF VINYL", "ANTIQUE GOLD"],
      description:
        "The official Modern Merlin wizard-hat and crossed-wands crest in warm antique gold. Built for laptops, water bottles, notebooks, and Search Journals.",
      price: "Coming Soon",
      status: "Ordering Now",
      swatch: ["#191919", "#C6A365"],
      image: "assets/sticker-crest.png",
      displayMode: "sticker",
      buyUrl: "",
    },
    {
      id: "sticker-wand",
      category: "Stickers",
      name: "Arcane Wand — Die-Cut Sticker",
      rarity: "Common Loot",
      rarityClass: "rarity-common",
      stats: ["WEATHERPROOF VINYL", "DIE-CUT"],
      description:
        "Hand-illustrated gnarled oak wand trailing swirling emerald-and-teal arcane smoke. A little everyday magic wherever you stick it.",
      price: "Coming Soon",
      status: "Ordering Now",
      swatch: ["#203657", "#492F65"],
      image: "assets/sticker-wand.png",
      displayMode: "sticker-wand",
      buyUrl: "",
    },
    {
      id: "hat-archmage",
      category: "Headgear",
      name: "The Archmage — 5-Panel Rope Hat",
      rarity: "Uncommon",
      rarityClass: "rarity-uncommon",
      stats: ["INT +2", "OBSIDIAN / GOLD"],
      description:
        "Mid-profile cotton twill in Obsidian Black with antique gold rope, embroidered Modern Merlin crest, and subtle “int +2” side stitching. Ships with a collectible item-stat card.",
      price: "Coming Soon",
      status: "In Development",
      swatch: ["#191919", "#C6A365"],
      image: "assets/hat-archmage.jpg",
      fallbackLogo: "assets/logo.png",
      buyUrl: "",
    },
    {
      id: "hat-merlin",
      category: "Headgear",
      name: "The Merlin — 5-Panel Rope Hat",
      rarity: "Rare",
      rarityClass: "rarity-rare",
      stats: ["WIS +2", "MIDNIGHT NAVY / GOLD"],
      description:
        "Signature Merlin Blue twilight twill trimmed with antique gold rope and embroidered Academy crest. Built for everyday quests, trail walks, and late-night tabletop sessions.",
      price: "Coming Soon",
      status: "Planned Drop",
      swatch: ["#203657", "#C6A365"],
      image: "assets/hat-merlin.jpg",
      fallbackLogo: "assets/logo.png",
      buyUrl: "",
    },
    {
      id: "hat-arcane",
      category: "Headgear",
      name: "The Arcane — Limited Edition Hat",
      rarity: "Epic • Numbered",
      rarityClass: "rarity-epic",
      stats: ["INT +2", "CHA +1"],
      description:
        "Muted royal Arcane Purple crown finished with antique gold crest and rope. Small numbered release with an exclusive foil-stamped Founders item card.",
      price: "Coming Soon",
      status: "Limited Run",
      swatch: ["#492F65", "#C6A365"],
      image: "assets/hat-arcane.jpg",
      fallbackLogo: "assets/logo.png",
      buyUrl: "",
    },
  ],

  d20Table: [
    {
      min: 1,
      max: 5,
      title: "Quiet Spark",
      text: "Small steps still count. Keep your quest simple and honest today.",
    },
    {
      min: 6,
      max: 10,
      title: "Steady Stride",
      text: "Take your time and notice the people around you.",
    },
    {
      min: 11,
      max: 15,
      title: "Bright Compass",
      text: "Look closely for one unexpected detail along your path.",
    },
    {
      min: 16,
      max: 19,
      title: "Bold Heart",
      text: "Lean toward the slightly harder or braver choice today.",
    },
    {
      min: 20,
      max: 20,
      title: "Arcane Alignment (Natural 20!)",
      text: "Share your adventure—or what you discovered—with someone else.",
    },
  ],
};

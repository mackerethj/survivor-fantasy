// src/App.jsx  —  Fantasy Survivor · Season 51 Edition
import { useEffect, useState } from "react";

const SPLASH_VERSION = "s51_jinga_dynasty_clinched_v1";

// ─── Scoring ──────────────────────────────────────────────────────────────────
// Same placement values as the History page (Season 50): first two out score
// zero; thereafter each successive placement adds one point until the final
// three, which increase by two points each. Active players are provisional.
// When players exit together, torch-snuffing order determines placement.
const CURRENT_WEEK = 13;
const ELIMINATIONS = { "Aaliyah Puglia": 1, "Ana Sani": 2, "Rob Antonson": 3, "Patt Cannaday": 4, "Jenna Doore": 5, "Alexis Levine": 6, "Linnea Capobianco": 7, "Ori Jean-Charles": 8, "Brady Booker": 9, "Kristin Flickinger": 10, "Danny 'Kilby' Kilby": 11, "Lewis Kelly": 12, "Maggie Nestor": 13, "Carter Krull": 14, "Cristian Chavez": 15, "Thien An Nguyen": 16, "Michael Pinsky": 17 };
const ELIMINATION_WEEKS = { "Aaliyah Puglia": 1, "Ana Sani": 2, "Rob Antonson": 3, "Patt Cannaday": 3, "Jenna Doore": 4, "Alexis Levine": 5, "Linnea Capobianco": 5, "Ori Jean-Charles": 6, "Brady Booker": 7, "Kristin Flickinger": 8, "Danny 'Kilby' Kilby": 8, "Lewis Kelly": 9, "Maggie Nestor": 10, "Carter Krull": 10, "Cristian Chavez": 11, "Thien An Nguyen": 12, "Michael Pinsky": 13 };
const COMPLETED_ELIMINATIONS = Object.keys(ELIMINATIONS).length;
function placementPoints(eliminationOrder, totalCastaways) {
  if (eliminationOrder <= 2) return 0;
  const finalThreeStart = totalCastaways - 2;
  if (eliminationOrder >= finalThreeStart) {
    const fourthPlacePoints = finalThreeStart - 3;
    return fourthPlacePoints + (eliminationOrder - finalThreeStart + 1) * 2;
  }
  return eliminationOrder - 2;
}
function calcPoints(c) {
  const total = SEASONS.find(season => season.current).totalCastaways;
  // Final immunity guarantees Eric a final-three placement.
  const provisionalOrder = Math.max(COMPLETED_ELIMINATIONS + 1, c.name === "Eric Macksoud" ? total - 2 : 0);
  return placementPoints(c.eliminationOrder ?? provisionalOrder, total);
}

// ─── Teams ────────────────────────────────────────────────────────────────────
const TEAMS = [
  { id: 1, name: "Miloa",   members: "Team Miller",    color: "#c8922a" },
  { id: 2, name: "Jinga",   members: "Team Mackereth", color: "#6a9fd8" },
  { id: 3, name: "Ojalu",   members: "Team Lestan",    color: "#6db86d" },
  { id: 4, name: "Weloki",  members: "Team Wells",     color: "#c46ab0" },
];

// Five rounds, four teams. Round 5 continues the existing snake order.
const DRAFT_ORDER = [4, 3, 2, 1, 1, 2, 3, 4, 4, 3, 2, 1, 1, 2, 3, 4, 4, 3, 2, 1];
const DRAFT_KEY = "sf_s51_draft_v1";
// Confirmed completed draft. Published picks override older browser drafts.
const CONFIRMED_DRAFT = [
  "Kristin Flickinger", "Danny 'Kilby' Kilby", "Ana Sani", "Sharonda Cox",
  "Patt Cannaday", "Carter Krull", "Michael Pinsky", "Devin Way",
  "Jenna Doore", "Maggie Nestor", "Angelica 'Jelly' Loblack", "Rob Antonson",
  "Alexis Levine", "Eric Macksoud", "Cristian Chavez", "Ori Jean-Charles",
  "Lewis Kelly", "Linnea Capobianco", "Thien An Nguyen", "Brady Booker",
];
function loadDraft() {
  return [...CONFIRMED_DRAFT];
}

// ─── Season config ────────────────────────────────────────────────────────────
// Final-score ranges after Mike finished fifth and Eric secured final immunity.
// Four contestants remain: Eric is guaranteed a seat at Final Tribal Council.
const FINAL_SCORE_RANGES = {
  1: { min: 30, max: 36 }, // Miloa / Miller
  2: { min: 60, max: 68 }, // Jinga / Mackereth
  3: { min: 53, max: 53 }, // Ojalu / Lestan
  4: { min: 43, max: 49 }, // Weloki / Wells
};
const CHAMPIONSHIP_ELIMINATED = new Set([1, 3, 4]);

const SEASONS = [
  { id: 51, label: "Season 51", totalCastaways: 21, current: true },
  { id: 50, label: "Season 50", totalCastaways: 24 },
  { id: 49, label: "Season 49", totalCastaways: 18 },
  { id: 48, label: "Season 48", totalCastaways: 18 },
  { id: 47, label: "Season 47", totalCastaways: 18 },
  { id: 46, label: "Season 46", totalCastaways: 18 },
  { id: 45, label: "Season 45", totalCastaways: 18 },
  { id: 44, label: "Season 44", totalCastaways: 18 },
  { id: 43, label: "Season 43", totalCastaways: 18 },
];

// Season 51 cast. Confirmed finale results are applied below. Draft assignments use the confirmed published picks.
const S51_CASTAWAYS = [
  {
    name: "Aaliyah Puglia",
    age: 25,
    hometown: "Providence, RI",
    occupation: "Chef",
    bio: "Professional chef with culinary nutrition training from Johnson & Wales. Reportedly worked with the New England Patriots and specializes in plant-based cuisine.",
    photoUrl: "https://inside-survivor.ams3.digitaloceanspaces.com/wp-content/uploads/2026/05/aaliyaj-12%C2%A71.png",
    tribe: "TBD", draftedBy: null,
  },
  {
    name: "Alexis Levine",
    age: 28,
    hometown: "Atlanta, GA",
    occupation: "Attorney",
    bio: "Criminal defense attorney and Emory Law graduate. Public-interest/legal-reform profile makes her a strong talker and potential social strategist.",
    photoUrl: "https://inside-survivor.ams3.digitaloceanspaces.com/wp-content/uploads/2026/05/alex-asdasd.png",
    tribe: "TBD", draftedBy: null,
  },
  {
    name: "Angelica 'Jelly' Loblack",
    age: 29,
    hometown: "Bloomington, IN",
    occupation: "Sociology Professor",
    bio: "Indiana University sociology professor whose research focuses on racialization, identity, embodiment, and political engagement.",
    photoUrl: "https://inside-survivor.ams3.digitaloceanspaces.com/wp-content/uploads/2026/05/jelly-q44.png",
    tribe: "TBD", draftedBy: null,
  },
  {
    name: "Ana Sani",
    age: 34,
    hometown: "Toronto, ON",
    occupation: "Actress / Voice Actor",
    bio: "Award-winning Canadian actor known for animation voice work including Strawberry Shortcake and My Little Pony, plus a live-action role on The Boys.",
    photoUrl: "https://inside-survivor.ams3.digitaloceanspaces.com/wp-content/uploads/2026/05/ana2424.png",
    tribe: "TBD", draftedBy: null,
  },
  {
    name: "Brady Booker",
    age: 26,
    hometown: "LaSalle, IL → Orlando, FL",
    occupation: "Pro Wrestler / Trainer",
    bio: "Former WWE/NXT performer Bodhi Hayward and former college football player. Likely one of the most obvious early physical-threat profiles.",
    photoUrl: "https://inside-survivor.ams3.digitaloceanspaces.com/wp-content/uploads/2026/05/bradyb-113.png",
    tribe: "TBD", draftedBy: null,
  },
  {
    name: "Carter Krull",
    age: 25,
    hometown: "Rock Rapids, IA",
    occupation: "Farmer / Cattle Rancher",
    bio: "Runs Moon Creek Farms. Former University of Sioux Falls football player with farm/ranch life experience that should translate well to camp.",
    photoUrl: "https://inside-survivor.ams3.digitaloceanspaces.com/wp-content/uploads/2026/05/carter_1313.png",
    tribe: "TBD", draftedBy: null,
  },
  {
    name: "Cristian Chavez",
    age: 25,
    hometown: "Salt Lake City, UT",
    occupation: "Human Resources Executive",
    bio: "Reported S47 alternate who finally made it on. Mr. USU Congeniality winner with an oddball gem-collector hook.",
    photoUrl: "https://inside-survivor.ams3.digitaloceanspaces.com/wp-content/uploads/2026/05/cc_508.png",
    tribe: "TBD", draftedBy: null,
  },
  {
    name: "Danny 'Kilby' Kilby",
    age: 28,
    hometown: "London, Ontario, Canada",
    occupation: "Game Studio Founder",
    bio: "Founder of Noodle Goose Games and co-host of The Winner's Edit Survivor podcast. Superfan/game-theory profile.",
    photoUrl: "https://inside-survivor.ams3.digitaloceanspaces.com/wp-content/uploads/2026/05/dk_5w4.png",
    tribe: "TBD", draftedBy: null,
  },
  {
    name: "Devin Way",
    age: 33,
    hometown: "Lufkin, TX → West Hollywood, CA",
    occupation: "Actor / Model",
    bio: "Actor/model with credits including Grey's Anatomy, Queer as Folk, and Sistas. Charisma archetype with a built-in threat-management question.",
    photoUrl: "https://inside-survivor.ams3.digitaloceanspaces.com/wp-content/uploads/2026/05/devin_4242.png",
    tribe: "TBD", draftedBy: null,
  },
  {
    name: "Eric Macksoud",
    age: 34,
    hometown: "Sunderland, MA",
    occupation: "Mental Health Therapist",
    bio: "Former Clark University swimmer and theater performer. Counselor background could help with emotional reads and tribe management.",
    photoUrl: "https://inside-survivor.ams3.digitaloceanspaces.com/wp-content/uploads/2026/05/ericm-adsad.png",
    tribe: "TBD", draftedBy: null,
  },
  {
    name: "Jenna Doore",
    age: 31,
    hometown: "Maumee, OH → Arizona",
    occupation: "Wedding Videographer",
    bio: "Wedding photographer/videographer and dedicated Survivor fan. Creative storyteller type who may read people well.",
    photoUrl: "https://inside-survivor.ams3.digitaloceanspaces.com/wp-content/uploads/2026/05/jenna-31313.png",
    tribe: "TBD", draftedBy: null,
  },
  {
    name: "Kristin Flickinger",
    age: 49,
    hometown: "Santa Barbara, CA",
    occupation: "Former Pride Director",
    bio: " JD from Willamette; reportedly raised $20M+ for HIV services and has applied for years.",
    photoUrl: "https://inside-survivor.ams3.digitaloceanspaces.com/wp-content/uploads/2026/05/kristin_24424.png",
    tribe: "TBD", draftedBy: null,
  },
  {
    name: "Lewis Kelly",
    age: 28,
    hometown: "Dublin, Ireland → Puerto Rico",
    occupation: "Influencer / Model",
    bio: "TikTok creator/model and reportedly the first Irish-born castaway. Became a U.S. citizen in 2025 after moving to Puerto Rico.",
    photoUrl: "https://inside-survivor.ams3.digitaloceanspaces.com/wp-content/uploads/2026/05/lewis_asdad.png",
    tribe: "TBD", draftedBy: null,
  },
  {
    name: "Linnea Capobianco",
    age: 26,
    hometown: "Kearny, NJ → New York City",
    occupation: "Sex Store Owner",
    bio: "Co-owner of Afterglow in NYC with her brother. Former soccer/lacrosse athlete; likely comfortable in direct conversations.",
    photoUrl: "https://inside-survivor.ams3.digitaloceanspaces.com/wp-content/uploads/2026/05/linnea_dsafas.png",
    tribe: "TBD", draftedBy: null,
  },
  {
    name: "Maggie Nestor",
    age: 40,
    hometown: "Charles Town, WV",
    occupation: "Camp Counselor / Farmer",
    bio: "Reportedly the first West Virginia castaway. Homeschools three kids while working as a camp counselor and farmer.",
    photoUrl: "https://inside-survivor.ams3.digitaloceanspaces.com/wp-content/uploads/2026/05/mag.png",
    tribe: "TBD", draftedBy: null,
  },
  {
    name: "Michael Pinsky",
    age: 32,
    hometown: "New York, NY",
    occupation: "Baseball Operations",
    bio: "Assistant Director of Baseball Operations for the New York Yankees. Princeton grad with a sports-analytics/front-office profile.",
    photoUrl: "https://inside-survivor.ams3.digitaloceanspaces.com/wp-content/uploads/2026/05/mike-assa.png",
    tribe: "TBD", draftedBy: null,
  },
  {
    name: "Ori Jean-Charles",
    age: 27,
    hometown: "Monsey, NY",
    occupation: "Personal Trainer / Youth Director",
    bio: "'Coach O' — Director of Youth Services at the MLK Center of Rockland and former University at Albany linebacker.",
    photoUrl: "https://inside-survivor.ams3.digitaloceanspaces.com/wp-content/uploads/2026/05/ojads.jpg",
    tribe: "TBD", draftedBy: null,
  },
  {
    name: "Patt Cannaday",
    age: 33,
    hometown: "Norfolk, VA",
    occupation: "U.S. Navy Attorney",
    bio: "Attorney for the U.S. Navy. JD from Washington University in St. Louis; runs a boxing club for at-risk youth.",
    photoUrl: "https://inside-survivor.ams3.digitaloceanspaces.com/wp-content/uploads/2026/05/pattc_252.png",
    tribe: "TBD", draftedBy: null,
  },
  {
    name: "Rob Antonson",
    age: 40,
    hometown: "Boston, MA",
    occupation: "Airport Operations",
    bio: "JetBlue/Logan Airport operations worker and aspiring comedian who hosts The Rob Show podcast.",
    photoUrl: "https://inside-survivor.ams3.digitaloceanspaces.com/wp-content/uploads/2026/05/roba_2q131.png",
    tribe: "TBD", draftedBy: null,
  },
  {
    name: "Sharonda Cox",
    age: 34,
    hometown: "Berea, KY",
    occupation: "OBGYN",
    bio: "OBGYN and avid traveler. Reported medical-background player with a polished professional presence.",
    photoUrl: "https://inside-survivor.ams3.digitaloceanspaces.com/wp-content/uploads/2026/05/sharo-424.png",
    tribe: "TBD", draftedBy: null,
  },
  {
    name: "Thien An Nguyen",
    age: 25,
    hometown: "Fort Worth, TX",
    occupation: "Medical Student",
    bio: "TCU medical student and marathon runner. Young, high-achieving profile with endurance upside.",
    photoUrl: "https://inside-survivor.ams3.digitaloceanspaces.com/wp-content/uploads/2026/05/thien-asdas.png",
    tribe: "TBD", draftedBy: null,
  },
];

// ─── Historical results (unchanged) ──────────────────────────────────────────
const S50_RESULTS = {
  season: 50,
  teamScores: [
    { name: "Jinga",   members: "Team Mackereth", color: "#6a9fd8", score: 84, winner: true },
    { name: "Weloki",  members: "Team Wells",     color: "#c46ab0", score: 71 },
    { name: "Ojalu",   members: "Team Lestan",    color: "#6db86d", score: 52 },
    { name: "Miloa",   members: "Team Miller",    color: "#c8922a", score: 41 },
    { name: "Nochoso", members: "The Unchosen",   color: "#888888", score: 14 },
  ],
  placements: [
    { place: 24, points: 26, player: "Aubry Bracco",           team: "Weloki",  teamColor: "#c46ab0" },
    { place: 23, points: 24, player: "Jonathan Young",         team: "Jinga",   teamColor: "#6a9fd8" },
    { place: 22, points: 22, player: "Joe Hunter",             team: "Ojalu",   teamColor: "#6db86d" },
    { place: 21, points: 19, player: "Rizo Velovic",           team: "Jinga",   teamColor: "#6a9fd8" },
    { place: 20, points: 18, player: "Tiffany Ervin",          team: "Jinga",   teamColor: "#6a9fd8" },
    { place: 19, points: 17, player: "Cirie Fields",           team: "Weloki",  teamColor: "#c46ab0" },
    { place: 18, points: 16, player: "Rick Devens",            team: "Weloki",  teamColor: "#c46ab0" },
    { place: 17, points: 15, player: "Ozzy Lusth",             team: "Jinga",   teamColor: "#6a9fd8" },
    { place: 16, points: 14, player: "Emily Flippen",          team: "Miloa",   teamColor: "#c8922a" },
    { place: 15, points: 13, player: "Stephenie LaGrossa",     team: "Ojalu",   teamColor: "#6db86d" },
    { place: 14, points: 12, player: "Christian Hubicki",      team: "Miloa",   teamColor: "#c8922a" },
    { place: 13, points: 11, player: "Coach Wade",             team: "Miloa",   teamColor: "#c8922a" },
    { place: 12, points: 10, player: "Chrissy Hofbeck",        team: "Nochoso", teamColor: "#888888" },
    { place: 11, points: 9,  player: "Dee Valladares",         team: "Ojalu",   teamColor: "#6db86d" },
    { place: 10, points: 8,  player: "Colby Donaldson",        team: "Jinga",   teamColor: "#6a9fd8" },
    { place: 9,  points: 7,  player: "Genevieve Mushaluk",     team: "Weloki",  teamColor: "#c46ab0" },
    { place: 8,  points: 6,  player: "Kamilla Karthigesu",     team: "Ojalu",   teamColor: "#6db86d" },
    { place: 7,  points: 5,  player: "Charlie Davis",          team: "Weloki",  teamColor: "#c46ab0" },
    { place: 6,  points: 4,  player: "Angelina Keeley",        team: "Nochoso", teamColor: "#888888" },
    { place: 5,  points: 3,  player: "Mike White",             team: "Miloa",   teamColor: "#c8922a" },
    { place: 4,  points: 2,  player: "Q Burdette",             team: "Ojalu",   teamColor: "#6db86d" },
    { place: 3,  points: 1,  player: "Savannah Louie",         team: "Miloa",   teamColor: "#c8922a" },
    { place: 2,  points: 0,  player: "Kyle Fraser",            team: "Nochoso", teamColor: "#888888" },
    { place: 1,  points: 0,  player: "Jenna Lewis-Dougherty",  team: "Nochoso", teamColor: "#888888" },
  ],
};
const S49_RESULTS = {
  season: 49,
  teamScores: [
    { name: "Jinga",  members: "Team Mackereth", color: "#6a9fd8", score: 61, winner: true },
    { name: "Ojalu",  members: "Team Lestan",    color: "#6db86d", score: 40 },
    { name: "Weloki", members: "Team Wells",     color: "#c46ab0", score: 38 },
    { name: "Miloa",  members: "Team Miller",    color: "#c8922a", score: 19 },
  ],
  placements: [
    { place: 18, points: 20, player: "Savannah", team: "Jinga",  teamColor: "#6a9fd8" },
    { place: 17, points: 18, player: "Sam",      team: "Ojalu",  teamColor: "#6db86d" },
    { place: 16, points: 14, player: "Dee",      team: "Weloki", teamColor: "#c46ab0" },
    { place: 15, points: 13, player: "Tiff",     team: "Jinga",  teamColor: "#6a9fd8" },
    { place: 14, points: 12, player: "Eva",      team: "Ojalu",  teamColor: "#6db86d" },
    { place: 13, points: 11, player: "Kamilla",  team: "Weloki", teamColor: "#c46ab0" },
    { place: 12, points: 10, player: "Rachel",   team: "Jinga",  teamColor: "#6a9fd8" },
    { place: 11, points: 9,  player: "Kyle",     team: "Miloa",  teamColor: "#c8922a" },
    { place: 10, points: 8,  player: "Hunter",   team: "Ojalu",  teamColor: "#6db86d" },
    { place: 9,  points: 7,  player: "Soda",     team: "Miloa",  teamColor: "#c8922a" },
    { place: 8,  points: 6,  player: "Kenzie",   team: "Weloki", teamColor: "#c46ab0" },
    { place: 7,  points: 5,  player: "Shauhin",  team: "Jinga",  teamColor: "#6a9fd8" },
    { place: 6,  points: 4,  player: "Venus",    team: "Miloa",  teamColor: "#c8922a" },
    { place: 5,  points: 3,  player: "Q",        team: "Ojalu",  teamColor: "#6db86d" },
    { place: 4,  points: 2,  player: "Teeny",    team: "Miloa",  teamColor: "#c8922a" },
    { place: 3,  points: 2,  player: "Maria",    team: "Weloki", teamColor: "#c46ab0" },
    { place: 2,  points: 1,  player: "Randen",   team: "NA",     teamColor: "#777" },
    { place: 1,  points: 0,  player: "Nicole",   team: "NA",     teamColor: "#777" },
  ],
};
const S48_RESULTS = {
  season: 48,
  teamScores: [
    { name: "Jinga",  members: "Team Mackereth", color: "#6a9fd8", score: 45, winner: true },
    { name: "Weloki", members: "Team Wells",     color: "#c46ab0", score: 37 },
    { name: "Miloa",  members: "Team Miller",    color: "#c8922a", score: 36 },
    { name: "Ojalu",  members: "Team Lestan",    color: "#6db86d", score: 35 },
  ],
  placements: [
    { place: 18, points: 20, player: "Kyle",      team: "Miloa",  teamColor: "#c8922a" },
    { place: 17, points: 18, player: "Genevieve", team: "Jinga",  teamColor: "#6a9fd8" },
    { place: 16, points: 14, player: "Kenzie",    team: "Weloki", teamColor: "#c46ab0" },
    { place: 15, points: 13, player: "Kamilla",   team: "Ojalu",  teamColor: "#6db86d" },
    { place: 14, points: 12, player: "Eva",       team: "Weloki", teamColor: "#c46ab0" },
    { place: 13, points: 11, player: "Tiff",      team: "Jinga",  teamColor: "#6a9fd8" },
    { place: 12, points: 10, player: "Joe",       team: "Ojalu",  teamColor: "#6db86d" },
    { place: 11, points: 9,  player: "Saiounia",  team: "Miloa",  teamColor: "#c8922a" },
    { place: 10, points: 8,  player: "Shauhin",   team: "Jinga",  teamColor: "#6a9fd8" },
    { place: 9,  points: 7,  player: "David",     team: "Ojalu",  teamColor: "#6db86d" },
    { place: 8,  points: 6,  player: "Charity",   team: "Weloki", teamColor: "#c46ab0" },
    { place: 7,  points: 5,  player: "Cedrek",    team: "Miloa",  teamColor: "#c8922a" },
    { place: 6,  points: 4,  player: "Mary",      team: "Jinga",  teamColor: "#6a9fd8" },
    { place: 5,  points: 3,  player: "Teeny",     team: "Weloki", teamColor: "#c46ab0" },
    { place: 4,  points: 2,  player: "Kevin",     team: "Ojalu",  teamColor: "#6db86d" },
    { place: 3,  points: 2,  player: "Bianca",    team: "Miloa",  teamColor: "#c8922a" },
    { place: 2,  points: 2,  player: "Chrissy",   team: "Ojalu",  teamColor: "#6db86d" },
    { place: 1,  points: 0,  player: "Stephanie", team: "NA",     teamColor: "#777" },
  ],
};
const S47_RESULTS = {
  season: 47,
  teamScores: [
    { name: "Weloki", members: "Team Wells",     color: "#c46ab0", score: 94, winner: true },
    { name: "Miloa",  members: "Team Miller",    color: "#c8922a", score: 62 },
    { name: "Ojalu",  members: "Team Lestan",    color: "#6db86d", score: 56 },
    { name: "Jinga",  members: "Team Mackereth", color: "#6a9fd8", score: 46 },
  ],
  placements: [
    { place: 18, points: 46, player: "Rachel",    team: "Weloki", teamColor: "#c46ab0" },
    { place: 17, points: 38, player: "Sam",       team: "Miloa",  teamColor: "#c8922a" },
    { place: 16, points: 27, player: "Sue",       team: "Ojalu",  teamColor: "#6db86d" },
    { place: 15, points: 24, player: "Genevieve", team: "Weloki", teamColor: "#c46ab0" },
    { place: 14, points: 21, player: "Kyle",      team: "Jinga",  teamColor: "#6a9fd8" },
    { place: 13, points: 20, player: "Andy",      team: "NA",     teamColor: "#777" },
    { place: 12, points: 17, player: "Teeny",     team: "Jinga",  teamColor: "#6a9fd8" },
    { place: 11, points: 15, player: "Gabe",      team: "Ojalu",  teamColor: "#6db86d" },
    { place: 10, points: 14, player: "Sierra",    team: "Weloki", teamColor: "#c46ab0" },
    { place: 9,  points: 12, player: "Sol",       team: "Ojalu",  teamColor: "#6db86d" },
    { place: 8,  points: 12, player: "Caroline",  team: "Miloa",  teamColor: "#c8922a" },
    { place: 7,  points: 10, player: "Rome",      team: "Miloa",  teamColor: "#c8922a" },
    { place: 6,  points: 10, player: "Tiyana",    team: "Weloki", teamColor: "#c46ab0" },
    { place: 5,  points: 8,  player: "Anika",     team: "Jinga",  teamColor: "#6a9fd8" },
    { place: 4,  points: 2,  player: "Kishan",    team: "Ojalu",  teamColor: "#6db86d" },
    { place: 3,  points: 2,  player: "Aysha",     team: "Miloa",  teamColor: "#c8922a" },
    { place: 2,  points: 0,  player: "TK",        team: "Jinga",  teamColor: "#6a9fd8" },
    { place: 1,  points: 0,  player: "Jon",       team: "NA",     teamColor: "#777" },
  ],
};
const S46_RESULTS = {
  season: 46,
  teamScores: [
    { name: "Weloki", members: "Team Wells",     color: "#c46ab0", score: 76, winner: true },
    { name: "Ojalu",  members: "Team Lestan",    color: "#6db86d", score: 72 },
    { name: "Miloa",  members: "Team Miller",    color: "#c8922a", score: 53 },
    { name: "Jinga",  members: "Team Mackereth", color: "#6a9fd8", score: 29 },
  ],
  placements: [
    { place: 18, points: 29, player: "Kenzie",  team: "Weloki", teamColor: "#c46ab0" },
    { place: 17, points: 27, player: "Charlie", team: "Miloa",  teamColor: "#c8922a" },
    { place: 16, points: 23, player: "Ben",     team: "Ojalu",  teamColor: "#6db86d" },
    { place: 15, points: 19, player: "Liz",     team: "NA",     teamColor: "#777" },
    { place: 14, points: 21, player: "Maria",   team: "Weloki", teamColor: "#c46ab0" },
    { place: 13, points: 24, player: "Q",       team: "Ojalu",  teamColor: "#6db86d" },
    { place: 12, points: 21, player: "Venus",   team: "Weloki", teamColor: "#c46ab0" },
    { place: 11, points: 10, player: "Tiffany", team: "Miloa",  teamColor: "#c8922a" },
    { place: 10, points: 20, player: "Hunter",  team: "Jinga",  teamColor: "#6a9fd8" },
    { place: 9,  points: 16, player: "Tevin",   team: "Ojalu",  teamColor: "#6db86d" },
    { place: 8,  points: 13, player: "Soda",    team: "Miloa",  teamColor: "#c8922a" },
    { place: 7,  points: 9,  player: "Tim",     team: "Ojalu",  teamColor: "#6db86d" },
    { place: 6,  points: 5,  player: "Jem",     team: "Jinga",  teamColor: "#6a9fd8" },
    { place: 5,  points: 0,  player: "Moriah",  team: "Jinga",  teamColor: "#6a9fd8" },
    { place: 4,  points: 3,  player: "Bhanu",   team: "Miloa",  teamColor: "#c8922a" },
    { place: 3,  points: 5,  player: "Randen",  team: "Weloki", teamColor: "#c46ab0" },
    { place: 2,  points: 4,  player: "Jess",    team: "Jinga",  teamColor: "#6a9fd8" },
    { place: 1,  points: 0,  player: "David",   team: "NA",     teamColor: "#777" },
  ],
};
const S45_RESULTS = {
  season: 45,
  teamScores: [
    { name: "Miloa",  members: "Team Miller",    color: "#c8922a", score: 121, winner: true },
    { name: "Jinga",  members: "Team Mackereth", color: "#6a9fd8", score: 118 },
    { name: "Ojalu",  members: "Team Lestan",    color: "#6db86d", score: 51  },
    { name: "Weloki", members: "Team Wells",     color: "#c46ab0", score: 0,   na: true },
  ],
  placements: [
    { place: 18, points: 38, player: "Dee",     team: "Miloa",  teamColor: "#c8922a" },
    { place: 17, points: 28, player: "Austin",  team: "Jinga",  teamColor: "#6a9fd8" },
    { place: 16, points: 19, player: "Drew",    team: "Miloa",  teamColor: "#c8922a" },
    { place: 15, points: 44, player: "Julie",   team: "Jinga",  teamColor: "#6a9fd8" },
    { place: 14, points: 20, player: "Katura",  team: "Ojalu",  teamColor: "#6db86d" },
    { place: 13, points: 13, player: "Niki",    team: "Ojalu",  teamColor: "#6db86d" },
    { place: 12, points: 11, player: "Emily",   team: "Ojalu",  teamColor: "#6db86d" },
    { place: 11, points: 20, player: "Bruce",   team: "Miloa",  teamColor: "#c8922a" },
    { place: 10, points: 11, player: "Kellie",  team: "Jinga",  teamColor: "#6a9fd8" },
    { place: 9,  points: 12, player: "Kendra",  team: "Miloa",  teamColor: "#c8922a" },
    { place: 8,  points: 33, player: "Jake",    team: "Jinga",  teamColor: "#6a9fd8" },
    { place: 7,  points: 32, player: "Kaleb",   team: "Jinga",  teamColor: "#6a9fd8" },
    { place: 6,  points: 10, player: "J.",      team: "NA",     teamColor: "#777" },
    { place: 5,  points: 6,  player: "Brando",  team: "Miloa",  teamColor: "#c8922a" },
    { place: 4,  points: 3,  player: "Sean",    team: "Ojalu",  teamColor: "#6db86d" },
    { place: 3,  points: 0,  player: "Sabiyah", team: "Miloa",  teamColor: "#c8922a" },
    { place: 2,  points: 0,  player: "Brandon", team: "NA",     teamColor: "#777" },
    { place: 1,  points: 0,  player: "Hanna",   team: "NA",     teamColor: "#777" },
  ],
};
const S44_RESULTS = {
  season: 44,
  teamScores: [
    { name: "Jinga",  members: "Team Mackereth", color: "#6a9fd8", score: 56, winner: true },
    { name: "Ojalu",  members: "Team Lestan",    color: "#6db86d", score: 40 },
    { name: "Miloa",  members: "Team Miller",    color: "#c8922a", score: 24 },
    { name: "Weloki", members: "Team Wells",     color: "#c46ab0", score: 0,  na: true },
  ],
  placements: [
    { place: 18, points: 21, player: "Yam Yam",  team: "Jinga",  teamColor: "#6a9fd8" },
    { place: 17, points: 17, player: "Heidi",    team: "Ojalu",  teamColor: "#6db86d" },
    { place: 16, points: 14, player: "Carolyn",  team: "Miloa",  teamColor: "#c8922a" },
    { place: 15, points: 12, player: "Carson",   team: "Jinga",  teamColor: "#6a9fd8" },
    { place: 14, points: 11, player: "Lauren",   team: "Ojalu",  teamColor: "#6db86d" },
    { place: 13, points: 10, player: "Jaime",    team: "NA",     teamColor: "#777" },
    { place: 12, points: 9,  player: "Danny",    team: "Miloa",  teamColor: "#c8922a" },
    { place: 11, points: 8,  player: "Frannie",  team: "Ojalu",  teamColor: "#6db86d" },
    { place: 10, points: 7,  player: "Kane",     team: "Jinga",  teamColor: "#6a9fd8" },
    { place: 9,  points: 6,  player: "Brandon",  team: "Miloa",  teamColor: "#c8922a" },
    { place: 8,  points: 5,  player: "MattB",    team: "Ojalu",  teamColor: "#6db86d" },
    { place: 7,  points: 4,  player: "Josh",     team: "Jinga",  teamColor: "#6a9fd8" },
    { place: 6,  points: 3,  player: "MattG",    team: "Miloa",  teamColor: "#c8922a" },
    { place: 5,  points: 2,  player: "Sarah",    team: "Ojalu",  teamColor: "#6db86d" },
    { place: 4,  points: 1,  player: "Claire",   team: "Jinga",  teamColor: "#6a9fd8" },
    { place: 3,  points: 0,  player: "Helen",    team: "Miloa",  teamColor: "#c8922a" },
    { place: 2,  points: 0,  player: "Maddy",    team: "NA",     teamColor: "#777" },
    { place: 1,  points: 0,  player: "Bruce",    team: "NA",     teamColor: "#777" },
  ],
};
const S43_RESULTS = {
  season: 43,
  teamScores: [
    { name: "Jinga",  members: "Team Mackereth", color: "#6a9fd8", score: 56, winner: true },
    { name: "Miloa",  members: "Team Miller",    color: "#c8922a", score: 40 },
    { name: "Ojalu",  members: "Team Lestan",    color: "#6db86d", score: 35 },
    { name: "Weloki", members: "Team Wells",     color: "#c46ab0", score: 0,  na: true },
  ],
  placements: [
    { place: 18, points: 22, player: "Gabler",  team: "Jinga",  teamColor: "#6a9fd8" },
    { place: 17, points: 18, player: "Cassidy", team: "Miloa",  teamColor: "#c8922a" },
    { place: 16, points: 15, player: "Owen",    team: "Ojalu",  teamColor: "#6db86d" },
    { place: 15, points: 13, player: "Jesse",   team: "Jinga",  teamColor: "#6a9fd8" },
    { place: 14, points: 12, player: "Karla",   team: "Miloa",  teamColor: "#c8922a" },
    { place: 13, points: 11, player: "Cody",    team: "Ojalu",  teamColor: "#6db86d" },
    { place: 12, points: 10, player: "Sami",    team: "Jinga",  teamColor: "#6a9fd8" },
    { place: 11, points: 9,  player: "Noelle",  team: "NA",     teamColor: "#777" },
    { place: 10, points: 8,  player: "Ryan",    team: "Miloa",  teamColor: "#c8922a" },
    { place: 9,  points: 7,  player: "James",   team: "Ojalu",  teamColor: "#6db86d" },
    { place: 8,  points: 6,  player: "Jeanine", team: "NA",     teamColor: "#777" },
    { place: 7,  points: 5,  player: "Dwight",  team: "Miloa",  teamColor: "#c8922a" },
    { place: 6,  points: 4,  player: "Elie",    team: "Ojalu",  teamColor: "#6db86d" },
    { place: 5,  points: 3,  player: "Geo",     team: "Jinga",  teamColor: "#6a9fd8" },
    { place: 4,  points: 2,  player: "Lindsay", team: "Miloa",  teamColor: "#c8922a" },
    { place: 3,  points: 1,  player: "Nneka",   team: "Ojalu",  teamColor: "#6db86d" },
    { place: 2,  points: 0,  player: "Justine", team: "Miloa",  teamColor: "#c8922a" },
    { place: 1,  points: 0,  player: "Morriah", team: "NA",     teamColor: "#777" },
  ],
};

const HISTORICAL = { 50: S50_RESULTS, 49: S49_RESULTS, 48: S48_RESULTS, 47: S47_RESULTS, 46: S46_RESULTS, 45: S45_RESULTS, 44: S44_RESULTS, 43: S43_RESULTS };

const SEASON_WINNERS = [
  { season: 43, winner: "Jinga"  },
  { season: 44, winner: "Jinga"  },
  { season: 45, winner: "Miloa"  },
  { season: 46, winner: "Weloki" },
  { season: 47, winner: "Weloki" },
  { season: 48, winner: "Jinga"  },
  { season: 49, winner: "Jinga"  },
  { season: 50, winner: "Jinga"  },
];

function getChampionshipsThrough(season) {
  const counts = {};
  for (const s of SEASON_WINNERS) {
    if (s.season <= season) counts[s.winner] = (counts[s.winner] || 0) + 1;
  }
  return counts;
}

// ─── Storage ──────────────────────────────────────────────────────────────────
const STORAGE_KEY = "sf_s51_state";
function saveState(s) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(s)); } catch {}
}

// Confirmed finale update, December 16, 2026.
const TOKA_NAMES = new Set([
  "Aaliyah Puglia", "Thien An Nguyen", "Angelica 'Jelly' Loblack",
  "Brady Booker", "Danny 'Kilby' Kilby", "Devin Way", "Jenna Doore",
  "Maggie Nestor", "Michael Pinsky", "Patt Cannaday", "Carter Krull",
]);
const NAME_ALIASES = {
  "Daniel Kilby": "Danny 'Kilby' Kilby",
  "Jenna Greenawalt": "Jenna Doore",
  "Sharonda Renee": "Sharonda Cox",
};
function hydrateCastaways(savedCastaways = []) {
  const savedByName = new Map(
    (Array.isArray(savedCastaways) ? savedCastaways : [])
      .filter(c => c && typeof c.name === "string")
      .map(c => [NAME_ALIASES[c.name] || c.name, c])
  );
  const currentTribes = {
    Toka: ["Brady Booker", "Carter Krull", "Kristin Flickinger", "Maggie Nestor", "Michael Pinsky", "Thien An Nguyen"],
    Savu: ["Alexis Levine", "Devin Way", "Angelica 'Jelly' Loblack", "Ori Jean-Charles", "Jenna Doore"],
    Dina: ["Cristian Chavez", "Eric Macksoud", "Danny 'Kilby' Kilby", "Lewis Kelly", "Linnea Capobianco", "Sharonda Cox"],
  };
  return S51_CASTAWAYS.map((base, i) => ({
    ...base,
    draftedBy: savedByName.get(base.name)?.draftedBy ?? base.draftedBy ?? null,
    eliminationOrder: ELIMINATIONS[base.name] ?? null,
    eliminatedWeek: ELIMINATION_WEEKS[base.name] ?? null,
    tribe: (!ELIMINATIONS[base.name] || ["Brady Booker", "Kristin Flickinger", "Danny 'Kilby' Kilby", "Lewis Kelly", "Maggie Nestor", "Carter Krull", "Cristian Chavez", "Thien An Nguyen", "Michael Pinsky"].includes(base.name)) ? "Tovuto" : Object.entries(currentTribes).find(([, names]) => names.includes(base.name))?.[0] || (TOKA_NAMES.has(base.name) ? "Toka" : "Savu"),
    id: i + 1,
  }));
}

function initials(name = "") {
  return name
    .replace(/'[^']*'/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(part => part[0]?.toUpperCase())
    .join("") || "?";
}

function ordinal(n) {
  const s = ["th","st","nd","rd"], v = n % 100;
  return n + (s[(v-20)%10] || s[v] || s[0]);
}

// ─── CSS ──────────────────────────────────────────────────────────────────────
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Mono:wght@400;500&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #080c0a; color: #f0ebe0; font-family: 'DM Mono', monospace; }
  .app { min-height: 100vh; background: #080c0a; background-image: radial-gradient(ellipse at 15% 15%, rgba(60,140,80,0.06) 0%, transparent 55%), radial-gradient(ellipse at 85% 80%, rgba(40,100,60,0.05) 0%, transparent 55%); }
  .header { border-bottom: 1px solid rgba(80,160,100,0.25); padding: 0.85rem 1.5rem; display: flex; align-items: center; justify-content: space-between; gap: 1rem; background: rgba(8,12,10,0.97); position: sticky; top: 0; z-index: 100; backdrop-filter: blur(8px); flex-wrap: wrap; }
  .logo { font-family: 'Playfair Display', serif; font-size: 1.25rem; font-weight: 900; color: #5aaa72; letter-spacing: 0.04em; white-space: nowrap; }
  .logo span { color: #f0ebe0; font-weight: 700; }
  .logo sub { font-size: 0.6rem; color: #6db86d; letter-spacing: 0.12em; text-transform: uppercase; margin-left: 0.4rem; font-family: 'DM Mono', monospace; vertical-align: middle; }
  .nav { display: flex; gap: 0.25rem; flex-wrap: wrap; }
  .nav-btn { background: none; border: 1px solid transparent; color: #bbb; padding: 0.4rem 0.75rem; font-family: 'DM Mono', monospace; font-size: 0.68rem; cursor: pointer; letter-spacing: 0.08em; text-transform: uppercase; transition: all 0.2s; border-radius: 2px; white-space: nowrap; }
  .nav-btn:hover { color: #f0ebe0; border-color: rgba(90,170,114,0.3); }
  .nav-btn.active { color: #5aaa72; border-color: rgba(90,170,114,0.5); background: rgba(90,170,114,0.07); }
  .container { max-width: 1200px; margin: 0 auto; padding: 1.5rem; }
  .season-bar { display: flex; align-items: center; gap: 0.5rem; margin-bottom: 2rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(255,255,255,0.06); flex-wrap: wrap; }
  .season-label { font-size: 0.62rem; color: #bbb; letter-spacing: 0.1em; text-transform: uppercase; margin-right: 0.5rem; }
  .season-btn { font-family: 'DM Mono', monospace; font-size: 0.65rem; padding: 0.35rem 0.75rem; border-radius: 2px; cursor: pointer; letter-spacing: 0.08em; text-transform: uppercase; border: 1px solid rgba(255,255,255,0.1); background: none; color: #ccc; transition: all 0.15s; }
  .season-btn.active { background: rgba(90,170,114,0.1); border-color: rgba(90,170,114,0.4); color: #5aaa72; }
  .season-btn:hover:not(.active) { color: #f0ebe0; border-color: rgba(255,255,255,0.2); }
  .page-title { font-family: 'Playfair Display', serif; font-size: 2rem; font-weight: 900; color: #f0ebe0; margin-bottom: 0.3rem; }
  .page-subtitle { font-size: 0.68rem; color: #bbb; letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 2rem; }
  .section-title { font-size: 0.63rem; letter-spacing: 0.12em; text-transform: uppercase; color: #bbb; margin-bottom: 1rem; padding-bottom: 0.5rem; border-bottom: 1px solid rgba(255,255,255,0.06); }
  .leaderboard { display: flex; flex-direction: column; gap: 1rem; }
  .lb-card { background: rgba(255,255,255,0.025); border: 1px solid rgba(255,255,255,0.07); border-radius: 4px; padding: 1.25rem 1.5rem; display: grid; grid-template-columns: 2.5rem 1fr auto; align-items: center; gap: 1.5rem; }
  .lb-card.first { border-color: rgba(90,170,114,0.4); background: rgba(90,170,114,0.05); }
  .lb-rank { font-family: 'Playfair Display', serif; font-size: 1.5rem; font-weight: 900; color: #444; }
  .lb-card.first .lb-rank { color: #5aaa72; }
  .lb-tribe { font-size: 1rem; font-weight: 500; margin-bottom: 0.15rem; }
  .lb-tags { display: flex; flex-wrap: wrap; gap: 0.3rem; }
  .c-tag { font-size: 0.6rem; padding: 0.15rem 0.45rem; border-radius: 2px; letter-spacing: 0.05em; text-transform: uppercase; }
  .c-tag.alive { background: rgba(90,170,114,0.1); color: #6db86d; border: 1px solid rgba(90,170,114,0.2); }
  .c-tag.eliminated { background: rgba(255,255,255,0.02); color: #888; border: 1px solid rgba(255,255,255,0.06); text-decoration: line-through; }
  .lb-score { text-align: right; }
  .lb-pts { font-family: 'Playfair Display', serif; font-size: 2.2rem; font-weight: 900; line-height: 1; }
  .lb-pts-label { font-size: 0.58rem; color: #bbb; letter-spacing: 0.1em; text-transform: uppercase; margin-top: 0.1rem; }
  .castaways-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(190px,1fr)); gap: 0.9rem; margin-bottom: 2rem; }
  .castaway-card { background: rgba(255,255,255,0.025); border: 1px solid rgba(255,255,255,0.07); border-radius: 4px; overflow: hidden; position: relative; transition: border-color 0.2s; }
  .castaway-card::after { content:''; position:absolute; top:0; left:0; right:0; height:2px; }
  .castaway-card.alive::after { background: #5aaa72; }
  .castaway-card.eliminated::after { background: #555; }
  .castaway-card.rumored-player::after { background: #c8922a; }
  .castaway-card.unknown-player { opacity: 0.45; }
  .castaway-card:hover { border-color: rgba(90,170,114,0.3); }
  .c-photo-wrap { position: relative; width: 100%; aspect-ratio: 1 / 1; background: radial-gradient(circle at 50% 30%, rgba(90,170,114,0.16), rgba(255,255,255,0.03) 62%, rgba(0,0,0,0.18)); border-bottom: 1px solid rgba(255,255,255,0.06); overflow: hidden; }
  .c-photo { width: 100%; height: 100%; object-fit: cover; display: block; filter: saturate(0.96) contrast(1.02); }
  .c-photo-fallback { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-family: 'Playfair Display', serif; font-size: 2.4rem; font-weight: 900; color: rgba(240,235,224,0.72); letter-spacing: 0.04em; background: radial-gradient(circle at 50% 30%, rgba(90,170,114,0.18), rgba(255,255,255,0.04) 62%, rgba(0,0,0,0.18)); }
  .c-photo-fallback.with-photo { display: none; }
  .c-info { padding: 0.75rem 0.85rem 0.85rem; }
  .c-name { font-size: 0.75rem; font-weight: 500; margin-bottom: 0.15rem; line-height: 1.3; }
  .c-age { font-size: 0.6rem; color: #888; margin-bottom: 0.1rem; }
  .c-occ { font-size: 0.58rem; color: #5aaa72; margin-bottom: 0.2rem; font-weight: 500; line-height: 1.3; }
  .c-bio { font-size: 0.56rem; color: #ccc; margin-bottom: 0.35rem; line-height: 1.45; }
  .c-row { display: flex; justify-content: space-between; align-items: center; margin-top: 0.25rem; }
  .c-status { font-size: 0.58rem; letter-spacing: 0.08em; text-transform: uppercase; }
  .c-status.predraft { color: #888; }
  .c-status.rumored { color: #c8922a; }
  .c-status.unknown { color: #555; }
  .divider { height: 1px; background: rgba(255,255,255,0.06); margin: 1.5rem 0; }
  .action-btn { font-family: 'DM Mono', monospace; font-size: 0.68rem; padding: 0.5rem 1rem; border-radius: 2px; cursor: pointer; letter-spacing: 0.08em; text-transform: uppercase; transition: all 0.15s; border: 1px solid; margin-bottom: 1rem; background: rgba(255,255,255,0.02); border-color: rgba(255,255,255,0.1); color: #ccc; }
  .action-btn.primary { background: rgba(90,170,114,0.12); border-color: rgba(90,170,114,0.4); color: #5aaa72; }
  .action-btn.primary:hover { background: rgba(90,170,114,0.22); }
  @keyframes fadeUp { from { transform: translateY(8px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
  .panel { background: rgba(255,255,255,0.025); border: 1px solid rgba(255,255,255,0.07); border-radius: 4px; padding: 1rem 1.25rem; }
  .select, .input { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.12); color: #f0ebe0; border-radius: 3px; padding: 0.55rem 0.65rem; font-family: 'DM Mono', monospace; font-size: 0.75rem; outline: none; width: 100%; }
  .row { display:flex; gap:0.75rem; align-items:center; flex-wrap:wrap; }
  .hint { font-size:0.65rem; color:#bbb; line-height:1.5; }
  .hist-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px,1fr)); gap: 1rem; margin-bottom: 1.5rem; }
  .hist-card { background: rgba(255,255,255,0.025); border: 1px solid rgba(255,255,255,0.07); border-radius: 4px; padding: 1rem 1.25rem; }
  .hist-card.champ { border-color: rgba(90,170,114,0.4); background: rgba(90,170,114,0.06); }
  .hist-score { font-family: 'Playfair Display', serif; font-size: 1.8rem; font-weight: 900; }
  .hist-table { width: 100%; border-collapse: collapse; font-size: 0.7rem; }
  .hist-table th { text-align: left; color: #bbb; font-size: 0.58rem; letter-spacing: 0.08em; text-transform: uppercase; padding: 0.4rem 0.75rem; border-bottom: 1px solid rgba(255,255,255,0.07); font-weight: 400; }
  .hist-table td { padding: 0.45rem 0.75rem; border-bottom: 1px solid rgba(255,255,255,0.04); }
  .hist-table tr:last-child td { border-bottom: none; }
  .hist-table tr:hover td { background: rgba(255,255,255,0.02); }
  .rumor-card { background: rgba(255,255,255,0.025); border: 1px solid rgba(255,255,255,0.08); border-radius: 4px; padding: 1.1rem 1.25rem; margin-bottom: 0.75rem; position: relative; overflow: hidden; }
  .rumor-card::before { content:''; position:absolute; left:0; top:0; bottom:0; width:3px; }
  .rumor-card.confirmed::before { background: #5aaa72; }
  .rumor-card.likely::before { background: #6a9fd8; }
  .rumor-card.rumored::before { background: #c8922a; }
  .rumor-card.speculation::before { background: #888; }
  .rumor-badge { font-size: 0.55rem; letter-spacing: 0.1em; text-transform: uppercase; padding: 0.2rem 0.5rem; border-radius: 2px; display: inline-block; margin-bottom: 0.5rem; }
  .rumor-badge.confirmed { background: rgba(90,170,114,0.12); color: #5aaa72; border: 1px solid rgba(90,170,114,0.25); }
  .rumor-badge.likely { background: rgba(106,159,216,0.12); color: #6a9fd8; border: 1px solid rgba(106,159,216,0.25); }
  .rumor-badge.rumored { background: rgba(200,146,42,0.1); color: #c8922a; border: 1px solid rgba(200,146,42,0.25); }
  .rumor-badge.speculation { background: rgba(255,255,255,0.04); color: #999; border: 1px solid rgba(255,255,255,0.1); }
  .rumor-title { font-size: 0.82rem; font-weight: 500; color: #f0ebe0; margin-bottom: 0.35rem; line-height: 1.4; }
  .rumor-body { font-size: 0.68rem; color: #ccc; line-height: 1.65; }
  .rumor-source { font-size: 0.58rem; color: #666; margin-top: 0.4rem; letter-spacing: 0.06em; }
  .draft-table { width: 100%; border-collapse: collapse; font-size: 0.72rem; }
  .draft-table th { font-size: 0.58rem; letter-spacing: 0.1em; text-transform: uppercase; color: #888; padding: 0.5rem 0.85rem; border-bottom: 1px solid rgba(255,255,255,0.07); text-align: left; font-weight: 400; }
  .draft-table td { padding: 0.55rem 0.85rem; border-bottom: 1px solid rgba(255,255,255,0.04); vertical-align: top; }
  .draft-table tr:hover td { background: rgba(255,255,255,0.015); }
  @media (max-width: 700px) {
    .container { padding: 1rem; }
    .lb-card { padding: 0.9rem 1rem; grid-template-columns: 2rem 1fr auto; gap: 0.75rem; }
    .lb-rank { font-size: 1.1rem; }
    .lb-pts { font-size: 1.6rem; }
  }
`;

// ─── Splash ───────────────────────────────────────────────────────────────────
function Splash({ onDismiss }) {
  return (
    <main aria-label="Jinga championship celebration" style={{
      minHeight: "100svh", boxSizing: "border-box",
      background: "radial-gradient(ellipse at 50% 32%, #12365e 0%, #081b35 37%, #040b17 75%)",
      color: "#f4e7be", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: "clamp(1.25rem, 3vw, 2.75rem)", gap: "clamp(0.6rem, 1.8vh, 1.25rem)",
      textAlign: "center",
    }}>
      <div style={{ letterSpacing: "0.22em", textTransform: "uppercase", fontSize: "clamp(0.65rem, 1.4vw, 0.85rem)", fontWeight: 700, color: "#79d6ff" }}>
        Fantasy Survivor League · Season 51
      </div>
      <img src="/jinga-dynasty.webp" alt="Jinga — The Dynasty crest with blue-eyed tiki mask and six gold championship stars for Seasons 43, 44, 48, 49, 50 and 51. Season 51 is featured at bottom center."
        width="850" height="850" fetchPriority="high"
        style={{ display: "block", width: "min(82vw, 48vh, 450px)", maxWidth: "100%", height: "auto", filter: "drop-shadow(0 0 22px rgba(0,153,255,.24))" }} />
      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.9rem, 5.4vw, 3.75rem)", fontWeight: 900, lineHeight: 1.08, color: "#f8d679" }}>
        CHAMPIONS AGAIN
      </div>
      <div style={{ fontSize: "clamp(.85rem, 1.7vw, 1.05rem)", color: "#dce9f4", lineHeight: 1.5 }}>
        Team Mackereth has clinched the Season 51 fantasy pool championship.
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", width: "min(100%, 530px)", borderTop: "1px solid #365679", borderBottom: "1px solid #365679", padding: ".8rem 0", gap: ".5rem" }}>
        {[["6","Titles"],["4","In a row"],["66.7%","Title win rate"]].map(([value,label]) => <div key={label}>
          <div style={{ color: "#f3cd6a", fontSize: "clamp(1.5rem, 3vw, 2.25rem)", fontWeight: 900, fontFamily: "'Playfair Display', serif" }}>{value}</div>
          <div style={{ color: "#a9c9e2", marginTop: ".15rem", fontSize: "clamp(.62rem, 1.4vw, .75rem)", letterSpacing: ".08em", textTransform: "uppercase" }}>{label}</div>
        </div>)}
      </div>
      <button onClick={onDismiss} style={{
        marginTop: ".45rem", background: "#0875b5", border: "1px solid #5acaff", color: "#fff", fontWeight: 700,
        fontSize: ".85rem", letterSpacing: ".08em", textTransform: "uppercase", padding: ".95rem 2.2rem",
        borderRadius: "6px", cursor: "pointer", boxShadow: "0 0 24px #0a9eff30",
      }}>Enter League Hub</button>
    </main>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [splashDismissed, setSplashDismissed] = useState(() => {
    try { return localStorage.getItem(`sf_splash_${SPLASH_VERSION}`) === "1"; } catch { return false; }
  });
  const [page, setPage] = useState("overview");
  const [historySeason, setHistorySeason] = useState(50);

  const [draftPicks] = useState(loadDraft);
  const [storageError, setStorageError] = useState(false);
  const castaways = hydrateCastaways().map(c => {
    const pickIndex = draftPicks.indexOf(c.name);
    return { ...c, draftedBy: pickIndex >= 0 ? DRAFT_ORDER[pickIndex] : null };
  });

  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(draftPicks));
      // Keep the existing state format available for future season updates.
      saveState({ castaways: hydrateCastaways().map(c => {
        const index = draftPicks.indexOf(c.name);
        return { ...c, draftedBy: index >= 0 ? DRAFT_ORDER[index] : null };
      }) });
      setStorageError(false);
    } catch { setStorageError(true); }
  }, [draftPicks]);

  const dismissSplash = () => {
    try { localStorage.setItem(`sf_splash_${SPLASH_VERSION}`, "1"); } catch {}
    setSplashDismissed(true);
  };

  if (!splashDismissed) return (<><style>{CSS}</style><Splash onDismiss={dismissSplash} /></>);

  return (
    <>
      <style>{CSS}</style>
      <div className="app">
        <header className="header">
          <div className="logo">
            SURVIVOR<span>FANTASY</span>
            <sub>{page === "history" ? `History · S${historySeason}` : "S51 · Finale"}</sub>
          </div>
          <nav className="nav">
            {[
              { key: "overview",  label: "Overview"  },
              { key: "results",   label: "Results"    },
              { key: "scoring",   label: "Scoring"    },
              { key: "draft",     label: "Draft"      },
              { key: "castaways", label: "Cast"       },
              { key: "history",   label: "History"    },
            ].map(p => (
              <button key={p.key} className={`nav-btn ${page === p.key ? "active" : ""}`} onClick={() => setPage(p.key)}>
                {p.label}
              </button>
            ))}
          </nav>
        </header>

        <div className="container">
          {storageError && <p className="hint">Browser saving is unavailable. The confirmed draft remains available from the published site.</p>}
          {page === "overview"  && <Overview castaways={castaways} />}
          {page === "results"   && <><FinaleUpdate /><WeekTwelve /><WeekEleven /><WeekTen /><WeekNine /><WeekEight /><WeekSeven /><WeekSix /><WeekFive /><WeekFour /><WeekThree /><WeekTwo /><WeekOne /></>}
          {page === "castaways" && <Castaways castaways={castaways} />}
          {page === "draft" && <Draft castaways={castaways} picks={draftPicks} />}
          {page === "scoring" && <Scoring castaways={castaways} />}
          {page === "history"   && <History historySeason={historySeason} setHistorySeason={setHistorySeason} />}
        </div>
      </div>
    </>
  );
}

// ─── Draft page ──────────────────────────────────────────────────────────────
function Draft({ castaways, picks }) {
  return (
    <div>
      <div className="page-title">Season 51 Draft</div>
      <div className="page-subtitle">Draft complete · 5 rounds · 5 players per team</div>
      <div className="panel" style={{ marginBottom: "1.5rem" }}>
        <div className="section-title">All 20 picks confirmed</div>
        <p className="hint">All four teams have five players. Aaliyah was eliminated in Week 1 and was not drafted. Ana (Jinga) was eliminated in Week 2. Rob and Patt (both Miloa) exited in Week 3. Jenna (Weloki) exited in Week 4; Alexis (Miloa) and Linnea (Ojalu) exited in Week 5. Ori (Weloki) exited in Week 6. Brady (Miloa) exited in Week 7 and later withdrew from the jury. Kristin (Weloki) and Kilby (Ojalu) exited together in Week 8. Lewis (Weloki) exited in Week 9 after losing the Million-Dollar Coin Flip. Maggie (Ojalu) and Carter (Jinga) were voted out in Week 10. Cristian (Ojalu) was voted out in Week 11. Thien An (Jinga) was voted out in Week 12. Mike (Ojalu) finished fifth during the finale.</p>
      </div>
      <div className="section-title">Draft Board</div>
      <div style={{ overflowX: "auto", marginBottom: "1.5rem" }}>
        <table className="hist-table">
          <thead><tr><th>Pick</th><th>Round</th><th>Team</th><th>Player</th></tr></thead>
          <tbody>{DRAFT_ORDER.map((teamId, index) => {
            const team = TEAMS.find(t => t.id === teamId);
            return <tr key={index}>
              <td>{index + 1}</td><td>{Math.floor(index / 4) + 1}</td>
              <td style={{ color: team.color }}>{team.name}</td><td>{picks[index]}</td>
            </tr>;
          })}</tbody>
        </table>
      </div>
      <div className="section-title">Team Rosters</div>
      <div className="hist-grid">{TEAMS.filter(t => t.id !== 5).map(team => {
        const roster = castaways.filter(c => c.draftedBy === team.id);
        return <div className="panel" key={team.id}>
          <div style={{ color: team.color, marginBottom: "0.5rem" }}>{team.name} · {roster.length}/5</div>
          {roster.map((c, i) => <div className="hint" key={c.id} style={{ padding: "0.35rem 0" }}>{i + 1}. {c.name}</div>)}
        </div>;
      })}</div>
    </div>
  );
}

// ─── Scoring page ─────────────────────────────────────────────────────────────
function Scoring({ castaways }) {
  const total = SEASONS.find(season => season.current).totalCastaways;
  const scores = TEAMS.map(team => {
    const roster = castaways.filter(c => c.draftedBy === team.id);
    return { ...team, roster, score: roster.reduce((sum, c) => sum + calcPoints(c), 0) };
  }).sort((a, b) => b.score - a.score);
  const placements = [...castaways].sort((a, b) => {
    if (a.eliminationOrder == null && b.eliminationOrder == null) return a.name.localeCompare(b.name);
    if (a.eliminationOrder == null) return -1;
    if (b.eliminationOrder == null) return 1;
    return b.eliminationOrder - a.eliminationOrder;
  });
  return (
    <div>
      <div className="page-title">Scoring</div>
      <div className="page-subtitle">Season 51 · Finale in progress · 4 remaining · Placement-based scoring</div>
      <div className="section-title">Team Scores</div>
      <div className="hist-grid">
        {scores.map(team => {
          const rank = scores.findIndex(t => t.score === team.score) + 1;
          const tied = scores.filter(t => t.score === team.score).length > 1;
          return <div className="hist-card" key={team.id}>
            <div className="hint">{tied ? "Tied " : ""}{ordinal(rank)} place</div>
            <div className="hist-score" style={{ color: team.color, marginTop: "0.4rem" }}>{team.score}<span style={{ fontSize: "0.7rem", color: "#888", marginLeft: "0.35rem" }}>pts</span></div>
            <div style={{ color: team.color, marginTop: "0.3rem" }}>{team.name}</div>
            <div className="hint">{team.members} · {team.roster.filter(c => !c.eliminationOrder).length} of 5 remaining</div>
          </div>;
        })}
      </div>
      <div className="section-title">Complete Placement Scoring Guide — Season 51</div>
      <p className="hint" style={{ marginBottom: "0.8rem" }}>All 21 finishing positions and their point values are shown below. This is the same placement-based rule used for the current standings; final-three placements increase by two points each.</p>
      <div style={{ border: "1px solid rgba(255,255,255,0.07)", borderRadius: 4, overflowX: "auto", marginBottom: "2rem" }}>
        <table className="hist-table">
          <thead><tr><th>Final Placement</th><th>Elimination Order</th><th style={{ textAlign: "right" }}>Points</th></tr></thead>
          <tbody>
            {Array.from({ length: total }, (_, index) => {
              const finish = index + 1;
              const eliminationOrder = total - finish + 1;
              const pts = placementPoints(eliminationOrder, total);
              return (
                <tr key={finish}>
                  <td style={{ color: "#f0ebe0", fontWeight: 600 }}>{ordinal(finish)}{finish === 1 ? " · Winner" : ""}</td>
                  <td>{ordinal(eliminationOrder)} out</td>
                  <td style={{ color: "#5aaa72", textAlign: "right", fontWeight: 700 }}>{pts}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="section-title">Placement Results — Season 51</div>
      <div style={{ border: "1px solid rgba(255,255,255,0.07)", borderRadius: 4, overflowX: "auto" }}>
        <table className="hist-table">
          <thead><tr><th>Finish</th><th>Castaway</th><th>Team</th><th style={{ textAlign: "right" }}>Pts</th></tr></thead>
          <tbody>
            {placements.map(c => {
              const team = TEAMS.find(t => t.id === c.draftedBy);
              return <tr key={c.id}>
                <td style={{ color: "#f0ebe0", fontFamily: "'Playfair Display',serif", fontWeight: 900 }}>
                  {c.eliminationOrder == null ? "Still in" : ordinal(total - c.eliminationOrder + 1)}
                </td>
                <td style={{ color: "#f0ebe0" }}>{c.name}</td>
                <td style={{ color: team?.color || "#777" }}>{team?.name || "—"}</td>
                <td style={{ color: "#5aaa72", textAlign: "right", fontFamily: "'Playfair Display',serif", fontWeight: 900 }}>{calcPoints(c)}{c.eliminationOrder == null ? "*" : ""}</td>
              </tr>;
            })}
          </tbody>
        </table>
      </div>
      <p className="hint" style={{ marginTop: "1rem" }}>Scoring follows the History page: first and second eliminated = 0 points, third = 1, fourth = 2; each subsequent finish adds 1 point, with a 2-point increase for each of the final three placements. * Active castaways have provisional points based on their current minimum placement. Eliminated players' points are final.</p>
    </div>
  );
}

// ─── Overview page ────────────────────────────────────────────────────────────
function Overview({ castaways }) {
  const remaining = castaways.filter(c => !c.eliminationOrder).length;
  return (
    <div>
      <div className="page-title">Season 51</div>
      <div className="page-subtitle">Finale in progress · December 16, 2026</div>
      <div className="hist-grid">
        {[
          { label: "Remaining", value: remaining },
          { label: "Eliminated", value: castaways.length - remaining },
          { label: "Final immunity", value: "Eric Macksoud" },
        ].map(item => (
          <div className="panel" key={item.label}>
            <div className="section-title">{item.label}</div>
            <div className="hist-score">{item.value}</div>
          </div>
        ))}
      </div>
      <FinaleUpdate compact />
      <div className="section-title">Fantasy Teams</div>
      <div className="hist-grid">
        {TEAMS.map(team => {
          const roster = castaways.filter(c => c.draftedBy === team.id || c.draftedBy === team.name);
          const points = roster.reduce((sum, c) => sum + calcPoints(c), 0);
          return { ...team, roster, points };
        }).sort((a, b) => b.points - a.points).map(team => {
          const { roster, points } = team;
          return (
            <div className="panel" key={team.id}>
              <div style={{ color: team.color, marginBottom: "0.4rem" }}>{team.name}</div>
              <div className="hint">{team.members}</div>
              <div className="hint" style={{ marginTop: "0.25rem" }}>Final range: {FINAL_SCORE_RANGES[team.id].min}–{FINAL_SCORE_RANGES[team.id].max} pts</div>
              {team.id === 2 && <div style={{ color: "#6ad5ff", fontSize: "0.78rem", marginTop: "0.35rem", fontWeight: 800 }}>SEASON 51 CHAMPION · TITLE CLINCHED</div>}
              {CHAMPIONSHIP_ELIMINATED.has(team.id) && <div style={{ color: "#e2a36d", fontSize: "0.64rem", marginTop: "0.35rem", fontWeight: 600 }}>MATHEMATICALLY ELIMINATED</div>}
              {roster.length ? <>
                <div className="hist-score" style={{ margin: "0.5rem 0" }}>{points} pts</div>
                <div className="hint">{roster.filter(c => !c.eliminationOrder).length} of {roster.length} remaining</div>
                <div className="lb-tags" style={{ marginTop: "0.5rem" }}>
                  {roster.map(c => <span key={c.id} className={`c-tag ${c.eliminationOrder ? "eliminated" : "alive"}`}>{c.name}</span>)}
                </div>
              </> : <div className="hint" style={{ marginTop: "0.5rem" }}>No players drafted.</div>}
            </div>
          );
        })}
      </div>
      <p className="hint">Scoring: placement-based, matching the History page. First two eliminated earn 0, third earns 1, fourth earns 2; the final three placements receive 2-point increases. Active players have provisional points.</p>
    </div>
  );
}

// ─── Castaways page ───────────────────────────────────────────────────────────
function Castaways({ castaways }) {
  const listed = castaways.filter(c => !c.unknown);
  const unknown = castaways.filter(c => c.unknown);

  return (
    <div>
      <div className="page-title">Season 51 Cast</div>
      <div className="page-subtitle">Finale in progress · 4 remaining · 17 eliminated</div>

      <div className="section-title">Castaways — {listed.length}</div>
      <div className="castaways-grid">
        {listed.map(c => <CastawayCard key={c.id} c={c} />)}
      </div>

      {unknown.length > 0 && (
        <>
          <div className="divider" />
          <div className="section-title">Unknown — {unknown.length} slots remaining</div>
          <div className="castaways-grid">
            {unknown.map(c => <CastawayCard key={c.id} c={c} />)}
          </div>
        </>
      )}
    </div>
  );
}

function CastawayCard({ c }) {
  const cls = c.unknown ? "unknown-player" : c.eliminationOrder ? "eliminated" : "alive";
  return (
    <div className={`castaway-card ${cls}`}>
      <div className="c-photo-wrap">
        {c.photoUrl && (
          <img
            className="c-photo"
            src={c.photoUrl}
            alt={`${c.name} profile`}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={e => {
              e.currentTarget.style.display = "none";
              const fallback = e.currentTarget.nextElementSibling;
              if (fallback) fallback.style.display = "flex";
            }}
          />
        )}
        <div className={`c-photo-fallback ${c.photoUrl ? "with-photo" : ""}`}>{initials(c.name)}</div>
      </div>
      <div className="c-info">
        <div className="c-name">{c.name}</div>
        {c.age && <div className="c-age">Age {c.age}{c.hometown ? ` · ${c.hometown}` : ""}</div>}
        {c.occupation && <div className="c-occ">{c.occupation}</div>}
        <div className="hint" style={{ margin: "0.4rem 0" }}>{TEAMS.find(t => t.id === c.draftedBy)?.name || "Not drafted"}</div>
        <div className="c-row">
          <span style={{ fontSize: "0.65rem", color: c.tribe === "Toka" ? "#e8c45b" : c.tribe === "Savu" ? "#c49be8" : c.tribe === "Dina" ? "#dc7979" : "#aaa" }}>{c.tribe}</span>
          <span className={`c-tag ${c.eliminationOrder ? "eliminated" : "alive"}`}>{c.eliminationOrder ? `Out · Week ${c.eliminatedWeek}` : c.name === "Eric Macksoud" ? "Final 3 secured" : "In the game"}</span>
        </div>
        {c.eliminationOrder && <div className="hint" style={{ marginTop: "0.4rem" }}>{ordinal(22 - c.eliminationOrder)} place · {calcPoints(c)} fantasy points</div>}
      </div>
    </div>
  );
}

// ─── Weekly results ───────────────────────────────────────────────────────────
function FinaleUpdate({ compact = false }) {
  return (
    <div style={{ marginBottom: "1.5rem" }}>
      {!compact && <><div className="page-title">Season 51 Finale</div><div className="page-subtitle">Heavy Is the Head That Wears the Crown · December 16, 2026</div></>}
      <div className="section-title">Finale Update · In Progress</div>
      <div className="panel" style={{ borderColor: "#3289c7", background: "rgba(12,35,61,0.38)" }}>
        <div style={{ fontSize: "1.1rem", marginBottom: "0.6rem", color: "#80d9ff", fontWeight: 800 }}>Jinga (Team Mackereth) has clinched its sixth fantasy championship!</div>
        <ul className="hint" style={{ paddingLeft: "1.2rem", marginTop: "0.8rem", lineHeight: 1.9 }}>
          <li>Sharonda Cox won the final-five immunity challenge.</li>
          <li>Michael Pinsky (Ojalu / Team Lestan) was voted out in fifth place, earning 15 fantasy points.</li>
          <li>Eric Macksoud (Jinga) won final-four immunity, guaranteeing a seat at Final Tribal Council. He will decide who competes in fire-making.</li>
          <li>Jelly, Eric, Devin and Sharonda remain. Fire-making and the jury vote are pending.</li>
          <li>Jinga will finish with 60–68 fantasy points; Ojalu's final total is 53. Jinga wins in every remaining scenario.</li>
        </ul>
      </div>
    </div>
  );
}

function WeekTwelve({ compact = false }) {
  return (
    <div style={{ marginBottom: "1.5rem" }}>
      {!compact && <><div className="page-title">Week 12</div><div className="page-subtitle">My Time Is Up · December 9, 2026</div></>}
      <div className="section-title">Week 12 Results</div>
      <div className="panel">
        <div style={{ fontSize: "1rem", marginBottom: "0.6rem" }}>Thien An Nguyen (Jinga / Team Mackereth) was voted out 4–2 over Eric Macksoud, finishing in 6th place with 14 fantasy points.</div>
        <ul className="hint" style={{ paddingLeft: "1.2rem", marginTop: "0.8rem", lineHeight: 1.9 }}>
          <li>Jelly won the loved-ones reward and invited Mike and Sharonda to join her.</li>
          <li>Michael Pinsky won his third individual immunity challenge of the season.</li>
          <li>Jelly, Mike, Sharonda and Eric voted for Thien An; Devin and Thien An voted for Eric.</li>
          <li>Five castaways remain, each with 15 provisional fantasy points. Jinga leads Ojalu 56–53 heading into the December 16 finale.</li>
          <li>Only Jinga (Team Mackereth) and Ojalu (Team Lestan) remain in championship contention.</li>
        </ul>
        <a className="hint" style={{ color: "#6a9fd8", display: "inline-block", marginTop: "0.8rem" }} href="https://truedorktimes.com/s51/boxscores/e12.htm" target="_blank" rel="noopener noreferrer">Week 12 recap ↗</a>
      </div>
    </div>
  );
}

function WeekEleven({ compact = false }) {
  return (
    <div style={{ marginBottom: "1.5rem" }}>
      {!compact && <><div className="page-title">Week 11</div><div className="page-subtitle">My Fangs Feel a Little Sharp Today · December 2, 2026</div></>}
      <div className="section-title">Week 11 Results</div>
      <div className="panel">
        <div style={{ fontSize: "1rem", marginBottom: "0.6rem" }}>Cristian Chavez (Ojalu / Team Lestan) was voted out in 7th place and finished with 13 fantasy points.</div>
        <ul className="hint" style={{ paddingLeft: "1.2rem", marginTop: "0.8rem", lineHeight: 1.9 }}>
          <li>Sharonda Cox won individual immunity and used Safety Without Choice to send Devin back to camp before the vote.</li>
          <li>Cristian left with the unused idol Carter had passed to him before the previous Tribal Council.</li>
          <li>Six castaways remain, each with 14 provisional fantasy points. Jinga leads Ojalu 54–52.</li>
        </ul>
        <a className="hint" style={{ color: "#6a9fd8", display: "inline-block", marginTop: "0.8rem" }} href="https://ew.com/survivor-51-recap-episode-11-best-episode-of-the-season-12293818" target="_blank" rel="noopener noreferrer">Week 11 recap ↗</a>
      </div>
    </div>
  );
}

function WeekTen({ compact = false }) {
  return (
    <div style={{ marginBottom: "1.5rem" }}>
      {!compact && <><div className="page-title">Week 10</div><div className="page-subtitle">Sorting Hogs · November 25, 2026</div></>}
      <div className="section-title">Week 10 Results</div>
      <div className="panel">
        <div style={{ fontSize: "1rem", marginBottom: "0.6rem" }}>Maggie Nestor (Ojalu / Team Lestan) and Carter Krull (Jinga / Team Mackereth) were voted out at separate Tribal Councils.</div>
        <ul className="hint" style={{ paddingLeft: "1.2rem", marginTop: "0.8rem", lineHeight: 1.9 }}>
          <li>Michael Pinsky won the first immunity challenge. Maggie finished 9th with 11 fantasy points after a 7–1–1 vote.</li>
          <li>Cristian Chavez won the second immunity challenge. Carter finished 8th with 12 fantasy points after a 5–2–1 vote. Episode 11 revealed that he had passed his idol to Cristian before Tribal Council.</li>
          <li>Thien An Nguyen survived the second vote. Seven castaways remain, each with 13 provisional fantasy points.</li>
        </ul>
        <a className="hint" style={{ color: "#6a9fd8", display: "inline-block", marginTop: "0.8rem" }} href="https://www.paramountplus.com/sneak-peak/survivor-season-51-episode-10-recap/" target="_blank" rel="noopener noreferrer">Official Week 10 recap ↗</a>
      </div>
    </div>
  );
}

function WeekNine({ compact = false }) {
  return (
    <div style={{ marginBottom: "1.5rem" }}>
      {!compact && <><div className="page-title">Week 9</div><div className="page-subtitle">Wilder Than a Cat in a Bathtub · November 18, 2026</div></>}
      <div className="section-title">Week 9 Results</div>
      <div className="panel">
        <div style={{ fontSize: "1rem", marginBottom: "0.6rem" }}>Lewis Kelly (Weloki / Team Wells) was eliminated after losing the Million-Dollar Coin Flip at Tribal Council.</div>
        <p className="hint">10th place · 10 final fantasy points · 9 remain</p>
        <ul className="hint" style={{ paddingLeft: "1.2rem", marginTop: "0.8rem", lineHeight: 1.9 }}>
          <li>Carter Krull won individual immunity.</li>
          <li>Lewis chose to risk his position on the Million-Dollar Coin Flip; the losing result eliminated him without a vote.</li>
          <li>The nine remaining castaways now carry 11 provisional fantasy points each.</li>
          <li>Weloki (Team Wells) and Miloa (Team Miller) are mathematically eliminated from championship contention.</li>
        </ul>
        <a className="hint" style={{ color: "#6a9fd8", display: "inline-block", marginTop: "0.8rem" }} href="https://www.paramountplus.com/sneak-peak/survivor-season-51-episode-9-recap/" target="_blank" rel="noopener noreferrer">Official Week 9 recap ↗</a>
      </div>
    </div>
  );
}

function WeekEight({ compact = false }) {
  return (
    <div style={{ marginBottom: "1.5rem" }}>
      {!compact && <><div className="page-title">Week 8</div><div className="page-subtitle">Load the Ark, Two by Two · November 11, 2026</div></>}
      <div className="section-title">Week 8 Results</div>
      <div className="panel">
        <div style={{ fontSize: "1rem", marginBottom: "0.6rem" }}>Kristin Flickinger (Weloki) and Danny 'Kilby' Kilby (Ojalu) were eliminated together by the only valid vote.</div>
        <p className="hint">Kristin: 12th place · 8 points · Kilby: 11th place · 9 points · 10 remain</p>
        <ul className="hint" style={{ paddingLeft: "1.2rem", marginTop: "0.8rem", lineHeight: 1.9 }}>
          <li>Lewis and Sharonda won immunity and reward as a pair.</li>
          <li>Jelly played her idol, protecting herself and Devin and cancelling eight votes.</li>
          <li>Cristian's successful Shot in the Dark protected him and Carter; Kristin's was unsuccessful.</li>
          <li>Devin's vote eliminated Kristin and Kilby together. Kristin's torch was snuffed first, then Kilby's; fantasy placements follow that order.</li>
          <li>Brady withdrew from the jury to address his thumb injury; Kristin and Kilby joined the jury.</li>
          <li>The 10 active castaways now have 10 provisional fantasy points each.</li>
        </ul>
        <a className="hint" style={{ color: "#6a9fd8", display: "inline-block", marginTop: "0.8rem" }} href="https://www.paramountplus.com/sneak-peak/survivor-season-51-episode-8-recap/" target="_blank" rel="noopener noreferrer">Official Week 8 recap ↗</a>
      </div>
    </div>
  );
}

function WeekSeven({ compact = false }) {
  return (
    <div style={{ marginBottom: "1.5rem" }}>
      {!compact && <><div className="page-title">Week 7</div><div className="page-subtitle">The Girl at the Prom · November 4, 2026</div></>}
      <div className="section-title">Week 7 Results</div>
      <div className="panel">
        <div style={{ fontSize: "1rem", marginBottom: "0.6rem" }}>Brady Booker (Miloa) was voted out, 9–4 over Eric Macksoud.</div>
        <p className="hint">13th place · 7 final fantasy points · 12 castaways remain</p>
        <ul className="hint" style={{ paddingLeft: "1.2rem", marginTop: "0.8rem", lineHeight: 1.9 }}>
          <li>The tribes merged into Tovutu; 10 of 13 players earned the merge feast.</li>
          <li>Michael Pinsky won the first individual immunity challenge.</li>
          <li>Brady became the first member of the jury following a live Tribal Council.</li>
          <li>Active castaways now have 8 provisional fantasy points; standings reflect all nine departures.</li>
        </ul>
        <a className="hint" style={{ color: "#6a9fd8", display: "inline-block", marginTop: "0.8rem" }} href="https://www.paramountplus.com/sneak-peak/survivor-season-51-episode-7-recap/" target="_blank" rel="noopener noreferrer">Official Week 7 recap ↗</a>
      </div>
    </div>
  );
}

// ─── Week 6 ───────────────────────────────────────────────────────────────────
function WeekSix({ compact = false }) {
  return (
    <div style={{ marginBottom: "1.5rem" }}>
      {!compact && <><div className="page-title">Week 6</div><div className="page-subtitle">I Love Crying · October 28, 2026</div></>}
      <div className="section-title">Week 6 Results</div>
      <div className="panel">
        <div style={{ fontSize: "1rem", marginBottom: "0.6rem" }}>Ori Jean-Charles (Weloki) was voted out, 2–0.</div>
        <p className="hint">14th place · 6 final fantasy points · 13 castaways remain</p>
        <ul className="hint" style={{ paddingLeft: "1.2rem", marginTop: "0.8rem", lineHeight: 1.9 }}>
          <li>Toka and Dina won immunity; Savu returned to Tribal Council.</li>
          <li>Ori played his Shot in the Dark and drew Not Safe, giving up his vote.</li>
          <li>Devin and Jelly voted for Ori. Jelly kept her immunity idol.</li>
          <li>Kristin received a tethered idol on Exile Island.</li>
          <li>Active castaways now have 7 provisional fantasy points; standings reflect all eight departures.</li>
        </ul>
        <a className="hint" style={{ color: "#6a9fd8", display: "inline-block", marginTop: "0.8rem" }} href="https://www.paramountplus.com/sneak-peak/survivor-season-51-episode-6-recap/" target="_blank" rel="noopener noreferrer">Official Week 6 recap ↗</a>
      </div>
    </div>
  );
}

// ─── Week 5 ───────────────────────────────────────────────────────────────────
function WeekFive({ compact = false }) {
  return (
    <div style={{ marginBottom: "1.5rem" }}>
      {!compact && <><div className="page-title">Week 5</div><div className="page-subtitle">Not Here to Get a Pedicure · October 21, 2026</div></>}
      <div className="section-title">Week 5 Results</div>
      <div className="panel">
        <div style={{ fontSize: "1rem", marginBottom: "0.6rem" }}>Alexis Levine (Miloa) and Linnea Capobianco (Ojalu) were voted out.</div>
        <p className="hint">Alexis: 16th place · Linnea: 15th place · 14 castaways remain</p>
        <ul className="hint" style={{ paddingLeft: "1.2rem", marginTop: "0.8rem", lineHeight: 1.9 }}>
          <li>Double elimination: Savu voted out Alexis; Dina voted out Linnea.</li>
          <li>Maggie gave two extra votes to Lewis and Kilby, creating a 4–4 deadlock at Dina.</li>
          <li>After the tied revote, Dina chose Linnea rather than risk drawing rocks.</li>
          <li>Fantasy standings and active castaway provisional points now reflect seven eliminations.</li>
        </ul>
        <a className="hint" style={{ color: "#6a9fd8", display: "inline-block", marginTop: "0.8rem" }} href="https://www.tvinsider.com/1298773/survivor-51-episode-5-recap-rock-draw-double-elimination-voted-out-jeff-probst/" target="_blank" rel="noopener noreferrer">Week 5 recap ↗</a>
      </div>
    </div>
  );
}

// ─── Week 4 ───────────────────────────────────────────────────────────────────
function WeekFour({ compact = false }) {
  return (
    <div style={{ marginBottom: "1.5rem" }}>
      {!compact && <><div className="page-title">Week 4</div><div className="page-subtitle">That's the Magic of Survivor · October 14, 2026</div></>}
      <div className="section-title">Week 4 Results</div>
      <div className="panel">
        <div style={{ fontSize: "1rem", marginBottom: "0.6rem" }}>Jenna Doore (Weloki) was voted out.</div>
        <p className="hint">17th place · Savu · 16 castaways remained</p>
        <ul className="hint" style={{ paddingLeft: "1.2rem", marginTop: "0.8rem", lineHeight: 1.9 }}>
          <li>Tribe swap formed three tribes: Toka, Savu, and Dina.</li>
          <li>Dina and Toka won immunity; Savu attended Tribal Council.</li>
          <li>Jenna was voted out by a 4–1 vote.</li>
        </ul>
        <a className="hint" style={{ color: "#6a9fd8", display: "inline-block", marginTop: "0.8rem" }} href="https://www.paramountplus.com/sneak-peak/survivor-season-51-episode-4-recap/" target="_blank" rel="noopener noreferrer">Official Week 4 recap ↗</a>
      </div>
    </div>
  );
}

// ─── Week 3 ───────────────────────────────────────────────────────────────────
function WeekThree({ compact = false }) {
  return (
    <div style={{ marginBottom: "1.5rem" }}>
      {!compact && <>
        <div className="page-title">Week 3</div>
        <div className="page-subtitle">What I’m Smellin’ Is Stinky · October 7, 2026</div>
      </>}
      <div className="section-title">Week 3 Results</div>
      <div className="panel">
        <div style={{ fontSize: "1rem", marginBottom: "0.6rem" }}>Rob Antonson and Patt Cannaday (both Miloa) exited.</div>
        <p className="hint">Rob: 19th place · voluntary departure · Patt: 18th place · voted out · 17 remain</p>
        <ul className="hint" style={{ paddingLeft: "1.2rem", marginTop: "0.8rem", lineHeight: 1.9 }}>
          <li>Rob left voluntarily over concerns about a foot injury; his exit occurred before the immunity challenge.</li>
          <li>Carter Krull moved from Savu to Toka in a mutiny twist; Lewis Kelly was also on Toka.</li>
          <li>Savu won immunity; Toka attended Tribal Council.</li>
          <li>Patt was blindsided at Tribal Council.</li>
          <li>17 remaining castaways earned 1 Week 3 fantasy point. Rob and Patt earned 0 for Week 3, retaining their prior points.</li>
        </ul>
        <a className="hint" style={{ color: "#6a9fd8", display: "inline-block", marginTop: "0.8rem" }} href="https://www.tvline.com/2280490/survivor-51-recap-episode-3-rob-quits-patt-voted-out/" target="_blank" rel="noopener noreferrer">Week 3 recap ↗</a>
      </div>
    </div>
  );
}

// ─── Week 2 ───────────────────────────────────────────────────────────────────
function WeekTwo({ compact = false }) {
  return (
    <div style={{ marginBottom: "1.5rem" }}>
      {!compact && <>
        <div className="page-title">Week 2</div>
        <div className="page-subtitle">Weaponized Honesty · September 30, 2026</div>
      </>}
      <div className="section-title">Week 2 Results</div>
      <div className="panel">
        <div style={{ fontSize: "1rem", marginBottom: "0.6rem" }}>Ana Sani (Jinga) was voted out.</div>
        <p className="hint">20th place · Savu · 0 fantasy points · 19 castaways remain</p>
        <ul className="hint" style={{ paddingLeft: "1.2rem", marginTop: "0.8rem", lineHeight: 1.9 }}>
          <li>Toka won immunity; Savu attended Tribal Council.</li>
          <li>Ana was eliminated in the second vote of the season.</li>
          <li>Rob Antonson attempted to vote for himself, but self-voting is prohibited.</li>
          <li>Brady Booker injured his thumb but remained in the game.</li>
          <li>Lewis Kelly returned from Exile Island to join Toka.</li>
          <li>All 19 remaining castaways earned 1 Week 2 fantasy point.</li>
        </ul>
        <a className="hint" style={{ color: "#6a9fd8", display: "inline-block", marginTop: "0.8rem" }} href="https://www.paramountplus.com/sneak-peak/survivor-season-51-episode-2-recap/" target="_blank" rel="noopener noreferrer">Official Week 2 recap ↗</a>
      </div>
    </div>
  );
}

// ─── Week 1 ───────────────────────────────────────────────────────────────────
function WeekOne({ compact = false }) {
  return (
    <div style={{ marginBottom: "1.5rem" }}>
      {!compact && <>
        <div className="page-title">Week 1</div>
        <div className="page-subtitle">Permanent Uncertainty · September 23, 2026</div>
      </>}
      <div className="section-title">Week 1 Results</div>
      <div className="panel">
        <div style={{ fontSize: "1rem", marginBottom: "0.6rem" }}>Aaliyah Puglia was voted out first.</div>
        <p className="hint">21st place · Toka · 0 fantasy points</p>
        <ul className="hint" style={{ paddingLeft: "1.2rem", marginTop: "0.8rem", lineHeight: 1.9 }}>
          <li>Savu won the first immunity challenge.</li>
          <li>Rob found a hidden immunity idol.</li>
          <li>Lewis spent the premiere on Exile Island and remains in the game.</li>
          <li>Aaliyah and Jenna played unsuccessful Shots in the Dark.</li>
        </ul>
        <a className="hint" style={{ color: "#6a9fd8", display: "inline-block", marginTop: "0.8rem" }} href="https://www.paramountplus.com/sneak-peak/survivor-season-51-episode-1-recap/" target="_blank" rel="noopener noreferrer">Official Week 1 recap ↗</a>
      </div>
    </div>
  );
}

// ─── History page ─────────────────────────────────────────────────────────────
function History({ historySeason, setHistorySeason }) {
  const data = HISTORICAL[historySeason];
  const champs = getChampionshipsThrough(historySeason);
  const sorted = data ? [...data.teamScores].sort((a,b) => (b.score||0)-(a.score||0)) : [];

  return (
    <div>
      <div className="page-title">History</div>
      <div className="page-subtitle">Past season results</div>
      <div className="season-bar">
        <span className="season-label">Season</span>
        {[50,49,48,47,46,45,44,43].map(id => (
          <button key={id} className={`season-btn ${historySeason === id ? "active" : ""}`} onClick={() => setHistorySeason(id)}>{id}</button>
        ))}
      </div>

      {data ? (
        <>
          <div className="section-title">Season {historySeason} — Team Scores</div>
          <div className="hist-grid">
            {sorted.map((t, i) => (
              <div key={t.name} className={`hist-card ${t.winner ? "champ" : ""}`}>
                <div style={{ fontSize: "0.62rem", color: t.winner ? "#5aaa72" : "#777", marginBottom: "0.25rem" }}>
                  {t.winner ? "🏆 Champion" : ordinal(i+1) + " Place"}
                </div>
                <div className="hist-score" style={{ color: t.na ? "#444" : t.color }}>{t.na ? "—" : t.score}{!t.na && <span style={{ fontSize: "0.7rem", color: "#777", marginLeft: "0.35rem" }}>pts</span>}</div>
                <div style={{ fontSize: "0.82rem", color: t.color, marginTop: "0.25rem", fontWeight: 500 }}>{t.name}</div>
                <div style={{ fontSize: "0.62rem", color: "#777" }}>{t.members}</div>
                {(champs[t.name]||0) > 0 && <div style={{ fontSize: "0.6rem", color: "#5aaa72", marginTop: "0.3rem", letterSpacing: "0.08em" }}>{"★".repeat(champs[t.name])}</div>}
                {t.na && <div style={{ fontSize: "0.6rem", color: "#555", marginTop: "0.25rem" }}>Did not participate</div>}
              </div>
            ))}
          </div>

          <div className="section-title">Placement Results — Season {historySeason}</div>
          <div style={{ border: "1px solid rgba(255,255,255,0.07)", borderRadius: 4, overflow: "hidden" }}>
            <table className="hist-table">
              <thead><tr><th>Finish</th><th>Castaway</th><th>Team</th><th style={{ textAlign:"right" }}>Pts</th></tr></thead>
              <tbody>
                {[...data.placements].sort((a,b) => b.place - a.place).map(p => {
                  const total = SEASONS.find(s => s.id === historySeason)?.totalCastaways || 18;
                  const finishPos = total - p.place + 1;
                  return (
                    <tr key={p.place}>
                      <td style={{ color:"#f0ebe0", fontFamily:"'Playfair Display',serif", fontWeight:900 }}>{ordinal(finishPos)}</td>
                      <td style={{ color:"#f0ebe0" }}>{p.player}</td>
                      <td style={{ color: p.team==="NA" ? "#555" : p.teamColor }}>{p.team==="NA" ? "—" : p.team}</td>
                      <td style={{ color:"#5aaa72", textAlign:"right", fontFamily:"'Playfair Display',serif", fontWeight:900 }}>{p.points}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <div className="hint">No data for this season.</div>
      )}
    </div>
  );
}




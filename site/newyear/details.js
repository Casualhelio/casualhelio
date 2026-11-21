/* =====================================================================
   EVENT DETAILS — edit this block. Everything on the page reads from it.
   Values marked SAMPLE are placeholders to replace.
   Guest name comes from the link:  index.html?to=Mr.%20Bold
   ===================================================================== */
const INVITE = {
  host: "Nest Group",                      // shown in capitals on the page
  title: "New Year Party",
  year: "2027",
  start: "2026-12-25T18:00:00",            // SAMPLE  date and start time (local time)
  end:   "2026-12-25T23:59:00",            // SAMPLE  end time, used for the calendar file
  venueName: "Venue Name",                 // SAMPLE
  venueAddress: "Street address, City",    // SAMPLE
  mapsUrl: "",                             // optional: paste a Google Maps link; empty = search the address
  dressCode: "Black tie, with a touch of gold.",   // SAMPLE
  program: [                               // SAMPLE  time, title, short note
    ["18:00", "Welcome drinks", "Arrival, red carpet and photos"],
    ["19:00", "Dinner", "Opening toast and a seated dinner"],
    ["20:30", "Awards", "Celebrating the people of the year"],
    ["21:30", "Live show", "Music and surprise performances"],
    ["22:30", "Dance floor", "Until the last song"]
  ],
  rsvpBy: "15 December 2026",              // SAMPLE
  rsvpEmail: "events@example.com",         // SAMPLE  replies are sent here by email...
  rsvpUrl: "",                             // ...or paste a form link to use that instead
  music: "assets/music.mp3",               // starts when the seal is tapped; leave empty for no music
  musicStart: 0.4,                         // seconds to skip at the start of the track
  musicVolume: 0.8,                        // 0 to 1
  defaultGuest: "Guest"
};

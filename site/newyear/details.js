/* =====================================================================
   EVENT DETAILS — edit this block. Everything on the page reads from it.
   Guest name comes from the link:  index.html?to=Mr.%20Bold
   ===================================================================== */
const INVITE = {
  host: "Nest Group",                      // shown in capitals on the page
  title: "New Year Party",
  year: "2027",
  start: "2026-12-18T18:00:00",            // date and start time (local time)
  end:   "2026-12-19T02:00:00",            // ASSUMED end time (after-party starts 00:00); only used for the "Add to calendar" entry
  venueName: "Mellow Lounge & Terrace",
  venuePlace: "Encanto Centro Mall & Residence",   // the building, shown on its own line
  venueAddress: "Narnii Rd, SBD - 3 khoroo, Ulaanbaatar 14252",
  mapsUrl: "",                             // optional: paste a Google Maps link; empty = search the name and address
  dressCode: "Business Festive",
  program: [                               // time, title, optional second line
    ["18:00", "Guest Reception", "Welcome Cocktails & Photo Session"],
    ["19:00", "Official Opening Ceremony", ""],
    ["20:00", "Gala Dinner", ""],
    ["21:00", "Awards Ceremony", "Recognition of Outstanding Achievements"],
    ["22:00", "Live Entertainment", "Special Performances"],
    ["23:00", "Dancing", ""],
    ["00:00", "After-Party", ""]
  ],
  // RSVP: not provided yet. The "Will you join us?" section stays hidden until
  // rsvpEmail or rsvpUrl is filled in. rsvpBy is the reply-by date shown there.
  rsvpBy: "",
  rsvpEmail: "",                           // replies are sent here by email...
  rsvpUrl: "",                             // ...or paste a form link to use that instead
  // Music: Sia, "Snowman". assets/music.mp3 is a copy already cut to begin at 0:40 of the
  // song, so it starts there on every phone without having to jump ahead in the file.
  music: "assets/music.mp3?v=2",           // starts when the seal is tapped; leave empty for no music
  musicStart: 0,                           // extra seconds to skip at the start of that file
  musicVolume: 0.8,                        // 0 to 1
  defaultGuest: "Guest"
};

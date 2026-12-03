/* =====================================================================
   EDIT THIS FILE TO FILL IN THE PORTFOLIO
   ---------------------------------------------------------------------
   1. Put photos in the  images/  folder (JPG, about 2000px wide).
   2. Change each "src" below to match the file name.
   3. Replace the sample titles, places, stories and camera settings.
   Any photo whose file is missing shows a coloured placeholder instead,
   so the site never looks broken while you are filling it in.
   ===================================================================== */

const SITE = {
  name: "Syed Mohammed Meeran",      // Photographer's name as it should appear
  instagram: "meeranss",
  heroImage: "images/hero.jpg",      // Large banner photo at the top
};

const PHOTOS = [
  {
    src: "images/tiger.jpg",
    title: "Monsoon Monarch",
    category: "Big Cats",
    place: "Sample location — replace me",
    story: "Sample story: after four mornings of waiting at a waterhole, she walked out of the rain and paused for a single look back.",
    exif: { Camera: "Your camera", Lens: "600mm f/4", Aperture: "f/4", Shutter: "1/800s", ISO: "1600" },
    color: ["#c26a2a", "#3b2414"],
    tall: true,
  },
  {
    src: "images/kingfisher.jpg",
    title: "The Dive",
    category: "Birds",
    place: "Sample location — replace me",
    story: "Sample story: a perch, a stream, and two hundred frames to catch the split second before the strike.",
    exif: { Camera: "Your camera", Lens: "500mm f/5.6", Aperture: "f/6.3", Shutter: "1/4000s", ISO: "800" },
    color: ["#1f7a8c", "#0b2a33"],
  },
  {
    src: "images/elephant.jpg",
    title: "Matriarch's Walk",
    category: "Mammals",
    place: "Sample location — replace me",
    story: "Sample story: the herd crossed at dusk, the oldest female leading with unhurried certainty.",
    exif: { Camera: "Your camera", Lens: "100-400mm", Aperture: "f/5.6", Shutter: "1/500s", ISO: "2000" },
    color: ["#7d7461", "#2a2720"],
  },
  {
    src: "images/leopard.jpg",
    title: "Eyes in the Canopy",
    category: "Big Cats",
    place: "Sample location — replace me",
    story: "Sample story: only the flick of a tail gave him away among the branches.",
    exif: { Camera: "Your camera", Lens: "600mm f/4", Aperture: "f/4", Shutter: "1/640s", ISO: "3200" },
    color: ["#b58b3c", "#2e2410"],
  },
  {
    src: "images/hornbill.jpg",
    title: "Forest Gardener",
    category: "Birds",
    place: "Sample location — replace me",
    story: "Sample story: hornbills scatter seeds across the forest — this one paused mid-meal on a fig tree.",
    exif: { Camera: "Your camera", Lens: "500mm f/5.6", Aperture: "f/5.6", Shutter: "1/1000s", ISO: "1250" },
    color: ["#a33b2b", "#2b0f0b"],
    tall: true,
  },
  {
    src: "images/croc.jpg",
    title: "Still Water",
    category: "Reptiles",
    place: "Sample location — replace me",
    story: "Sample story: a mugger crocodile, perfectly still, only its eyes above the surface.",
    exif: { Camera: "Your camera", Lens: "200-600mm", Aperture: "f/6.3", Shutter: "1/1250s", ISO: "500" },
    color: ["#4e6b3a", "#161f10"],
  },
  {
    src: "images/landscape.jpg",
    title: "Where the Mist Lives",
    category: "Landscapes",
    place: "Sample location — replace me",
    story: "Sample story: first light over the hills, the valley still asleep under cloud.",
    exif: { Camera: "Your camera", Lens: "24-70mm", Aperture: "f/11", Shutter: "1/60s", ISO: "100" },
    color: ["#5b7a99", "#1a2633"],
  },
  {
    src: "images/owl.jpg",
    title: "Night Watch",
    category: "Birds",
    place: "Sample location — replace me",
    story: "Sample story: a spotted owlet at its roost hole, watching me as closely as I watched it.",
    exif: { Camera: "Your camera", Lens: "500mm f/5.6", Aperture: "f/5.6", Shutter: "1/250s", ISO: "6400" },
    color: ["#8a6d4b", "#231a10"],
  },
  {
    src: "images/deer.jpg",
    title: "Golden Hour Grazers",
    category: "Mammals",
    place: "Sample location — replace me",
    story: "Sample story: spotted deer in the meadow, backlit by the last ten minutes of sun.",
    exif: { Camera: "Your camera", Lens: "100-400mm", Aperture: "f/5.6", Shutter: "1/1000s", ISO: "400" },
    color: ["#d19a3a", "#3a2608"],
    tall: true,
  },
];

const STORIES = [
  {
    title: "Four mornings at the waterhole",
    meta: "Sample field note · Big cats",
    text: "Replace with a short story from the field: where you were, what you waited for, what went wrong, and what finally happened. Photographers love the process as much as the picture.",
    photo: 0,
  },
  {
    title: "Learning a kingfisher's routine",
    meta: "Sample field note · Birds",
    text: "Replace with a story about patience and fieldcraft — how studying one bird's habits over days made the shot possible.",
    photo: 1,
  },
  {
    title: "Ethics before the frame",
    meta: "Sample field note · Practice",
    text: "Replace with your thoughts on ethical wildlife photography: distance, nesting birds, sharing locations, and respecting forest rules.",
    photo: 6,
  },
];

const GEAR = [
  { icon: "📷", name: "Camera body", detail: "Replace with your main body" },
  { icon: "🔭", name: "Super-telephoto", detail: "e.g. 600mm f/4 — for shy subjects" },
  { icon: "🔍", name: "Zoom telephoto", detail: "e.g. 100-400mm — for safaris" },
  { icon: "🌄", name: "Wide-angle", detail: "e.g. 24-70mm — habitat & landscapes" },
  { icon: "🪵", name: "Support", detail: "Beanbag, gimbal head, tripod" },
  { icon: "🎒", name: "Fieldcraft", detail: "Camouflage hide, rain cover, patience" },
];

/* =====================================================================
   EDIT THIS FILE TO FILL IN THE PORTFOLIO
   ---------------------------------------------------------------------
   1. Put photos in the  images/  folder (JPG, about 2000px wide).
   2. Make each "src" below match a file name.
   3. Fill in the place, the story and the camera settings.
   A photo whose file is missing shows a coloured placeholder instead,
   so the site never looks broken while you fill it in.
   ===================================================================== */

const SITE = {
  name: "Syed Mohamed Meeran",       // Photographer's name as it should appear
  instagram: "storiesinpixels_24",
  heroImage: "images/hero.jpg",      // Large banner photo at the top
};

// Settings shown for a photo until the real ones are filled in.
const ADD = { Camera: "—", Lens: "—", Aperture: "—", Shutter: "—", ISO: "—" };

const PHOTOS = [
  {
    src: "images/egret-golden-hour.jpg",
    title: "Golden Lift-off",
    category: "Birds",
    place: "Add location",
    story: "An egret rises from the marsh as the last light turns the water to gold, droplets trailing from its feet.",
    exif: ADD,
    color: ["#d8a032", "#2a1a06"],
    tall: true,
  },
  {
    src: "images/forest-road.jpg",
    title: "The Road Less Travelled",
    category: "Mammals",
    place: "Add location",
    story: "Blue hour on a forest road. A lone wanderer steps out from the trees, small against the towering canopy.",
    exif: ADD,
    color: ["#2c4a63", "#0a141d"],
  },
  {
    src: "images/darter-sunset.jpg",
    title: "Sentinel at Sunset",
    category: "Birds",
    place: "Add location",
    story: "A darter keeps watch from a dead branch while the sun melts into the lake behind it.",
    exif: ADD,
    color: ["#e8b52e", "#5a3a08"],
  },
  {
    src: "images/spotted-owlet.jpg",
    title: "Peek-a-boo",
    category: "Birds",
    place: "Add location",
    story: "A spotted owlet peers around the trunk, half hidden by leaves, curious about who is watching whom.",
    exif: ADD,
    color: ["#5d7a4a", "#1c2614"],
    tall: true,
  },
  {
    src: "images/raptor-silhouette.jpg",
    title: "Shadow on the Branch",
    category: "Fine Art",
    place: "Add location",
    story: "Against a bright white sky, a raptor becomes pure shape: a silhouette on a tangle of branches.",
    exif: ADD,
    color: ["#e9e9e6", "#3a3a38"],
  },
  {
    src: "images/egret-wetland.jpg",
    title: "Small in the Wild",
    category: "Landscapes",
    place: "Add location",
    story: "A tiny egret at the water's edge, dwarfed by the dark trees around the wetland at dusk.",
    exif: ADD,
    color: ["#6b5a2a", "#1d1a0c"],
  },
  {
    src: "images/dhole.jpg",
    title: "Whistling Hunter",
    category: "Mammals",
    place: "Add location",
    story: "A dhole pauses in the green, alert and watchful. This frame was featured on a wildlife page.",
    exif: ADD,
    color: ["#4e8a3a", "#15260f"],
  },
  {
    src: "images/stag.jpg",
    title: "Crown of the Forest",
    category: "Mammals",
    place: "Add location",
    story: "A stag with full antlers stands still in the dry grass, giving one long look before slipping away.",
    exif: ADD,
    color: ["#8a6d4b", "#231a10"],
    tall: true,
  },
];

const STORIES = [
  {
    title: "Chasing the last light",
    meta: "Field note · Birds at golden hour",
    text: "Add the story behind the egret in flight: where you were, how long you waited, and what made that moment come together.",
    photo: 0,
  },
  {
    title: "Blue hour on the forest road",
    meta: "Field note · Mammals",
    text: "Add the story behind the forest-road frame: the stillness, the wait, and the moment the animal stepped out.",
    photo: 1,
  },
  {
    title: "Finding the owlet",
    meta: "Field note · Birds",
    text: "Add the story of spotting the owlet: how you found it, and how you kept your distance while it watched you back.",
    photo: 3,
  },
];

const GEAR = [
  { icon: "📷", name: "Camera body", detail: "Add your camera" },
  { icon: "🔭", name: "Telephoto lens", detail: "Add your main wildlife lens" },
  { icon: "🌄", name: "Wide lens", detail: "Add your landscape lens" },
  { icon: "🪵", name: "Support", detail: "Beanbag, tripod or monopod" },
  { icon: "🌅", name: "Favourite light", detail: "Golden hour and blue hour" },
  { icon: "🎒", name: "Fieldcraft", detail: "Patience, silence, early mornings" },
];

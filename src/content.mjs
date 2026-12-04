import {coverageText} from "./service-areas.mjs";
import {collections} from './gallery-pages.mjs';
export const business = {
  name: "TrueCraft Home Improvements LLC",
  phone: "(903) 275-0361",
  tel: "tel:+19032750361",
  base: "Tyler, Texas",
  established: "2021",
  facebook: "https://www.facebook.com/p/TrueCraft-Home-Improvements-100063467111862/",
  tiktok: "https://www.tiktok.com/@bo.frizzelltruecraft",
  googleProfile: "https://maps.app.goo.gl/Kw2LZEqgUFz26bkq5",
  reviewDate: "October 19, 2026",
  reviewsUrl: "https://www.google.com/maps/place/TrueCraft+Home+Improvements+LLC/@32.212331,-95.555003,10z/data=!4m8!3m7!1s0x88e565b767eb47b7:0xecf931e13c3ce431!8m2!3d32.212331!4d-95.555003!9m1!1b1!16s%2Fg%2F11yfdxvk3k?hl=en&entry=ttu",
  maps: "https://www.google.com/maps/place/TrueCraft+Home+Improvements+LLC/@32.212331,-95.555003,10z/data=!3m1!4b1!4m6!3m5!1s0x88e565b767eb47b7:0xecf931e13c3ce431!8m2!3d32.212331!4d-95.555003!16s%2Fg%2F11yfdxvk3k?hl=en&entry=ttu",
};
export const services = [
  {
    id: "kitchens-bathrooms",
    name: "Kitchens & bathrooms",
    photo: 10,
    copy: "Make room for the way you live. Talk with us about improvements to your kitchen or bathroom.",
  },
  {
    id: "interiors",
    name: "Interior improvements",
    photo: 24,
    copy: "From drywall to interior updates, tell us which parts of your home you would like to improve.",
  },
  {
    id: "exteriors",
    name: "Outdoor projects",
    photo: 23,
    copy: "Explore possibilities for your porch, decking, wood staining or fencing. Share your ideas and the space you have in mind.",
  },
  {
    id: "other",
    name: "Other projects",
    photo: 11,
    copy: "Have something else in mind? Describe your home improvement or repair project so we can discuss whether it is a fit.",
  },
];
// Selected excerpts from public Google reviews, checked December 2, 2026.
export const reviews = [
  {
    "name": "Mike Kaufmann",
    "quote": "They maintained great communication throughout the process of our shower remodel and went above and beyond exceeding our expectations.",
    "rating": 5
  },
  {
    "name": "Cody Fuller",
    "quote": "Trusting Bo and his crew with my home was one of the best decisions I’ve made.",
    "rating": 5
  },
  {
    "name": "Lex Ticer",
    "quote": "Their attention to detail, willingness to help, and dedication to getting the job done right really stand out.",
    "rating": 5
  },
  {
    "name": "Shondy Smith",
    "quote": "Good quality work and we would use them again for this type of job!",
    "rating": 5
  },
  {
    "name": "Catherine Murray",
    "quote": "Everything was completed within just a few days, and the quality is outstanding.",
    "rating": 5
  },
  {
    "name": "Quence Miller",
    "quote": "His crew was professional, friendly, and a pleasure to work with.",
    "rating": 5
  },
  {
    "name": "Larry Harper",
    "quote": "They are prompt, dependable and professional!!",
    "rating": 5
  },
  {
    "name": "Mark Aldridge",
    "quote": "Always on time, good people. Communication great and their work even better.",
    "rating": 5
  },
  {
    "name": "Colton Allen",
    "quote": "They did an outstanding job and had it done in a very timely manner.",
    "rating": 5
  },
  {
    "name": "JR Parrow",
    "quote": "His attention to detail and care in getting the job done correctly with quality materials has been nothing short of amazing.",
    "rating": 5
  }
];
export const roomProject = [
  { id: 26, title: "White-paneled room", category: "Interiors" },
  { id: 27, title: "Staircase details", category: "Interiors" },
];
export const projects = [
  { id: 29, title: "Covered patio details", category: "Outdoors", description: "Wood ceiling, fans, recessed lights and seating beneath a patio cover." },
  { id: 30, title: "Covered patio overview", category: "Outdoors", description: "The covered seating area viewed across a swimming pool. The pool is shown for context." },
  { id: 31, title: "Wood deck & stairs", category: "Outdoors", description: "An elevated view of wood decking, steps, railings and exposed framing." },
  { id: 22, title: "Porch with brick base", category: "Outdoors" },
  { id: 23, title: "Raised wooden porch", category: "Outdoors", description: "A raised covered wood porch with railings, exposed posts and stairs at the left." },
  { id: 24, title: "Dining room trim", category: "Interiors" },
  { id: 25, title: "Wood-cabinet kitchen", category: "Interiors" },
  {
    id: 15,
    title: "Bathroom",
    category: "Interiors",
    description:
      "A tub, tiled shower and patterned floor, shown together in one room.",
  },
  { id: 4, title: "Living room", category: "Interiors" },
  {
    id: 11,
    title: "Garage",
    category: "Interiors",
    description: "Blue walls, a speckled floor and geometric ceiling lighting.",
  },
  { id: 10, title: "Kitchen", category: "Interiors" },
  { id: 8, title: "Rear enclosure", category: "Outdoors" },
  {
    id: 1,
    title: "Interior details",
    category: "Interiors",
    description:
      "Wood-lined walls and ceiling beams framed by white door trim.",
  },
  { id: 12, title: "Wood fencing", category: "Outdoors" },
  { id: 17, title: "Double vanity", category: "Interiors" },
  { id: 7, title: "Enclosed room", category: "Interiors" },
];
export const featuredProjects = [15, 1, 23, 11].map((id) =>
  projects.find((p) => p.id === id),
);
export const serviceGroups = services.filter((s) => s.id !== "other");
export const routes = [
  [
    "/",
    "Home",
    `Home remodeling, kitchen and bathroom updates with TrueCraft. Serving ${coverageText}. Explore real projects and discuss your plans.`,
  ],
  [
    "/services/",
    "Services",
    `Explore kitchen, bathroom, interior, exterior and fencing services with TrueCraft Home Improvements, serving ${coverageText}.`,
  ],
  [
    "/our-work/",
    "Our Work",
    "Browse genuine TrueCraft photographs of living rooms, bathrooms, porches, fencing and other home improvement subjects.",
  ],
  [
    "/about/",
    "About",
    `Meet TrueCraft Home Improvements LLC, serving ${coverageText}. Based in Tyler, Texas and established in 2021.`,
  ],
  [
    "/request-estimate/",
    "Plan Your Estimate",
    `Plan a home improvement project with TrueCraft, serving ${coverageText}. Call (903) 275-0361 and learn what to discuss about your project.`,
  ],
  [
    "/privacy/",
    "Privacy",
    "How TrueCraft handles website information and project details shared through its inquiry form.",
  ],
];

export const servicePages = [
  {
    slug: "handyman", group: "interiors", title: "Handyman services", photo: 24,
    description: "Handyman services in Tyler, TX and East Texas. Discuss drywall repairs, interior updates, porch and deck concerns, and wood projects with Bo.",
    intro: "Looking for a handyman in Tyler, TX? TrueCraft Home Improvements helps homeowners discuss repairs and improvements, from drywall and interior updates to outdoor wood projects.",
    heading: "Get your home repair list moving",
    copy: "Start with the repairs or updates you have in mind. TrueCraft can discuss drywall damage, interior improvements, porch and deck concerns, fencing and wood staining. Share the condition of each area and your priorities so Bo can determine whether the work is a fit.",
    details: ["Drywall: describe holes, cracks or damaged walls and ceilings.", "Interior improvements: identify the trim, flooring or room details you want to discuss.", "Outdoor projects: share concerns about existing decking, stairs, railings or fencing.", "Provide your town or ZIP, approximate dimensions and preferred timing."],
    question: "Can I combine several smaller home improvement tasks?", answer: "Share your full list with Bo. TrueCraft can review which tasks are a fit, discuss scope and provide an estimate based on the work involved. Availability and pricing are confirmed separately."
  },
  {
    slug: "kitchen-updates", group: "kitchens-bathrooms", title: "Kitchen updates", photo: 10,
    description: `Plan kitchen remodeling and updates with TrueCraft, serving ${coverageText}. Explore kitchen photos and discuss scope, materials and an estimate.`,
    intro: `Start with what you want to change about the kitchen you use every day. TrueCraft works with homeowners on kitchen updates in ${coverageText}.`,
    heading: "A clearer starting point for your kitchen",
    copy: "You may be looking to update the room’s appearance or improve how the space works for your household. Tell Bo which parts of the kitchen you want to keep and which need attention. Discuss the proposed scope before choosing materials or making plans around a start date.",
    details: ["The parts of the kitchen you would like to update.", "What currently feels inconvenient or unfinished.", "Approximate room dimensions and any ideas you have collected.", "Whether you will need to use the kitchen during the work."],
    question: "Do I need a complete plan before calling?", answer: "No. You can start with the room and the changes you have in mind. Bo can discuss your priorities and the next steps for an estimate; pricing and availability are confirmed separately."
  },
  {
    slug: "bathroom-updates", group: "kitchens-bathrooms", title: "Bathroom updates", photo: 1170,
    description: `Plan bathroom remodeling and updates with TrueCraft, serving ${coverageText}. View bathroom projects and discuss your room, priorities and estimate.`,
    intro: `A bathroom update starts with understanding the room and what you want to improve. Talk with TrueCraft about your bathroom project in ${coverageText}.`,
    heading: "Plan around the room you have",
    copy: "Describe the existing bathroom, the changes you are considering and any areas that need attention. Distinguish the features you want to retain from those you hope to change. The conversation helps establish which work is a fit before a price or schedule is agreed.",
    details: ["Which bathroom you want to update and its approximate size.", "The changes that matter most to you.", "Any existing damage or concerns you have noticed.", "Whether another bathroom will be available during the project."],
    question: "Can I discuss a smaller bathroom update?", answer: "Describe the specific update you have in mind. TrueCraft can discuss whether the scope is a fit and what information is needed for an estimate."
  },
  {
    slug: "drywall-interior-improvements", group: "interiors", title: "Drywall & interior improvements", photo: 1,
    description: `Drywall installation, drywall repairs and interior improvements serving ${coverageText}. Discuss the rooms and repairs you have in mind with TrueCraft.`,
    intro: `TrueCraft offers drywall installation and repairs along with interior improvements for homes in ${coverageText}.`,
    heading: "From a repair to a room update",
    copy: "Tell us whether you need attention to an existing wall or ceiling, drywall installation, or a wider interior update. Describe the affected area and what you have noticed. If there is staining or recurring damage, mention it so the cause can be discussed before the finish work is planned.",
    details: ["The room and whether the work involves walls, ceilings or both.", "The approximate size and number of areas needing attention.", "Any recurring damage or known source of the problem.", "Other interior changes you would like to discuss at the same time."],
    question: "Should I describe damage before asking about a finish?", answer: "Yes. Explain what you see and whether it has happened before. That context helps the project conversation; the appropriate scope must be assessed before work is agreed."
  },
  {
    slug: "porches-decks", group: "exteriors", title: "Porches & decks", photo: 3001,
    description: `Explore porch and deck projects with TrueCraft, serving ${coverageText}. Discuss your outdoor space, ideas and project scope.`,
    intro: `Talk with TrueCraft about the porch or deck you have in mind for your home in ${coverageText}.`,
    heading: "Think through how you use your outdoor space",
    copy: "Describe the existing space, how it connects to your home and what you would like to change. Whether your idea concerns a porch or decking, clear information about the site and your goals helps Bo discuss the project. Details such as dimensions, access and the condition of existing wood are useful starting points.",
    details: ["Whether you have an existing porch or deck and what needs attention.", "Approximate dimensions and how the space is accessed.", "Your ideas for using the space.", "Any visible wood damage, loose components or other concerns."],
    question: "Can the gallery help me explain my ideas?", answer: "Yes. Browse the TrueCraft gallery and describe the features you like. Photographs are examples to discuss; your project’s scope, materials and pricing are determined separately."
  },
  {
    slug: "fencing-wood-staining", group: "exteriors", title: "Fencing & wood staining", photo: 12,
    description: `Discuss fencing and wood staining with TrueCraft Home Improvements in ${coverageText}. Share the wood surface, condition and changes you have in mind.`,
    intro: `TrueCraft’s outdoor work includes fencing and wood staining, serving ${coverageText}.`,
    heading: "Start with the wood and its condition",
    copy: "For fencing, describe the area, the approximate length and what you want to change. For wood staining, tell us which surface needs attention and whether it already has a finish. The condition of the wood and the desired result are important parts of the discussion before work is planned.",
    details: ["Whether your request concerns fencing, staining or both.", "The approximate length or area involved.", "The condition of the wood and any existing coating.", "Access to the work area and your preferred timing."],
    question: "Can staining be discussed alongside a porch or deck project?", answer: "Yes. Explain which wood surfaces you have in mind when discussing the project. TrueCraft can review whether the requested work is a fit; no material choice or scope is assumed in advance."
  }
];
for (const service of servicePages) routes.push([`/services/${service.slug}/`, service.title, service.description]);

// Reference-style navigation destinations; coverage stays within established content.
routes.push(["/areas/", "Service Areas", `TrueCraft serves ${coverageText}. Based in Tyler, Texas. Call to discuss availability for your location.`]);
routes.push(["/blog/", "Remodeling Tips", "Plan your home improvement conversation: useful room details, project priorities and outdoor project questions for TrueCraft."]);

for (const c of collections.categories) routes.push([`/our-work/${c.slug}/`, c.title + " Gallery", `Explore ${c.title.toLowerCase()} photographs supplied by TrueCraft Home Improvements, with matching views grouped for a closer look.`]);

routes.push(["/project-videos/", "Project Videos", "Watch TrueCraft Home Improvements project videos and remodeling walkthroughs in East Texas."]);

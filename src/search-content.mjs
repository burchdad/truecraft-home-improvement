export const searchTitles = {
  '/services/handyman/': 'Handyman Services in Tyler, TX | TrueCraft',
  '/': 'Home Remodeling in Tyler, TX | TrueCraft',
  '/services/kitchen-updates/': 'Kitchen Remodeling & Updates in Tyler, TX | TrueCraft',
  '/services/bathroom-updates/': 'Bathroom Remodeling & Updates in Tyler, TX | TrueCraft',
  '/services/': 'Home Improvement Services in Tyler, TX | TrueCraft',
  '/services/drywall-interior-improvements/': 'Drywall Repair & Interior Improvements in Tyler, TX | TrueCraft',
  '/services/porches-decks/': 'Porches & Decks in Tyler, TX | TrueCraft',
  '/services/fencing-wood-staining/': 'Fencing & Wood Staining in Tyler, TX | TrueCraft',
  '/our-work/': 'Home Remodeling Project Gallery | TrueCraft Tyler, TX',
  '/about/': 'About Bo Frizzell & TrueCraft Home Improvements | Tyler, TX',
  '/areas/': 'Home Improvement Service Areas | Tyler & East Texas | TrueCraft',
  '/request-estimate/': 'Request a Home Improvement Estimate | TrueCraft Tyler, TX',
  '/blog/': 'Home Remodeling Planning Tips | TrueCraft Tyler, TX',
};

// Search snippets emphasize the page's purpose rather than repeating the full town list.
export const searchDescriptions = {
  '/services/handyman/': 'Need a handyman in Tyler, TX? Discuss drywall repairs, interior updates and outdoor wood projects with TrueCraft. Request an estimate from Bo.',
  '/': 'TrueCraft Home Improvements serves Tyler and East Texas with kitchen and bathroom updates, drywall, porches, decks and fencing. Discuss your project with Bo.',
  '/services/': 'Explore kitchen and bathroom updates, drywall and interior improvements, porches, decks, fencing and wood staining in Tyler and nearby East Texas towns.',
  '/services/kitchen-updates/': 'Planning kitchen remodeling in Tyler or East Texas? Browse real kitchen photos and discuss your layout, materials, priorities and estimate with Bo.',
  '/services/bathroom-updates/': 'Explore real shower, bathtub, vanity and bathroom flooring photos from TrueCraft. Discuss your bathroom update and estimate in Tyler and East Texas.',
  '/services/drywall-interior-improvements/': 'Discuss drywall installation, wall and ceiling repairs, and interior home improvements with TrueCraft in Tyler and surrounding East Texas communities.',
  '/services/porches-decks/': 'Browse real covered porch and deck photographs from TrueCraft. Discuss your outdoor project, dimensions and an estimate in Tyler and East Texas.',
  '/services/fencing-wood-staining/': 'Explore TrueCraft privacy fences, gates and outdoor wood projects. Discuss fencing and wood staining in Tyler and surrounding East Texas towns.',
  '/about/': 'Meet Bo Frizzell, your contact at TrueCraft Home Improvements LLC, established in 2021 and based in Tyler, Texas. Explore real project photos.',
  '/areas/': 'Based in Tyler, TrueCraft serves nearby East Texas communities including Flint, Lindale, Bullard, Chandler and more. Confirm your project location with Bo.',
  '/request-estimate/': 'Discuss your home improvement project with Bo at TrueCraft in Tyler, Texas. Share your project details or call (903) 275-0361 to request an estimate.',
};

// Service-specific visible content grounded in the gallery and Google's actual queries.
const localServiceAnswers = {
  handyman: `<h2>Home repairs and improvements we can discuss</h2><p>See our <a href="/services/drywall-interior-improvements/">drywall and interior services</a>, <a href="/services/porches-decks/">porch and deck projects</a> and <a href="/services/fencing-wood-staining/">fencing and wood staining</a>. For larger room updates, explore <a href="/services/kitchen-updates/">kitchen remodeling</a> and <a href="/services/bathroom-updates/">bathroom remodeling</a>.</p><h2>See real TrueCraft work</h2><p>Browse <a href="/our-work/interiors/">interior project photographs</a> and <a href="/our-work/outdoors/">outdoor projects</a>. See <a href="/about/">who you will be working with</a> and <a href="/areas/">our service areas</a>.</p><h2>What affects the cost of handyman work?</h2><p>The number of tasks, materials, access and existing conditions affect the estimate. Tell Bo what needs attention so he can assess the scope. No fixed hourly rate or minimum charge is advertised here.</p>`,
  'drywall-interior-improvements': `<h2>What should I tell a drywall repair contractor?</h2><p>For drywall installation or wall and ceiling repairs in Tyler and East Texas, describe the affected room, approximate dimensions and whether you see cracks, holes, staining or recurring damage. Discuss the source of any damage and the proposed finish before agreeing on the work.</p><h2>Can I plan other interior improvements alongside drywall?</h2><p>Share which features you want to improve. See TrueCraft’s <a href="/our-work/interiors/">interior project photographs</a>, including <a href="/our-work/interiors/#living-room-with-built-in-shelving">built-in shelving</a> and <a href="/our-work/flooring/#hallway-flooring">wood-look hallway flooring</a>, to help explain your ideas. Bo can discuss the scope and an estimate for your home.</p>`,
  'porches-decks': `<h2>What should I discuss with a porch or deck contractor?</h2><p>Whether you are considering a new porch or have an existing deck that needs attention, share the dimensions, the height above the ground, access, stairs, railings and any visible damage. For deck repair questions, explain which boards or components concern you so the proposed work can be assessed.</p><h2>Where can I see examples of covered porches and decks?</h2><p>Browse TrueCraft’s <a href="/our-work/outdoors/#covered-patio-with-a-wood-ceiling">covered patio with timber posts, ceiling lighting and a fan</a> and <a href="/our-work/outdoors/#raised-porch-with-a-gabled-cover">raised porch with stairs and a gabled roof</a>. Ask Bo about the outdoor improvements you have in mind in Tyler or nearby East Texas communities.</p>`,
  'fencing-wood-staining': `<h2>What information helps with a fence or wood staining estimate?</h2><p>For wood privacy fencing or gate projects, share the approximate length, desired privacy, gate locations and access around the property. For fence staining, describe the existing finish, wood condition and the area you want treated. Materials, preparation and scope can be discussed before an estimate is agreed.</p><h2>Can I see real fence and gate examples?</h2><p>TrueCraft’s gallery includes a <a href="/our-work/fencing/#natural-tone-backyard-privacy-fence">natural-tone privacy fence with double gates</a> and <a href="/our-work/fencing/#capped-fence-and-driveway-gates">capped wood fencing and driveway gates</a>. Contact Bo to discuss a fencing or wood staining project in Tyler and East Texas.</p>`,
};
export const serviceSearchHeadings = {
  handyman: 'Handyman services in Tyler, TX',
  'kitchen-updates': 'Kitchen remodeling & updates',
  'bathroom-updates': 'Bathroom remodeling & updates',
};

// Practical planning guidance drawn from the existing service and estimate copy.
export function planningAnswers(slug) {
  const room = slug === 'kitchen-updates' ? 'kitchen' : slug === 'bathroom-updates' ? 'bathroom' : null;
  if (!room) {
    const answers = localServiceAnswers[slug];
    return answers ? `<section class="wrap prose section" aria-label="Project planning answers">${answers}<p><a href="/request-estimate/">Request an estimate</a> or <a href="tel:+19032750361">call Bo at (903) 275-0361</a> to discuss your plans.</p></section>` : '';
  }
  const examples = room === 'bathroom' ? `<h2>What bathroom features can I explore in the gallery?</h2><p>TrueCraft’s supplied project photographs show a <a href="/our-work/bathrooms/#marble-look-shower-and-bath">marble-look tiled shower with a pebble-style floor, niches and a window-side bathtub</a>, a <a href="/our-work/bathrooms/#double-vanity">double vanity and mirror</a>, and other bathroom projects. For flooring-only work, browse the separate <a href="/our-work/flooring/#bathroom-flooring-and-fixtures">wood-look flooring installation photographs</a>. These are real photographs to help you explain your ideas, not a promise that every feature is included in a particular project.</p>` : `<h2>What kitchen renovation ideas can I explore?</h2><p>TrueCraft’s gallery shows <a href="/our-work/kitchens/#white-kitchen-with-a-coffered-ceiling">white cabinets, dark flooring and a detailed ceiling</a> and a <a href="/our-work/kitchens/#wood-cabinet-kitchen">wood-cabinet kitchen with a long counter</a>. When discussing a kitchen remodel, explain which cabinets, counters, floors or other features you want to keep or change so Bo can assess the proposed scope.</p>`;
  return `<section class="wrap prose section" aria-label="${room} project planning answers"><h2>What can I include in a ${room} update?</h2><p>Start with the parts of the room you want to keep and the changes you want to make. Share the room’s approximate size and any existing damage or concerns. Bo will discuss whether the proposed work is a fit before a scope is agreed.</p>${examples}<h2>What affects ${room} remodeling cost?</h2><p>Room dimensions, the extent of the changes, material preferences and the condition of the existing space help define the work to be priced. The cost of a remodel depends on the agreed scope, materials and existing conditions. Pricing is provided after your project details are reviewed; this website does not calculate a price.</p><h2>How is the project timeline decided?</h2><p>Discuss the scope, material choices and availability before planning around a start date. Share your preferred timing and whether ${room === 'kitchen' ? 'you will need to use the kitchen during the work' : 'another bathroom will be available'}. Sending an inquiry does not book work or guarantee a schedule.</p><h2>How do I get started?</h2><p><a href="/request-estimate/">Share your project details</a>, including your town, priorities and preferred timing, or <a href="tel:+19032750361">call Bo at (903) 275-0361</a>. You do not need a complete plan to begin the conversation.</p></section>`;
}

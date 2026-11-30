/**
 * Replaces every menu item image URL with the matching local file from public/images/.
 * Filename convention: kebab-case item name + .jpg
 * Run: node scripts/update-image-paths.cjs
 */
const fs = require('fs');
const path = require('path');

// Map: menu item id → local image path (relative to public/)
const IMAGE_MAP = {
  // ── BREAKFAST ──────────────────────────────────────────────────────────────
  b1:  '/images/poha-bowl.jpg',
  b2:  '/images/moong-chilla.jpg',
  b3:  '/images/curd-fruit-bowl.jpg',
  b4:  '/images/banana-peanut-toast.jpg',
  b5:  '/images/vegetable-upma.jpg',
  b6:  '/images/besan-chilla.jpg',
  b7:  '/images/oats-porridge.jpg',
  b8:  '/images/methi-thepla-curd.jpg',
  b9:  '/images/sprout-breakfast-bowl.jpg',
  b10: '/images/egg-bhurji-toast.jpg',
  b11: '/images/sattu-drink-roti.jpg',
  b12: '/images/idli-sambar.jpg',
  // ── LUNCH ──────────────────────────────────────────────────────────────────
  l1:  '/images/rajma-rice-bowl.jpg',
  l2:  '/images/paneer-grain-bowl.jpg',
  l3:  '/images/chana-masala-plate.jpg',
  l4:  '/images/dal-tadka-rice.jpg',
  l5:  '/images/vegetable-khichdi.jpg',
  l6:  '/images/palak-dal-roti.jpg',
  l7:  '/images/chole-bhature.jpg',
  l8:  '/images/mixed-veg-sabzi-rice.jpg',
  l9:  '/images/soya-chunk-curry-rice.jpg',
  l10: '/images/egg-curry-rice.jpg',
  l11: '/images/stuffed-paratha-curd.jpg',
  l12: '/images/brown-rice-rajma-bowl.jpg',
  l13: '/images/tofu-stir-fry-millet.jpg',
  l14: '/images/baingan-bharta-roti.jpg',
  l15: '/images/masoor-dal-rice.jpg',
  // ── SNACKS ─────────────────────────────────────────────────────────────────
  s1:  '/images/sprout-chaat.jpg',
  s2:  '/images/roasted-makhana.jpg',
  s3:  '/images/banana-nut-butter.jpg',
  s4:  '/images/seasonal-fruit-plate.jpg',
  s5:  '/images/dhokla-4-pcs.jpg',
  s6:  '/images/roasted-chana.jpg',
  s7:  '/images/veg-crudites-hummus.jpg',
  s8:  '/images/mixed-nuts-seeds.jpg',
  s9:  '/images/corn-chaat.jpg',
  s10: '/images/whole-wheat-crackers-curd-dip.jpg',
  s11: '/images/boiled-eggs-2-pcs.jpg',
  s12: '/images/peanut-chikki.jpg',
  // ── DRINKS ─────────────────────────────────────────────────────────────────
  d1:  '/images/unsweetened-masala-tea.jpg',
  d2:  '/images/nimbu-pani.jpg',
  d3:  '/images/lassi-plain.jpg',
  d4:  '/images/cold-brew-coffee.jpg',
  d5:  '/images/turmeric-milk.jpg',
  d6:  '/images/coconut-water.jpg',
  d7:  '/images/aam-panna.jpg',
  d8:  '/images/jaljeera.jpg',
  d9:  '/images/sattu-sharbat.jpg',
  d10: '/images/buttermilk-chaas.jpg',
  d11: '/images/ginger-lemon-tea.jpg',
  d12: '/images/mango-lassi-seasonal.jpg',
  d13: '/images/hibiscus-cooler.jpg',
};

const menuPath = path.join(__dirname, '..', 'src', 'data', 'menu.js');
let content = fs.readFileSync(menuPath, 'utf8');

let updated = 0;
for (const [id, imgPath] of Object.entries(IMAGE_MAP)) {
  const re = new RegExp(
    '(id:\\s*"' + id + '"[\\s\\S]{1,2000}?image:\\s*")[^"]*(")',
    ''
  );
  const before = content;
  content = content.replace(re, (m, p1, p2) => p1 + imgPath + p2);
  if (content !== before) updated++;
  else console.warn(`  WARN: no match for id=${id}`);
}

fs.writeFileSync(menuPath, content, 'utf8');
console.log(`\n✓ Updated ${updated} / ${Object.keys(IMAGE_MAP).length} image URLs`);

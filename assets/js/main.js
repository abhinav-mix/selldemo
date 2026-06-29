/**
 * IRONDOSE - main.js
 * All Interactive JavaScript - Clean Rewrite
 */
'use strict';

const debounce = (fn, delay = 200) => {
  let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), delay); };
};
const $ = (s, p = document) => p.querySelector(s);
const $$ = (s, p = document) => [...p.querySelectorAll(s)];

/// Product database
const PRODUCT_DB = {
  '1': { id:'1', name:'ON Gold Standard 100% Whey', brand:'Optimum Nutrition', price:3499, orig:4299, img:'https://i.ibb.co/cStz8Cmv/2b1142d9a0be3e3fcba05ed73184702a.jpg' },
  '2': { id:'2', name:'Serious Mass Weight Gainer', brand:'Optimum Nutrition', price:3499, orig:4117, img:'https://i.ibb.co/mrPKQXzs/2a1111ca0ad729eec2b942fa0245c35c.jpg' },
  '3': { id:'3', name:'C4 Original Pre-Workout (60 Servings)', brand:'Cellucor', price:2699, orig:3499, img:'https://i.ibb.co/Z3SQMbh/0ded8a59da0bd6d70474c9cd8f5abc74.jpg' },
  '4': { id:'4', name:'XTEND Original BCAA Powder', brand:'Scivation XTEND', price:1299, orig:1443, img:'https://i.ibb.co/CKr1Djz1/product-bcaa.jpg' },
  '5': { id:'5', name:'Micronized Creatine Powder', brand:'Optimum Nutrition', price:1899, orig:2316, img:'https://i.ibb.co/d4tBSd3h/product-creatine.jpg' },
  '6': { id:'6', name:'Opti-Men Multivitamin', brand:'Optimum Nutrition', price:999,  orig:1135, img:'https://i.ibb.co/jFD9pdq/product-vitamins.jpg' },
  '7': { id:'7', name:'Super Gainer XXL (Bulk)', brand:'MuscleBlaze', price:4299, orig:5511, img:'https://i.ibb.co/ymHKyp3R/product-massgainer.jpg' },
  '8': { id:'8', name:'Ghost Legend Pre-Workout', brand:'Ghost Lifestyle', price:2199, orig:3141, img:'https://i.ibb.co/tM8MHBHX/product-preworkout.jpg' },
  '9': { id:'9', name:'Dymatize ISO100 Whey Isolate', brand:'Dymatize', price:4299, orig:5499, img:'https://i.ibb.co/YFJd0zBh/0dd6acdb773a167432fad71d67285878.jpg' },
  '10': { id:'10', name:'MusclePharm Combat 100% Whey', brand:'MusclePharm', price:4999, orig:6499, img:'https://i.ibb.co/96vnjnr/1d846204692654273728e1970e0a31ed.jpg' },
  '11': { id:'11', name:'MuscleTech ISO Whey Clear', brand:'MuscleTech', price:3299, orig:3999, img:'https://i.ibb.co/R4zx9xLc/91ed72c4f58311f2927ddc0b5a27c9b5.jpg' },
  '12': { id:'12', name:'BPI Sports Best Protein', brand:'BPI Sports', price:2799, orig:3499, img:'https://i.ibb.co/9QqYj50/71225c5af8eee3e2875afa2044645928.jpg' },
  '13': { id:'13', name:'Mutant Mass Weight Gainer', brand:'Mutant', price:7499, orig:9499, img:'https://i.ibb.co/KcF65j4j/a3475e0f400d1b6a6a7068a76a9dcf8f.jpg' },
  '14': { id:'14', name:'C4 Original Pre-Workout (30 Servings)', brand:'Cellucor', price:1799, orig:2399, img:'https://i.ibb.co/pBs3zJ5h/ea92a1e0519ea689c6ea4908627d85a3.jpg' },
  '15': { id:'15', name:'Nutrex Creatine Monohydrate', brand:'Nutrex', price:1999, orig:2499, img:'https://i.ibb.co/PGx4q6bn/859ddc92f7d7b8b71a03a85f77e0ac53.jpg' },
  '16': { id:'16', name:'MuscleTech Cell-Tech Creatine', brand:'MuscleTech', price:2999, orig:3899, img:'https://i.ibb.co/jvxdztFC/e0e113a432da7f213eb2269212740c85.jpg' },
  '17': { id:'17', name:'MuscleTech Platinum Glutamine', brand:'MuscleTech', price:1299, orig:1699, img:'https://i.ibb.co/ch8xhsRC/aee4b172c75975a43988a172cb792796.jpg' }
};

const PRODUCT_DETAILS_DB = {
  '1': { 
    id: '1',
    name: 'ON Gold Standard 100% Whey', 
    brand: 'Optimum Nutrition', 
    price: 3499, 
    orig: 4299, 
    disc: '18% OFF', 
    weight: '2.0 lbs / 907g', 
    protein: '24g per serving', 
    servings: '29 servings', 
    flavors: ['Double Rich Chocolate', 'Delicious Strawberry', 'French Vanilla'], 
    desc: "World's #1 selling whey protein. 24g protein, 5.5g BCAAs, and 4g glutamine per serving to support muscle growth and recovery.", 
    benefits: ['Supports muscle growth and maintenance', 'Helps rebuild and repair muscle fibers', '5.5g of naturally occurring BCAAs per serving', 'Tested for banned substances'],
    usage: 'Mix 1 scoop with 180-240ml of cold water or milk. Consume post-workout or first thing in the morning.',
    category: 'whey',
    img: 'https://i.ibb.co/cStz8Cmv/2b1142d9a0be3e3fcba05ed73184702a.jpg'
  },
  '2': { 
    id: '2',
    name: 'Serious Mass Weight Gainer', 
    brand: 'Optimum Nutrition', 
    price: 3499, 
    orig: 4117, 
    disc: '15% OFF', 
    weight: '5.44 kg / 12 lbs', 
    protein: '50g per serving', 
    servings: '16 servings', 
    flavors: ['Chocolate', 'Vanilla', 'Banana'], 
    desc: 'Serious Mass is the ultimate weight gain formula. With 1,250 calories per serving and 50g of protein, it has everything you need to pack on serious muscle mass.', 
    benefits: ['1,250 calories and 50g of protein per serving', '252g of carbohydrates to support intense workouts', 'Over 25 vitamins and minerals', 'Enhanced with Creatine & Glutamine'],
    usage: 'Blend 2 scoops of Serious Mass with 710ml of water or milk. Drink between meals or post-workout.',
    category: 'mass',
    img: 'https://i.ibb.co/mrPKQXzs/2a1111ca0ad729eec2b942fa0245c35c.jpg'
  },
  '3': { 
    id: '3',
    name: 'C4 Original Pre-Workout (60 Servings)', 
    brand: 'Cellucor', 
    price: 2699, 
    orig: 3499, 
    disc: '22% OFF', 
    weight: '390g', 
    protein: 'No protein', 
    servings: '60 servings', 
    flavors: ['Watermelon', 'Fruit Punch', 'Blue Raspberry'], 
    desc: 'C4 Original is the legendary pre-workout that started it all. Formulated with key ingredients for explosive energy, muscular endurance, and intense focus.', 
    benefits: ['150mg of caffeine delivers explosive energy', 'CarnoSyn Beta-Alanine supports muscular endurance', 'Creatine Nitrate (NO3-T) promotes intense pumps', 'Arginine AKG supports blood flow'],
    usage: 'Take one serving (1 scoop) of C4 Original, mixed with 180-240ml of water, 20-30 minutes before training.',
    category: 'preworkout',
    img: 'https://i.ibb.co/Z3SQMbh/0ded8a59da0bd6d70474c9cd8f5abc74.jpg'
  },
  '4': { 
    id: '4',
    name: 'XTEND Original BCAA Powder', 
    brand: 'Scivation XTEND', 
    price: 1299, 
    orig: 1443, 
    disc: '10% OFF', 
    weight: '576g', 
    protein: '7g BCAAs', 
    servings: '30 servings', 
    flavors: ['Watermelon Explosion', 'Blue Raspberry Squeeze', 'Mango Nectar'], 
    desc: 'XTEND Original is the category-leading BCAA formula designed to support muscle recovery, hydration, and muscle protein synthesis.', 
    benefits: ['7g of BCAAs in the clinically-researched 2:1:1 ratio', 'Sugar-free, carbohydrate-free, and calorie-free', 'Supports muscle recovery and hydration', 'Replenishes electrolytes lost during sweat'],
    usage: 'Mix 1 scoop per 300-410ml of water. Consume during exercise on training days, or throughout the day on non-training days.',
    category: 'bcaa',
    img: 'https://i.ibb.co/CKr1Djz1/product-bcaa.jpg'
  },
  '5': { 
    id: '5',
    name: 'Micronized Creatine Powder', 
    brand: 'Optimum Nutrition', 
    price: 1899, 
    orig: 2316, 
    disc: '18% OFF', 
    weight: '600g', 
    protein: '5g Creatine', 
    servings: '120 servings', 
    flavors: ['Unflavored'], 
    desc: 'ON Micronized Creatine Powder provides 100% pure Creatine Monohydrate. Highly researched and proven to support muscle size, strength, and power when combined with high-intensity activities.', 
    benefits: ['5g of pure Creatine Monohydrate per serving', 'Micronized for easy mixing and staying suspended in liquid longer', 'Supports muscle strength, power, and lean body mass', 'Unflavored - easily mixes into your protein shake'],
    usage: 'Mix 1 rounded teaspoon (5g) with 240ml of water or your favorite beverage. Consume daily.',
    category: 'creatine',
    img: 'https://i.ibb.co/d4tBSd3h/product-creatine.jpg'
  },
  '6': { 
    id: '6',
    name: 'Opti-Men Multivitamin', 
    brand: 'Optimum Nutrition', 
    price: 999, 
    orig: 1135, 
    disc: '12% OFF', 
    weight: '150 Tablets', 
    protein: 'No protein', 
    servings: '50 servings', 
    flavors: ['N/A - Tablets'], 
    desc: 'Opti-Men is a comprehensive Nutrient Optimization System providing 75+ active ingredients in 4 blends specifically designed to support the nutrient needs of active men.', 
    benefits: ['25 Vitamins & Essential Minerals', '1g of Free Form Amino Acids', '1,500 IU of Vitamin D to support immune health', 'Phyto-blend of fruit and vegetable concentrates'],
    usage: 'As a dietary supplement for men, consume 3 tablets daily with food.',
    category: 'vitamins',
    img: 'https://i.ibb.co/jFD9pdq/product-vitamins.jpg'
  },
  '7': { 
    id: '7',
    name: 'Super Gainer XXL (Bulk)', 
    brand: 'MuscleBlaze', 
    price: 4299, 
    orig: 5511, 
    disc: '22% OFF', 
    weight: '6.6 kg / 14.5 lbs', 
    protein: '22.5g per serving', 
    servings: '44 servings', 
    flavors: ['Chocolate', 'Cafe Mocha', 'Cookies & Cream'], 
    desc: 'MuscleBlaze Super Gainer XXL is a high-calorie formula crafted for fitness enthusiasts and athletes looking to pack on serious muscle mass and strength.', 
    benefits: ['High-calorie mass gainer for muscle building', '22.5g of protein per serving from whey and casein sources', 'Packed with 27 essential vitamins and minerals', 'No added sugar and trans fat free'],
    usage: 'Mix 1 scoop of Super Gainer XXL with 300ml of cold milk or water. Consume 2-3 times a day for best results.',
    category: 'mass',
    img: 'https://i.ibb.co/ymHKyp3R/product-massgainer.jpg'
  },
  '8': { 
    id: '8',
    name: 'Ghost Legend Pre-Workout', 
    brand: 'Ghost Lifestyle', 
    price: 2199, 
    orig: 3141, 
    disc: '30% OFF', 
    weight: '350g', 
    protein: 'No protein', 
    servings: '25 servings', 
    flavors: ['Sour Watermelon', 'Blue Raspberry', 'Swedish Fish'], 
    desc: 'Ghost Legend pre-workout combines a stand-out energy and focus formula with premium pump ingredients to get you feeling like a legend when you need it most.', 
    benefits: ['4g L-Citrulline (from Citrulline Malate) for muscle pumps', '3.2g Beta-Alanine to delay muscle fatigue', '250mg of Caffeine Anhydrous for clean energy', '1.5g Nitrosigine® for enhanced nitric oxide production'],
    usage: 'Mix 1 scoop with 240-300ml of water 20-30 minutes before training. Start with 1/2 scoop to assess tolerance.',
    category: 'preworkout',
    img: 'https://i.ibb.co/tM8MHBHX/product-preworkout.jpg'
  },
  '9': { 
    id: '9',
    name: 'Dymatize ISO100 Whey Isolate', 
    brand: 'Dymatize', 
    price: 4299, 
    orig: 5499, 
    disc: '21% OFF', 
    weight: '1.34 lbs / 610g', 
    protein: '25g per serving', 
    servings: '20 servings', 
    flavors: ['Gourmet Vanilla', 'Fudge Brownie', 'Smooth Banana'], 
    desc: 'Dymatize ISO100 is simply muscle-building fuel. Known worldwide for quality, taste, and purity, it is formulated using a cross-flow microfiltration, multi-step purification process.', 
    benefits: ['100% Whey Protein Isolate', '25g Protein, 5.5g BCAAs, and 2.7g Leucine per serving', 'Gluten-free and less than 1g of fat and sugar', 'Super fast absorbing and easy digesting'],
    usage: 'Add 1 scoop to 150-180ml of water, milk, or your favorite beverage and mix thoroughly.',
    category: 'whey',
    img: 'https://i.ibb.co/YFJd0zBh/0dd6acdb773a167432fad71d67285878.jpg'
  },
  '10': { 
    id: '10',
    name: 'MusclePharm Combat 100% Whey', 
    brand: 'MusclePharm', 
    price: 4999, 
    orig: 6499, 
    disc: '23% OFF', 
    weight: '5.0 lbs / 2.27 kg', 
    protein: '24g per serving', 
    servings: '68 servings', 
    flavors: ['Chocolate Milk', 'Vanilla Ice Cream'], 
    desc: 'Combat 100% Whey is an ultra-premium blend containing 100% whey protein. It is for athletes looking to maintain lean muscle and replenish nutrients after workouts to support muscle recovery.', 
    benefits: ['24g of high-quality protein per serving', 'Gluten-free, zero artificial dyes or fillers', 'Fast-digesting protein to support recovery', 'Banned-substance tested'],
    usage: 'Mix 1 scoop of Combat 100% Whey with 240ml of cold water or skim milk. Consume immediately.',
    category: 'whey',
    img: 'https://i.ibb.co/96vnjnr/1d846204692654273728e1970e0a31ed.jpg'
  },
  '11': { 
    id: '11',
    name: 'MuscleTech ISO Whey Clear', 
    brand: 'MuscleTech', 
    price: 3299, 
    orig: 3999, 
    disc: '17% OFF', 
    weight: '1.10 lbs / 503g', 
    protein: '22g per serving', 
    servings: '20 servings', 
    flavors: ['Lemon Berry Blizzard', 'Orange Dreamsicle'], 
    desc: 'MuscleTech ISO Whey Clear is a breakthrough alternative to traditional chocolatey protein shakes. This ultra-pure whey protein isolate drink mixes clear like juice!', 
    benefits: ['22g of pure whey protein isolate per serving', 'Zero grams of fat and sugar, less than 1g of carbs', 'Light and crisp fruit flavors', 'Formulated with ProHydrolase for 20% better absorption'],
    usage: 'Mix 1 scoop in 350ml of cold water in a shaker. Shake vigorously and let rest for 60 seconds until clear.',
    category: 'whey',
    img: 'https://i.ibb.co/R4zx9xLc/91ed72c4f58311f2927ddc0b5a27c9b5.jpg'
  },
  '12': { 
    id: '12',
    name: 'BPI Sports Best Protein', 
    brand: 'BPI Sports', 
    price: 2799, 
    orig: 3499, 
    disc: '20% OFF', 
    weight: '2.0 lbs / 907g', 
    protein: '24g per serving', 
    servings: '28 servings', 
    flavors: ['Chocolate Brownie', 'Vanilla Ice Cream'], 
    desc: 'BPI Sports Best Protein is the ultimate blend of whey protein isolate, concentrate, and hydrolysate. Zero maltodextrin, zero fillers, just pure muscle-building protein.', 
    benefits: ['24g protein and 5.5g BCAAs per scoop', 'Advanced 100% whey protein formula', 'No fillers, trans fats, or gluten', 'ChromaDex Quality Verified for label accuracy'],
    usage: 'Mix 1 scoop with 150-180ml of cold water immediately after your workout.',
    category: 'whey',
    img: 'https://i.ibb.co/9QqYj50/71225c5af8eee3e2875afa2044645928.jpg'
  },
  '13': { 
    id: '13',
    name: 'Mutant Mass Weight Gainer', 
    brand: 'Mutant', 
    price: 7499, 
    orig: 9499, 
    disc: '21% OFF', 
    weight: '15 lbs / 6.8 kg', 
    protein: '56g per serving', 
    servings: '24 servings', 
    flavors: ['Chocolate Fudge Brownie', 'Triple Chocolate', 'Vanilla Ice Cream'], 
    desc: 'Mutant Mass is the legendary high-protein muscle mass gainer. Packed with 1,100 calories, 56g of protein, and 36g of naturally occurring BCAAs/EAAs.', 
    benefits: ['1,100 calories and 56g of premium protein per serving', 'Made with natural whole foods like barley, oats, and sweet potato', '52% less sugar than previous formulas', 'Incredible gourmet milkshake taste'],
    usage: 'Add 4 scoops of Mutant Mass to 720ml of cold water or milk. Blend for 40 seconds.',
    category: 'mass',
    img: 'https://i.ibb.co/KcF65j4j/a3475e0f400d1b6a6a7068a76a9dcf8f.jpg'
  },
  '14': { 
    id: '14',
    name: 'C4 Original Pre-Workout (30 Servings)', 
    brand: 'Cellucor', 
    price: 1799, 
    orig: 2399, 
    disc: '25% OFF', 
    weight: '174g', 
    protein: 'No protein', 
    servings: '30 servings', 
    flavors: ['Cherry Limeade', 'Fruit Punch', 'Watermelon'], 
    desc: 'C4 Original is the legendary pre-workout that started it all. Formulated with key ingredients for explosive energy, muscular endurance, and intense focus.', 
    benefits: ['150mg of caffeine delivers explosive energy', 'CarnoSyn Beta-Alanine supports muscular endurance', 'Creatine Nitrate (NO3-T) promotes intense pumps', 'Arginine AKG supports blood flow'],
    usage: 'Take one serving (1 scoop) of C4 Original, mixed with 180-240ml of water, 20-30 minutes before training.',
    category: 'preworkout',
    img: 'https://i.ibb.co/pBs3zJ5h/ea92a1e0519ea689c6ea4908627d85a3.jpg'
  },
  '15': { 
    id: '15',
    name: 'Nutrex Creatine Monohydrate', 
    brand: 'Nutrex', 
    price: 1999, 
    orig: 2499, 
    disc: '20% OFF', 
    weight: '1000g / 2.2 lbs', 
    protein: '5g Creatine', 
    servings: '200 servings', 
    flavors: ['Unflavored'], 
    desc: 'Nutrex Creatine Monohydrate contains 100% pure, ultra-micronized creatine monohydrate. It supports muscle size, strength, power, and lean body mass.', 
    benefits: ['5g of pure, micronized Creatine Monohydrate', 'Unflavored for easy stacking with protein or pre-workouts', 'Helps improve athletic performance and recovery', '200 high-yield servings per container'],
    usage: 'Mix 1 scoop (5g) in 240ml of water or juice and consume 1-2 times daily.',
    category: 'creatine',
    img: 'https://i.ibb.co/PGx4q6bn/859ddc92f7d7b8b71a03a85f77e0ac53.jpg'
  },
  '16': { 
    id: '16',
    name: 'MuscleTech Cell-Tech Creatine', 
    brand: 'MuscleTech', 
    price: 2999, 
    orig: 3899, 
    disc: '23% OFF', 
    weight: '6.0 lbs / 2.72 kg', 
    protein: 'No protein', 
    servings: '56 servings', 
    flavors: ['Fruit Punch', 'Grape'], 
    desc: 'Cell-Tech is a scientifically engineered hardcore creatine formula designed for hardgainers who want to pack on size and strength fast.', 
    benefits: ['10g of pure HPLC-certified creatine per 2 scoops', 'Multi-stage carb blend triggers insulin spike for maximum creatine absorption', 'Includes BCAAs and cell-volumizing aminos', 'Proven to increase muscle size and strength'],
    usage: 'Take 1 scoop with 180ml of water immediately following your workout. For better results, take 2 scoops with 350ml of water.',
    category: 'creatine',
    img: 'https://i.ibb.co/jvxdztFC/e0e113a432da7f213eb2269212740c85.jpg'
  },
  '17': { 
    id: '17',
    name: 'MuscleTech Platinum Glutamine', 
    brand: 'MuscleTech', 
    price: 1299, 
    orig: 1699, 
    disc: '23% OFF', 
    weight: '300g', 
    protein: '5g Glutamine', 
    servings: '60 servings', 
    flavors: ['Unflavored'], 
    desc: 'Platinum 100% Glutamine supplies 5g of pure L-glutamine per serving. Glutamine is the most abundant free amino acid in the body and supports rapid recovery.', 
    benefits: ['5g of pure L-glutamine per serving', 'Replenishes glutamine used during intense training', 'Supports muscle cell volumization and recovery', 'Tasteless, odorless, and mixes instantly'],
    usage: 'Mix 1 scoop (5g) with 240ml of water or your favorite sports drink and consume 1-2 times daily.',
    category: 'amino',
    img: 'https://i.ibb.co/ch8xhsRC/aee4b172c75975a43988a172cb792796.jpg'
  }
};;

/* 1. NAVBAR */
const initNavbar = () => {
  const navbar = $('#navbar'), hamburger = $('#hamburger'), navLinks = $('#nav-links'), overlay = $('#mobile-overlay');
  if (!navbar || !hamburger || !navLinks) return;

  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    const secs = $$('section[id], footer[id]');
    let cur = '';
    secs.forEach(s => { if (window.scrollY >= s.offsetTop - 120) cur = s.id; });
    $$('.nav-link').forEach(l => { l.classList.remove('active'); if (l.getAttribute('href') === '#' + cur) l.classList.add('active'); });
  };
  window.addEventListener('scroll', debounce(onScroll, 50));
  onScroll();

  const toggle = (open) => {
    navLinks.classList.toggle('open', open);
    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', String(open));
    if (overlay) overlay.classList.toggle('show', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  hamburger.addEventListener('click', () => toggle(!navLinks.classList.contains('open')));
  if (overlay) overlay.addEventListener('click', () => toggle(false));
  $$('.nav-link').forEach(l => l.addEventListener('click', () => toggle(false)));
};

/* 2. PARTICLES */
const initParticles = () => {
  const c = $('#hero-particles');
  if (!c) return;
  for (let i = 0; i < 22; i++) {
    const p = document.createElement('span');
    p.className = 'particle';
    const s = Math.random() * 4 + 1;
    p.style.cssText = 'width:'+s+'px;height:'+s+'px;left:'+(Math.random()*100)+'%;bottom:'+(Math.random()*20)+'%;animation-duration:'+(Math.random()*8+6)+'s;animation-delay:'+(Math.random()*6)+'s';
    c.appendChild(p);
  }
};

/* 3. COUNTERS */
const initCounters = () => {
  const items = $$('.stat-item[data-count]');
  if (!items.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, target = parseInt(el.dataset.count, 10), numEl = el.querySelector('.stat-num');
      if (!numEl) return;
      obs.unobserve(el);
      const start = performance.now(), dur = 1800;
      const tick = (now) => {
        const p = Math.min((now - start) / dur, 1), ease = 1 - Math.pow(1 - p, 3);
        numEl.textContent = Math.floor(ease * target).toLocaleString('en-IN');
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.1 });
  items.forEach(el => obs.observe(el));
};

/* 4. FILTERS + SEARCH + SORT */
const initFilters = () => {
  const catBtns = $$('.cat-card');
  const searchInput = $('#product-search'), sortSelect = $('#sort-select');
  const grid = $('#product-grid'), noResults = $('#no-results');
  if (!grid) return;

  // Generate product card elements from database
  const generateProductCard = (p) => {
    const rating = (4.5 + (p.id % 5) * 0.1).toFixed(1);
    const reviews = 50 + (p.id * 37) % 400;
    
    let badgeHtml = '';
    if (p.category === 'whey' && p.id === '1') {
      badgeHtml = '<span class="badge badge-hot"><i class="fas fa-fire"></i> Best Seller</span>';
    } else if (p.category === 'creatine') {
      badgeHtml = '<span class="badge badge-new"><i class="fas fa-bolt"></i> Trending</span>';
    }
    if (p.disc) {
      badgeHtml += `<span class="badge badge-discount">-${p.disc}</span>`;
    }

    const card = document.createElement('article');
    card.className = 'product-card reveal visible';
    card.setAttribute('data-category', p.category);
    card.setAttribute('data-price', p.price);
    card.setAttribute('data-discount', p.disc ? parseInt(p.disc) : 0);
    card.setAttribute('data-id', p.id);
    card.setAttribute('role', 'listitem');
    
    card.innerHTML = `
      <div class="product-img-wrap">
        <a href="product-detail.html?id=${p.id}">
          <img src="${p.img}" alt="${p.name}" class="product-img" loading="lazy" decoding="async" />
        </a>
        <div class="product-badges">
          ${badgeHtml}
        </div>
        <div class="authentic-seal" aria-label="Authenticated product">
          <i class="fas fa-shield-halved"></i> Authentic
        </div>
        <div class="product-overlay">
          <button class="quick-view-btn" data-product="${p.id}" aria-label="Quick view ${p.name}">Quick View</button>
        </div>
      </div>
      <div class="product-info">
        <span class="product-brand">${p.brand}</span>
        <h3 class="product-name"><a href="product-detail.html?id=${p.id}">${p.name}</a></h3>
        <div class="product-meta">
          <span class="product-weight"><i class="fas fa-box"></i> ${p.weight}</span>
          <span class="product-flavor"><i class="fas fa-cookie-bite"></i> ${p.flavors.length} Flavors</span>
        </div>
        <div class="product-rating" aria-label="${rating} out of 5 stars">
          <div class="stars">
            ${'<i class="fas fa-star"></i>'.repeat(Math.floor(rating))}
            ${rating % 1 !== 0 ? '<i class="fas fa-star-half-alt"></i>' : ''}
          </div>
          <span class="rating-count">(${reviews})</span>
        </div>
        <div class="product-pricing">
          <span class="price-current">₹${p.price.toLocaleString('en-IN')}</span>
          <span class="price-original">₹${p.orig.toLocaleString('en-IN')}</span>
        </div>
        <div class="product-actions">
          <button class="btn-add-cart" data-id="${p.id}" aria-label="Add to cart">
            <i class="fas fa-cart-plus"></i> Add to Cart
          </button>
          <button class="btn-wishlist" aria-label="Add to wishlist"><i class="far fa-heart"></i></button>
        </div>
      </div>
    `;
    return card;
  };

  const allCards = Object.values(PRODUCT_DETAILS_DB).map(generateProductCard);
  let activeFilter = 'all', searchQuery = '', sortOrder = 'default';
  let visibleCount = 4;
  const loadMoreBtn = $('#load-more-btn');

  const render = () => {
    grid.innerHTML = '';
    let vis = allCards.filter(c => {
      const cat = c.getAttribute('data-category') || '';
      const name = (c.querySelector('.product-name') || {textContent:''}).textContent.toLowerCase();
      const brand = (c.querySelector('.product-brand') || {textContent:''}).textContent.toLowerCase();
      return (activeFilter === 'all' || cat === activeFilter) && (!searchQuery || name.includes(searchQuery) || brand.includes(searchQuery));
    });

    if (sortOrder === 'price-asc')  vis.sort((a,b) => +a.getAttribute('data-price') - +b.getAttribute('data-price'));
    if (sortOrder === 'price-desc') vis.sort((a,b) => +b.getAttribute('data-price') - +a.getAttribute('data-price'));
    if (sortOrder === 'discount')   vis.sort((a,b) => +b.getAttribute('data-discount') - +a.getAttribute('data-discount'));

    const toShow = vis.slice(0, visibleCount);
    toShow.forEach(c => grid.appendChild(c));

    if (noResults) noResults.style.display = vis.length === 0 ? 'block' : 'none';
    if (loadMoreBtn) {
      loadMoreBtn.style.display = visibleCount >= vis.length ? 'none' : 'block';
    }
  };

  render();

  if (loadMoreBtn) {
    loadMoreBtn.innerHTML = '<i class="fas fa-spinner fa-spin" style="margin-right: 8px;"></i> Loading more products...';
    loadMoreBtn.style.pointerEvents = 'none';
    loadMoreBtn.style.border = 'none';
    loadMoreBtn.style.background = 'transparent';
    loadMoreBtn.style.color = 'var(--clr-text-muted)';
    
    const scrollObs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && visibleCount < allCards.length) {
        visibleCount += 4;
        render();
      }
    }, { threshold: 0.1, rootMargin: '150px' });
    
    scrollObs.observe(loadMoreBtn);
  }

  catBtns.forEach(btn => btn.addEventListener('click', () => {
    catBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.dataset.filter;
    visibleCount = 4;
    render();
  }));
  if (searchInput) searchInput.addEventListener('input', debounce(() => { searchQuery = searchInput.value.trim().toLowerCase(); render(); }, 250));
  if (sortSelect) sortSelect.addEventListener('change', () => { sortOrder = sortSelect.value; render(); });
};

/* 5. WISHLIST */
const initWishlist = () => {
  document.addEventListener('click', e => {
    const btn = e.target.closest('.btn-wishlist');
    if (!btn) return;
    const active = btn.classList.toggle('active');
    const icon = btn.querySelector('i');
    if (icon) icon.className = active ? 'fas fa-heart' : 'far fa-heart';
    btn.style.transform = 'scale(1.3)';
    setTimeout(() => { btn.style.transform = ''; }, 200);
  });
};

/* 6. QUIZ */
const initQuiz = () => {
  const steps = $$('.quiz-step'), options = $$('.quiz-option');
  const result = $('#quiz-result'), restartBtn = $('#quiz-restart');
  if (!steps.length) return;
  const answers = {};

  const recs = {
    muscle: {
      beginner:     { product:'ON Gold Standard Whey + ON Creatine', desc:'For beginners building muscle, a quality Whey Protein with Creatine is the ideal foundational stack.', wa:'Hi! I need ON Gold Standard Whey + Creatine for muscle building' },
      intermediate: { product:'ON Serious Mass + Ghost Legend Pre-Workout', desc:'As an intermediate lifter, adding a Mass Gainer will accelerate your bulk.', wa:'Hi! I need ON Serious Mass + Pre-Workout' },
      advanced:     { product:'MuscleBlaze Super Gainer XXL + C4 Pre-Workout + BCAA', desc:'Advanced athletes need a complete stack. Mass gainer, pre-workout, and BCAA.', wa:'Hi! I need a complete advanced muscle building stack' },
    },
    'weight-loss': {
      beginner:     { product:'ON Whey Protein + Opti-Men Vitamins', desc:'For fat loss, lean whey protein preserves muscle while cutting.', wa:'Hi! I need Whey Protein for weight loss' },
      intermediate: { product:'C4 Pre-Workout + XTEND BCAA', desc:'Supercharge your fat-burning sessions with a stimulant pre-workout and BCAA.', wa:'Hi! I need C4 Pre-Workout + BCAA for weight loss' },
      advanced:     { product:'C4 Original + XTEND BCAA + Opti-Men Vitamins', desc:'A complete cutting stack for advanced trainers.', wa:'Hi! I need a complete cutting stack' },
    },
    endurance: {
      beginner:     { product:'XTEND BCAA + Opti-Men Vitamins', desc:'BCAAs reduce muscle fatigue and aid recovery for endurance athletes.', wa:'Hi! I need BCAA for endurance training' },
      intermediate: { product:'C4 Original Pre-Workout + XTEND BCAA', desc:'Pre-workout caffeine and beta-alanine enhance stamina.', wa:'Hi! I need Pre-Workout + BCAA for endurance' },
      advanced:     { product:'C4 Original + XTEND BCAA + ON Creatine', desc:'Creatine phosphate regenerates ATP faster - crucial for high-intensity endurance.', wa:'Hi! I need a complete endurance stack' },
    },
    recovery: {
      beginner:     { product:'XTEND BCAA + Opti-Men Vitamins', desc:'BCAAs are the top recovery supplement. Take post-workout to reduce soreness.', wa:'Hi! I need BCAA + Vitamins for recovery' },
      intermediate: { product:'ON Creatine + XTEND BCAA', desc:'Creatine reduces cell damage and inflammation post-workout.', wa:'Hi! I need Creatine + BCAA for recovery' },
      advanced:     { product:'ON Creatine + XTEND BCAA + ON Whey Protein', desc:'Maximum recovery: whey replenishes amino acids, creatine rebuilds ATP, BCAAs prevent catabolism.', wa:'Hi! I need a complete recovery stack' },
    },
  };

  options.forEach(opt => opt.addEventListener('click', () => {
    const key = opt.dataset.key;
    $$('[data-key="' + key + '"]').forEach(o => o.classList.remove('selected'));
    opt.classList.add('selected');
    answers[key] = opt.dataset.value;
    setTimeout(() => {
      const step = opt.closest('.quiz-step');
      const all = $$('.quiz-step');
      const idx = all.indexOf(step);
      if (idx < all.length - 1) { step.classList.remove('active'); all[idx + 1].classList.add('active'); }
      else {
        all.forEach(s => s.classList.remove('active'));
        const rec = (recs[answers.goal] || {})[answers.experience];
        if (rec && result) {
          const d = $('#result-desc'), pr = $('#result-product'), wa = $('#result-whatsapp');
          if (d) d.textContent = rec.desc;
          if (pr) pr.innerHTML = '<strong>Recommended:</strong><br>' + rec.product;
          if (wa) wa.href = 'https://wa.me/917253076678?text=' + encodeURIComponent(rec.wa);
          result.style.display = 'block';
        }
      }
    }, 350);
  }));

  if (restartBtn) restartBtn.addEventListener('click', () => {
    Object.keys(answers).forEach(k => delete answers[k]);
    options.forEach(o => o.classList.remove('selected'));
    if (result) result.style.display = 'none';
    $$('.quiz-step').forEach((s, i) => s.classList.toggle('active', i === 0));
  });
};

/* 7. TESTIMONIALS SLIDER */
const initTestimonials = () => {
  const cards = $$('.testimonial-card'), dots = $$('.slider-dot');
  const prevBtn = $('#prev-testi'), nextBtn = $('#next-testi');
  if (!cards.length) return;
  let cur = 0, timer = null;

  const show = (idx) => {
    cards.forEach((c, i) => c.classList.toggle('active', i === idx));
    dots.forEach((d, i) => { d.classList.toggle('active', i === idx); d.setAttribute('aria-selected', String(i === idx)); });
    cur = idx;
  };
  const next = () => show((cur + 1) % cards.length);
  const prev = () => show((cur - 1 + cards.length) % cards.length);
  const start = () => { timer = setInterval(next, 5000); };
  const stop  = () => { clearInterval(timer); };

  if (nextBtn) nextBtn.addEventListener('click', () => { stop(); next(); start(); });
  if (prevBtn) prevBtn.addEventListener('click', () => { stop(); prev(); start(); });
  dots.forEach((d, i) => d.addEventListener('click', () => { stop(); show(i); start(); }));

  const sl = $('.testimonial-slider');
  if (sl) {
    let tx = 0;
    sl.addEventListener('touchstart', e => { tx = e.changedTouches[0].screenX; }, { passive: true });
    sl.addEventListener('touchend', e => {
      const diff = tx - e.changedTouches[0].screenX;
      if (Math.abs(diff) > 50) { stop(); diff > 0 ? next() : prev(); start(); }
    }, { passive: true });
  }
  show(0); start();
};

/* 8. QUICK VIEW MODAL */
const initModal = () => {
  const overlay = $('#modal-overlay'), closeBtn = $('#modal-close'), content = $('#modal-content');
  if (!overlay) return;

  // Modal styles
  const st = document.createElement('style');
  st.id = 'modal-dynamic-styles';
  st.textContent = '.modal-card{max-width:800px!important}.modal-grid{display:grid;grid-template-columns:1fr 1.2fr;gap:30px;align-items:center}.modal-media{background:var(--clr-bg-card-2);border-radius:var(--radius-md);padding:20px;display:flex;align-items:center;justify-content:center;border:1px solid var(--clr-border)}.modal-media img{max-height:240px;object-fit:contain;transition:transform var(--transition)}.modal-media:hover img{transform:scale(1.05)}.mp{display:flex;flex-direction:column;gap:14px}.mb{font-size:.72rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--clr-lime)}.mn{font-family:var(--font-heading);font-size:1.4rem;font-weight:700;line-height:1.3}.mpr{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.mde{font-size:.9rem;color:var(--clr-text-muted);line-height:1.7}.msp{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:16px;background:var(--clr-bg-card-2);border-radius:8px;border:1px solid var(--clr-border)}.si{font-size:.8rem;display:flex;flex-direction:column;gap:2px}.sf{grid-column:1/-1}.sk{color:var(--clr-text-muted);font-size:.7rem;text-transform:uppercase}.sv{color:var(--clr-text);font-weight:500}.mas{display:inline-flex;align-items:center;gap:6px;font-size:.72rem;font-weight:700;color:#00e676;background:rgba(0,230,118,.1);border:1px solid rgba(0,230,118,.3);padding:5px 14px;border-radius:99px}.mwa{display:flex;align-items:center;justify-content:center;gap:10px;padding:15px;background:#25D366;color:#fff;font-weight:700;font-size:.95rem;border-radius:14px;transition:.3s ease}.mwa:hover{background:#20b558;transform:translateY(-2px)}@media (max-width:768px){.modal-grid{grid-template-columns:1fr;gap:20px}.modal-media img{max-height:200px!important}}';
  if (!document.getElementById('modal-dynamic-styles')) document.head.appendChild(st);

  const open = (pid) => {
    const d = PRODUCT_DETAILS_DB[pid];
    if (!d || !content) return;
    content.innerHTML = `
      <div class="modal-grid">
        <!-- Left: Product Image -->
        <div class="modal-media">
          <img src="${d.img}" alt="${d.name}" />
        </div>
        <!-- Right: Details -->
        <div class="mp">
          <div class="mb">${d.brand}</div>
          <h2 class="mn" style="font-family: var(--font-heading); font-size: 1.6rem; font-weight: 700; line-height: 1.3; color: var(--clr-text);">${d.name}</h2>
          <div class="mpr">
            <span class="price-current" style="font-family: var(--font-heading); font-size: 1.5rem; font-weight: 700; color: var(--clr-text);">₹${d.price.toLocaleString('en-IN')}</span>
            <span class="price-original" style="font-size: 1rem; color: var(--clr-text-dim); text-decoration: line-through;">₹${d.orig.toLocaleString('en-IN')}</span>
            <span class="badge badge-discount" style="background: rgba(234,179,8,0.12); color: var(--clr-lime-dim); border: 1px solid rgba(234,179,8,0.3); font-size: 0.75rem; font-weight: 700; padding: 2px 8px; border-radius: 99px;">${d.disc}</span>
          </div>
          <p class="mde" style="font-size: 0.88rem; color: var(--clr-text-muted); line-height: 1.6;">${d.desc}</p>
          <div class="msp">
            <div class="si"><span class="sk">Weight</span><span class="sv">${d.weight}</span></div>
            <div class="si"><span class="sk">Protein</span><span class="sv">${d.protein}</span></div>
            <div class="si"><span class="sk">Servings</span><span class="sv">${d.servings}</span></div>
            <div class="si sf"><span class="sk">Flavors</span><span class="sv">${d.flavors.join(', ')}</span></div>
          </div>
          <div style="display: flex; gap: 12px; margin-top: 5px; flex-wrap: wrap;">
            <a href="product-detail.html?id=${d.id}" class="btn-primary" style="flex: 1; display: flex; align-items: center; justify-content: center; gap: 8px; font-size: 0.9rem; padding: 12px; min-width: 150px;">
              <i class="fas fa-eye"></i> View Details
            </a>
            <a href="https://wa.me/917253076678?text=${encodeURIComponent("Hi! I'm interested in " + d.name + ' (' + d.weight + ')')}" class="mwa" target="_blank" rel="noopener" style="flex: 1.2; display: flex; align-items: center; justify-content: center; gap: 10px; padding: 12px; min-width: 180px;">
              <i class="fab fa-whatsapp"></i> Buy on WhatsApp
            </a>
          </div>
        </div>
      </div>
    `;
    overlay.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  };

  const close = () => { overlay.style.display = 'none'; document.body.style.overflow = ''; };

  document.addEventListener('click', e => {
    const btn = e.target.closest('.quick-view-btn');
    if (btn) open(btn.dataset.product);
  });
  if (closeBtn) closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && overlay.style.display === 'flex') close(); });
};

/* 9. SCROLL REVEAL */
const initScrollReveal = () => {
  ['.stat-item','.cat-card','.product-card','.why-card','.section-header','.quiz-card','.testimonial-card'].forEach(sel => {
    $$(sel).forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = Math.min(i * 0.08, 0.4) + 's';
    });
  });
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach(el => obs.observe(el));
};

/* 10. BACK TO TOP */
const initBackToTop = () => {
  const btn = $('#back-to-top');
  if (!btn) return;
  window.addEventListener('scroll', debounce(() => { btn.style.display = window.scrollY > 500 ? 'flex' : 'none'; }, 100));
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
};

/* 11. LOAD MORE */
const initLoadMore = () => {
  // Handled dynamically in initFilters()
};

/* 12. SMOOTH SCROLL */
const initSmoothScroll = () => {
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const target = document.getElementById(link.getAttribute('href').slice(1));
    if (!target) return;
    e.preventDefault();
    const offset = ($('.navbar') || {offsetHeight: 70}).offsetHeight || 70;
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
  });
};

/* 13. CART SYSTEM */
const initCart = () => {
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem('gs_cart') || '{}'); } catch(e) { cart = {}; }

  const countEl = $('#cart-count');

  const save = () => { try { localStorage.setItem('gs_cart', JSON.stringify(cart)); } catch(e) {} };
  const qty  = () => Object.values(cart).reduce((s, i) => s + i.qty, 0);

  const badge = () => {
    if (!countEl) return;
    countEl.textContent = qty();
    countEl.classList.remove('bump');
    void countEl.offsetWidth;
    countEl.classList.add('bump');
    setTimeout(() => countEl.classList.remove('bump'), 300);
  };

  const toast = (msg) => {
    $$('.cart-toast').forEach(t => t.remove());
    const el = document.createElement('div');
    el.className = 'cart-toast';
    el.innerHTML = '<i class="fas fa-check-circle"></i> ' + msg;
    document.body.appendChild(el);
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('show')));
    setTimeout(() => { el.classList.remove('show'); setTimeout(() => el.remove(), 400); }, 2500);
  };

  const add = (id) => {
    const p = PRODUCT_DB[id]; if (!p) return;
    if (cart[id]) cart[id].qty++; else cart[id] = { id, qty: 1 };
    save(); badge(); toast(p.name + ' added to cart!');
    const btn = document.querySelector('.btn-add-cart[data-id="'+id+'"]');
    if (btn && !btn.disabled) {
      const orig = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-check"></i> Added!';
      btn.classList.add('added'); btn.disabled = true;
      setTimeout(() => { btn.innerHTML = orig; btn.classList.remove('added'); btn.disabled = false; }, 1500);
    }
  };

  document.addEventListener('click', e => {
    const btn = e.target.closest('.btn-add-cart');
    if (btn) add(btn.dataset.id);
  });

  badge();
};

/* 14. FAQ ACCORDION */
const initFaq = () => {
  const qns = $$('.faq-question');
  qns.forEach(q => q.addEventListener('click', () => {
    const item = q.closest('.faq-item');
    const answer = item.querySelector('.faq-answer');
    const active = item.classList.contains('active');
    
    // Close other FAQs
    $$('.faq-item').forEach(i => {
      i.classList.remove('active');
      const a = i.querySelector('.faq-answer');
      a.style.maxHeight = null;
      i.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      i.querySelector('.faq-icon i').className = 'fas fa-plus';
    });

    if (!active) {
      item.classList.add('active');
      q.setAttribute('aria-expanded', 'true');
      answer.style.maxHeight = answer.scrollHeight + 'px';
      item.querySelector('.faq-icon i').className = 'fas fa-minus';
    }
  }));
};

/* 15. PREMIUM WHATSAPP SUPPORT WIDGET */
const initWhatsAppWidget = () => {
  const trigger = $('#wa-trigger'), closeBtn = $('#wa-close-btn'), popup = $('#wa-card-popup');
  if (!trigger || !popup) return;

  const toggle = (show) => {
    popup.classList.toggle('show', show);
    if (show) {
      const badge = $('.wa-badge');
      if (badge) badge.style.display = 'none'; // Hide badge when opened
    }
  };

  trigger.addEventListener('click', () => toggle(!popup.classList.contains('show')));
  if (closeBtn) closeBtn.addEventListener('click', (e) => { e.stopPropagation(); toggle(false); });
  document.addEventListener('click', (e) => {
    if (!popup.contains(e.target) && !trigger.contains(e.target)) toggle(false);
  });
};

/* 16. DYNAMIC PRODUCT DETAIL PAGE */
const initProductDetail = () => {
  const container = $('#product-detail-container');
  if (!container) return;

  // 1. Get product ID from URL
  const params = new URLSearchParams(window.location.search);
  const pid = params.get('id');
  const d = PRODUCT_DETAILS_DB[pid];

  if (!d) {
    container.innerHTML = `
      <div class="p-error-state text-center" style="padding: 80px 24px;">
        <i class="fas fa-exclamation-triangle" style="font-size: 3.5rem; color: var(--clr-lime); margin-bottom: 24px;"></i>
        <h2 style="font-family: var(--font-heading); font-size: 2rem; margin-bottom: 12px;">Product Not Found</h2>
        <p style="color: var(--clr-text-muted); margin-bottom: 30px; max-width: 500px; margin-left: auto; margin-right: auto;">
          The supplement you are looking for does not exist or has been removed from our catalog.
        </p>
        <a href="index.html#products" class="btn-primary" style="display: inline-flex; align-items: center; gap: 10px;">
          <i class="fas fa-arrow-left"></i> Back to Products
        </a>
      </div>
    `;
    return;
  }

  // 2. Render Product Details HTML
  // Set document title
  document.title = `${d.name} | ${d.brand} | IRONDOSE NUTRITION`;

  // Inject Product JSON-LD Schema for SEO
  let schemaScript = document.getElementById('product-schema');
  if (!schemaScript) {
    schemaScript = document.createElement('script');
    schemaScript.id = 'product-schema';
    schemaScript.type = 'application/ld+json';
    document.head.appendChild(schemaScript);
  }
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": d.name,
    "image": d.img,
    "description": d.desc,
    "brand": {
      "@type": "Brand",
      "name": d.brand
    },
    "offers": {
      "@type": "Offer",
      "url": window.location.href,
      "priceCurrency": "INR",
      "price": d.price,
      "priceValidUntil": "2027-12-31",
      "itemCondition": "https://schema.org/NewCondition",
      "availability": "https://schema.org/InStock",
      "seller": {
        "@type": "HealthFoodStore",
        "name": "IRONDOSE NUTRITION"
      }
    }
  };
  schemaScript.textContent = JSON.stringify(productSchema);

  // Render content
  container.innerHTML = `
    <div class="p-detail-grid">
      <!-- Left Column: Image & Badges -->
      <div class="p-detail-media reveal visible">
        <div class="p-detail-img-wrap shimmer-bg">
          <img src="${d.img}" alt="${d.name}" class="p-detail-img" id="main-product-img" />
          <span class="p-detail-badge badge-discount">${d.disc}</span>
        </div>
        <div class="p-detail-security-strip">
          <div class="sec-item"><i class="fas fa-shield-halved text-lime"></i> <span>100% Authentic</span></div>
          <div class="sec-item"><i class="fas fa-truck text-lime"></i> <span>Free Delivery</span></div>
          <div class="sec-item"><i class="fas fa-rotate-left text-lime"></i> <span>Easy Returns</span></div>
        </div>
      </div>

      <!-- Right Column: Info & Actions -->
      <div class="p-detail-info reveal visible" style="transition-delay: 0.1s;">
        <span class="p-detail-brand">${d.brand}</span>
        <h1 class="p-detail-name">${d.name}</h1>
        
        <div class="p-detail-rating">
          <div class="stars">
            <i class="fas fa-star"></i>
            <i class="fas fa-star"></i>
            <i class="fas fa-star"></i>
            <i class="fas fa-star"></i>
            <i class="fas fa-star"></i>
          </div>
          <span class="rating-text">5.0 (Customer Verified)</span>
        </div>

        <div class="p-detail-pricing">
          <span class="p-detail-price-current">₹${d.price.toLocaleString('en-IN')}</span>
          <span class="p-detail-price-original">₹${d.orig.toLocaleString('en-IN')}</span>
          <span class="p-detail-save">Save ₹${(d.orig - d.price).toLocaleString('en-IN')}</span>
        </div>

        <p class="p-detail-brief">${d.desc}</p>

        <!-- Product Configurator -->
        <div class="p-detail-config">
          <!-- Flavors -->
          <div class="config-group">
            <span class="config-label">Select Flavor:</span>
            <div class="flavor-options">
              ${d.flavors.map((fl, idx) => `
                <button class="flavor-btn ${idx === 0 ? 'active' : ''}" data-flavor="${fl}">${fl}</button>
              `).join('')}
            </div>
          </div>

          <!-- Quantity -->
          <div class="config-group">
            <span class="config-label">Quantity:</span>
            <div class="qty-selector">
              <button class="qty-btn" id="qty-minus"><i class="fas fa-minus"></i></button>
              <span class="qty-val" id="qty-value">1</span>
              <button class="qty-btn" id="qty-plus"><i class="fas fa-plus"></i></button>
            </div>
          </div>
        </div>

        <!-- Buy Action Buttons -->
        <div class="p-detail-actions">
          <button class="btn-primary btn-xl btn-add-cart-detail" data-id="${d.id}">
            <i class="fas fa-shopping-cart"></i> Add to Cart
          </button>
          <a href="https://wa.me/917253076678?text=${encodeURIComponent(`Hi! I want to order ${d.name} (${d.weight}). Please share delivery details.`)}" 
             class="btn-whatsapp-detail" target="_blank" rel="noopener" id="wa-order-link">
            <i class="fab fa-whatsapp"></i> Buy via WhatsApp
          </a>
        </div>
      </div>
    </div>

    <!-- Product Meta Tabs & Supplement Facts -->
    <div class="p-detail-bottom reveal visible" style="transition-delay: 0.2s;">
      <div class="p-tabs-header">
        <button class="tab-trigger active" data-tab="description">Description</button>
        <button class="tab-trigger" data-tab="facts">Supplement Facts</button>
        <button class="tab-trigger" data-tab="usage">How to Use</button>
      </div>

      <div class="p-tabs-content">
        <!-- Description Tab -->
        <div class="tab-panel active" id="tab-description">
          <p style="margin-bottom: 20px; line-height: 1.8;">${d.desc}</p>
          <h4 style="font-family: var(--font-heading); font-size: 1.2rem; margin-bottom: 15px; color: var(--clr-text);">Key Benefits:</h4>
          <ul class="benefits-list">
            ${d.benefits.map(b => `<li><i class="fas fa-check text-lime"></i> <span>${b}</span></li>`).join('')}
          </ul>
        </div>

        <!-- Supplement Facts Tab -->
        <div class="tab-panel" id="tab-facts">
          <div class="facts-table-container">
            <table class="facts-table">
              <thead>
                <tr>
                  <th colspan="2">Supplement Facts</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Container Size (Weight)</td>
                  <td><strong>${d.weight}</strong></td>
                </tr>
                <tr>
                  <td>Servings Per Container</td>
                  <td><strong>${d.servings}</strong></td>
                </tr>
                <tr>
                  <td>Protein Per Serving</td>
                  <td><strong>${d.protein}</strong></td>
                </tr>
                <tr>
                  <td>Quality Verification</td>
                  <td><span class="text-lime"><i class="fas fa-circle-check"></i> 100% Importer Certified</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Usage Tab -->
        <div class="tab-panel" id="tab-usage">
          <div class="usage-guide-box">
            <div class="usage-icon"><i class="fas fa-wine-glass-empty"></i></div>
            <div class="usage-text">
              <h4 style="font-family: var(--font-heading); font-size: 1.2rem; margin-bottom: 8px;">Directions for Use:</h4>
              <p>${d.usage}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Related Products Carousel -->
    <div class="p-related-section reveal visible" style="margin-top: 80px; position: relative;">
      <h2 class="section-title text-center" style="font-family: var(--font-heading); font-size: 2rem; margin-bottom: 40px;">Related Products</h2>
      <button class="carousel-control-btn prev" id="related-prev" aria-label="Previous products"><i class="fas fa-chevron-left"></i></button>
      <button class="carousel-control-btn next" id="related-next" aria-label="Next products"><i class="fas fa-chevron-right"></i></button>
      <div class="related-carousel-track-wrap">
        <div class="related-carousel-track" id="related-grid"></div>
      </div>
    </div>
  `;

  // 3. Add Interactive Functionality
  // Quantity Selector
  const minusBtn = $('#qty-minus', container);
  const plusBtn = $('#qty-plus', container);
  const qtyVal = $('#qty-value', container);
  const waLink = $('#wa-order-link', container);
  let currentQty = 1;

  const updateWaLink = () => {
    const selectedFlavor = $('.flavor-btn.active', container)?.dataset.flavor || d.flavors[0];
    const text = `Hi! I want to order ${currentQty} x ${d.name} (${d.weight}) in ${selectedFlavor} flavor. Please share payment and delivery details.`;
    waLink.href = `https://wa.me/917253076678?text=${encodeURIComponent(text)}`;
  };

  if (minusBtn && plusBtn && qtyVal) {
    minusBtn.addEventListener('click', () => {
      if (currentQty > 1) {
        currentQty--;
        qtyVal.textContent = currentQty;
        updateWaLink();
      }
    });
    plusBtn.addEventListener('click', () => {
      currentQty++;
      qtyVal.textContent = currentQty;
      updateWaLink();
    });
  }

  // Flavor Selection
  const flavorBtns = $$('.flavor-btn', container);
  flavorBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      flavorBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      updateWaLink();
    });
  });

  // Tab Switching
  const tabTriggers = $$('.tab-trigger', container);
  const tabPanels = $$('.tab-panel', container);
  tabTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      tabTriggers.forEach(t => t.classList.remove('active'));
      tabPanels.forEach(p => p.classList.remove('active'));
      
      trigger.classList.add('active');
      const tabId = `tab-${trigger.dataset.tab}`;
      const panel = document.getElementById(tabId);
      if (panel) panel.classList.add('active');
    });
  });

  // Add to Cart Button (PDP version)
  const addToCartBtn = $('.btn-add-cart-detail', container);
  if (addToCartBtn) {
    addToCartBtn.addEventListener('click', () => {
      // Access the global cart logic
      let cart = {};
      try { cart = JSON.parse(localStorage.getItem('gs_cart') || '{}'); } catch(e) { cart = {}; }
      
      if (cart[d.id]) {
        cart[d.id].qty += currentQty;
      } else {
        cart[d.id] = { id: d.id, qty: currentQty };
      }
      
      try { localStorage.setItem('gs_cart', JSON.stringify(cart)); } catch(e) {}
      
      // Update badge
      const countEl = $('#cart-count');
      if (countEl) {
        const totalQty = Object.values(cart).reduce((s, i) => s + i.qty, 0);
        countEl.textContent = totalQty;
        countEl.classList.add('bump');
        setTimeout(() => countEl.classList.remove('bump'), 300);
      }

      // Show Toast
      const toast = (msg) => {
        $$('.cart-toast').forEach(t => t.remove());
        const el = document.createElement('div');
        el.className = 'cart-toast';
        el.innerHTML = '<i class="fas fa-check-circle"></i> ' + msg;
        document.body.appendChild(el);
        requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('show')));
        setTimeout(() => { el.classList.remove('show'); setTimeout(() => el.remove(), 400); }, 2500);
      };
      toast(`${currentQty} x ${d.name} added to cart!`);

      // Temporary button state
      const orig = addToCartBtn.innerHTML;
      addToCartBtn.innerHTML = '<i class="fas fa-check"></i> Added!';
      addToCartBtn.classList.add('added');
      addToCartBtn.disabled = true;
      setTimeout(() => {
        addToCartBtn.innerHTML = orig;
        addToCartBtn.classList.remove('added');
        addToCartBtn.disabled = false;
      }, 1500);
    });
  }

  // 4. Render Related Products
  const relatedGrid = $('#related-grid', container);
  if (relatedGrid) {
    // Get all products except the current one, sorted so that matching category products appear first
    const related = Object.values(PRODUCT_DETAILS_DB)
      .filter(p => p.id !== d.id)
      .sort((a, b) => {
        if (a.category === d.category && b.category !== d.category) return -1;
        if (a.category !== d.category && b.category === d.category) return 1;
        return 0;
      });

    relatedGrid.innerHTML = related.map(p => `
      <article class="product-card reveal visible" data-category="${p.category}" data-price="${p.price}" data-id="${p.id}" role="listitem">
        <div class="product-img-wrap">
          <a href="product-detail.html?id=${p.id}">
            <img src="${p.img}" alt="${p.name}" class="product-img" loading="lazy" />
          </a>
          <div class="product-badges">
            <span class="badge badge-hot"><i class="fas fa-fire"></i> Related</span>
          </div>
          <div class="product-overlay">
            <button class="quick-view-btn" data-product="${p.id}">Quick View</button>
          </div>
        </div>
        <div class="product-info">
          <span class="product-brand">${p.brand}</span>
          <h3 class="product-name"><a href="product-detail.html?id=${p.id}">${p.name}</a></h3>
          <div class="product-pricing">
            <span class="price-current">₹${p.price.toLocaleString('en-IN')}</span>
            <span class="price-original">₹${p.orig.toLocaleString('en-IN')}</span>
          </div>
          <div class="product-actions">
            <button class="btn-add-cart" data-id="${p.id}"><i class="fas fa-cart-plus"></i> Add to Cart</button>
          </div>
        </div>
      </article>
    `).join('');

    // Carousel navigation logic
    const prevBtn = $('#related-prev', container);
    const nextBtn = $('#related-next', container);
    if (prevBtn && nextBtn) {
      prevBtn.addEventListener('click', () => {
        relatedGrid.scrollBy({ left: -relatedGrid.clientWidth, behavior: 'smooth' });
      });
      nextBtn.addEventListener('click', () => {
        relatedGrid.scrollBy({ left: relatedGrid.clientWidth, behavior: 'smooth' });
      });
    }
  }
};

/* 17. PRODUCT CARD CLICK REDIRECT */
const initCardClick = () => {
  document.addEventListener('click', e => {
    const card = e.target.closest('.product-card');
    if (!card) return;
    
    // If clicked on a button, link, or wishlist icon inside the card, let the default behavior happen
    if (e.target.closest('button') || e.target.closest('a') || e.target.closest('.btn-wishlist')) return;
    
    const pid = card.dataset.id;
    if (pid) {
      window.location.href = `product-detail.html?id=${pid}`;
    }
  });
};

/* INIT ALL */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initParticles();
  initCounters();
  initFilters();
  initWishlist();
  initQuiz();
  initTestimonials();
  initFaq();
  initWhatsAppWidget();
  initModal();
  initProductDetail();
  initCardClick();
  initScrollReveal();
  initBackToTop();
  initLoadMore();
  initSmoothScroll();
  initCart();
  document.body.setAttribute('data-js', 'true');
});
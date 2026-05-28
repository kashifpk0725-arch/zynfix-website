/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Zynfix Brand Configuration
const CONFIG = {
  brandName: "Zynfix",
  tagline: "Infinite Choices",
  whatsappNumber: "923001234567", // Place literal [YOUR_WHATSAPP_NUMBER]
  email: "hello@zynfix.com",      // Place literal [YOUR_EMAIL]
  webhookUrl: "[WEBHOOK_URL]",   // Place literal [WEBHOOK_URL]
  currency: "Rs.",
};

// 12 Premium Baby Products for Zynfix Catalog
const PRODUCTS = [
  {
    id: 1,
    name: "Zynfix Organic Cotton Romper",
    price: 1290,
    originalPrice: 1950,
    category: "Clothing",
    rating: 4.9,
    reviewsCount: 52,
    ageGuide: "Newborn to 12 Months (0-3M, 3-6M, 6-12M)",
    description: "Our signature sleep-and-play romper is knitted from ultra-pure, double-brushed organic cotton. Features safe nickle-free snap buttons extending down the inseams for gentle, effortless diaper swaps. Perfect for sensitive baby skin experiencing the warmer Pakistani climates.",
    materials: "100% GOTS-certified organic cotton. Hypoallergenic nickel-free snaps. Machine wash cold, tumble dry low.",
    tag: "Best Seller",
    imageBg: "from-pink-100 to-rose-50"
  },
  {
    id: 2,
    name: "Infinite Comfort Hooded Sleepsuit",
    price: 1550,
    originalPrice: 2200,
    category: "Clothing",
    rating: 4.8,
    reviewsCount: 38,
    ageGuide: "0-3 Months, 3-6 Months, 6-12 Months",
    description: "Designed for peaceful Pakistani nights. This warm hooded sleepsuit surrounds your newborn in deep comfort, featuring integrated flip-mittens to prevent accidental nail scratches and a double-headed security zipper.",
    materials: "85% Combed cotton, 15% polyester fleece blend. Machine washable. Wash inside out.",
    tag: "Warm & Cozy",
    imageBg: "from-blue-100 to-sky-50"
  },
  {
    id: 3,
    name: "Zynfix Food-Grade SilcoBib Set (3-Pack)",
    price: 890,
    originalPrice: 1350,
    category: "Feeding",
    rating: 4.7,
    reviewsCount: 41,
    ageGuide: "4 Months to 3 Years (One Size, Adjustable)",
    description: "Say goodbye to laundry pile-up. These medical-grade, BPA-free silicone bibs offer deep spill-catcher pockets that stay open. Outfitted with adjustable 4-button fasteners to grow safely alongside your infant.",
    materials: "100% Food-grade non-toxic silicone. BPA, PVC, and Phthalate-free. Wipe down or top-rack dishwasher safe.",
    tag: "Easy Clean",
    imageBg: "from-amber-100 to-orange-50"
  },
  {
    id: 4,
    name: "Cloud-Soft Bamboo Muslin Swaddles",
    price: 1750,
    originalPrice: 2500,
    category: "Bedding",
    rating: 4.9,
    reviewsCount: 64,
    ageGuide: "Newborn (120cm x 120cm Universal)",
    description: "Experience breathable luxury. Handwoven using double-layer bamboo linen, these generous swaddles get softer with every single wash cycle. Regulates sleep temperatures naturally to minimize late-night sweat interruptions.",
    materials: "70% Bamboo fiber, 30% organic cotton. Pre-washed. Handwash or delicate cycle cold in laundry bag.",
    tag: "Essential",
    imageBg: "from-teal-100 to-emerald-50"
  },
  {
    id: 5,
    name: "SmartTemp Folding Baby Bath Tub",
    price: 3190,
    originalPrice: 4500,
    category: "Bathing",
    rating: 5.0,
    reviewsCount: 19,
    ageGuide: "0 to 24 Months",
    description: "A space-saving marvel. This structural folding tub collapses flat for storage. Features a smart heat-sensitive drain plug that shifts from Blue to White if the bathing temperature exceeds a safe 37°C threshold.",
    materials: "High-density PP and soft elastic TPE. Non-toxic, eco-friendly. Dry upside down after use.",
    tag: "Smart Parenting",
    imageBg: "from-cyan-100 to-sky-50"
  },
  {
    id: 6,
    name: "Zynfix Deluxe Baby Grooming Kit",
    price: 1190,
    originalPrice: 1800,
    category: "Safety",
    rating: 4.8,
    reviewsCount: 29,
    ageGuide: "All Ages (Newborn+)",
    description: "An essential 8-piece medical-grade collection. Features a rounded-tip custom safety scissor, ergonomic nail clippers, dual Emery files, infant nasal aspirator, medicine dropper, and an exceptionally soft goat-hair scalp brush.",
    materials: "BPA-free medical plastics, premium rust-resistant surgical steel. Wipe metal elements with rubbing alcohol.",
    tag: "New Parent Must",
    imageBg: "from-indigo-100 to-violet-50"
  },
  {
    id: 7,
    name: "Orthodontic Comfort Pacifiers (Twin Pack)",
    price: 750,
    originalPrice: 1100,
    category: "Feeding",
    rating: 4.6,
    reviewsCount: 22,
    ageGuide: "0 - 6 Months",
    description: "Soothe your little one naturally. Designed symmetrical silicon teats mimic the form of mother's chest to prevent nipple confusion. Outfitted with spacious side vents for increased airflow to reduce skin rashes.",
    materials: "100% Medical silicone teat. Tritan shield structure. Steam sterilizer safe up to 3 minutes.",
    tag: "Orthodontic Approved",
    imageBg: "from-pink-50 to-purple-50"
  },
  {
    id: 8,
    name: "Zynfix Anti-Colic Borosilicate Glass Bottle",
    price: 1390,
    originalPrice: 1990,
    category: "Feeding",
    rating: 4.8,
    reviewsCount: 34,
    ageGuide: "240ml Standard Neck (3M+ Slow Flow Teat)",
    description: "Maximize nutritional retention. Built from medical-grade thermal shock borosilicate glass that resists cracking. Integrating an advanced anti-vent loop that redirects gas bypass directly away from the baby's tummy.",
    materials: "High-grade borosilicate glass, food-grade silicone teat and cap ring. Thermal shock proof.",
    tag: "Pure Glass",
    imageBg: "from-lime-100 to-emerald-50"
  },
  {
    id: 9,
    name: "SuperSoft Newborn Womb Sleep Nest",
    price: 3650,
    originalPrice: 5200,
    category: "Bedding",
    rating: 4.9,
    reviewsCount: 47,
    ageGuide: "0 - 9 Months (Adjustable Drawstring bumper)",
    description: "Let your infant sleep in safe sanctuary. This portable nest surrounds your infant with an elevated organic padded bumper to mimic the safety of the womb. Perfect for supervised loungings and easy daytime travel.",
    materials: "Upper shell: 100% breathable cambric cotton. Bumper filler: hypoallergenic cloud-loft polyester fibers.",
    tag: "Luxurious Comfort",
    imageBg: "from-rose-100 to-pink-50"
  },
  {
    id: 10,
    name: "Cute Steps Non-Slip Cotton Booties",
    price: 990,
    originalPrice: 1450,
    category: "Clothing",
    rating: 4.7,
    reviewsCount: 15,
    ageGuide: "3-6 Months, 6-12 Months, 12-18 Months",
    description: "Protect fragile tiny feet. Breathable woven cotton booties utilizing elasticized ankle hugs that stay on even the wiggliest babies. Features a soft-textured safe grip sole pattern to assist initial crawl steps.",
    materials: "Upper: Soft combed cotton yarn. Sole: Flexible fabric patterned with heat-pressed silicone beads.",
    tag: "Stays On",
    imageBg: "from-amber-100 to-yellow-50"
  },
  {
    id: 11,
    name: "Organic Bamboo Baby Washcloths (5-Pack)",
    price: 690,
    originalPrice: 1100,
    category: "Bathing",
    rating: 4.9,
    reviewsCount: 88,
    ageGuide: "All Ages",
    description: "The softest washcloths on earth. Crafted specifically for baby acne and flaky milk caps, this set of five dense bamboo fibers is absorbent as a cloud, easily cleaning up skin rolls without scratching.",
    materials: "80% Organic bamboo, 20% cotton loop backing. Natural anti-bacterial qualities. Dry after use.",
    tag: "Highly Recommended",
    imageBg: "from-emerald-100 to-teal-50"
  },
  {
    id: 12,
    name: "Zynfix Rotating Wind-up Cradle Mobile",
    price: 2290,
    originalPrice: 3200,
    category: "Bedding",
    rating: 4.8,
    reviewsCount: 26,
    ageGuide: "0 to 5 Months (Visual tracking stage)",
    description: "Lull your newborn into deep slumber with slowly revolving soft plush clouds and teddy elements. Powered by a classic wind-up mechanical drive, completely avoiding batteries or electrical currents.",
    materials: "BPA-free mounting clamp, non-toxic felted polyester toys. Clean with dry lint brush.",
    tag: "Classic Toy",
    imageBg: "from-sky-100 to-indigo-50"
  }
];

// SVG Image Generator for Visual Asset Excellence
// Renders cute baby elements with high contrast text '[PRODUCT_IMAGE]'
function generateProductSVG(name, backgroundClass, heightClass = "h-64") {
  return `
    <div class="w-full ${heightClass} bg-gradient-to-br ${backgroundClass} rounded-2xl relative overflow-hidden flex flex-col items-center justify-center p-6 border border-orange-50/55 group-hover:scale-[1.02] transition-transform duration-500">
      <!-- Background Cute Vectors -->
      <svg class="absolute top-4 left-4 text-orange-400/10 w-12 h-12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm1 14h-2v-2h2v2zm0-4h-2V7h2v5z"/></svg>
      <svg class="absolute bottom-4 right-4 text-orange-400/10 w-16 h-16" fill="currentColor" viewBox="0 0 24 24"><path d="M11 5.08c-3.39.49-6 3.38-6 6.92 0 3.87 3.13 7 7 7s7-3.13 7-7c0-3.54-2.61-6.43-6-6.92V3h-2v2.08zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm-1-11v2h2V6h-2z"/></svg>
      
      <!-- Central Soft Star / Baby cloud -->
      <div class="w-20 h-20 bg-white/70 backdrop-blur-md rounded-full shadow-md flex items-center justify-center border border-white/50 mb-3 relative">
        <svg class="w-10 h-10 text-orange-brand" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
        <span class="absolute -bottom-1 -right-1 bg-green-500 text-white rounded-full text-[8px] font-bold px-1 py-0.5 uppercase tracking-wider scale-90">COD</span>
      </div>
      
      <!-- Placeholder Label -->
      <div class="text-center">
        <p class="text-xs font-mono font-bold text-orange-brand/80 uppercase tracking-widest">[PRODUCT_IMAGE]</p>
        <p class="text-[10px] text-charcoal-light/70 font-semibold max-w-[200px] mt-1 line-clamp-1">${name}</p>
      </div>

      <div class="absolute bottom-3 left-3 flex items-center gap-1.5 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-full text-[9px] font-medium text-orange-brand soft-shadow border border-orange-100">
        <svg class="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/></svg>
        100% Baby-Safe
      </div>
    </div>
  `;
}

// Global Order Form Elements
let activeOrderProduct = null;

// Initialization when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  initStickyHeader();
  initMobileMenu();
  initContactForm();
  initFaqAccordion();
  
  // Render based on current page path
  const path = window.location.pathname;
  const isHome = path === "/" || path.endsWith("index.html") || path.endsWith("/");
  const isShop = path.includes("shop.html");
  const isProduct = path.includes("product.html");
  const isTrack = path.includes("track.html");

  if (isHome) {
    renderHomeProducts();
  } else if (isShop) {
    renderShopProducts();
    initShopFilters();
  } else if (isProduct) {
    renderProductDetailPage();
  } else if (isTrack) {
    initOrderTracking();
  }

  // Setup Dynamic Setup Form hooks
  initOrderFormLogic();
});

// STICKY HEADER
function initStickyHeader() {
  const header = document.querySelector("#sticky-nav-header");
  if (!header) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      header.classList.add("bg-white/95", "backdrop-blur-md", "shadow-sm", "py-2.5");
      header.classList.remove("bg-white", "py-4");
    } else {
      header.classList.remove("bg-white/95", "backdrop-blur-md", "shadow-sm", "py-2.5");
      header.classList.add("bg-white", "py-4");
    }
  });
}

// MOBILE MENU
function initMobileMenu() {
  const openBtn = document.querySelector("#mobile-menu-open-btn");
  const closeBtn = document.querySelector("#mobile-menu-close-btn");
  const mobileMenu = document.querySelector("#mobile-nav-panel");
  const backdrop = document.querySelector("#mobile-nav-backdrop");

  if (!openBtn || !mobileMenu) return;

  const toggleMenu = (show) => {
    if (show) {
      mobileMenu.classList.remove("translate-x-full");
      if (backdrop) backdrop.classList.remove("hidden");
      document.body.classList.add("overflow-hidden");
    } else {
      mobileMenu.classList.add("translate-x-full");
      if (backdrop) backdrop.classList.add("hidden");
      document.body.classList.remove("overflow-hidden");
    }
  };

  openBtn.addEventListener("click", () => toggleMenu(true));
  if (closeBtn) closeBtn.addEventListener("click", () => toggleMenu(false));
  if (backdrop) backdrop.addEventListener("click", () => toggleMenu(false));

  // Handle click on links to auto close mobile menu
  const mobileLinks = mobileMenu.querySelectorAll("a");
  mobileLinks.forEach(link => {
    link.addEventListener("click", () => toggleMenu(false));
  });
}

// RENDER HOME PRODUCTS (6 Featured Cards)
function renderHomeProducts() {
  const container = document.querySelector("#featured-products-grid");
  if (!container) return;

  // Selected 6 products for Home Page
  const featuredIds = [1, 3, 4, 5, 9, 12];
  const featured = PRODUCTS.filter(p => featuredIds.includes(p.id));

  container.innerHTML = featured.map(p => createProductCardHtml(p)).join("");
}

// RENDER SHOP PRODUCTS (12 Products)
function renderShopProducts() {
  const container = document.querySelector("#shop-products-grid");
  if (!container) return;

  container.innerHTML = PRODUCTS.map(p => createProductCardHtml(p)).join("");
  updateResultCount(PRODUCTS.length);
}

// SHOP FILTERS
function initShopFilters() {
  const container = document.querySelector("#shop-products-grid");
  const filterBtns = document.querySelectorAll(".filter-btn");
  if (!container || filterBtns.length === 0) return;

  filterBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
      // Toggle active states
      filterBtns.forEach(b => b.classList.remove("bg-orange-brand", "text-white", "border-orange-brand"));
      filterBtns.forEach(b => b.classList.add("bg-white", "text-charcoal-light", "border-gray-200", "hover:border-orange-brand/35"));
      
      btn.classList.add("bg-orange-brand", "text-white", "border-orange-brand");
      btn.classList.remove("bg-white", "text-charcoal-light", "border-gray-200");

      const category = btn.getAttribute("data-category");
      let filtered = PRODUCTS;
      if (category && category !== "all") {
        filtered = PRODUCTS.filter(p => p.category.toLowerCase() === category.toLowerCase());
      }

      container.innerHTML = "";
      if (filtered.length === 0) {
        container.innerHTML = `
          <div class="col-span-full py-16 text-center">
            <svg class="mx-auto w-16 h-16 text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            <p class="text-charcoal-light font-medium text-lg">No products found for this category.</p>
            <button class="mt-4 px-6 py-2.5 bg-orange-brand text-white rounded-full font-semibold hover:bg-orange-brand-hover soft-shadow text-sm" onclick="document.querySelector('[data-category=\'all\']').click()">Show All Products</button>
          </div>
        `;
      } else {
        container.innerHTML = filtered.map(p => createProductCardHtml(p)).join("");
      }
      updateResultCount(filtered.length);
    });
  });
}

function updateResultCount(count) {
  const label = document.querySelector("#shop-results-count");
  if (label) {
    label.textContent = `Showing all ${count} baby products`;
  }
}

// PRODUCT CARD HTML GENERATOR
function createProductCardHtml(p) {
  const scoreStars = getStarsHtml(p.rating);
  return `
    <div class="bg-white rounded-3xl p-4 soft-shadow flex flex-col justify-between border border-orange-50/20 card-hover group" id="product-card-${p.id}">
      <div class="cursor-pointer" onclick="window.location.href='/product.html?id=${p.id}'">
        <div class="relative overflow-hidden rounded-2xl mb-4">
          ${generateProductSVG(p.name, p.imageBg, "h-56")}
          ${p.tag ? `<span class="absolute top-3 left-3 bg-orange-brand text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">${p.tag}</span>` : ""}
          <span class="absolute top-3 right-3 bg-white/95 backdrop-blur-sm text-emerald-600 text-[10px] font-semibold px-2.5 py-1 rounded-full border border-emerald-100 flex items-center gap-1 shadow-xs">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> COD
          </span>
        </div>
        
        <div class="flex items-center gap-2 mb-1.5">
          <div class="flex text-amber-400 text-xs">${scoreStars}</div>
          <span class="text-[10px] text-charcoal-light/70 font-semibold">(${p.reviewsCount} reviews)</span>
        </div>

        <h3 class="font-display font-semibold text-charcoal-brand text-[15px] sm:text-base leading-snug line-clamp-1 group-hover:text-orange-brand transition-colors duration-200 mb-1">${p.name}</h3>
        <p class="text-xs text-charcoal-light/60 font-medium mb-3">${p.category}</p>
      </div>

      <div>
        <div class="flex items-baseline gap-2 mb-4">
          <span class="text-lg font-bold text-orange-brand font-display">${CONFIG.currency} ${p.price.toLocaleString()}</span>
          <span class="text-xs text-charcoal-light/40 line-through font-display">${CONFIG.currency} ${p.originalPrice.toLocaleString()}</span>
          <span class="text-[9px] font-bold bg-orange-100 text-orange-brand px-1.5 py-0.5 rounded-sm ml-auto">-${Math.round((1 - p.price/p.originalPrice) * 100)}%</span>
        </div>

        <div class="grid grid-cols-2 gap-2">
          <button onclick="window.location.href='/product.html?id=${p.id}'" class="py-2.5 px-3 border border-orange-200 hover:border-orange-brand bg-orange-brand-light/40 text-orange-brand text-xs font-bold rounded-2xl hover:bg-orange-brand-light transition-colors text-center cursor-pointer">
            Details
          </button>
          <button onclick="openOrderModalWithProduct(${p.id})" class="py-2.5 px-3 bg-orange-brand text-white text-xs font-bold rounded-2xl hover:bg-orange-brand-hover soft-shadow transition-colors text-center cursor-pointer">
            Order Now
          </button>
        </div>
      </div>
    </div>
  `;
}

// STAR RATINGS RENDER
function getStarsHtml(rating) {
  let stars = '';
  const fullStars = Math.floor(rating);
  for (let i = 0; i < 5; i++) {
    if (i < fullStars) {
      stars += `<svg class="w-3 h-3 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>`;
    } else {
      stars += `<svg class="w-3 h-3 text-gray-200 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>`;
    }
  }
  return stars;
}

// RENDER PRODUCT DETAIL PAGE
function renderProductDetailPage() {
  const urlParams = new URLSearchParams(window.location.search);
  const productId = parseInt(urlParams.get("id")) || 1; // Fallback to 1

  const product = PRODUCTS.find(p => p.id === productId) || PRODUCTS[0];
  activeOrderProduct = product;

  // Set page meta title
  document.title = `${product.name} | Zynfix Baby Store`;

  // Get references
  const mainSection = document.querySelector("#product-details-container");
  if (!mainSection) return;

  mainSection.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
      <!-- Image Column -->
      <div class="lg:col-span-5 w-full">
        <div class="sticky top-28">
          ${generateProductSVG(product.name, product.imageBg, "h-80 md:h-[420px]")}
          
          <!-- Small feature details beneath image -->
          <div class="grid grid-cols-3 gap-3 mt-4">
            <div class="bg-white p-3 rounded-2xl text-center border border-gray-100 soft-shadow">
              <span class="block text-xs font-bold text-orange-brand mb-1">COD Available</span>
              <span class="text-[9px] text-charcoal-light/60">Pay when you receive</span>
            </div>
            <div class="bg-white p-3 rounded-2xl text-center border border-gray-100 soft-shadow">
              <span class="block text-xs font-bold text-orange-brand mb-1">Baby Safe</span>
              <span class="text-[9px] text-charcoal-light/60">100% Non-Toxic</span>
            </div>
            <div class="bg-white p-3 rounded-2xl text-center border border-gray-100 soft-shadow">
              <span class="block text-xs font-bold text-orange-brand mb-1">Express Ship</span>
              <span class="text-[9px] text-charcoal-light/60">2-4 days Pakistan</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Details Column -->
      <div class="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl soft-shadow border border-orange-50/25">
        <div class="flex items-center gap-2 mb-3">
          <span class="px-2.5 py-1 bg-orange-brand-light text-orange-brand text-[10px] font-bold uppercase tracking-widest rounded-full">${product.category}</span>
          ${product.tag ? `<span class="px-2.5 py-1 bg-amber-500 text-white text-[10px] font-bold uppercase tracking-widest rounded-full">${product.tag}</span>` : ""}
          <span class="ml-auto inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100 font-display">
            ✓ CASH ON DELIVERY ACCEPTS
          </span>
        </div>

        <h1 class="text-2xl sm:text-3xl font-display font-extrabold text-charcoal-brand mb-2 tracking-tight">${product.name}</h1>
        
        <div class="flex items-center gap-3 mb-6 pb-6 border-b border-gray-100">
          <div class="flex text-amber-400 text-sm">${getStarsHtml(product.rating)}</div>
          <span class="text-xs text-charcoal-light font-medium">${product.rating} / 5.0 (${product.reviewsCount} verified Pakistani reviews)</span>
        </div>

        <div class="mb-6 bg-orange-brand-light/35 p-4 rounded-2xl flex items-center justify-between">
          <div>
            <span class="text-[10px] text-charcoal-light/50 font-bold block uppercase tracking-wider">MOMMY PRIZE SPECIAL</span>
            <div class="flex items-baseline gap-2.5 mt-0.5">
              <span class="text-3xl font-display font-black text-orange-brand">${CONFIG.currency} ${product.price.toLocaleString()}</span>
              <span class="text-sm text-charcoal-light/40 line-through">${CONFIG.currency} ${product.originalPrice.toLocaleString()}</span>
            </div>
          </div>
          <div class="text-right">
            <span class="block text-[10px] font-bold text-white bg-orange-brand rounded-full px-2.5 py-1 tracking-wider uppercase shadow-xs">SAVE ${Math.round((1 - product.price/product.originalPrice) * 100)}%</span>
            <p class="text-[9px] text-emerald-600 font-bold mt-1">Free delivery above Rs. 2,000</p>
          </div>
        </div>

        <!-- Description -->
        <div class="mb-6">
          <h2 class="text-sm font-bold text-charcoal-brand uppercase tracking-widest mb-2 font-display">Product Description</h2>
          <p class="text-xs sm:text-sm text-charcoal-light/80 leading-relaxed">${product.description}</p>
        </div>

        <!-- Material Details -->
        <div class="mb-6 bg-gray-50/70 p-4 rounded-2xl border border-gray-100">
          <h2 class="text-sm font-bold text-charcoal-brand uppercase tracking-widest mb-2 font-display">Material &amp; Care</h2>
          <p class="text-xs text-charcoal-light/80 leading-relaxed">${product.materials}</p>
        </div>

        <!-- Sizing Chart / Age Guide -->
        <div class="mb-8 p-4 rounded-2xl border border-orange-100/40 bg-orange-brand-light/10">
          <div class="flex items-center gap-2 mb-2">
            <svg class="w-4 h-4 text-orange-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <rect x="3" y="4" width="18" height="16" rx="2" stroke-width="2"/>
              <line x1="9" y1="4" x2="9" y2="20" stroke-width="2"/>
              <line x1="15" y1="4" x2="15" y2="20" stroke-width="2"/>
              <line x1="3" y1="12" x2="21" y2="12" stroke-width="2"/>
            </svg>
            <h2 class="text-sm font-bold text-charcoal-brand uppercase tracking-widest font-display">Size &amp; Age Guide</h2>
          </div>
          <p class="text-xs text-charcoal-light font-medium mb-1">Recommended Fit: <span class="bg-white px-2 py-0.5 rounded text-orange-brand font-semibold text-[11px] border border-orange-100">${product.ageGuide}</span></p>
          <p class="text-[10px] text-charcoal-light/50">For quick assistance, click "Order on WhatsApp" to discuss fitting limits directly with our consultant.</p>
        </div>

        <!-- Order Options Buttons -->
        <div class="flex flex-col sm:flex-row gap-3">
          <button onclick="openOrderModalWithProduct(${product.id})" class="flex-1 py-4 bg-orange-brand hover:bg-orange-brand-hover text-white rounded-2xl font-bold uppercase tracking-wider soft-shadow transition-colors flex items-center justify-center gap-2 cursor-pointer text-sm">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
            </svg>
            Order Now (Cash on Delivery)
          </button>
          
          <a href="https://wa.me/${CONFIG.whatsappNumber}?text=Assalam-o-Alaikum%20Zynfix,%20I%20am%20interested%20in%20ordering%20${encodeURIComponent(product.name)}%20for%20Rs.%20${product.price}." target="_blank" class="py-4 px-6 bg-[#22C55E] hover:bg-[#1eb050] text-white rounded-2xl font-bold uppercase tracking-wider soft-shadow transition-colors flex items-center justify-center gap-2 text-sm">
            <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.1 1.45 4.81 1.452 5.518 0 10.011-4.492 10.014-10.011.002-2.673-1.03-5.188-2.909-7.07C16.681 1.639 14.183.6 11.514.6 5.996.6 1.5.508 1.498 10.03c-.001 1.714.453 3.39 1.402 4.904l-.992 3.626 3.715-.974z"/>
            </svg>
            Order via WhatsApp
          </a>
        </div>
      </div>
    </div>
  `;
}

// ORDER FORM MODAL CONTROLS
function openOrderModalWithProduct(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;

  activeOrderProduct = product;

  const modal = document.querySelector("#order-form-modal");
  const overlay = document.querySelector("#order-modal-overlay");
  if (!modal) return;

  // Auto-fill form fields
  const fieldProduct = document.querySelector("#order-product-name");
  const fieldQuantity = document.querySelector("#order-product-qty");
  const fieldPriceDetails = document.querySelector("#order-price-summary");

  if (fieldProduct) fieldProduct.value = product.name;
  if (fieldQuantity) fieldQuantity.value = "1";
  
  if (fieldPriceDetails) {
    updatePriceSummary();
  }

  // Show Modal
  modal.classList.remove("hidden", "pointer-events-none");
  if (overlay) overlay.classList.remove("hidden");
  document.body.classList.add("overflow-hidden");
}

function updatePriceSummary() {
  const qtyField = document.querySelector("#order-product-qty");
  const summaryEl = document.querySelector("#order-price-summary");
  if (!qtyField || !summaryEl || !activeOrderProduct) return;

  const qty = parseInt(qtyField.value) || 1;
  const unitPrice = activeOrderProduct.price;
  const subTotal = unitPrice * qty;
  const shipping = subTotal >= 2000 ? 0 : 200; // Rs. 200 coding delivery threshold
  const total = subTotal + shipping;

  summaryEl.innerHTML = `
    <div class="flex justify-between text-xs text-charcoal-light/75 mb-1.5">
      <span>Subtotal (${qty} Item${qty > 1 ? 's' : ''}):</span>
      <span class="font-bold">${CONFIG.currency} ${subTotal.toLocaleString()}</span>
    </div>
    <div class="flex justify-between text-xs text-charcoal-light/75 mb-2 pb-2 border-b border-gray-100">
      <span>Delivery Charges (COD):</span>
      <span class="font-bold">${shipping === 0 ? '<span class="text-emerald-500 uppercase">Free</span>' : CONFIG.currency + ' ' + shipping}</span>
    </div>
    <div class="flex justify-between text-sm text-charcoal-brand font-extrabold font-display">
      <span>Estimated Order Total:</span>
      <span class="text-orange-brand">${CONFIG.currency} ${total.toLocaleString()}</span>
    </div>
  `;
}

function initOrderFormLogic() {
  const modal = document.querySelector("#order-form-modal");
  const overlay = document.querySelector("#order-modal-overlay");
  const closeBtn = document.querySelector("#order-modal-close-btn");
  const qtyField = document.querySelector("#order-product-qty");
  const qtyPlus = document.querySelector("#order-qty-plus");
  const qtyMinus = document.querySelector("#order-qty-minus");
  const form = document.querySelector("#order-submit-form");

  if (!modal) return;

  const closeModal = () => {
    modal.classList.add("hidden", "pointer-events-none");
    if (overlay) overlay.classList.add("hidden");
    document.body.classList.remove("overflow-hidden");
  };

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (overlay) overlay.addEventListener("click", closeModal);

  // Quantity control buttons
  if (qtyPlus && qtyField) {
    qtyPlus.addEventListener("click", () => {
      let v = parseInt(qtyField.value) || 1;
      qtyField.value = v + 1;
      updatePriceSummary();
    });
  }

  if (qtyMinus && qtyField) {
    qtyMinus.addEventListener("click", () => {
      let v = parseInt(qtyField.value) || 1;
      if (v > 1) {
        qtyField.value = v - 1;
        updatePriceSummary();
      }
    });
  }

  if (qtyField) {
    qtyField.addEventListener("change", () => {
      let v = parseInt(qtyField.value) || 1;
      if (v < 1) qtyField.value = 1;
      updatePriceSummary();
    });
  }

  // Handle order submissions
  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const name = document.querySelector("#customer-name")?.value;
      const phone = document.querySelector("#customer-phone")?.value;
      const address = document.querySelector("#customer-address")?.value;
      const city = document.querySelector("#customer-city")?.value;
      const qty = parseInt(qtyField.value) || 1;
      const notes = document.querySelector("#order-notes")?.value || "";

      if (!name || !phone || !address || !city) {
        alert("Please fill in all the required delivery fields.");
        return;
      }

      // Generate localized, trackable Order ID
      const timestamp = new Date().toISOString().slice(0, 10).replace(/-/g, "");
      const rand = Math.floor(1000 + Math.random() * 9000);
      const orderId = `ZYN-${timestamp}-${rand}`;

      const unitPrice = activeOrderProduct ? activeOrderProduct.price : 0;
      const subtotal = unitPrice * qty;
      const shipping = subtotal >= 2000 ? 0 : 200;
      const totalAmount = subtotal + shipping;

      const orderData = {
        orderId: orderId,
        date: new Date().toLocaleDateString("en-PK", { timeZone: "Asia/Karachi" }),
        productName: activeOrderProduct ? activeOrderProduct.name : "Zynfix Baby Product",
        productId: activeOrderProduct ? activeOrderProduct.id : 0,
        qty: qty,
        unitPrice: unitPrice,
        totalAmount: totalAmount,
        customerName: name,
        customerPhone: phone,
        deliveryAddress: address,
        deliveryCity: city,
        specialInstructions: notes,
        status: "Pending Confirmation"
      };

      // 1. Submit order data to local storage so they can immediately track it in "Track Order"!
      const orders = JSON.parse(localStorage.getItem("ZYNFIX_ORDERS") || "[]");
      orders.unshift(orderData);
      localStorage.setItem("ZYNFIX_ORDERS", JSON.stringify(orders));

      // 2. Mock or real fire to Sheets Webhook (non-blocking)
      try {
        console.log("Submitting order payload to webhook: ", orderData);
        // We use fetch with cors/no-cors to prevent CORS blocks on standard App Script Webhooks
        fetch(CONFIG.webhookUrl, {
          method: "POST",
          mode: "no-cors",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(orderData)
        }).catch(err => console.warn("Webhook background error handled gracefully: ", err));
      } catch (err) {
        console.error("Google Sheets webhook hook failure, proceeding with backup flow:", err);
      }

      // 3. Show dynamic congratulations dialog
      closeModal();
      showSuccessConfirmationModal(orderData);
    });
  }
}

// SUCCESS ORDER POPUP
function showSuccessConfirmationModal(order) {
  // Create success element dynamically to guarantee rendering on any page
  const backdrop = document.createElement("div");
  backdrop.id = "success-modal-backdrop";
  backdrop.className = "fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm";
  
  backdrop.innerHTML = `
    <div class="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 text-center soft-shadow border border-orange-100 relative max-h-[90vh] overflow-y-auto fade-in">
      <!-- Checked Logo -->
      <div class="w-16 h-16 bg-green-50 text-green-500 rounded-full mx-auto flex items-center justify-center mb-6 border border-green-100 animate-bounce">
        <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/></svg>
      </div>

      <span class="bg-orange-brand-light text-orange-brand text-[9px] font-bold tracking-widest px-3 py-1 rounded-full uppercase">ORDER RECEIVED!</span>
      <h2 class="text-2xl font-display font-extrabold text-charcoal-brand mt-3 mb-2">Shukriya, Your Order is Placed!</h2>
      <p class="text-xs text-charcoal-light/95 max-w-sm mx-auto mb-6">
        Thank you! Your order has been received. Our team will contact you within 24 hours to confirm delivery.
      </p>

      <!-- Order Receipt card -->
      <div class="bg-orange-brand-light/20 p-4 rounded-2xl text-left border border-orange-100/40 mb-6 text-xs text-charcoal-light uppercase space-y-2 font-medium">
        <div class="flex justify-between font-bold text-charcoal-brand">
          <span>Order ID:</span>
          <span class="text-orange-brand font-mono">${order.orderId}</span>
        </div>
        <div class="flex justify-between">
          <span>Product:</span>
          <span class="font-bold text-charcoal-brand line-clamp-1 max-w-[200px]">${order.productName} (x${order.qty})</span>
        </div>
        <div class="flex justify-between mb-2">
          <span>Amount (COD):</span>
          <span class="font-bold text-charcoal-brand">${CONFIG.currency} ${order.totalAmount.toLocaleString()}</span>
        </div>
        <div class="h-px bg-orange-100/40 w-full my-2"></div>
        <div class="flex justify-between italic capitalize text-[10px]/normal text-charcoal-light/70 lowercase font-display leading-tight">
          <span>Deliver to:</span>
          <span class="text-right font-normal text-charcoal-brand/90 truncate max-w-[180px]">${order.customerName}, ${order.deliveryCity}</span>
        </div>
      </div>

      <div class="flex flex-col sm:flex-row gap-3">
        <button onclick="copyOrderId('${order.orderId}')" class="flex-1 py-3 bg-orange-brand-light border border-orange-200 text-orange-brand text-xs font-bold rounded-2xl hover:bg-orange-100 transition-colors uppercase cursor-pointer">
          Copy Order ID
        </button>
        <button onclick="window.location.href='/track.html?id=${order.orderId}'" class="flex-1 py-3 bg-orange-brand text-white text-xs font-bold rounded-2xl hover:bg-orange-brand-hover soft-shadow transition-colors uppercase cursor-pointer">
          Track My Order
        </button>
      </div>
      
      <button onclick="document.querySelector('#success-modal-backdrop').remove()" class="mt-4 text-[10px] text-charcoal-light/45 hover:text-charcoal-brand font-bold uppercase tracking-wider block mx-auto cursor-pointer">
        Continue Shopping
      </button>
    </div>
  `;

  document.body.appendChild(backdrop);
}

// Copy ID utility
window.copyOrderId = function(id) {
  navigator.clipboard.writeText(id).then(() => {
    alert("Order ID copied to clipboard: " + id);
  }).catch(() => {
    alert("Order ID: " + id);
  });
};

// CONTACT FORM SUBMISSION
function initContactForm() {
  const form = document.querySelector("#contact-submit-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.querySelector("#contact-name")?.value;
    const email = document.querySelector("#contact-email")?.value;
    const msg = document.querySelector("#contact-message")?.value;

    if (!name || !email || !msg) return;

    // Show a beautiful, instant contact sent prompt
    const successBox = document.createElement("div");
    successBox.className = "fixed bottom-12 left-1/2 -translate-x-1/2 bg-charcoal-brand text-white px-6 py-4 rounded-2xl soft-shadow font-semibold text-xs flex items-center gap-3 z-50 border border-white/10 animate-fade-in uppercase tracking-wider";
    successBox.innerHTML = `
      <span class="w-5 h-5 bg-orange-brand text-white rounded-full flex items-center justify-center font-bold">✓</span>
      Shukriya, message sent! We will mail you back within 12 hours.
    `;
    
    document.body.appendChild(successBox);
    form.reset();

    setTimeout(() => {
      successBox.remove();
    }, 4500);
  });
}

// FAQ Accordion click
function initFaqAccordion() {
  const faqItems = document.querySelectorAll(".faq-item");
  if (faqItems.length === 0) return;

  faqItems.forEach(item => {
    const header = item.querySelector(".faq-question-btn");
    header.addEventListener("click", () => {
      // Toggle current item
      const isActive = item.classList.contains("active");
      
      // Close all first for accordion behavior
      faqItems.forEach(i => i.classList.remove("active"));

      if (!isActive) {
        item.classList.add("active");
      }
    });
  });
}

// DYNAMIC TRACK ORDER SIMULATOR
function initOrderTracking() {
  const trackBtn = document.querySelector("#track-order-btn");
  const idInput = document.querySelector("#track-order-id-input");
  const trackResult = document.querySelector("#track-result-output");

  if (!trackBtn || !idInput || !trackResult) return;

  // Auto handle URL queries (?id=ZYN-XXXX)
  const urlParams = new URLSearchParams(window.location.search);
  const trackId = urlParams.get("id");
  if (trackId) {
    idInput.value = trackId;
    simulateTrackOrder(trackId, trackResult);
  }

  trackBtn.addEventListener("click", () => {
    const id = idInput.value.trim();
    if (!id) {
      alert("Please enter your Order ID first.");
      return;
    }
    simulateTrackOrder(id, trackResult);
  });
}

function simulateTrackOrder(id, resultContainer) {
  resultContainer.innerHTML = `
    <div class="py-12 text-center">
      <div class="inline-block w-8 h-8 border-4 border-orange-100 border-t-orange-brand rounded-full animate-spin mb-3"></div>
      <p class="text-xs text-charcoal-light font-medium uppercase tracking-widest">Searching Zynfix shipment records...</p>
    </div>
  `;

  setTimeout(() => {
    // Check local storage first for users' placed order
    const localOrders = JSON.parse(localStorage.getItem("ZYNFIX_ORDERS") || "[]");
    const matchedOrder = localOrders.find(o => o.orderId.toLowerCase() === id.toLowerCase());

    let orderDetail = null;

    if (matchedOrder) {
      orderDetail = matchedOrder;
    } else {
      // Generate realistic randomized status if they search a random tag
      if (id.startsWith("ZYN-") || id.length > 5) {
        orderDetail = {
          orderId: id.toUpperCase(),
          date: new Date(Date.now() - 3600000 * 4).toLocaleDateString("en-PK", { timeZone: "Asia/Karachi" }),
          productName: "Silicon Bib / Muslin Blanket Bundle Set",
          qty: 2,
          totalAmount: 2640,
          customerName: "Imran Khan",
          deliveryCity: "Lahore",
          status: "Dispatched",
          courier: "M&P Express Courier"
        };
      }
    }

    if (!orderDetail) {
      resultContainer.innerHTML = `
        <div class="p-6 bg-red-50 text-center rounded-3xl border border-red-100">
          <svg class="w-12 h-12 text-red-400 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
          <h4 class="font-bold text-red-900 text-sm uppercase tracking-wider mb-1">Order ID Not Found</h4>
          <p class="text-xs text-red-700/80 mb-4 max-w-sm mx-auto">We couldn't trace any packages under "${id}". Double check the spelling or spacing on your receipt card.</p>
          <button onclick="document.querySelector('#track-order-id-input').focus()" class="text-xs font-bold text-red-900 underline uppercase tracking-wider hover:text-red-950">Retry Search</button>
        </div>
      `;
      return;
    }

    // Determine tracking steps based on Status
    const steps = [
      { t: "Order Received", desc: "Zynfix automated system logged details successfully.", active: true, done: true },
      { t: "Verification Call Pending", desc: "Zynfix service representative will call you shortly to confirm address.", active: true, done: orderDetail.status !== "Pending Confirmation" },
      { t: "Dispatched via Rider", desc: "Handed over to Leopard Courier hubs.", active: orderDetail.status === "Dispatched" || orderDetail.status === "Delivered", done: orderDetail.status === "Delivered" },
      { t: "Ready for Baby!", desc: "Rider delivered package is unpacked safely.", active: orderDetail.status === "Delivered", done: orderDetail.status === "Delivered" }
    ];

    let courierHtml = orderDetail.courier ? `<div class="mt-4 bg-orange-100/30 p-3 rounded-xl border border-orange-100 flex justify-between items-center text-[11px] font-display"><span class="text-charcoal-light font-bold uppercase">Courier Partner:</span><span class="text-orange-brand font-black hover:underline cursor-pointer">${orderDetail.courier}</span></div>` : "";

    resultContainer.innerHTML = `
      <div class="bg-white p-6 rounded-3xl border border-orange-50/20 soft-shadow fade-in">
        <!-- Order quick headers -->
        <div class="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-2 pb-5 border-b border-gray-100">
          <div>
            <span class="text-[9px] text-charcoal-light/50 font-extrabold uppercase tracking-wide">Shipment Target Match</span>
            <h4 class="text-lg font-display font-black text-charcoal-brand">${orderDetail.orderId}</h4>
          </div>
          <span class="px-3 py-1 text-xs font-bold bg-orange-brand text-white rounded-full font-display uppercase tracking-widest self-start">${orderDetail.status}</span>
        </div>

        <!-- Packing contents breakdown -->
        <div class="py-4 text-xs">
          <p class="text-[10px] text-charcoal-light/40 font-extrabold uppercase tracking-widest mb-1.5">Package Details</p>
          <div class="flex justify-between font-bold text-charcoal-brand text-xs">
            <span>${orderDetail.productName} (x${orderDetail.qty})</span>
            <span class="text-orange-brand">${CONFIG.currency} ${orderDetail.totalAmount.toLocaleString()}</span>
          </div>
          <p class="text-[10px] text-charcoal-light/60 mt-2 font-display">Target Destination: <span class="text-charcoal-brand font-bold">${orderDetail.customerName}, ${orderDetail.deliveryCity}</span> (COD)</p>
          ${courierHtml}
        </div>

        <p class="text-[10px] text-charcoal-light/40 font-extrabold uppercase tracking-widest pt-4 border-t border-gray-100 mb-4">Milestones &amp; Timelines</p>
        
        <!-- Interactive timeline steps -->
        <div class="space-y-6 relative before:absolute before:top-2 before:bottom-2 before:left-3 before:w-[2px] before:bg-gray-100">
          ${steps.map((s, idx) => {
            let dotBg = "bg-gray-200";
            let borderCol = "border-transparent";
            let txtCol = "text-charcoal-light/40";
            
            if (s.done) {
              dotBg = "bg-orange-brand";
              borderCol = "border-orange-100";
              txtCol = "text-charcoal-brand font-semibold";
            } else if (s.active) {
              dotBg = "bg-orange-brand animate-pulse";
              borderCol = "border-orange-200 shadow-md scale-110";
              txtCol = "text-orange-brand font-bold";
            }

            return `
              <div class="flex gap-4 items-start relative pl-1">
                <div class="w-6 h-6 rounded-full ${dotBg} border-4 ${borderCol} z-10 flex items-center justify-center text-white text-[9px]">
                  ${s.done ? "✓" : (idx + 1)}
                </div>
                <div class="text-xs">
                  <p class="${txtCol} font-display text-[13px]">${s.t}</p>
                  <p class="text-[10px] text-charcoal-light/60 mt-0.5">${s.desc}</p>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }, 950);
}

// Global scope bindings for button clicks declared in inline attributes
window.openOrderModalWithProduct = openOrderModalWithProduct;

/**
 * IRONDOSE - cart.js
 * Dedicated Cart Page Logic
 */
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];

  const PRODUCT_DB = {
    '1': { id:'1', name:'ON Gold Standard 100% Whey', brand:'Optimum Nutrition', price:3499, orig:4299, img:'https://i.ibb.co/cStz8Cmv/2b1142d9a0be3e3fcba05ed73184702a.jpg', spec:'2.0 lbs, Double Rich Chocolate flavor' },
    '2': { id:'2', name:'Serious Mass Weight Gainer', brand:'Optimum Nutrition', price:3499, orig:4117, img:'https://i.ibb.co/mrPKQXzs/2a1111ca0ad729eec2b942fa0245c35c.jpg', spec:'5.44 kg, Chocolate flavor' },
    '3': { id:'3', name:'C4 Original Pre-Workout (60 Servings)', brand:'Cellucor', price:2699, orig:3499, img:'https://i.ibb.co/Z3SQMbh/0ded8a59da0bd6d70474c9cd8f5abc74.jpg', spec:'390g, Watermelon flavor' },
    '4': { id:'4', name:'XTEND Original BCAA Powder', brand:'Scivation XTEND', price:1299, orig:1443, img:'https://i.ibb.co/CKr1Djz1/product-bcaa.jpg', spec:'576g, Watermelon Explosion flavor' },
    '5': { id:'5', name:'Micronized Creatine Powder', brand:'Optimum Nutrition', price:1899, orig:2316, img:'https://i.ibb.co/d4tBSd3h/product-creatine.jpg', spec:'600g, Unflavored' },
    '6': { id:'6', name:'Opti-Men Multivitamin', brand:'Optimum Nutrition', price:999,  orig:1135, img:'https://i.ibb.co/jFD9pdq/product-vitamins.jpg', spec:'150 Tablets' },
    '7': { id:'7', name:'Super Gainer XXL (Bulk)', brand:'MuscleBlaze', price:4299, orig:5511, img:'https://i.ibb.co/ymHKyp3R/product-massgainer.jpg', spec:'6.6 kg, Chocolate flavor' },
    '8': { id:'8', name:'Ghost Legend Pre-Workout', brand:'Ghost Lifestyle', price:2199, orig:3141, img:'https://i.ibb.co/tM8MHBHX/product-preworkout.jpg', spec:'350g, Sour Watermelon flavor' },
    '9': { id:'9', name:'Dymatize ISO100 Whey Isolate', brand:'Dymatize', price:4299, orig:5499, img:'https://i.ibb.co/YFJd0zBh/0dd6acdb773a167432fad71d67285878.jpg', spec:'1.34 lbs, Gourmet Vanilla flavor' },
    '10': { id:'10', name:'MusclePharm Combat 100% Whey', brand:'MusclePharm', price:4999, orig:6499, img:'https://i.ibb.co/96vnjnr/1d846204692654273728e1970e0a31ed.jpg', spec:'5.0 lbs, Chocolate Milk flavor' },
    '11': { id:'11', name:'MuscleTech ISO Whey Clear', brand:'MuscleTech', price:3299, orig:3999, img:'https://i.ibb.co/R4zx9xLc/91ed72c4f58311f2927ddc0b5a27c9b5.jpg', spec:'1.10 lbs, Lemon Berry Blizzard flavor' },
    '12': { id:'12', name:'BPI Sports Best Protein', brand:'BPI Sports', price:2799, orig:3499, img:'https://i.ibb.co/9QqYj50/71225c5af8eee3e2875afa2044645928.jpg', spec:'2.0 lbs, Chocolate Brownie flavor' },
    '13': { id:'13', name:'Mutant Mass Weight Gainer', brand:'Mutant', price:7499, orig:9499, img:'https://i.ibb.co/KcF65j4j/a3475e0f400d1b6a6a7068a76a9dcf8f.jpg', spec:'15 lbs, Chocolate Fudge Brownie flavor' },
    '14': { id:'14', name:'C4 Original Pre-Workout (30 Servings)', brand:'Cellucor', price:1799, orig:2399, img:'https://i.ibb.co/pBs3zJ5h/ea92a1e0519ea689c6ea4908627d85a3.jpg', spec:'174g, Cherry Limeade flavor' },
    '15': { id:'15', name:'Nutrex Creatine Monohydrate', brand:'Nutrex', price:1999, orig:2499, img:'https://i.ibb.co/PGx4q6bn/859ddc92f7d7b8b71a03a85f77e0ac53.jpg', spec:'200 Servings, Unflavored' },
    '16': { id:'16', name:'MuscleTech Cell-Tech Creatine', brand:'MuscleTech', price:2999, orig:3899, img:'https://i.ibb.co/jvxdztFC/e0e113a432da7f213eb2269212740c85.jpg', spec:'6.0 lbs, Fruit Punch flavor' },
    '17': { id:'17', name:'MuscleTech Platinum Glutamine', brand:'MuscleTech', price:1299, orig:1699, img:'https://i.ibb.co/ch8xhsRC/aee4b172c75975a43988a172cb792796.jpg', spec:'60 Servings, Unflavored' }
  };

  let cart = {};
  try {
    cart = JSON.parse(localStorage.getItem('gs_cart') || '{}');
  } catch (e) {
    cart = {};
  }

  const listEl = $('#cart-products-list');
  const emptyEl = $('#cart-empty-state');
  const gridEl = $('#cart-layout-grid');
  const stickyBar = $('#mobile-sticky-checkout-bar');
  const clearAllBtn = $('#btn-clear-all');
  const continueShopping = $('#cart-continue-shopping');

  // Summary Elements
  const summaryItemsCount = $('#summary-items-count');
  const summaryMrpTotal = $('#summary-mrp-total');
  const summarySavingsTotal = $('#summary-savings-total');
  const summaryFinalTotal = $('#summary-final-total');
  const summarySavingsMsg = $('#summary-savings-msg');
  const savingsCongratsText = $('#savings-congrats-text');
  const desktopCheckoutBtn = $('#desktop-checkout-btn');

  // Mobile Sticky Bar Elements
  const mobilePriceVal = $('#mobile-price-val');
  const mobileSavingsBadge = $('#mobile-savings-badge');
  const mobileCheckoutBtn = $('#mobile-checkout-btn');

  // Pincode & Shipping Elements
  const pincodeInput = $('#pincode-input');
  const btnApplyPincode = $('#btn-apply-pincode');
  const pincodeFeedback = $('#pincode-feedback');
  const summaryDeliveryCharge = $('#summary-delivery-charge');
  const summaryGstTotal = $('#summary-gst-total');
  const shippingProgressText = $('#shipping-progress-text');
  const shippingProgressBar = $('#shipping-progress-bar');

  // Coupon Elements
  const couponInput = $('#coupon-input');
  const btnApplyCoupon = $('#btn-apply-coupon');
  const couponFeedback = $('#coupon-feedback');
  const summaryCouponRow = $('#summary-coupon-row');
  const summaryCouponCodeName = $('#summary-coupon-code-name');
  const summaryCouponDiscountVal = $('#summary-coupon-discount-val');

  // Coupon Config
  const COUPONS = {
    'IRON10': { type: 'percent', value: 10, min: 0 },
    'FIT20': { type: 'percent', value: 20, min: 1500 },
    'GET500': { type: 'flat', value: 500, min: 2999 },
    'FREEGOAL': { type: 'percent', value: 15, min: 0 }
  };

  // State Variables
  let activePincode = localStorage.getItem('gs_pincode') || '';
  let activeCoupon = localStorage.getItem('gs_coupon') || '';
  let activeShippingMessage = '';
  const FREE_SHIPPING_THRESHOLD = 1999;

  const fmt = n => 'Rs.' + n.toLocaleString('en-IN');
  
  const saveCart = () => {
    try {
      localStorage.setItem('gs_cart', JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  };

  const getCartQty = () => Object.values(cart).reduce((total, item) => total + item.qty, 0);

  const calculateTotals = () => {
    let mrpTotal = 0;
    let finalTotal = 0;
    Object.values(cart).forEach(item => {
      const p = PRODUCT_DB[item.id];
      if (!p) return;
      mrpTotal += p.orig * item.qty;
      finalTotal += p.price * item.qty;
    });
    const savings = Math.max(mrpTotal - finalTotal, 0);
    return { mrpTotal, finalTotal, savings };
  };

  const calculateShippingFee = (subtotal, pincode) => {
    if (subtotal === 0) return 0;
    if (subtotal >= FREE_SHIPPING_THRESHOLD) {
      activeShippingMessage = 'FREE (Qualified)';
      return 0;
    }
    if (!pincode || pincode.length !== 6 || !/^\d{6}$/.test(pincode)) {
      activeShippingMessage = 'Pending Pincode';
      return 99; // Default rate
    }

    const start = pincode.substring(0, 2);
    const metros = ['11', '40', '50', '56', '60', '70'];
    const remotes = ['18', '19', '79'];

    if (metros.includes(start)) {
      activeShippingMessage = 'Metro Rate (₹49)';
      return 49;
    } else if (remotes.includes(start)) {
      activeShippingMessage = 'Remote Zone (₹149)';
      return 149;
    } else {
      activeShippingMessage = 'Standard Rate (₹99)';
      return 99;
    }
  };

  const updatePincodeFeedback = (pincode, subtotal) => {
    if (!pincodeFeedback) return;
    if (!pincode) {
      pincodeFeedback.className = 'pincode-feedback';
      pincodeFeedback.textContent = '';
      return;
    }
    if (!/^\d{6}$/.test(pincode)) {
      pincodeFeedback.className = 'pincode-feedback error';
      pincodeFeedback.textContent = 'Please enter a valid 6-digit pincode.';
      return;
    }

    const start = pincode.substring(0, 2);
    const metros = ['11', '40', '50', '56', '60', '70'];
    const remotes = ['18', '19', '79'];

    pincodeFeedback.className = 'pincode-feedback success';
    if (subtotal >= FREE_SHIPPING_THRESHOLD) {
      if (metros.includes(start)) {
        pincodeFeedback.textContent = `Pincode ${pincode} verified (Metro) — FREE shipping applied!`;
      } else if (remotes.includes(start)) {
        pincodeFeedback.textContent = `Pincode ${pincode} verified (Remote) — FREE shipping applied!`;
      } else {
        pincodeFeedback.textContent = `Pincode ${pincode} verified (Standard) — FREE shipping applied!`;
      }
    } else {
      if (metros.includes(start)) {
        pincodeFeedback.textContent = `Pincode ${pincode} verified: Metro Delivery Rate applies.`;
      } else if (remotes.includes(start)) {
        pincodeFeedback.textContent = `Pincode ${pincode} verified: Remote Area Delivery charges apply.`;
      } else {
        pincodeFeedback.textContent = `Pincode ${pincode} verified: Standard Delivery Rate applies.`;
      }
    }
  };

  const generateWhatsAppLink = () => {
    const items = Object.values(cart);
    if (!items.length) return 'https://wa.me/917253076678';
    
    // Read address details
    const name = ($('#address-name') || {value:''}).value.trim();
    const phone = ($('#address-phone') || {value:''}).value.trim();
    const pincode = ($('#address-pincode') || {value:''}).value.trim();
    const flat = ($('#address-flat') || {value:''}).value.trim();
    const area = ($('#address-area') || {value:''}).value.trim();
    const city = ($('#address-city') || {value:''}).value.trim();
    const state = ($('#address-state') || {value:''}).value.trim();

    let msg = '🚀 *NEW ORDER - IRONDOSE NUTRITION*\n';
    msg += '---------------------------------------------\n\n';
    
    msg += '👤 *CUSTOMER DETAILS:*\n';
    msg += `• *Name:* ${name || 'N/A'}\n`;
    msg += `• *Phone:* ${phone || 'N/A'}\n\n`;
    
    msg += '📍 *DELIVERY ADDRESS:*\n';
    msg += `${flat || 'N/A'},\n`;
    msg += `${area || 'N/A'},\n`;
    msg += `${city || 'N/A'}, ${state || 'N/A'} - *${pincode || 'N/A'}*\n\n`;
    
    msg += '---------------------------------------------\n';
    msg += '📦 *ORDERED ITEMS:*\n\n';
    
    items.forEach((item, index) => {
      const p = PRODUCT_DB[item.id];
      if (!p) return;
      msg += `${index + 1}️⃣ *${p.name}* (${p.brand})\n`;
      msg += `   • *Specs:* ${p.spec}\n`;
      msg += `   • *Qty:* ${item.qty} x ${fmt(p.price)} = *${fmt(item.qty * p.price)}*\n\n`;
    });
    
    const totals = calculateTotals();
    const subtotal = totals.finalTotal;

    // Calculate coupon discount
    let couponDiscount = 0;
    if (activeCoupon && COUPONS[activeCoupon]) {
      const c = COUPONS[activeCoupon];
      if (subtotal >= c.min) {
        if (c.type === 'percent') {
          couponDiscount = Math.round((subtotal * c.value) / 100);
        } else if (c.type === 'flat') {
          couponDiscount = Math.min(c.value, subtotal);
        }
      }
    }
    const discountedSubtotal = Math.max(subtotal - couponDiscount, 0);

    const shippingFee = calculateShippingFee(discountedSubtotal, activePincode);
    const orderTotal = discountedSubtotal + shippingFee;
    const gstIncluded = discountedSubtotal - (discountedSubtotal / 1.18);
    
    msg += '---------------------------------------------\n';
    msg += '💵 *BILLING DETAILS:*\n';
    msg += `• *Items Subtotal:* ${fmt(subtotal)}\n`;
    if (couponDiscount > 0) {
      msg += `• *Coupon Applied:* ${activeCoupon} (-${fmt(couponDiscount)})\n`;
      msg += `• *Discounted Subtotal:* ${fmt(discountedSubtotal)}\n`;
    }
    msg += `• *Delivery Charges:* ${shippingFee === 0 ? 'FREE' : fmt(shippingFee)} (${activeShippingMessage || 'Standard'})\n`;
    msg += `• *GST (18% Included):* ${fmt(Math.round(gstIncluded))}\n\n`;
    
    msg += `⭐ *FINAL AMOUNT TO PAY:* *${fmt(orderTotal)}*\n`;
    msg += '---------------------------------------------\n';
    msg += '*Payment Method:* UPI / Cash on Delivery\n\n';
    msg += 'Please confirm my order and availability. Thank you!';
    
    return 'https://wa.me/917253076678?text=' + encodeURIComponent(msg);
  };

  const updateHeaderBadge = () => {
    const countEl = $('#cart-count');
    if (countEl) {
      countEl.textContent = getCartQty();
    }
  };

  const renderCart = () => {
    const items = Object.values(cart);
    const hasItems = items.length > 0;

    const addressSection = $('#cart-delivery-address-section');

    if (hasItems) {
      if (emptyEl) emptyEl.style.display = 'none';
      if (listEl) listEl.style.display = 'block';
      if (addressSection) addressSection.style.display = 'block';
      if (clearAllBtn) clearAllBtn.style.display = 'inline-flex';
      if (continueShopping) continueShopping.style.display = 'flex';
      if (gridEl) gridEl.classList.remove('empty-layout');
      if (stickyBar) stickyBar.classList.add('show-bar');
    } else {
      if (emptyEl) emptyEl.style.display = 'flex';
      if (listEl) listEl.style.display = 'none';
      if (addressSection) addressSection.style.display = 'none';
      if (clearAllBtn) clearAllBtn.style.display = 'none';
      if (continueShopping) continueShopping.style.display = 'none';
      if (gridEl) gridEl.classList.add('empty-layout');
      if (stickyBar) stickyBar.classList.remove('show-bar');
    }

    if (listEl && hasItems) {
      listEl.innerHTML = '';
      items.forEach(item => {
        const p = PRODUCT_DB[item.id];
        if (!p) return;
        
        const discPct = Math.round(((p.orig - p.price) / p.orig) * 100);
        const li = document.createElement('li');
        li.className = 'cart-page-item';
        li.dataset.id = item.id;
        li.innerHTML = `
          <div class="cart-page-item-img-wrap">
            <img src="${p.img}" alt="${p.name}" class="cart-page-item-img" loading="lazy" decoding="async">
          </div>
          <div class="cart-page-item-details">
            <span class="cart-page-item-brand">${p.brand}</span>
            <h3 class="cart-page-item-name">${p.name}</h3>
            <p class="cart-page-item-spec"><i class="fas fa-sliders"></i> Selected: <strong>${p.spec}</strong></p>
            <div class="cart-page-item-stock"><i class="fas fa-check-circle"></i> In Stock &amp; Authentic</div>
            
            <div class="cart-page-item-price-row">
              <span class="cart-page-item-price">${fmt(p.price * item.qty)}</span>
              <span class="cart-page-item-orig">${fmt(p.orig * item.qty)}</span>
              <span class="cart-page-item-discount">${discPct}% OFF</span>
            </div>
            
            <div class="cart-page-item-actions">
              <div class="qty-control">
                <button class="qty-btn qty-minus" data-id="${item.id}"><i class="fas fa-minus"></i></button>
                <span class="qty-value">${item.qty}</span>
                <button class="qty-btn qty-plus" data-id="${item.id}"><i class="fas fa-plus"></i></button>
              </div>
              <button class="cart-page-item-remove" data-id="${item.id}">
                <i class="fas fa-trash-alt"></i> <span>Remove</span>
              </button>
            </div>
          </div>
        `;
        listEl.appendChild(li);
      });
    }

    // Update summaries
    const totals = calculateTotals();
    const totalQty = getCartQty();
    const subtotal = totals.finalTotal;

    // Calculate coupon discount
    let couponDiscount = 0;
    if (activeCoupon && COUPONS[activeCoupon]) {
      const c = COUPONS[activeCoupon];
      if (subtotal >= c.min) {
        if (c.type === 'percent') {
          couponDiscount = Math.round((subtotal * c.value) / 100);
        } else if (c.type === 'flat') {
          couponDiscount = Math.min(c.value, subtotal);
        }
        
        // Show coupon row
        if (summaryCouponRow) {
          summaryCouponRow.style.display = 'flex';
          if (summaryCouponCodeName) summaryCouponCodeName.textContent = activeCoupon;
          if (summaryCouponDiscountVal) summaryCouponDiscountVal.textContent = '-' + fmt(couponDiscount);
        }
        
        // Set feedback message
        if (couponFeedback) {
          couponFeedback.className = 'coupon-feedback success';
          let desc = '';
          if (c.type === 'percent') desc = `${c.value}% OFF`;
          else if (c.type === 'flat') desc = `${fmt(c.value)} OFF`;
          couponFeedback.textContent = `Coupon "${activeCoupon}" applied! (${desc})`;
        }
      } else {
        // Coupon no longer valid because subtotal dropped below min
        const oldCoupon = activeCoupon;
        activeCoupon = '';
        localStorage.removeItem('gs_coupon');
        if (couponInput) couponInput.value = '';
        if (couponFeedback) {
          couponFeedback.className = 'coupon-feedback error';
          couponFeedback.textContent = `Coupon "${oldCoupon}" removed. Minimum purchase of ${fmt(c.min)} required.`;
        }
        if (summaryCouponRow) summaryCouponRow.style.display = 'none';
      }
    } else {
      if (summaryCouponRow) summaryCouponRow.style.display = 'none';
    }

    const discountedSubtotal = Math.max(subtotal - couponDiscount, 0);

    // Shipping calculations
    const shippingFee = calculateShippingFee(discountedSubtotal, activePincode);
    const orderTotal = discountedSubtotal + shippingFee;
    const gstIncluded = discountedSubtotal - (discountedSubtotal / 1.18);

    if (summaryItemsCount) summaryItemsCount.textContent = totalQty;
    if (summaryMrpTotal) summaryMrpTotal.textContent = fmt(totals.mrpTotal);
    if (summarySavingsTotal) summarySavingsTotal.textContent = '-' + fmt(totals.savings);
    
    // Update GST
    if (summaryGstTotal) summaryGstTotal.textContent = fmt(Math.round(gstIncluded));

    // Update Delivery Charge Display
    if (summaryDeliveryCharge) {
      if (shippingFee === 0) {
        summaryDeliveryCharge.textContent = 'FREE';
        summaryDeliveryCharge.classList.add('delivery-free');
      } else {
        summaryDeliveryCharge.textContent = fmt(shippingFee);
        summaryDeliveryCharge.classList.remove('delivery-free');
      }
    }

    if (summaryFinalTotal) summaryFinalTotal.textContent = fmt(orderTotal);
    if (summarySavingsMsg) summarySavingsMsg.textContent = fmt(totals.savings + couponDiscount);
    
    if ((totals.savings + couponDiscount) > 0) {
      if (savingsCongratsText) savingsCongratsText.style.display = 'block';
    } else {
      if (savingsCongratsText) savingsCongratsText.style.display = 'none';
    }

    // Shipping Progress Bar Update
    if (shippingProgressText && shippingProgressBar) {
      if (subtotal === 0) {
        shippingProgressText.innerHTML = 'Add items to your cart to get <strong>FREE shipping</strong>!';
        shippingProgressBar.style.width = '0%';
      } else if (subtotal >= FREE_SHIPPING_THRESHOLD) {
        shippingProgressText.innerHTML = '🎉 Congratulations! Your order qualifies for <strong>FREE shipping</strong>!';
        shippingProgressBar.style.width = '100%';
      } else {
        const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
        const pct = Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100);
        shippingProgressText.innerHTML = `Add <strong>${fmt(remaining)}</strong> more for <strong>FREE shipping</strong>!`;
        shippingProgressBar.style.width = `${pct}%`;
      }
    }

    // Update dynamic validation message in summary
    updatePincodeFeedback(activePincode, subtotal);

    // Sync pincode back to address form
    const addressPincode = $('#address-pincode');
    if (addressPincode && activePincode && addressPincode.value !== activePincode) {
      addressPincode.value = activePincode;
      localStorage.setItem('gs_address_pincode', activePincode);
    }

    const checkoutLink = generateWhatsAppLink();
    if (desktopCheckoutBtn) desktopCheckoutBtn.href = checkoutLink;
    
    // Mobile values
    if (mobilePriceVal) mobilePriceVal.textContent = fmt(orderTotal);
    if (mobileSavingsBadge) {
      mobileSavingsBadge.textContent = `Save ${fmt(totals.savings + couponDiscount)}`;
      mobileSavingsBadge.style.display = (totals.savings + couponDiscount) > 0 ? 'inline-block' : 'none';
    }
    if (mobileCheckoutBtn) mobileCheckoutBtn.href = checkoutLink;

    updateHeaderBadge();
  };

  const changeQty = (id, change) => {
    if (!cart[id]) return;
    cart[id].qty += change;
    if (cart[id].qty <= 0) {
      delete cart[id];
    }
    saveCart();
    renderCart();
  };

  const removeProduct = id => {
    delete cart[id];
    saveCart();
    renderCart();
  };

  // Set initial pincode if present
  if (pincodeInput && activePincode) {
    pincodeInput.value = activePincode;
  }

  // Set initial coupon if present
  if (couponInput && activeCoupon) {
    couponInput.value = activeCoupon;
  }

  // Bind apply button
  if (btnApplyPincode) {
    btnApplyPincode.addEventListener('click', () => {
      const pin = pincodeInput.value.trim();
      activePincode = pin;
      if (/^\d{6}$/.test(pin)) {
        localStorage.setItem('gs_pincode', pin);
      } else {
        localStorage.removeItem('gs_pincode');
      }
      renderCart();
    });
  }

  // Bind enter key on pincode input
  if (pincodeInput) {
    pincodeInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        if (btnApplyPincode) btnApplyPincode.click();
      }
    });
  }

  // Coupon Apply Logic
  const applyCoupon = () => {
    if (!couponInput || !couponFeedback) return;
    const code = couponInput.value.trim().toUpperCase();
    
    if (!code) {
      activeCoupon = '';
      localStorage.removeItem('gs_coupon');
      couponFeedback.className = 'coupon-feedback';
      couponFeedback.textContent = '';
      renderCart();
      return;
    }

    const c = COUPONS[code];
    if (!c) {
      couponFeedback.className = 'coupon-feedback error';
      couponFeedback.textContent = 'Invalid coupon code. Try IRON10, FIT20, GET500!';
      activeCoupon = '';
      localStorage.removeItem('gs_coupon');
      renderCart();
      return;
    }

    const totals = calculateTotals();
    const subtotal = totals.finalTotal;

    if (subtotal < c.min) {
      couponFeedback.className = 'coupon-feedback error';
      couponFeedback.textContent = `Minimum purchase of ${fmt(c.min)} required for this coupon.`;
      activeCoupon = '';
      localStorage.removeItem('gs_coupon');
      renderCart();
      return;
    }

    activeCoupon = code;
    localStorage.setItem('gs_coupon', code);
    couponFeedback.className = 'coupon-feedback success';
    
    let desc = '';
    if (c.type === 'percent') desc = `${c.value}% OFF`;
    else if (c.type === 'flat') desc = `${fmt(c.value)} OFF`;
    
    couponFeedback.textContent = `Coupon "${code}" applied successfully! (${desc})`;
    renderCart();
  };

  // Bind coupon apply button
  if (btnApplyCoupon) {
    btnApplyCoupon.addEventListener('click', applyCoupon);
  }

  // Bind enter key on coupon input
  if (couponInput) {
    couponInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        applyCoupon();
      }
    });
  }

  // Event Listeners for actions inside list
  if (listEl) {
    listEl.addEventListener('click', e => {
      const minusBtn = e.target.closest('.qty-minus');
      const plusBtn = e.target.closest('.qty-plus');
      const removeBtn = e.target.closest('.cart-page-item-remove');

      if (minusBtn) changeQty(minusBtn.dataset.id, -1);
      if (plusBtn) changeQty(plusBtn.dataset.id, 1);
      if (removeBtn) removeProduct(removeBtn.dataset.id);
    });
  }

  // Clear Cart Button
  if (clearAllBtn) {
    clearAllBtn.addEventListener('click', () => {
      if (confirm('Are you sure you want to clear your cart?')) {
        cart = {};
        saveCart();
        renderCart();
      }
    });
  }

  // Mobile Scroll Trigger for bottom bar
  const handleScroll = () => {
    const summaryCard = $('#price-details-card');
    if (!summaryCard || !stickyBar) return;

    if (window.innerWidth <= 768) {
      const cardRect = summaryCard.getBoundingClientRect();
      // If the summary card is in the view, hide the floating sticky bottom bar
      if (cardRect.top < window.innerHeight && cardRect.bottom >= 0) {
        stickyBar.classList.add('hidden-bar');
      } else {
        stickyBar.classList.remove('hidden-bar');
      }
    }
  };

  window.addEventListener('scroll', handleScroll);
  window.addEventListener('resize', handleScroll);

  // --- Address Form Logic ---
  const addressFields = ['name', 'phone', 'pincode', 'flat', 'area', 'city', 'state'];
  
  // 1. Load saved address from localStorage
  addressFields.forEach(f => {
    const val = localStorage.getItem('gs_address_' + f) || '';
    const el = $('#address-' + f);
    if (el) el.value = val;
  });

  // 2. Save address to localStorage on input & sync pincode
  addressFields.forEach(f => {
    const el = $('#address-' + f);
    if (el) {
      el.addEventListener('input', () => {
        const val = el.value.trim();
        localStorage.setItem('gs_address_' + f, val);
        
        if (f === 'pincode') {
          if (/^\d{6}$/.test(val)) {
            activePincode = val;
            localStorage.setItem('gs_pincode', val);
            const pincodeEst = $('#pincode-input');
            if (pincodeEst) pincodeEst.value = val;
            renderCart();
          }
        }
      });
    }
  });

  // 3. Validation and Checkout intercept
  const handleCheckoutClick = (e) => {
    const form = $('#address-form');
    if (form && !form.reportValidity()) {
      e.preventDefault();
      const addrSec = $('#cart-delivery-address-section');
      if (addrSec) {
        addrSec.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }
    
    // If valid, update the checkout link dynamically
    const checkoutLink = generateWhatsAppLink();
    e.currentTarget.href = checkoutLink;
  };

  if (desktopCheckoutBtn) {
    desktopCheckoutBtn.addEventListener('click', handleCheckoutClick);
  }
  if (mobileCheckoutBtn) {
    mobileCheckoutBtn.addEventListener('click', handleCheckoutClick);
  }

  // Initialize
  renderCart();
});

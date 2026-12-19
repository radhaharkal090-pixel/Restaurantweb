/**
 * RESTAURANT — ULTRA LUXURY HD EXPERIENCE
 * Full Working Interactivity: Gourmet Menu Explorer, Interactive Carousel,
 * Live Reservation System, Parallax & Ambient Particles
 */

document.addEventListener('DOMContentLoaded', () => {

  /* -------------------------------------------------------------------------
     1. SCROLL PROGRESS BAR, STICKY HEADER & 60FPS SCROLL PARALLAX ENGINE
     ------------------------------------------------------------------------- */
  const progressBar = document.getElementById('scrollProgressBar');
  const navbar = document.getElementById('navbar');
  const heroEchoGroup = document.querySelector('.echo-title-group');
  const heroSkilletBox = document.getElementById('skilletBox');
  const spaceBannerImg = document.querySelector('.space-banner-img');
  const spaceBannerTitle = document.querySelector('.space-banner-title');
  const echoStoryTitle = document.querySelector('.echo-story-title');
  const windowFrameImg = document.querySelector('.window-frame-img');
  const resBgImg = document.querySelector('.res-bg-img');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let scrollTicking = false;

  function runScrollAnimations() {
    scrollTicking = false;
    const scrollTop = window.scrollY;
    const winH = window.innerHeight;
    const docHeight = document.documentElement.scrollHeight - winH;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (progressBar) {
      progressBar.style.width = `${progress}%`;
    }

    if (navbar) {
      if (scrollTop > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }

    if (!prefersReducedMotion) {
      // Hero scroll parallax & echo layer spread
      if (heroEchoGroup && scrollTop < winH * 1.2) {
        const heroRatio = Math.min(1, scrollTop / winH);
        heroEchoGroup.style.transform = `translate3d(0, ${scrollTop * 0.14}px, 0)`;
        heroEchoGroup.style.setProperty('--echo-spread', (1 + heroRatio * 0.9).toFixed(3));
      }
      if (heroSkilletBox && scrollTop < winH * 1.2) {
        const heroRatio = Math.min(1, scrollTop / winH);
        heroSkilletBox.style.transform = `translate3d(0, ${scrollTop * -0.12}px, 0) rotate(${scrollTop * 0.035}deg) scale(${1 - heroRatio * 0.06})`;
      }

      // Space banner parallax
      if (spaceBannerImg) {
        const rect = spaceBannerImg.parentElement.getBoundingClientRect();
        if (rect.top < winH && rect.bottom > 0) {
          const centerOffset = (rect.top + rect.height / 2 - winH / 2) / winH;
          spaceBannerImg.style.transform = `scale(1.12) translate3d(0, ${centerOffset * -28}px, 0)`;
          if (spaceBannerTitle) {
            spaceBannerTitle.style.transform = `translateX(-50%) translate3d(0, ${centerOffset * 18}px, 0)`;
          }
        }
      }

      // Our Delicious Story echo layer cascade
      if (echoStoryTitle) {
        const rect = echoStoryTitle.getBoundingClientRect();
        if (rect.top < winH && rect.bottom > 0) {
          const ratio = Math.max(0, Math.min(1, (winH - rect.top) / (winH * 0.8)));
          echoStoryTitle.style.setProperty('--story-spread', (0.4 + ratio * 0.85).toFixed(3));
        }
      }

      // Window frame subtle parallax
      if (windowFrameImg) {
        const rect = windowFrameImg.parentElement.getBoundingClientRect();
        if (rect.top < winH && rect.bottom > 0) {
          const centerOffset = (rect.top + rect.height / 2 - winH / 2) / winH;
          windowFrameImg.style.transform = `scale(1.08) translate3d(0, ${centerOffset * -18}px, 0)`;
        }
      }

      // Dynamic rotation on food plates & counter-rotation on flour splash as user scrolls
      const rotatingPlates = document.querySelectorAll('.plate-rotate-scroll');
      rotatingPlates.forEach((plate, i) => {
        const rect = plate.getBoundingClientRect();
        if (rect.top < winH && rect.bottom > 0) {
          const offset = (winH - rect.top) * 0.14;
          const dir = i % 2 === 0 ? 1 : -1;
          plate.style.transform = `rotate(${offset * dir}deg)`;
          const splash = plate.parentElement?.querySelector('.plate-flour-splash');
          if (splash) {
            splash.style.transform = `rotate(${-offset * dir * 0.35}deg) scale(${1 + Math.sin(offset * 0.03) * 0.04})`;
          }
        }
      });

      // Reservation backdrop parallax
      if (resBgImg) {
        const rect = resBgImg.parentElement.getBoundingClientRect();
        if (rect.top < winH && rect.bottom > 0) {
          const centerOffset = (rect.top + rect.height / 2 - winH / 2) / winH;
          resBgImg.style.transform = `scale(1.14) translate3d(0, ${centerOffset * -32}px, 0)`;
        }
      }
    }

    updateActiveNavLink();
  }

  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(runScrollAnimations);
    }
  }, { passive: true });
  requestAnimationFrame(runScrollAnimations);

  /* -------------------------------------------------------------------------
     2. LUXURY CURSOR WITH MAGNETIC HOVER
     ------------------------------------------------------------------------- */
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (cursorDot) {
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    }
  });

  function renderCursor() {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;

    if (cursorRing) {
      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;
    }
    requestAnimationFrame(renderCursor);
  }
  renderCursor();

  const hoverTargets = document.querySelectorAll('a, button, .pill-outline-btn, .service-icon-card, .review-box, input, .nav-link, .modal-tab-btn');
  hoverTargets.forEach((target) => {
    target.addEventListener('mouseenter', () => {
      if (cursorRing) cursorRing.classList.add('cursor-active');
    });
    target.addEventListener('mouseleave', () => {
      if (cursorRing) cursorRing.classList.remove('cursor-active');
    });
  });

  /* -------------------------------------------------------------------------
     3. AMBIENT PARTICLES (Salt Crystals & Golden Stardust)
     ------------------------------------------------------------------------- */
  const canvas = document.getElementById('ambientCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const particles = [];
    const count = Math.min(window.innerWidth < 768 ? 30 : 65, 75);

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.6 + 0.4,
        alpha: Math.random() * 0.65 + 0.2,
        speedY: -Math.random() * 0.28 - 0.08,
        speedX: (Math.random() - 0.5) * 0.18,
        color: Math.random() > 0.4 ? '255, 255, 255' : '198, 168, 88'
      });
    }

    function drawParticles() {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX;

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
        ctx.fill();
      });

      requestAnimationFrame(drawParticles);
    }
    drawParticles();
  }

  /* -------------------------------------------------------------------------
     4. HERO SKILLET 3D MOUSE PARALLAX TILT
     ------------------------------------------------------------------------- */
  const skilletBox = document.getElementById('skilletBox');
  const skilletImg = document.getElementById('skilletImg');

  if (skilletBox && skilletImg) {
    window.addEventListener('mousemove', (e) => {
      const { innerWidth, innerHeight } = window;
      const xPercent = (e.clientX / innerWidth - 0.5) * 2;
      const yPercent = (e.clientY / innerHeight - 0.5) * 2;

      const tiltX = -yPercent * 16;
      const tiltY = xPercent * 20;
      const moveX = xPercent * 14;
      const moveY = yPercent * 14;

      skilletImg.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translate3d(${moveX}px, ${moveY}px, 25px)`;
    });

    skilletBox.addEventListener('mouseleave', () => {
      skilletImg.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)';
    });
  }

  /* -------------------------------------------------------------------------
     5. SCROLL REVEAL OBSERVER
     ------------------------------------------------------------------------- */
  const revealElements = document.querySelectorAll('.scroll-reveal');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  /* -------------------------------------------------------------------------
     6. FULL WORKING REVIEWS CAROUSEL
     ------------------------------------------------------------------------- */
  const track = document.getElementById('reviewsTrack');
  const prevBtn = document.getElementById('reviewPrevBtn');
  const nextBtn = document.getElementById('reviewNextBtn');
  let currentReviewIndex = 0;
  let autoSlideTimer = null;

  function updateSlider() {
    if (!track) return;
    const cards = track.querySelectorAll('.review-box');
    if (!cards.length) return;

    const cardWidth = cards[0].offsetWidth + 24;
    const visibleCount = window.innerWidth < 768 ? 1 : (window.innerWidth < 1024 ? 2 : 3);
    const maxIndex = Math.max(0, cards.length - visibleCount);
    
    currentReviewIndex = Math.max(0, Math.min(currentReviewIndex, maxIndex));
    track.style.transform = `translateX(-${currentReviewIndex * cardWidth}px)`;

    if (prevBtn) prevBtn.style.opacity = currentReviewIndex === 0 ? '0.35' : '1';
    if (nextBtn) nextBtn.style.opacity = currentReviewIndex >= maxIndex ? '0.35' : '1';
  }

  function nextSlide() {
    if (!track) return;
    const cards = track.querySelectorAll('.review-box');
    const visibleCount = window.innerWidth < 768 ? 1 : (window.innerWidth < 1024 ? 2 : 3);
    const maxIndex = Math.max(0, cards.length - visibleCount);

    if (currentReviewIndex >= maxIndex) {
      currentReviewIndex = 0;
    } else {
      currentReviewIndex++;
    }
    updateSlider();
  }

  function prevSlide() {
    if (!track) return;
    const cards = track.querySelectorAll('.review-box');
    const visibleCount = window.innerWidth < 768 ? 1 : (window.innerWidth < 1024 ? 2 : 3);
    const maxIndex = Math.max(0, cards.length - visibleCount);

    if (currentReviewIndex <= 0) {
      currentReviewIndex = maxIndex;
    } else {
      currentReviewIndex--;
    }
    updateSlider();
  }

  if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetAutoSlide(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetAutoSlide(); });

  // Auto slide with hover pause
  function startAutoSlide() {
    autoSlideTimer = setInterval(nextSlide, 5500);
  }
  function resetAutoSlide() {
    clearInterval(autoSlideTimer);
    if (track) startAutoSlide();
  }
  if (track) startAutoSlide();

  if (track) {
    track.addEventListener('mouseenter', () => clearInterval(autoSlideTimer));
    track.addEventListener('mouseleave', startAutoSlide);

    // Touch swipe support
    let startX = 0;
    track.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      clearInterval(autoSlideTimer);
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
      const diffX = e.changedTouches[0].clientX - startX;
      if (Math.abs(diffX) > 40) {
        if (diffX < 0) nextSlide();
        else prevSlide();
      }
      if (track) startAutoSlide();
    }, { passive: true });
  }

  window.addEventListener('resize', updateSlider);
  updateSlider();

  /* -------------------------------------------------------------------------
     7. COMPLETE GOURMET MENU MODAL WITH CATEGORIES & SEARCH
     ------------------------------------------------------------------------- */
  const menuModal = document.getElementById('menuModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalContent = document.getElementById('modalContent');
  const viewMenuBtns = document.querySelectorAll('.btn-view-menu');

  const fullMenuData = {
    breakfast: {
      category: 'Fabulous Breakfasts',
      subtitle: 'Served all day with warm artisanal brioche, sea salt butter & wild mountain honey',
      badge: 'All Day Dining',
      items: [
        { name: 'Royal Smoked Salmon Tartine', desc: 'Norwegian cold-smoked salmon, organic poached egg, Haas avocado, capers & fresh dill on sourdough', price: '$24', tag: 'Chef Signature' },
        { name: 'Wild Truffle & Porcini Omelet', desc: 'Free-range organic eggs, sautéed wild porcini mushrooms, aged Gruyere cheese & shaved summer truffle', price: '$22', tag: 'GF' },
        { name: 'Restaurant Signature Eggs Benedict', desc: 'Crispy Prosciutto di Parma, wilted baby spinach, golden organic yolk & house-made saffron hollandaise', price: '$26', tag: 'Popular' },
        { name: 'Whipped Ricotta & Honey Hotcakes', desc: 'Fluffy golden hotcakes, whipped Sicilian ricotta, lavender honeycomb, fresh berries & organic maple', price: '$19', tag: 'Vegetarian' },
        { name: 'Shakshuka Royale', desc: 'Slow-simmered San Marzano tomatoes, roasted bell peppers, organic eggs, Greek feta & fresh cilantro', price: '$21', tag: 'Vegetarian' },
        { name: 'Avocado & Burrata Toast', desc: 'Crushed avocado, creamy burrata di Puglia, toasted pine nuts, radish curls & 12-year balsamic glaze', price: '$20', tag: 'Organic' }
      ]
    },
    snacks: {
      category: 'Heavenly Snacks & Starters',
      subtitle: 'Artisanal cheeses, garden-grown organic fruits & delicate culinary pairings',
      badge: 'Chef’s Selection',
      items: [
        { name: 'Artisan Cheese & Orchard Board', desc: 'Truffle Pecorino, Camembert de Normandie, Gorgonzola Dolce, fresh figs, roasted almonds & honeycomb', price: '$28', tag: 'Chef Signature' },
        { name: 'Pugliese Burrata & Heirloom Salad', desc: 'Creamy burrata heart, multi-colored heirloom tomatoes, basil chlorophyll foam & cold-pressed Tuscan olive oil', price: '$24', tag: 'Vegetarian' },
        { name: 'Wagyu Beef Carpaccio', desc: 'Thinly sliced A5 Japanese Wagyu, caperberries, 24-month Parmigiano-Reggiano, micro arugula & truffle drizzle', price: '$32', tag: 'Premium' },
        { name: 'Rosemary Garlic Tiger Prawns', desc: 'Wild-caught jumbo tiger prawns sautéed in lemon confit, fresh rosemary, sweet garlic & white wine jus', price: '$27', tag: 'Seafood' },
        { name: 'Fire-Roasted Tomato Bruschetta', desc: 'Charred artisan sourdough, vine-ripened tomatoes, sweet purple basil, garlic chips & Maldon sea salt', price: '$18', tag: 'Vegan' },
        { name: 'Truffle Mushroom Croquettes', desc: 'Crisp golden croquettes filled with creamy wild porcini béchamel, black truffle aioli & shaved parmesan', price: '$22', tag: 'Vegetarian' }
      ]
    },
    mains: {
      category: 'Signature Main Courses',
      subtitle: 'Prime cuts, line-caught seafood & handcrafted pasta prepared to perfection',
      badge: 'Fine Dining',
      items: [
        { name: 'Prime A5 Wagyu Ribeye (250g)', desc: 'Charcoal-grilled Japanese A5 Wagyu, truffle potato mousseline, charred shallots & rich Barolo reduction', price: '$78', tag: 'Prime Cut' },
        { name: 'Pan-Roasted Atlantic Black Cod', desc: 'Miso-glazed black cod, baby bok choy, shiitake dashi broth, crispy ginger & lotus root crisps', price: '$52', tag: 'Seafood' },
        { name: 'Handmade Black Truffle Pappardelle', desc: 'Fresh egg pappardelle, cultivated black truffles, cultured French butter, parmesan fonduta & thyme', price: '$38', tag: 'Vegetarian' },
        { name: 'Herb-Crusted Rack of Lamb', desc: 'New Zealand grass-fed lamb rack, rosemary Dijon crust, glazed baby heirloom carrots & mint jus', price: '$56', tag: 'Signature' },
        { name: 'Free-Range Herb Roasted Chicken', desc: 'Organic chicken infused with rosemary, garlic and lemon thyme, served in a rich cast-iron pan with pan juices', price: '$42', tag: 'Gluten-Free' }
      ]
    },
    drinks: {
      category: 'Curated Cellar & Cocktails',
      subtitle: 'Rare vintage wines, artisan digestifs & bespoke botanical craft cocktails',
      badge: 'Sommelier Curated',
      items: [
        { name: 'Restaurant Golden Botanical Cocktail', desc: 'Botanical gin, French elderflower liqueur, fresh yuzu juice, sparkling Champagne & edible 24K gold flakes', price: '$22', tag: 'Signature' },
        { name: 'Smoked Rosemary Old Fashioned', desc: 'Small-batch Kentucky bourbon, Angostura bitters, organic demerara sugar, flamed orange peel & torched rosemary', price: '$20', tag: 'Handcrafted' },
        { name: 'Barolo DOCG, Marchesi di Barolo (2018)', desc: 'Full-bodied Piedmontese Nebbiolo with notes of violet, ripe cherry, leather & velvety fine tannins (Bottle)', price: '$140', tag: 'Cellar Vintage' },
        { name: 'Chablis Premier Cru, Louis Jadot (2020)', desc: 'Crisp Burgundian Chardonnay, flinty minerality, citrus blossom & elegant acidity (Glass / Bottle)', price: '$26 / $110', tag: 'Organic' },
        { name: 'Rose & Lychee Sparkling Mocktail', desc: 'Fresh lychee nectar, rosewater essence, clarified pink grapefruit juice, sparkling tonic & mint', price: '$14', tag: 'Non-Alcoholic' }
      ]
    }
  };

  let activeCategory = 'breakfast';

  function renderModalCategory(category) {
    activeCategory = category;
    const data = fullMenuData[category] || fullMenuData.breakfast;
    if (!modalContent) return;

    let itemsHtml = data.items.map(item => `
      <div class="menu-item-card" style="display: flex; justify-content: space-between; align-items: flex-start; padding: 18px 0; border-bottom: 1px solid rgba(255,255,255,0.08); transition: all 0.25s ease;">
        <div style="padding-right: 18px;">
          <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 5px;">
            <h4 style="font-family: var(--font-serif); font-size: 1.35rem; font-weight: 500; color: #ffffff; letter-spacing: -0.3px;">${item.name}</h4>
            <span style="font-size: 0.68rem; padding: 2px 8px; border-radius: 12px; background: rgba(198, 168, 88, 0.15); color: #d1b468; border: 1px solid rgba(198, 168, 88, 0.3); font-weight: 500;">${item.tag}</span>
          </div>
          <p style="font-size: 0.85rem; color: var(--text-dim); line-height: 1.6; max-width: 480px;">${item.desc}</p>
        </div>
        <div style="text-align: right; flex-shrink: 0;">
          <span style="font-family: var(--font-serif); font-size: 1.4rem; color: #d1b468; font-weight: 600;">${item.price}</span>
        </div>
      </div>
    `).join('');

    modalContent.innerHTML = `
      <!-- Modal Header -->
      <div style="text-align: center; margin-bottom: 26px;">
        <span style="font-family: var(--font-serif); font-size: 1.15rem; font-style: italic; color: #d1b468; letter-spacing: 0.5px;">Discover</span>
        <h3 style="font-family: var(--font-serif); font-size: clamp(2rem, 3.5vw, 2.7rem); font-weight: 500; color: #ffffff; margin-top: 2px; letter-spacing: -0.5px;">${data.category}</h3>
        <p style="font-size: 0.88rem; color: var(--text-dim); max-width: 520px; margin: 6px auto 0;">${data.subtitle}</p>
      </div>

      <!-- Category Filter Tabs -->
      <div style="display: flex; justify-content: center; gap: 8px; margin-bottom: 24px; flex-wrap: wrap;">
        <button class="modal-tab-btn ${category === 'breakfast' ? 'active' : ''}" data-cat="breakfast">Breakfasts</button>
        <button class="modal-tab-btn ${category === 'snacks' ? 'active' : ''}" data-cat="snacks">Snacks &amp; Starters</button>
        <button class="modal-tab-btn ${category === 'mains' ? 'active' : ''}" data-cat="mains">Main Courses</button>
        <button class="modal-tab-btn ${category === 'drinks' ? 'active' : ''}" data-cat="drinks">Wines &amp; Cocktails</button>
      </div>

      <!-- Menu Items List -->
      <div id="modalItemsList" style="max-height: 52vh; overflow-y: auto; padding-right: 6px;">
        ${itemsHtml}
      </div>

      <!-- Modal Footer CTA -->
      <div style="margin-top: 28px; text-align: center; display: flex; justify-content: center; gap: 14px; flex-wrap: wrap;">
        <a href="#reservation" class="pill-outline-btn modal-reserve-btn" style="padding: 11px 34px; background: #ffffff; color: #000000; font-weight: 500;">
          <span>Book A Table For This Menu</span>
        </a>
        <button class="pill-outline-btn modal-close-action" style="padding: 11px 26px;">
          <span>Close Menu</span>
        </button>
      </div>
    `;

    // Hook category buttons inside modal
    modalContent.querySelectorAll('.modal-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-cat');
        renderModalCategory(cat);
      });
    });

    // Hook Reserve button to close modal and scroll
    const resBtn = modalContent.querySelector('.modal-reserve-btn');
    if (resBtn) {
      resBtn.addEventListener('click', () => {
        closeModal();
      });
    }

    const closeBtn = modalContent.querySelector('.modal-close-action');
    if (closeBtn) {
      closeBtn.addEventListener('click', closeModal);
    }
  }

  function openMenuModal(category = 'breakfast') {
    renderModalCategory(category);
    if (menuModal) {
      menuModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeModal() {
    if (menuModal) {
      menuModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  viewMenuBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-category') || 'breakfast';
      openMenuModal(cat);
    });
  });

  if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);
  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  /* -------------------------------------------------------------------------
     8. FULL WORKING TABLE RESERVATION WITH LOCAL STORAGE
     ------------------------------------------------------------------------- */
  const resForm = document.getElementById('bookTableForm');
  const resToast = document.getElementById('resToast');
  const toastMessage = document.getElementById('toastMessage');

  // Set default reservation date to tomorrow
  const resDateInput = document.getElementById('resDate');
  if (resDateInput && !resDateInput.value) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const day = String(tomorrow.getDate()).padStart(2, '0');
    const month = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const year = tomorrow.getFullYear();
    resDateInput.placeholder = `${day}.${month}.${year}`;
  }

  function showToast(msg, duration = 5000) {
    if (!resToast) return;
    if (toastMessage) toastMessage.textContent = msg;
    resToast.classList.add('active');
    setTimeout(() => {
      resToast.classList.remove('active');
    }, duration);
  }

  if (resForm) {
    resForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = resForm.querySelector('button[type="submit"]');
      const originalText = submitBtn ? submitBtn.innerHTML : 'Book A Table';

      if (submitBtn) {
        submitBtn.innerHTML = '<span>Reserving...</span>';
        submitBtn.disabled = true;
      }

      const name = document.getElementById('resName')?.value.trim() || 'Valued Guest';
      const persons = document.getElementById('resPersons')?.value.trim() || '2';
      const timing = document.getElementById('resTiming')?.value.trim() || '19:30';
      const date = document.getElementById('resDate')?.value.trim() || 'Tomorrow evening';

      const reservationData = {
        name,
        persons,
        timing,
        date,
        createdAt: new Date().toISOString()
      };

      try {
        localStorage.setItem('restaurant_latest_reservation', JSON.stringify(reservationData));
      } catch (err) {
        console.log('Local storage inactive:', err);
      }

      setTimeout(() => {
        if (submitBtn) {
          submitBtn.innerHTML = '<span>Reserved <i class="fas fa-check"></i></span>';
          submitBtn.style.background = '#ffffff';
          submitBtn.style.color = '#000000';
          setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.style.background = '';
            submitBtn.style.color = '';
            submitBtn.disabled = false;
          }, 3500);
        }

        showToast(`Table Confirmed! We look forward to welcoming ${name} (${persons} guests) on ${date} at ${timing}. A confirmation has been prepared.`);
        resForm.reset();
      }, 700);
    });
  }

  /* -------------------------------------------------------------------------
     9. WORKING NEWSLETTER SUBSCRIPTION
     ------------------------------------------------------------------------- */
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('newsletterEmail');
      const email = emailInput?.value.trim();

      if (email) {
        try {
          localStorage.setItem('restaurant_newsletter_subscriber', email);
        } catch (err) {}
        showToast(`Welcome! ${email} has been subscribed to Restaurant's private culinary updates and weekend event invitations.`);
        newsletterForm.reset();
      }
    });
  }

  /* -------------------------------------------------------------------------
     10. MOBILE NAVIGATION DRAWER
     ------------------------------------------------------------------------- */
  const hamburger = document.getElementById('hamburger');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerClose = document.getElementById('drawerClose');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  function openDrawer() {
    if (mobileDrawer) mobileDrawer.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    if (mobileDrawer) mobileDrawer.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (hamburger) hamburger.addEventListener('click', openDrawer);
  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  drawerLinks.forEach(link => link.addEventListener('click', closeDrawer));

  /* -------------------------------------------------------------------------
     11. DYNAMIC ACTIVE NAV TRACKING & SMOOTH ANCHOR CLICK
     ------------------------------------------------------------------------- */
  function updateActiveNavLink() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link, .drawer-link');
    
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href === currentPath || (currentPath === '' && href === 'index.html') || (currentPath === 'index.html' && href === 'index.html')) {
        link.classList.add('active');
      } else if (href && !href.startsWith('#')) {
        link.classList.remove('active');
      }
    });
  }

  // Smooth scroll with header offset
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;
      let targetEl = null;
      try {
        targetEl = document.querySelector(targetId);
      } catch (err) {
        return;
      }
      if (targetEl) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = targetEl.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  /* -------------------------------------------------------------------------
     12. UNIVERSAL 3D PARALLAX TILT ENGINE
     ------------------------------------------------------------------------- */
  function bindTiltElements(scope = document) {
    const tiltElements = scope.querySelectorAll('[data-tilt]');
    tiltElements.forEach((el) => {
      if (el.dataset.tiltBound === 'true') return;
      el.dataset.tiltBound = 'true';

      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -10;
        const rotateY = ((x - centerX) / centerX) * 12;

        el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
      });

      el.addEventListener('mouseleave', () => {
        el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      });
    });
  }
  bindTiltElements();

  /* -------------------------------------------------------------------------
     13. DEDICATED MENU PAGE FILTERING & LIVE SEARCH
     ------------------------------------------------------------------------- */
  const fullMenuGrid = document.getElementById('fullMenuGrid');
  const menuCatBtns = document.querySelectorAll('.menu-cat-btn');
  const menuSearchInput = document.getElementById('menuSearchInput');

  if (fullMenuGrid) {
    function renderFullMenuPage(filter = 'all', searchQuery = '') {
      let allItems = [];
      Object.keys(fullMenuData).forEach((catKey) => {
        if (filter === 'all' || filter === catKey) {
          fullMenuData[catKey].items.forEach((item) => {
            allItems.push({ ...item, categoryKey: catKey, catTitle: fullMenuData[catKey].category });
          });
        }
      });

      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        allItems = allItems.filter(item => 
          item.name.toLowerCase().includes(q) || 
          item.desc.toLowerCase().includes(q) ||
          item.tag.toLowerCase().includes(q)
        );
      }

      if (allItems.length === 0) {
        fullMenuGrid.innerHTML = `
          <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; color: var(--text-dim);">
            <i class="fas fa-utensils" style="font-size: 2.2rem; color: #d1b468; margin-bottom: 14px; display: block;"></i>
            <h4 style="font-size: 1.2rem; color: #fff; margin-bottom: 8px;">No matching dishes found</h4>
            <p style="font-size: 0.9rem;">Try searching for another ingredient or reset the category filter.</p>
          </div>
        `;
        return;
      }

      fullMenuGrid.innerHTML = allItems.map(item => `
        <div class="menu-item-card" data-tilt style="display: flex; justify-content: space-between; align-items: flex-start; padding: 22px; background: rgba(25, 27, 32, 0.6); border: 1px solid rgba(255,255,255,0.07); border-radius: 12px; transition: all 0.3s ease;">
          <div style="padding-right: 18px;">
            <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 6px; flex-wrap: wrap;">
              <h4 style="font-family: var(--font-serif); font-size: 1.3rem; font-weight: 500; color: #ffffff;">${item.name}</h4>
              <span style="font-size: 0.68rem; padding: 2px 8px; border-radius: 12px; background: rgba(198, 168, 88, 0.15); color: #d1b468; border: 1px solid rgba(198, 168, 88, 0.3);">${item.tag}</span>
            </div>
            <p style="font-size: 0.85rem; color: var(--text-dim); line-height: 1.6; max-width: 360px;">${item.desc}</p>
          </div>
          <div style="text-align: right; flex-shrink: 0;">
            <span style="font-family: var(--font-serif); font-size: 1.35rem; color: #d1b468; font-weight: 600;">${item.price}</span>
          </div>
        </div>
      `).join('');

      bindTiltElements(fullMenuGrid);
    }

    renderFullMenuPage('all');

    menuCatBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        menuCatBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter') || 'all';
        renderFullMenuPage(filter, menuSearchInput ? menuSearchInput.value.trim() : '');
      });
    });

    if (menuSearchInput) {
      menuSearchInput.addEventListener('input', (e) => {
        const activeBtn = document.querySelector('.menu-cat-btn.active');
        const filter = activeBtn ? activeBtn.getAttribute('data-filter') : 'all';
        renderFullMenuPage(filter, e.target.value.trim());
      });
    }
  }

  /* -------------------------------------------------------------------------
     14. DEDICATED RESERVATION PAGE INTERACTIVITY
     ------------------------------------------------------------------------- */
  const zoneBtns = document.querySelectorAll('.zone-choice-btn');
  let selectedZone = 'The Coastal Patio';

  zoneBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      zoneBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedZone = btn.textContent.trim();
    });
  });

  const dedicatedForm = document.getElementById('dedicatedReservationForm');
  if (dedicatedForm) {
    const pageDate = document.getElementById('pageResDate');
    if (pageDate) {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      pageDate.value = tomorrow.toISOString().split('T')[0];
    }

    dedicatedForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = dedicatedForm.querySelector('button[type="submit"]');
      const originalText = submitBtn ? submitBtn.innerHTML : 'Confirm Reservation';

      if (submitBtn) {
        submitBtn.innerHTML = '<span>Reserving Table...</span>';
        submitBtn.disabled = true;
      }

      const name = document.getElementById('pageResName')?.value.trim() || 'Valued Guest';
      const persons = document.getElementById('pageResPersons')?.value || '2 Guests';
      const date = document.getElementById('pageResDate')?.value || 'Upcoming Date';
      const timing = document.getElementById('pageResTiming')?.value || '19:30 - Prime Dinner';
      const notes = document.getElementById('pageResNotes')?.value.trim() || 'None';

      const resData = {
        name,
        persons,
        date,
        timing,
        zone: selectedZone,
        notes,
        createdAt: new Date().toISOString()
      };

      try {
        localStorage.setItem('restaurant_dedicated_reservation', JSON.stringify(resData));
      } catch (err) {}

      setTimeout(() => {
        if (submitBtn) {
          submitBtn.innerHTML = '<span>Table Confirmed! <i class="fas fa-check"></i></span>';
          submitBtn.style.background = '#d1b468';
          submitBtn.style.color = '#000000';
          setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.style.background = '';
            submitBtn.style.color = '';
            submitBtn.disabled = false;
          }, 3500);
        }

        showToast(`Table Confirmed! Welcoming ${name} for ${persons} at ${selectedZone} on ${date} (${timing}). A personal greeting has been prepared.`);
        dedicatedForm.reset();
      }, 700);
    });
  }

  /* -------------------------------------------------------------------------
     15. GALLERY PAGE FILTERING
     ------------------------------------------------------------------------- */
  const galleryFilterBtns = document.querySelectorAll('.gallery-filter-btn');
  const galleryCards = document.querySelectorAll('.gallery-card');

  galleryFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      galleryFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter') || 'all';

      galleryCards.forEach(card => {
        const cats = card.getAttribute('data-cat') || '';
        if (filter === 'all' || cats.includes(filter)) {
          card.style.display = '';
          setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'scale(1)'; }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => { card.style.display = 'none'; }, 250);
        }
      });
    });
  });

  /* -------------------------------------------------------------------------
     16. CONTACT INQUIRY FORM
     ------------------------------------------------------------------------- */
  const contactForm = document.getElementById('contactInquiryForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contactName')?.value.trim() || 'Guest';
      const email = document.getElementById('contactEmail')?.value.trim() || '';
      showToast(`Thank you, ${name}! Your inquiry has been sent to our concierge. We will reply to ${email} promptly.`);
      contactForm.reset();
    });
  }

  console.log('%c✨ Restaurant — Multi-Page 3D Experience Initialized', 'color: #d1b468; font-size: 14px; font-weight: bold;');
});

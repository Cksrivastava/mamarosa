document.addEventListener('DOMContentLoaded', () => {
  // --- Initialize UI Elements ---
  initHeaderScroll();
  initMobileDrawer();
  initScrollReveal();
  initBookingModal();
  initBackToTop();
  initMenuFilters();
  initHomeMenuFilters();
  initGalleryCarousel();
  initGalleryFilters();
  initLightbox();
});

/**
 * Header scroll animation: sticky styling on scroll
 */
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const checkScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  // Check on load and on scroll
  checkScroll();
  window.addEventListener('scroll', checkScroll);
}

/**
 * Mobile Drawer navigation system
 */
function initMobileDrawer() {
  const toggleBtn = document.querySelector('.mobile-nav-toggle');
  const drawer = document.querySelector('.mobile-drawer');
  const overlay = document.querySelector('.drawer-overlay');
  const drawerLinks = document.querySelectorAll('.mobile-drawer .nav-link');

  if (!toggleBtn || !drawer || !overlay) return;

  const toggleDrawer = () => {
    toggleBtn.classList.toggle('active');
    drawer.classList.toggle('open');
    overlay.classList.toggle('active');
    
    // Toggle body scroll to prevent background scrolling when drawer is open
    if (drawer.classList.contains('open')) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  };

  toggleBtn.addEventListener('click', toggleDrawer);
  overlay.addEventListener('click', toggleDrawer);

  drawerLinks.forEach(link => {
    link.addEventListener('click', () => {
      // Small timeout to allow transition to close before moving page
      setTimeout(toggleDrawer, 150);
    });
  });
}

/**
 * Scroll Reveal animation using IntersectionObserver
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          // Once animated, no need to keep observing
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.02,
      rootMargin: '0px 0px -20px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
  } else {
    // Fallback if browser doesn't support IntersectionObserver
    revealElements.forEach(el => el.classList.add('active'));
  }
}

/**
 * Booking Modal Popup & Form Handler
 */
function initBookingModal() {
  const triggers = document.querySelectorAll('.trigger-booking');
  const modal = document.querySelector('.booking-modal');
  const closeBtn = document.querySelector('.booking-modal-close');
  const form = document.getElementById('bookingForm');
  const bookingBody = document.querySelector('.booking-modal-body');
  const successScreen = document.querySelector('.booking-success-screen');

  if (!modal) return;

  const openModal = (e) => {
    if (e) e.preventDefault();
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
    
    // Reset form states after modal transition finishes
    setTimeout(() => {
      if (form) form.reset();
      if (bookingBody) bookingBody.style.display = 'block';
      if (successScreen) {
        successScreen.classList.remove('active');
        successScreen.innerHTML = '';
      }
    }, 400);
  };

  triggers.forEach(trigger => trigger.addEventListener('click', openModal));
  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  // Close when clicking outside card
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  // Handle Form Submission
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Gather input data
      const firstName = document.getElementById('bookFirstName').value;
      const lastName = document.getElementById('bookLastName').value;
      const phone = document.getElementById('bookPhone').value;
      const email = document.getElementById('bookEmail').value;
      const date = document.getElementById('bookDate').value;
      const time = document.getElementById('bookTime').value;
      const guests = document.getElementById('bookGuests').value;
      const occasion = document.getElementById('bookOccasion').value;
      const specialRequests = document.getElementById('bookSpecialRequests').value;

      // Simple confirmation screen HTML
      const successHtml = `
        <div class="success-icon">✓</div>
        <h3>Thank you, ${firstName} ${lastName}!</h3>
        <p>Your reservation at Mama Rosa has been confirmed.</p>
        <div style="margin: 20px 0; padding: 15px; border: 1px solid var(--border-gold); background-color: var(--bg-secondary); width: 100%; text-align: left; font-size: 0.95rem;">
          <p style="margin-bottom: 8px;"><strong>Date:</strong> ${date}</p>
          <p style="margin-bottom: 8px;"><strong>Time:</strong> ${time}</p>
          <p style="margin-bottom: 8px;"><strong>Guests:</strong> ${guests}</p>
          <p style="margin-bottom: 8px;"><strong>Phone:</strong> ${phone}</p>
          <p style="margin-bottom: 8px;"><strong>Email:</strong> ${email}</p>
          ${occasion ? `<p style="margin-bottom: 8px;"><strong>Occasion:</strong> ${occasion}</p>` : ''}
          ${specialRequests ? `<p style="margin-bottom: 0;"><strong>Special Requests:</strong> ${specialRequests}</p>` : ''}
        </div>
        <p style="font-size: 0.9rem; color: var(--text-secondary);">A confirmation email has been sent to your address. We look forward to welcoming you!</p>
        <button class="btn btn-primary" onclick="closeBookingModalDirect()" style="margin-top: 15px; width: 100%;">Close</button>
      `;

      if (bookingBody && successScreen) {
        bookingBody.style.display = 'none';
        successScreen.innerHTML = successHtml;
        successScreen.classList.add('active');
      }
    });
  }
}

// Global helper so button in success screen can close the modal
window.closeBookingModalDirect = () => {
  const modal = document.querySelector('.booking-modal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
    
    // Reset form state
    setTimeout(() => {
      const form = document.getElementById('bookingForm');
      const bookingBody = document.querySelector('.booking-modal-body');
      const successScreen = document.querySelector('.booking-success-screen');
      if (form) form.reset();
      if (bookingBody) bookingBody.style.display = 'block';
      if (successScreen) {
        successScreen.classList.remove('active');
        successScreen.innerHTML = '';
      }
    }, 400);
  }
};

/**
 * Back to top floating button logic
 */
function initBackToTop() {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/**
 * Menu Tab filtering and Search search systems (For menu.html)
 */
function initMenuFilters() {
  const tabs = document.querySelectorAll('.menu-tab-btn');
  const searchInput = document.querySelector('.menu-search-input');
  const categoryBlocks = document.querySelectorAll('.menu-category-block');
  const menuItems = document.querySelectorAll('.menu-item-card');

  if (tabs.length === 0 && !searchInput) return;

  let currentCategory = 'all';
  let searchQuery = '';

  const filterItems = () => {
    categoryBlocks.forEach(block => {
      let visibleItemsInCategory = 0;
      const categoryId = block.getAttribute('data-category');
      const itemsInThisBlock = block.querySelectorAll('.menu-item-card');

      itemsInThisBlock.forEach(item => {
        const itemName = item.querySelector('.menu-item-name').innerText.toLowerCase();
        const descDk = item.querySelector('.menu-item-desc-dk').innerText.toLowerCase();
        const descEn = item.querySelector('.menu-item-desc-en') ? item.querySelector('.menu-item-desc-en').innerText.toLowerCase() : '';
        
        const matchesCategory = (currentCategory === 'all' || categoryId === currentCategory);
        const matchesSearch = (itemName.includes(searchQuery) || descDk.includes(searchQuery) || descEn.includes(searchQuery));

        if (matchesCategory && matchesSearch) {
          item.style.display = '';
          visibleItemsInCategory++;
        } else {
          item.style.display = 'none';
        }
      });

      // Show/hide entire category block depending on matches
      if (visibleItemsInCategory > 0) {
        block.style.display = '';
      } else {
        block.style.display = 'none';
      }
    });
  };

  // Tabs handler
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      currentCategory = tab.getAttribute('data-filter');
      filterItems();
    });
  });

  // Search input handler
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      filterItems();
    });
  }
}

/* --- Gallery & Carousel JS --- */

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1546549032-9571cd6b27df?w=800&auto=format&fit=crop&q=80",
    title: "Fresh Tagliatelle Pasta",
    desc: "Hand-rolled traditional Italian egg pasta with slow-cooked ragù sauce.",
    category: "food"
  },
  {
    src: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&auto=format&fit=crop&q=80",
    title: "Stone-Oven Pizza",
    desc: "Authentic Neapolitan pizza topped with fresh mozzarella, San Marzano tomatoes, and basil.",
    category: "food"
  },
  {
    src: "https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?w=800&auto=format&fit=crop&q=80",
    title: "Aperol Spritz",
    desc: "Refreshing classic Italian cocktail made with Prosecco, Aperol, and soda water.",
    category: "drinks"
  },
  {
    src: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&auto=format&fit=crop&q=80",
    title: "Fine Italian Wine",
    desc: "Our handpicked selection of white, red, and sparkling wines from Italy's finest vineyards.",
    category: "drinks"
  },
  {
    src: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=800&auto=format&fit=crop&q=80",
    title: "Cozy Dining Room",
    desc: "Cozy and intimate dining area perfect for family gatherings or romantic dinners.",
    category: "ambiance"
  },
  {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=80",
    title: "Authentic Ambiance",
    desc: "Vibrant and warm atmosphere across our 4 floors located in the heart of Strøget.",
    category: "ambiance"
  },
  {
    src: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&auto=format&fit=crop&q=80",
    title: "Beef Carpaccio",
    desc: "Thinly sliced beef tenderloin with Grana Padano parmesan cheese, fresh rucola, and olive oil.",
    category: "food"
  },
  {
    src: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&auto=format&fit=crop&q=80",
    title: "Classic Tiramisu",
    desc: "Layers of coffee-soaked ladyfingers and whipped mascarpone cream, dusted with cocoa.",
    category: "food"
  },
  {
    src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&auto=format&fit=crop&q=80",
    title: "Expert Kitchen Team",
    desc: "Our passionate chefs crafting classic Italian recipes with premium ingredients.",
    category: "ambiance"
  }
];

/**
 * Gallery Carousel Slider (For index.html)
 */
function initGalleryCarousel() {
  const container = document.querySelector('.carousel-container');
  if (!container) return;

  const track = container.querySelector('.carousel-track');
  const slides = container.querySelectorAll('.carousel-slide');
  const prevBtn = container.querySelector('.carousel-btn-prev');
  const nextBtn = container.querySelector('.carousel-btn-next');
  const dotsContainer = container.querySelector('.carousel-dots');

  if (!track || slides.length === 0) return;

  let currentIndex = 0;
  let itemsPerView = 3;

  const updateItemsPerView = () => {
    const width = window.innerWidth;
    if (width < 576) {
      itemsPerView = 1;
    } else if (width < 992) {
      itemsPerView = 2;
    } else {
      itemsPerView = 3;
    }
  };

  const getDotsCount = () => {
    return Math.max(1, slides.length - itemsPerView + 1);
  };

  const createDots = () => {
    if (!dotsContainer) return;
    dotsContainer.innerHTML = '';
    const dotsCount = getDotsCount();
    
    for (let i = 0; i < dotsCount; i++) {
      const dot = document.createElement('button');
      dot.classList.add('carousel-dot');
      if (i === currentIndex) dot.classList.add('active');
      dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
      dot.addEventListener('click', () => {
        goToSlide(i);
      });
      dotsContainer.appendChild(dot);
    }
  };

  const updateDots = () => {
    if (!dotsContainer) return;
    const dots = dotsContainer.querySelectorAll('.carousel-dot');
    dots.forEach((dot, i) => {
      if (i === currentIndex) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  };

  const goToSlide = (index) => {
    const maxIndex = getDotsCount() - 1;
    if (index < 0) {
      currentIndex = maxIndex;
    } else if (index > maxIndex) {
      currentIndex = 0;
    } else {
      currentIndex = index;
    }

    const slideWidth = 100 / itemsPerView;
    track.style.transform = `translateX(-${currentIndex * slideWidth}%)`;
    updateDots();
  };

  if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));

  // Initialize
  updateItemsPerView();
  createDots();
  goToSlide(0);

  // Resize handler
  window.addEventListener('resize', () => {
    const prevItems = itemsPerView;
    updateItemsPerView();
    if (prevItems !== itemsPerView) {
      createDots();
      goToSlide(Math.min(currentIndex, getDotsCount() - 1));
    }
  });

  // Touch Swipe support
  let startX = 0;
  let isSwiping = false;

  track.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
    isSwiping = true;
  }, { passive: true });

  track.addEventListener('touchend', (e) => {
    if (!isSwiping) return;
    const endX = e.changedTouches[0].clientX;
    const diffX = startX - endX;

    if (Math.abs(diffX) > 50) {
      if (diffX > 0) {
        goToSlide(currentIndex + 1);
      } else {
        goToSlide(currentIndex - 1);
      }
    }
    isSwiping = false;
  }, { passive: true });
}

/**
 * Dedicated Gallery page filtering system (For gallery.html)
 */
function initGalleryFilters() {
  const filterBar = document.querySelector('.gallery-filter-bar');
  if (!filterBar) return;

  const filterBtns = filterBar.querySelectorAll('.gallery-filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  if (filterBtns.length === 0 || galleryItems.length === 0) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterVal = btn.getAttribute('data-filter');

      galleryItems.forEach(item => {
        const itemCat = item.getAttribute('data-category');
        if (filterVal === 'all' || itemCat === filterVal) {
          item.style.display = 'block';
          item.style.animation = 'scaleUpIn 0.5s cubic-bezier(0.25, 1, 0.5, 1) both';
        } else {
          item.style.display = 'none';
        }
      });
      
      // Update active subset in Lightbox
      if (window.updateLightboxSubset) {
        window.updateLightboxSubset(filterVal);
      }
    });
  });
}

/**
 * Lightbox Modal popup and navigation system
 */
function initLightbox() {
  const lightbox = document.getElementById('galleryLightbox');
  if (!lightbox) return;

  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const closeBtn = lightbox.querySelector('.lightbox-close');
  const prevBtn = lightbox.querySelector('.lightbox-prev');
  const nextBtn = lightbox.querySelector('.lightbox-next');

  let activeImages = [...galleryImages];
  let activeIndex = 0;

  const openLightbox = (index, subset = null) => {
    if (subset) {
      activeImages = subset;
    } else {
      activeImages = [...galleryImages];
    }
    
    activeIndex = index;
    updateLightboxContent();
    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  const updateLightboxContent = () => {
    if (activeImages.length === 0) return;
    
    if (activeIndex < 0) {
      activeIndex = activeImages.length - 1;
    } else if (activeIndex >= activeImages.length) {
      activeIndex = 0;
    }

    const currentImg = activeImages[activeIndex];
    if (lightboxImg && currentImg) {
      lightboxImg.src = currentImg.src;
      lightboxImg.alt = currentImg.title;
    }
    if (lightboxTitle && currentImg) {
      lightboxTitle.innerText = currentImg.title;
    }
    if (lightboxDesc && currentImg) {
      lightboxDesc.innerText = currentImg.desc;
    }
  };

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      activeIndex--;
      updateLightboxContent();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      activeIndex++;
      updateLightboxContent();
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closeLightbox);
  }

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    
    if (e.key === 'Escape') {
      closeLightbox();
    } else if (e.key === 'ArrowLeft') {
      activeIndex--;
      updateLightboxContent();
    } else if (e.key === 'ArrowRight') {
      activeIndex++;
      updateLightboxContent();
    }
  });

  // Global methods
  window.openLightboxFromCarousel = (index) => {
    const carouselSubset = galleryImages.slice(0, 6);
    openLightbox(index, carouselSubset);
  };

  window.openLightboxFromGrid = (gridIndex) => {
    const activeFilterBtn = document.querySelector('.gallery-filter-btn.active');
    const filter = activeFilterBtn ? activeFilterBtn.getAttribute('data-filter') : 'all';
    
    let subset = [...galleryImages];
    if (filter !== 'all') {
      subset = galleryImages.filter(item => item.category === filter);
    }
    
    const clickedImg = galleryImages[gridIndex];
    const indexInSubset = subset.findIndex(img => img.src === clickedImg.src);
    
    openLightbox(indexInSubset >= 0 ? indexInSubset : 0, subset);
  };

  window.updateLightboxSubset = (filter) => {
    if (filter === 'all') {
      activeImages = [...galleryImages];
    } else {
      activeImages = galleryImages.filter(item => item.category === filter);
    }
    activeIndex = 0;
  };
}

/**
 * Interactive Tab filtering for the home page menu highlights
 */
function initHomeMenuFilters() {
  const tabs = document.querySelectorAll('.home-menu-tabs .menu-tab-btn');
  const items = document.querySelectorAll('.home-menu-item');

  if (tabs.length === 0 || items.length === 0) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Toggle active states on tabs
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.getAttribute('data-home-filter');

      // Show matching items and hide others with animation
      items.forEach(item => {
        const category = item.getAttribute('data-home-category');
        if (category === filter) {
          item.classList.add('active');
        } else {
          item.classList.remove('active');
        }
      });
    });
  });
}


/**
 * DILKI APSARA - PORTFOLIO INTERACTIVITY SCRIPT
 * Features:
 * - Dynamic Role Typing Animation
 * - ScrollSpy & Smooth Active Navigation
 * - Responsive Mobile Hamburger Menu
 * - Projects Sub-Category Tab Switching (Web Applications / Systems)
 * - Certificate Filter & High-Resolution Lightbox Modal
 * - CV / Resume Interactive Modal Viewer
 * - Project Architecture Detail Modals
 * - Contact Form Validation & Toast Notification System
 * - Email Clipboard Copy Action
 * - Circular Progress Floating Back-to-Top Button
 * - Ambient Cyber Particle Canvas Background
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbarScrollSpy();
  initMobileMenu();
  initTypingEffect();
  initProjectTabs();
  initCertificateFilter();
  initCertificateLightbox();
  initCvModal();
  initCvUploader();
  initProjectModals();
  initContactForm();
  initCopyButtons();
  initScrollTopProgress();
  initAmbientCanvas();
});

/* ===================================================================
   1. NAVBAR SCROLLSPY & STICKY HEADER
   =================================================================== */
function initNavbarScrollSpy() {
  const header = document.getElementById('main-header');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function onScroll() {
    const scrollY = window.pageYOffset || document.documentElement.scrollTop;

    // Header styling on scroll
    if (scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // ScrollSpy active link detection
    let currentSectionId = '';
    const scrollOffset = scrollY + 160;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollOffset >= top && scrollOffset < top + height) {
        currentSectionId = section.getAttribute('id');
      }
    });

    if (currentSectionId) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSectionId}`) {
          link.classList.add('active');
        }
      });
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ===================================================================
   2. MOBILE HAMBURGER MENU
   =================================================================== */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!hamburger || !navMenu) return;

  function toggleMenu() {
    const isOpen = hamburger.classList.toggle('active');
    navMenu.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  function closeMenu() {
    hamburger.classList.remove('active');
    navMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', toggleMenu);

  navLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close when clicking outside
  document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('open') && !navMenu.contains(e.target) && !hamburger.contains(e.target)) {
      closeMenu();
    }
  });
}

/* ===================================================================
   3. TYPING EFFECT FOR HERO ROLE
   =================================================================== */
function initTypingEffect() {
  const typingElement = document.getElementById('typing-text');
  if (!typingElement) return;

  const roles = [
    'Frontend Developer',
    'Full-Stack Enthusiast',
    'React & UI/UX Specialist',
    'HNDIT Scholar @ Hardy ATI',
    'Cisco & Saylor Certified'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function type() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typingElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 45;
    } else {
      typingElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 95;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      // Pause at end of word
      isDeleting = true;
      typingSpeed = 1800;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 450;
    }

    setTimeout(type, typingSpeed);
  }

  setTimeout(type, 800);
}

/* ===================================================================
   4. PROJECTS SUB-CATEGORY TABS
   =================================================================== */
function initProjectTabs() {
  const tabButtons = document.querySelectorAll('.project-tab-btn');
  const panels = document.querySelectorAll('.projects-panel');

  if (!tabButtons.length) return;

  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      const targetId = button.getAttribute('data-target');

      // Update button state
      tabButtons.forEach(btn => {
        btn.classList.remove('active');
        btn.setAttribute('aria-selected', 'false');
      });
      button.classList.add('active');
      button.setAttribute('aria-selected', 'true');

      // Update panels
      panels.forEach(panel => {
        panel.classList.remove('active');
        if (panel.id === `panel-${targetId}`) {
          panel.classList.add('active');
        }
      });
    });
  });
}

/* ===================================================================
   5. CERTIFICATE FILTER BAR
   =================================================================== */
function initCertificateFilter() {
  const filterBtns = document.querySelectorAll('.cert-filter-btn');
  const certCards = document.querySelectorAll('.cert-card');

  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = (btn.getAttribute('data-filter') || 'all').toLowerCase().trim();

      certCards.forEach(card => {
        const catAttr = (card.getAttribute('data-category') || '').toLowerCase().trim();
        const categories = catAttr.split(/\s+/);
        if (filter === 'all' || categories.includes(filter) || catAttr.includes(filter)) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

/* ===================================================================
   6. CERTIFICATE LIGHTBOX MODAL
   =================================================================== */
function initCertificateLightbox() {
  const modal = document.getElementById('cert-modal');
  const closeBtn = document.getElementById('cert-modal-close');
  const modalImg = document.getElementById('modal-cert-img');
  const modalTitle = document.getElementById('modal-cert-title');
  const modalIssuer = document.getElementById('modal-cert-issuer');
  const modalDate = document.getElementById('modal-cert-date');
  const modalId = document.getElementById('modal-cert-id');
  const modalDownload = document.getElementById('modal-cert-download');
  const modalOpen = document.getElementById('modal-cert-open');

  const expandButtons = document.querySelectorAll('.btn-cert-expand');
  const certCards = document.querySelectorAll('.cert-card');

  if (!modal) return;

  function openModal(data) {
    modalImg.src = data.img;
    modalImg.alt = data.title;
    modalTitle.textContent = data.title;
    modalIssuer.textContent = data.issuer;
    modalDate.innerHTML = `<i class="fa-regular fa-calendar"></i> Issued: ${data.date}`;
    modalId.innerHTML = `<i class="fa-solid fa-fingerprint"></i> Credential ID: ${data.id}`;

    modalDownload.href = data.img;
    modalDownload.setAttribute('download', `${data.title.replace(/\s+/g, '_')}.jpeg`);
    modalOpen.href = data.img;

    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  expandButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const data = {
        img: btn.getAttribute('data-img'),
        title: btn.getAttribute('data-title'),
        issuer: btn.getAttribute('data-issuer'),
        date: btn.getAttribute('data-date'),
        id: btn.getAttribute('data-id')
      };
      openModal(data);
    });
  });

  // Make the whole certificate card clickable for convenient lightbox inspection
  certCards.forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('a') || e.target.closest('button')) return;
      const expandBtn = card.querySelector('.btn-cert-expand');
      if (expandBtn) expandBtn.click();
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
}

/* ===================================================================
   7B. CV UPLOADER & LIVE LINKER
   =================================================================== */
function initCvUploader() {
  const dropzone = document.getElementById('cv-dropzone');
  const fileInput = document.getElementById('cv-file-input');
  const activeFilename = document.getElementById('active-cv-filename');
  const activeBadge = document.getElementById('active-cv-badge');
  const quickPreviewBtn = document.getElementById('btn-quick-preview-active');
  const resetBtn = document.getElementById('btn-reset-default-cv');
  const toggleBtn = document.getElementById('btn-toggle-cv-manager');
  const uploadPanel = document.getElementById('cv-uploader-panel');

  const defaultCvPath = 'assets/Dilki_Apsara_Resume.pdf';
  const defaultCvName = 'Dilki_Apsara_FlowCV_Resume_2026-10-25.pdf';

  if (toggleBtn && uploadPanel) {
    toggleBtn.addEventListener('click', () => {
      uploadPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
      uploadPanel.classList.add('highlight-pulse');
      setTimeout(() => uploadPanel.classList.remove('highlight-pulse'), 1500);
    });
  }

  // Restore saved CV from localStorage if present
  try {
    const savedCvData = localStorage.getItem('dilki_portfolio_custom_cv');
    const savedCvName = localStorage.getItem('dilki_portfolio_custom_cv_name');
    if (savedCvData && savedCvName) {
      applyCvToPortfolio(savedCvData, savedCvName, true);
    }
  } catch (err) {
    console.warn('LocalStorage error while reading custom CV:', err);
  }

  function handleFile(file) {
    if (!file) return;

    if (!file.name.toLowerCase().endsWith('.pdf') && file.type !== 'application/pdf') {
      showToast('Please upload a valid PDF document (.pdf)', 'error');
      return;
    }

    if (file.size > 20 * 1024 * 1024) {
      showToast('File size exceeds 20MB limit.', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
      const dataUrl = e.target.result;
      try {
        localStorage.setItem('dilki_portfolio_custom_cv', dataUrl);
        localStorage.setItem('dilki_portfolio_custom_cv_name', file.name);
      } catch (storageErr) {
        console.warn('LocalStorage quota exceeded or restricted, using session ObjectURL:', storageErr);
      }
      applyCvToPortfolio(dataUrl, file.name, false);
      showToast(`Success! "${file.name}" is now linked across your portfolio.`, 'success');
    };
    reader.onerror = function() {
      showToast('Failed to read the selected PDF file.', 'error');
    };
    reader.readAsDataURL(file);
  }

  function applyCvToPortfolio(pdfUrl, filename, isRestored = false) {
    // 1. Update all download buttons
    const downloadBtns = document.querySelectorAll('.cv-download-btn, #btn-download-cv, #btn-download-cv-resume, #modal-cv-download-btn');
    downloadBtns.forEach(btn => {
      btn.href = pdfUrl;
      btn.setAttribute('download', filename);
    });

    // 2. Update open in new tab buttons
    const openBtns = document.querySelectorAll('.cv-open-btn, #btn-open-cv-tab');
    openBtns.forEach(btn => {
      btn.href = pdfUrl;
    });

    // 3. Update iframe in CV modal
    const cvFrame = document.querySelector('.cv-pdf-frame');
    if (cvFrame) {
      cvFrame.src = `${pdfUrl}#toolbar=1&navpanes=0`;
    }

    // 4. Update status labels
    if (activeFilename) {
      activeFilename.textContent = filename;
    }
    const metaTitle = document.getElementById('cv-meta-title');
    if (metaTitle) {
      metaTitle.textContent = filename;
    }
    if (activeBadge) {
      activeBadge.textContent = isRestored ? 'Custom Linked' : 'Active & Linked';
      activeBadge.style.color = '#00f2fe';
      activeBadge.style.borderColor = 'rgba(0, 242, 254, 0.4)';
      activeBadge.style.background = 'rgba(0, 242, 254, 0.12)';
    }
  }

  function resetToDefaultCv() {
    try {
      localStorage.removeItem('dilki_portfolio_custom_cv');
      localStorage.removeItem('dilki_portfolio_custom_cv_name');
    } catch (e) {}

    applyCvToPortfolio(defaultCvPath, defaultCvName, false);
    if (activeBadge) {
      activeBadge.textContent = 'Official Bundled';
      activeBadge.style.color = '#34d399';
      activeBadge.style.borderColor = 'rgba(16, 185, 129, 0.35)';
      activeBadge.style.background = 'rgba(16, 185, 129, 0.15)';
    }
    if (fileInput) fileInput.value = '';
    showToast('Reset to the bundled official CV document.', 'info');
  }

  // Dropzone drag-and-drop events
  if (dropzone && fileInput) {
    ['dragenter', 'dragover'].forEach(eventName => {
      dropzone.addEventListener(eventName, (e) => {
        e.preventDefault();
        e.stopPropagation();
        dropzone.classList.add('dragover');
      });
    });

    ['dragleave', 'drop'].forEach(eventName => {
      dropzone.addEventListener(eventName, (e) => {
        e.preventDefault();
        e.stopPropagation();
        dropzone.classList.remove('dragover');
      });
    });

    dropzone.addEventListener('drop', (e) => {
      const dt = e.dataTransfer;
      if (dt && dt.files && dt.files.length) {
        handleFile(dt.files[0]);
      }
    });

    fileInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files.length) {
        handleFile(e.target.files[0]);
      }
    });
  }

  if (quickPreviewBtn) {
    quickPreviewBtn.addEventListener('click', () => {
      const cvModal = document.getElementById('cv-modal');
      if (cvModal) {
        cvModal.classList.add('active');
        cvModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      }
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', resetToDefaultCv);
  }
}


/* ===================================================================
   7. CV / RESUME VIEWER MODAL
   =================================================================== */
function initCvModal() {
  const cvModal = document.getElementById('cv-modal');
  const closeBtn = document.getElementById('cv-modal-close');
  const openHeroBtn = document.getElementById('btn-preview-cv-hero');
  const openResumeBtn = document.getElementById('btn-open-cv-modal');

  if (!cvModal) return;

  function openCv() {
    cvModal.classList.add('active');
    cvModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeCv() {
    cvModal.classList.remove('active');
    cvModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (openHeroBtn) openHeroBtn.addEventListener('click', openCv);
  if (openResumeBtn) openResumeBtn.addEventListener('click', openCv);
  if (closeBtn) closeBtn.addEventListener('click', closeCv);

  cvModal.addEventListener('click', (e) => {
    if (e.target === cvModal) closeCv();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && cvModal.classList.contains('active')) {
      closeCv();
    }
  });
}

/* ===================================================================
   8. PROJECT DETAIL MODALS
   =================================================================== */
function initProjectModals() {
  const triggerBtns = document.querySelectorAll('.btn-preview-modal, .btn-trigger-detail');
  const projectModals = document.querySelectorAll('.project-modal');

  triggerBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const modalId = btn.getAttribute('data-modal');
      const targetModal = document.getElementById(modalId);
      if (targetModal) {
        targetModal.classList.add('active');
        targetModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  projectModals.forEach(modal => {
    const closeBtn = modal.querySelector('.project-modal-close');
    function closeModal() {
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
      }
    });
  });
}

/* ===================================================================
   9. CONTACT FORM INTERACTIVE VALIDATION & SUBMISSION
   =================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('btn-submit-form');

  if (!form) return;

  const nameInput = document.getElementById('sender-name');
  const emailInput = document.getElementById('sender-email');
  const subjectInput = document.getElementById('sender-subject');
  const messageInput = document.getElementById('sender-message');

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function setFieldError(field, isValid) {
    const parent = field.closest('.form-group');
    if (parent) {
      if (!isValid) {
        parent.classList.add('has-error');
      } else {
        parent.classList.remove('has-error');
      }
    }
  }

  [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
    if (input) {
      input.addEventListener('input', () => {
        setFieldError(input, true);
      });
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;

    // Validate Name
    if (!nameInput.value.trim()) {
      setFieldError(nameInput, false);
      isValid = false;
    }

    // Validate Email
    if (!emailInput.value.trim() || !validateEmail(emailInput.value.trim())) {
      setFieldError(emailInput, false);
      isValid = false;
    }

    // Validate Subject
    if (!subjectInput.value.trim()) {
      setFieldError(subjectInput, false);
      isValid = false;
    }

    // Validate Message
    if (!messageInput.value.trim() || messageInput.value.trim().length < 10) {
      setFieldError(messageInput, false);
      isValid = false;
    }

    if (!isValid) {
      showToast('Please check the form fields and correct errors.', 'error');
      return;
    }

    // Simulating asynchronous dispatch
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.classList.remove('loading');
      submitBtn.disabled = false;
      form.reset();

      showToast(`Thank you, ${nameInput.value || 'Friend'}! Your message has been sent successfully.`, 'success');
    }, 1200);
  });
}

/* ===================================================================
   10. TOAST NOTIFICATION UTILITY
   =================================================================== */
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;

  const iconClass = type === 'success' ? 'fa-solid fa-circle-check' : (type === 'error' ? 'fa-solid fa-circle-exclamation' : 'fa-solid fa-info');
  toast.innerHTML = `
    <i class="${iconClass} toast-icon"></i>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 4000);
}

/* ===================================================================
   11. EMAIL CLIPBOARD ACTION
   =================================================================== */
function initCopyButtons() {
  const copyButtons = document.querySelectorAll('.btn-copy-action[data-copy]');

  copyButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const textToCopy = btn.getAttribute('data-copy');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(textToCopy).then(() => {
          showToast(`Copied "${textToCopy}" to clipboard!`, 'success');
        }).catch(() => {
          fallbackCopyText(textToCopy);
        });
      } else {
        fallbackCopyText(textToCopy);
      }
    });
  });

  function fallbackCopyText(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      showToast(`Copied "${text}" to clipboard!`, 'success');
    } catch (err) {
      showToast('Could not copy automatically.', 'error');
    }
    document.body.removeChild(textArea);
  }
}

/* ===================================================================
   12. BACK-TO-TOP BUTTON WITH CIRCULAR SCROLL PROGRESS
   =================================================================== */
function initScrollTopProgress() {
  const btn = document.getElementById('btn-scroll-top');
  if (!btn) return;

  const circle = btn.querySelector('.progress-ring__circle');
  const radius = circle.r.baseVal.value;
  const circumference = 2 * Math.PI * radius;

  circle.style.strokeDasharray = `${circumference} ${circumference}`;
  circle.style.strokeDashoffset = circumference;

  function updateProgress() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = scrollTop / scrollHeight;

    const offset = circumference - progress * circumference;
    circle.style.strokeDashoffset = offset;

    if (scrollTop > 350) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }

  btn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();
}

/* ===================================================================
   13. AMBIENT CANVAS STAR / PARTICLE BACKGROUND
   =================================================================== */
function initAmbientCanvas() {
  const canvas = document.getElementById('ambient-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  let particles = [];
  const particleCount = Math.min(Math.floor((width * height) / 18000), 70);

  class Particle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.size = Math.random() * 2 + 0.6;
      this.vx = (Math.random() - 0.5) * 0.45;
      this.vy = (Math.random() - 0.5) * 0.45;
      this.alpha = Math.random() * 0.6 + 0.2;
      this.color = Math.random() > 0.4 ? 'rgba(0, 242, 254,' : 'rgba(168, 85, 247,';
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `${this.color} ${this.alpha})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function render() {
    ctx.clearRect(0, 0, width, height);

    // Draw subtle connecting lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 110) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(0, 242, 254, ${0.12 * (1 - dist / 110)})`;
          ctx.lineWidth = 0.6;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }

    particles.forEach(p => {
      p.update();
      p.draw();
    });

    requestAnimationFrame(render);
  }

  render();

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });
}

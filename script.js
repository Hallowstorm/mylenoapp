document.addEventListener('DOMContentLoaded', function () {
  /**
   * VIDEO MODAL LOGIC
   * Handles opening/closing the modal and stopping the video.
   */
  const videoButton = document.querySelector('#videoButton');
  const videoModal = document.querySelector('#videoModal');
  const videoPlayer = document.querySelector('#videoPlayer');
  const closeButton = document.querySelector('.modal__close-button');

  if (videoButton && videoModal && videoPlayer) {
    const originalSrc = videoPlayer.src; // Store original src if it's an iframe

    const openModal = () => {
      videoModal.style.display = 'block';
      if (videoPlayer.tagName === 'VIDEO') {
        videoPlayer.play();
      } else if (videoPlayer.tagName === 'IFRAME') {
        // Appends autoplay if it's a YouTube/Vimeo link
        videoPlayer.src = originalSrc.includes('?') 
          ? `${originalSrc}&autoplay=1` 
          : `${originalSrc}?autoplay=1`;
      }
    };

    const closeModal = () => {
      videoModal.style.display = 'none';
      if (videoPlayer.tagName === 'VIDEO') {
        videoPlayer.pause();
        videoPlayer.currentTime = 0;
      } else {
        videoPlayer.src = originalSrc; // Reset src to stop playback
      }
    };

    videoButton.addEventListener('click', openModal);
    closeButton.addEventListener('click', closeModal);

    // Close on outside click or Escape key
    window.addEventListener('click', (e) => { if (e.target == videoModal) closeModal(); });
    window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
  }

  /**
   * NAVBAR & MOBILE MENU LOGIC
   */
  const navbar = document.querySelector('.navbar');
  const navCheckbox = document.querySelector('#menu-toggle');
  const mobileLinks = document.querySelectorAll('.navbar__mobile-menu-link, .navbar__menu-link');

  // 1. Scroll Effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('navbar--scroll');
    } else {
      navbar.classList.remove('navbar--scroll');
    }
  });

  // 2. Auto-close mobile menu on link click
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navCheckbox) navCheckbox.checked = false;
    });
  });
});
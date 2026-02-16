 document.addEventListener('DOMContentLoaded', function () {
  /**
   * VIDEO MODAL LOGIC
   * Fixed: Uses local video methods instead of iframe source swapping
   */
  const videoButton = document.querySelector('#videoButton');
  const videoModal = document.querySelector('#videoModal');
  const videoPlayer = document.querySelector('#videoPlayer');
  const closeButton = document.querySelector('.modal__close-button');

  if (videoButton && videoModal) {
    videoButton.addEventListener('click', () => {
      videoModal.style.display = 'block';
      // If using <video> tag, use .play(). If <iframe>, use .src
      if (videoPlayer.tagName === 'VIDEO') {
        videoPlayer.play();
      }
    });

    const closeModal = () => {
      videoModal.style.display = 'none';
      if (videoPlayer.tagName === 'VIDEO') {
        videoPlayer.pause();
        videoPlayer.currentTime = 0;
      } else {
        videoPlayer.src = ""; // Resets if it's an iframe
      }
    };

    closeButton.addEventListener('click', closeModal);

    window.addEventListener('click', (event) => {
      if (event.target == videoModal) {
        closeModal();
      }
    });
  }

  /**
   * NAVBAR SCROLL LOGIC
   * Optimized for absolute/fixed positioning transitions
   */
  const navbar = document.querySelector('.navbar');

  window.addEventListener('scroll', function () {
    if (window.scrollY > 50) { // Added a small buffer
      navbar.classList.add('navbar--scroll');
    } else {
      navbar.classList.remove('navbar--scroll');
    }
  });

  /**
   * ACCESSIBILITY FIX
   * Closes CSS hamburger menu when a link is clicked
   */
  const navCheckbox = document.querySelector('#menu-toggle');
  const mobileLinks = document.querySelectorAll('.navbar__mobile-menu-link');

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navCheckbox) navCheckbox.checked = false;
    });
  });
});
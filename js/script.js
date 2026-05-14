/*
 * Custom interactivity for the birthday website.
 *
 * This script fades out the intro overlay when the visitor clicks the
 * "Open" button, begins playing the background waltz and randomly
 * positions the gallery photos (except for the hero image) for a playful
 * collage effect. The random placement occurs once on page load.
 */

document.addEventListener('DOMContentLoaded', () => {
  const enterBtn = document.getElementById('enter-btn');
  const intro = document.getElementById('intro');
  const content = document.getElementById('content');
  const audio = document.getElementById('bg-audio');

  // When the user clicks the "Open" button, fade out the intro overlay,
  // reveal the content and attempt to start audio playback. Some browsers
  // may block autoplay until user interaction, hence this call is inside
  // the click handler.
  enterBtn.addEventListener('click', () => {
    intro.classList.add('hidden');
    // Delay showing content slightly to allow the fade animation to finish
    setTimeout(() => {
      content.classList.remove('hidden');
    }, 900);
    // Try to play audio; catch any exceptions silently
    if (audio) {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          /* ignore errors */
        });
      }
    }
  });

  // Randomly position the non‑hero photos once after layout.
  function positionPhotos() {
    const photos = document.querySelectorAll('#gallery .photo:not(.hero)');
    photos.forEach((img) => {
      // Random rotation between -12deg and 12deg
      const angle = Math.random() * 24 - 12;
      // Random positions within bounds
      const top = 20 + Math.random() * 60; // 20% to 80%
      const left = 5 + Math.random() * 90; // 5% to 95%
      img.style.top = `${top}%`;
      img.style.left = `${left}%`;
      img.style.transform = `rotate(${angle}deg)`;
    });
  }
  positionPhotos();
});
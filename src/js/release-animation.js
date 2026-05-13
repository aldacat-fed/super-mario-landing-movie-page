export function releaseAnimation(){
  const addDateBtn = document.querySelector('.btn-add-date');
  const releaseDateSpans = document.querySelectorAll('.release-date-display span');

  addDateBtn.addEventListener('click', () => {
    animateDate();
  });

  function animateDate() {
    releaseDateSpans.forEach((span, index) => {
      span.classList.remove('animate-jumpspin');

      setTimeout(() => {
        span.classList.add('animate-jumpspin');
      }, index * 80);
    });
  }
}
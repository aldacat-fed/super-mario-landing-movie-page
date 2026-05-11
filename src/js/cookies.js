document.addEventListener('DOMContentLoaded', () => {
  const cookieBanner = document.getElementById('cookie-banner');
  const acceptBtn = document.getElementById('accept-cookies');
  const rejectBtn = document.getElementById('reject-cookies');
  const customizeBtn = document.getElementById('customize-cookies');

  const isCookiesAccepted = localStorage.getItem('mario_cookies_accepted');
  if (isCookiesAccepted) {
    if (cookieBanner) cookieBanner.style.display = 'none';
  }

  const hideBanner = () => {
    cookieBanner.style.transition = "opacity 0.5s ease, transform 0.5s ease";
    cookieBanner.style.opacity = "0";
    cookieBanner.style.transform = "translate(-50%, 20px)";
    setTimeout(() => { cookieBanner.style.display = 'none'; }, 500);
  };

  if (acceptBtn) {
    acceptBtn.addEventListener('click', () => {
      hideBanner();
      localStorage.setItem('mario_cookies_accepted', 'true');
      console.log("Cookies preference saved: Accepted");
    });
  }

  if (rejectBtn) {
    rejectBtn.addEventListener('click', () => {
      hideBanner();
      localStorage.setItem('mario_cookies_accepted', 'false');
      console.log("Cookies preference saved: Rejected");
    });
  }

  if (customizeBtn) {
    customizeBtn.addEventListener('click', () => {
      alert('Customize cookies — coming soon!');
    });
  }
});
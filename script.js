// 封面隨機輪換（把下方 URL 換成你喜歡的視覺圖）
const covers = [
  'https://wallpapercave.com/wp/wp8907820.jpg',
  'https://wallpapercave.com/wp/wp8907816.png',
  'https://e1.pxfuel.com/desktop-wallpaper/370/90/desktop-wallpaper-that-s-why-i-gave-up-on-music-yorushika-silver-s-lyrics-yorushika-thumbnail.jpg'
];

function setHero(url) {
  document.documentElement.style.setProperty('--hero-img', `url('${url}')`);
}

const swapImgBtn = document.getElementById('swapImgBtn');
if (swapImgBtn) {
  swapImgBtn.addEventListener('click', () => {
    const url = covers[Math.floor(Math.random() * covers.length)];
    if (!url || url.startsWith('PUT_')) {
      alert('請先把 covers 陣列內的 URL 換成 Yorushika 相關圖片 🙏');
      return;
    }
    setHero(url);
  });
}

// 站內平滑捲動
const links = document.querySelectorAll('a[href^="#"]');
links.forEach(a => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
  });
});
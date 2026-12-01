function setLang(l) {
  document.querySelectorAll('[data-lang]').forEach(el => {
    el.hidden = el.dataset.lang !== l;
  });
  document.documentElement.lang = l;
  if (typeof snapCollages === 'function') snapCollages();
  try { localStorage.setItem('lang', l); } catch (e) {}
}
var saved = null;
try { saved = localStorage.getItem('lang'); } catch (e) {}
setLang(saved || (navigator.language.startsWith('es') ? 'es' : 'en'));

// Photo rows: size each image by its proportions so a row has equal heights
document.querySelectorAll('.collage img').forEach(function (img) {
  function fit() {
    if (img.naturalWidth) {
      img.style.flex = (img.naturalWidth / img.naturalHeight) + ' 1 0%';
      snapCollages();
    }
  }
  if (img.complete) fit(); else img.addEventListener('load', fit);
});

// Videos: start (muted) when a dropdown opens, stop when it closes
document.querySelectorAll('details').forEach(function (d) {
  d.addEventListener('toggle', function () {
    d.querySelectorAll('.video[data-video-id]').forEach(function (v) {
      var frame = v.querySelector('iframe');
      if (d.open) {
        var id = v.dataset.videoId;
        var url = 'https://www.youtube.com/embed/' + id +
          '?autoplay=1&mute=1&controls=0&playsinline=1&rel=0&modestbranding=1';
        if (v.dataset.loop) url += '&loop=1&playlist=' + id;
        if (v.dataset.start) url += '&start=' + v.dataset.start;
        frame.src = url;
      } else {
        frame.removeAttribute('src');
      }
    });
  });
});

// Keep the text after each photo row on the lined-paper lines:
// pad the bottom of every row so its height is a multiple of 36px
function snapCollages() {
  document.querySelectorAll('summary').forEach(function (s) {
  s.style.height = 'auto';
  var sh = s.getBoundingClientRect().height;
  if (sh) s.style.height = (Math.max(1, Math.round(sh / 36)) * 36) + 'px';
  });
  document.querySelectorAll('.collage').forEach(function (c) {
    c.style.marginBottom = '0px';
    c.style.removeProperty('--h');
    var W = c.clientWidth;
    if (!W) return;
    if (window.innerWidth > 700) {
      var sum = 0, n = 0;
      c.querySelectorAll('img, .video').forEach(function (el) {
        var r = el.tagName === 'IMG'
          ? (el.naturalWidth ? el.naturalWidth / el.naturalHeight : 0)
          : (parseFloat(el.dataset.ratio) || 16 / 9);
        if (r) { sum += r; n++; }
      });
      if (!n) return;
      var h = Math.max(72, Math.round(((W - 8 * (n - 1)) / sum) / 36) * 36);
      c.style.setProperty('--h', h + 'px');
    }
    var ch = c.getBoundingClientRect().height;
    c.style.marginBottom = (Math.ceil(ch / 36 - 0.01) * 36 - ch + 36) + 'px';
  });
}

// Hover photo on the work page
var photo = document.getElementById('hover-photo');
if (photo) {
  document.querySelectorAll('[data-photo]').forEach(function (link) {
    link.addEventListener('mouseenter', function () {
      photo.src = link.dataset.photo;
      photo.classList.add('visible');
    });
    link.addEventListener('mousemove', function (e) {
      photo.style.left = (e.clientX + 20) + 'px';
      photo.style.top = (e.clientY + 20) + 'px';
    });
    link.addEventListener('mouseleave', function () {
      photo.classList.remove('visible');
    });
  });
}

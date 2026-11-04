// Click-to-play: games load only when asked, so the page itself stays light.
document.querySelectorAll('.game').forEach(function (card) {
  var button = card.querySelector('.play');
  if (!button) return;
  button.addEventListener('click', function () {
    var iframe = document.createElement('iframe');
    iframe.src = card.dataset.src;
    iframe.title = card.querySelector('h3').textContent;
    iframe.allow = 'fullscreen; autoplay; gamepad';
    iframe.setAttribute('allowfullscreen', '');
    // Keyboard games need focus inside the frame as soon as it loads.
    iframe.addEventListener('load', function () { iframe.focus(); });
    button.replaceWith(iframe);
  });
});

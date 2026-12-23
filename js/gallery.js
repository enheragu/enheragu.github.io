// Photos of the gallery in the viewer of the theme (lightbox.js), one after another in the order of the page.
(function () {
  var viewer = window.SharedLightbox.create('gallery-viewer');
  var tiles = Array.from(document.querySelectorAll('.gallery-item'));

  function caption(tile) {
    var node = document.createElement('span');
    var credit = document.createElement('small');
    credit.textContent = tile.dataset.credit;
    node.append(tile.dataset.text);
    if (tile.dataset.text) node.append(document.createElement('br'));
    node.append(credit);
    return node;
  }

  var photos = tiles.map(function (tile) {
    return { src: tile.dataset.src, alt: tile.querySelector('img').alt, caption: caption(tile) };
  });

  tiles.forEach(function (tile, index) {
    tile.addEventListener('click', function () { viewer.open(photos, index); });
  });
})();

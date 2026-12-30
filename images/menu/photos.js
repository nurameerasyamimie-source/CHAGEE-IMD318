// Keep the original menu order regardless of the selected filter.
document.querySelectorAll('.drink').forEach((card, index) => {
  const cup = card.querySelector('.mcup');
  if (!cup) return;
  const frame = document.createElement('div');
  frame.className = 'tea-frame';
  cup.replaceWith(frame);
  frame.append(cup);
  const photo = new Image();
  const id = String(index + 1).padStart(2, '0');
  const formats = ['jpg', 'png', 'webp', 'jpeg'];
  photo.alt = card.querySelector('h3').textContent;
  photo.decoding = 'async';
  photo.onload = () => {
    const ratio = photo.naturalWidth / photo.naturalHeight;
    photo.className = ratio >= 1.32 && ratio <= 1.78 ? 'scene' : 'product';
    frame.replaceChildren(photo);
  };
  function loadPhoto() {
    if (formats.length) photo.src = 'images/menu/' + id + '.' + formats.shift();
  }
  photo.onerror = loadPhoto;
  loadPhoto();
});

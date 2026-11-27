const reviewCountDisplay = document.querySelector('#reviewCount');

if (reviewCountDisplay) {
  let reviewCount = Number(localStorage.getItem('reviewCount')) || 0;
  reviewCount += 1;
  localStorage.setItem('reviewCount', reviewCount);
  reviewCountDisplay.textContent = reviewCount;
}
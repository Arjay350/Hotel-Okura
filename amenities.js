const $slides = $('.slide');
const $slider = $('.slider-container');

let index = 0;
const maxIndex = $slides.length - 1;

function updateSlide() {
  $slides.removeClass('active').eq(index).addClass('active');
}

// Initialize
updateSlide();

// Click anywhere left/right
$slider.on('click', function(e) {
  const rect = this.getBoundingClientRect();
  const clickX = e.clientX - rect.left;
  const sliderWidth = rect.width;

  if (clickX < sliderWidth / 2 && index > 0) {
    index--;
    updateSlide();
  } else if (clickX >= sliderWidth / 2 && index < maxIndex) {
    index++;
    updateSlide();
  }
});

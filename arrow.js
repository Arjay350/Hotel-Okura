const $leftArrow = $('.follow-arrow-left');
const $rightArrow = $('.follow-arrow-right');
const $slider = $('.slider-container');

let mouseX = 0, mouseY = 0;
let arrowXLeft = 0, arrowYLeft = 0;
let arrowXRight = 0, arrowYRight = 0;
const delay = 0.2;

const arrowWidth = 40;
const arrowHeight = 40;

$slider.on('mousemove', function(e) {
  const rect = this.getBoundingClientRect();
  mouseX = e.clientX - rect.left;
  mouseY = e.clientY - rect.top;

  const half = rect.width / 2;

  if (mouseX < half) {
    $leftArrow.addClass('show');
    $rightArrow.removeClass('show');
  } else {
    $rightArrow.addClass('show');
    $leftArrow.removeClass('show');
  }
});

$slider.on('mouseleave', function() {
  $leftArrow.removeClass('show');
  $rightArrow.removeClass('show');
});

function animateArrows() {
  if ($leftArrow.hasClass('show')) {
    arrowXLeft += (mouseX - arrowXLeft) * delay;
    arrowYLeft += (mouseY - arrowYLeft) * delay;
    $leftArrow.css({
      left: (arrowXLeft - arrowWidth / 2) + 'px',
      top: (arrowYLeft - arrowHeight / 2) + 'px'
    });
  }

  if ($rightArrow.hasClass('show')) {
    arrowXRight += (mouseX - arrowXRight) * delay;
    arrowYRight += (mouseY - arrowYRight) * delay;
    $rightArrow.css({
      left: (arrowXRight - arrowWidth / 2) + 'px',
      top: (arrowYRight - arrowHeight / 2) + 'px'
    });
  }

  requestAnimationFrame(animateArrows);
}
animateArrows();

$leftArrow.on('click', function(e) {
  e.stopPropagation();
  if (index > 0) {
    index--;
    updateSlide();
  }
});

$rightArrow.on('click', function(e) {
  e.stopPropagation();
  if (index < maxIndex) {
    index++;
    updateSlide();
  }
});

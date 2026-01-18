const $container = $('.image-container');

let targetRotate = 0;
let currentRotate = 0;

function updateTargetRotation() {
  const scrollTop = $(window).scrollTop();
  const docHeight = $(document).height() - $(window).height();
  const scrollPercent = scrollTop / docHeight;
  targetRotate = (scrollPercent * 10) - 5;
}

function animate() {
  currentRotate += (targetRotate - currentRotate) * 0.1;
  $container.css('transform', `rotateX(${currentRotate}deg) rotateY(${currentRotate}deg)`);
  requestAnimationFrame(animate);
}

$(window).on('scroll', updateTargetRotation);
updateTargetRotation();
animate();

$('#centerBox').on('click', function() {
  $(this).toggleClass('expanded');
});

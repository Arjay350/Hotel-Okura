const $video = $('.video-hero');
$video.on('ended', function() {
  this.currentTime = 0;
  this.play();
});

$(window).on('load', function() {
  const $loader = $('#loader');
  $loader.addClass("fade-logo");

  setTimeout(() => {
    $loader.addClass("slide-up");
  }, 1000);
});

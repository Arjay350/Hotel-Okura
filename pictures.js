const $containers = $('.container');

$containers.on('click', function() {
  $containers.removeClass('active');
  $(this).addClass('active');
});

$(function() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        $(entry.target).addClass("visible");
      } else {
        $(entry.target).removeClass("visible");
      }
    });
  }, { threshold: 0.1 });

  $("section, .image-container, .rooms-description, .three-containers, .slider-container, footer")
    .each(function() {
      $(this).addClass("fade-in");
      observer.observe(this);
    });
});

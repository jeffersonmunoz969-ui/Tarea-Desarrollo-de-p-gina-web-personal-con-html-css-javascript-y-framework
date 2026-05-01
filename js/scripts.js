// ===== scripts.js — jQuery + Vanilla JS =====

$(document).ready(function () {

  // ----- Navbar active link -----
  var currentPage = window.location.pathname.split('/').pop() || 'index.html';
  $('.nav-link').each(function () {
    var href = $(this).attr('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      $(this).addClass('active');
    }
  });

  // ----- Fade-in on scroll (IntersectionObserver) -----
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        $(entry.target).addClass('visible');
      }
    });
  }, { threshold: 0.15 });

  $('.fade-in').each(function () {
    observer.observe(this);
  });

  // ----- Skill bars animate on scroll -----
  var skillsAnimated = false;
  $(window).on('scroll', function () {
    if (!skillsAnimated && isInView($('#habilidades'))) {
      skillsAnimated = true;
      $('.skill-fill').each(function () {
        var pct = $(this).data('pct');
        $(this).css('width', pct + '%');
      });
    }
  });

  function isInView($el) {
    if (!$el.length) return false;
    var top = $el.offset().top;
    var bottom = top + $el.outerHeight();
    var scrollTop = $(window).scrollTop();
    var scrollBottom = scrollTop + $(window).height();
    return top < scrollBottom && bottom > scrollTop;
  }

  // ----- Modal: abrir video de YouTube -----
  // Cada botón .btn-watch tiene data-video="VIDEO_ID" y data-title="Título"
  $(document).on('click', '.btn-watch', function () {
    var videoId = $(this).data('video');
    var title   = $(this).data('title');

    $('#modalLabel').text(title);
    $('#modalIframe').attr(
      'src',
      'https://www.youtube.com/embed/' + videoId + '?autoplay=1&rel=0'
    );
    var modal = new bootstrap.Modal(document.getElementById('videoModal'));
    modal.show();
  });

  // ----- Modal: limpiar src al cerrar (detener video) -----
  $('#videoModal').on('hide.bs.modal', function () {
    $('#modalIframe').attr('src', '');
  });

  // ----- Navbar collapse on mobile link click -----
  $('.nav-link').on('click', function () {
    if ($('.navbar-collapse').hasClass('show')) {
      $('.navbar-toggler').trigger('click');
    }
  });

});

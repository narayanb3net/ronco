$(document).ready(function () {
  //Aos animation active
  AOS.init({
    offset: 100,
    duration: 400,
    easing: 'ease-in-out',
    anchorPlacement: 'top-bottom',
    disable: 'mobile',
    once: false
  })

  // $('.testimonials-slider').owlCarousel({
  //     items: 1,
  //     loop: true,
  //     margin: 0,
  //     nav: true,
  //     dots: false,
  //     navText: ['Previous', 'Next'],
  //     autoplay: false,
  //     autoplayHoverPause: true
  // });
})

$(window).scroll(function () {
  if ($(this).scrollTop() > 200) {
    $('.backtotop:hidden').stop(true, true).fadeIn()
  } else {
    $('.backtotop').stop(true, true).fadeOut()
  }
})
$('.scroll').on('click', function () {
  $('html, body').animate(
    {
      scrollTop: 0
    },
    0
  )
  return false
})

if ($('.stricky').length) {
  $('.stricky')
    .addClass('original')
    .clone(true)
    .insertAfter('.stricky')
    .addClass('stricked-menu')
    .removeClass('original')
}
$(window).on('scroll', function () {
  if ($('.stricked-menu').length) {
    var headerScrollPos = 150
    var stricky = $('.stricked-menu')
    if ($(window).scrollTop() > headerScrollPos) {
      stricky.addClass('stricky-fixed')
    } else if ($(this).scrollTop() <= headerScrollPos) {
      stricky.removeClass('stricky-fixed')
    }
  }
})

// Tiny quantity control (optional)
document.querySelectorAll('.qty-pill').forEach(pill => {
  const input = pill.querySelector('input')
  pill.addEventListener('click', e => {
    const btn = e.target.closest('[data-action]')
    if (!btn) return

    const current = parseInt(input.value || '0', 10)
    if (btn.dataset.action === 'inc') input.value = String(current + 1)
    if (btn.dataset.action === 'dec')
      input.value = String(Math.max(0, current - 1))
  })

  input.addEventListener('input', () => {
    input.value = input.value.replace(/[^\d]/g, '')
  })
})

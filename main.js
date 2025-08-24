
(function($){
  'use strict';


  $(window).on('scroll', function(){
    if($(this).scrollTop() > 10){
      $('#mainNav').addClass('shadow-sm');
    } else {
      $('#mainNav').removeClass('shadow-sm');
    }
  });

 
  $('.search-toggle').on('click', function(){
    $('.search-drawer').fadeIn(150).find('input').focus();
  });
  $('.close-search, .search-drawer').on('click', function(e){
    if(e.target !== this && !$(e.target).is('.close-search')) return;
    $('.search-drawer').fadeOut(150);
  });

  
  $('.hero-slider').slick({
    arrows:false,
    dots:true,
    autoplay:true,
    autoplaySpeed:4000,
    pauseOnHover:false,
    fade:false,
    speed:600
  });

  
  $('#filters button').on('click', function(){
    const f = $(this).data('filter');
    $('#filters button').removeClass('active');
    $(this).addClass('active');
    if(f === '*'){
      $('.product-item').show();
    } else {
      $('.product-item').hide();
      $(f).show(); 
      $('.product-item'+f).show(); 
    }
  });

 
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){ entry.target.classList.add('in-view'); }
    })
  }, { threshold:.12 });

  document.querySelectorAll('.fade-up, .product-card, .cat-card').forEach(el => observer.observe(el));

  $('.newsletter-form').on('submit', function(e){
    e.preventDefault();
    $('.form-alert').removeClass('d-none').hide().fadeIn(150);
  });


  $('.year').text(new Date().getFullYear());
})(jQuery);

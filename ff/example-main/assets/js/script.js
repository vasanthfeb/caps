var swiper = new Swiper(".mySwiper", {
  pagination: {
    el: ".swiper-pagination",
    dynamicBullets: true,
  },
  autoplay: {
    delay: 4000,
  },
  speed: 2000,
});
//progress bar
$(function () {
  var $section = $("#about");

  $(document).bind("scroll", function (ev) {
    var scrollOffset = $(document).scrollTop();
    var containerOffset = $section.offset().top - window.innerHeight;

    if (scrollOffset > containerOffset) {
      $(document).unbind("scroll");
      $("#about").each(function () {
        var progressBar = $(".progress-bar");
        progressBar.each(function (indx) {
          $(this).animate({ width: $(this).attr("aria-valuenow") + "%" }, 1000);
        });
      });
    }
  });
});
$(".owl-carousel").owlCarousel({
  loop: true,
  margin: 10,

  responsive: {
    0: {
      items: 1,
    },
    600: {
      items: 3,
    },
    1000: {
      items: 5,
    },
  },
});

//validation

$(document).ready(function () {
  $(".clickToGainBtn").click(function () {
    $("#contact-form").validate({
      rules: {
        yourName: "required",
        yourEmail: {
          required: true,
          email: true,
        },
        yourPhone: {
          required: true,
          minlength: 9,
          maxlength: 10,
          number: true,
        },
      },
      messages: {
        yourName: " Please enter your Name",
        yourEmail: " Please enter a valid Email",
        yourPhone: "Please enter a valid Ph No",
      },
    });
  });
  $(".clickToGainBtn").click(function () {
    $("#learning-form").validate({
      rules: {
        yourName: "required",
        yourEmail: {
          required: true,
          email: true,
        },
        yourPhone: {
          required: true,
          minlength: 9,
          maxlength: 10,
          number: true,
        },
        agree: "required",
      },
      messages: {
        yourName: " Please enter your Name",
        yourEmail: " Please enter a valid Email",
        yourPhone: "Please enter a valid Ph No",
        agree: "Please agree to our Terms & Conditions",
      },
    });
  });
});
//navbar scroll sticky

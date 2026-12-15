var _____WB$wombat$assign$function_____=function(name){return (globalThis._wb_wombat && globalThis._wb_wombat.local_init && globalThis._wb_wombat.local_init(name))||globalThis[name];};if(!globalThis.__WB_pmw){globalThis.__WB_pmw=function(obj){this.__WB_source=obj;return this;}}{
let window = _____WB$wombat$assign$function_____("window");
let self = _____WB$wombat$assign$function_____("self");
let document = _____WB$wombat$assign$function_____("document");
let location = _____WB$wombat$assign$function_____("location");
let top = _____WB$wombat$assign$function_____("top");
let parent = _____WB$wombat$assign$function_____("parent");
let frames = _____WB$wombat$assign$function_____("frames");
let opener = _____WB$wombat$assign$function_____("opener");
jQuery(function($) {

	var $window = $(window);
	var $body = $('body');
	var $header = $('#header');
	$window.on('scroll', function(e) {
		var scrollTop = $window.scrollTop();
		$header.toggleClass('minimal', scrollTop > 0);
		$body.toggleClass('minimal-header', scrollTop > 0);
	});

  $('body').addClass('postload');

	$(document).ready(function() {

      $(".hamburger").click(function(){
        $("body").toggleClass("menu-open");
      });

    // Add fullwidth class to gallery thumbs if less than 6
    	
    $('.imageGallery').each(function(){
      if ($(this).children('div').length <= 6) {
        $(this).children('div').addClass('fullwidth-mobile');
      }
    });

    // Watch for changes on non-mobile nav

    var mainNav = '#nav',
        mobileNav = "#navmobile";

    $(mainNav).on('DOMSubtreeModified propertychange', function() {
      if ($(window).width() < 768) {
        $(mainNav + " li a").each(function(){
          // Differentiating post-load nav elements by the presence of an id
          if ($(this).attr("id")) {
            var navLinkId = $(this).attr("id");
            var navLinkParent = $(this).parent().detach();

            // Append to mobile nav if new element
            if (!$(mobileNav + " #"+navLinkId).length) {
              $(mobileNav + " .wsite-menu-default").append(navLinkParent);
              var newheight = $(mobileNav + " .wsite-menu-default").height();
              $(".wsite-mobile-menu").height(newheight);
            }
          }
        });
      }
    });

    $(window).resize(function() {
      var newheight = $(mobileNav + " .wsite-menu-default").height();
      $(".wsite-mobile-menu").height(newheight);
    });

    // Add swipe to fancybox mobile 

    var swipeGallery = function(){
      setTimeout(function(){
      var touchGallery = document.getElementsByClassName("fancybox-wrap")[0];
      var mc = new Hammer(touchGallery);
      mc.on("panleft panright", function(ev) {
        if (ev.type == "panleft") {
          $("a.fancybox-next").trigger("click");
        }
        else if (ev.type == "panright") {
          $("a.fancybox-prev").trigger("click");
        }
        swipeGallery();
      });
      }, 500);
    }
    if ($(window).width() < 1024) {
      $("body").on( "click", "a.w-fancybox", function() {
        swipeGallery();
      });
    }

  });


});
}

/*
     FILE ARCHIVED ON 05:30:34 Sep 01, 2021 AND RETRIEVED FROM THE
     INTERNET ARCHIVE ON 10:06:35 Dec 15, 2026.
     JAVASCRIPT APPENDED BY WAYBACK MACHINE, COPYRIGHT INTERNET ARCHIVE.

     ALL OTHER CONTENT MAY ALSO BE PROTECTED BY COPYRIGHT (17 U.S.C.
     SECTION 108(a)(3)).
*/
/*
playback timings (ms):
  captures_list: 0.648
  exclusion.robots: 0.068
  exclusion.robots.policy: 0.052
  esindex: 0.01
  cdx.remote: 12.856
  LoadShardBlock: 291.849 (3)
  PetaboxLoader3.datanode: 207.794 (5)
  Locations.resolve: 87.828 (2)
  load_resource: 177.584
  loaddict: 103.08
*/
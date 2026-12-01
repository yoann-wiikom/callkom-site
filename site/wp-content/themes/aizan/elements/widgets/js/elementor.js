( function( $ ) {

    function aizan_css_inline_js(){
        var _inline_css = "<style>";
        $(document).find('.pxl-inline-css').each(function () {
            var _this = $(this);
            _inline_css += _this.attr("data-css") + " ";
            _this.remove();
        });
        _inline_css += "</style>";
        $('head').append(_inline_css);
    }

    function aizan_zoom_point_js(){
        elementorFrontend.waypoint($(document).find('.pxl-zoom-point'), function () {
            var offset = $(this).offset();
            var offset_top = offset.top;
            var scroll_top = $(window).scrollTop();
        }, {
            offset: -100,
            triggerOnce: true
        });
    }

    function aizan_section_before_render(){
        var _elementor = typeof elementor != 'undefined' ? elementor : elementorFrontend;
        _elementor.hooks.addFilter( 'pxl-custom-section/before-render', function( html, settings, el ) {
            if (typeof settings['row_divider'] !== 'undefined') {
                if(settings['row_divider'] == 'angle-top' || settings['row_divider'] == 'angle-bottom' || settings['row_divider'] == 'angle-top-right' || settings['row_divider'] == 'angle-bottom-left') {
                    html =  '<svg class="pxl-row-angle" style="fill:#121518" xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 100 100" version="1.1" preserveAspectRatio="none" height="130px"><path stroke="" stroke-width="0" d="M0 100 L100 0 L200 100"></path></svg>';
                    return html;
                }
                if(settings['row_divider'] == 'angle-top-bottom' || settings['row_divider'] == 'angle-top-bottom-left') {
                    html =  '<svg class="pxl-row-angle pxl-row-angle-top" style="fill:#121518" xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 100 100" version="1.1" preserveAspectRatio="none" height="130px"><path stroke="" stroke-width="0" d="M0 100 L100 0 L200 100"></path></svg><svg class="pxl-row-angle pxl-row-angle-bottom" style="fill:#121518" xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 100 100" version="1.1" preserveAspectRatio="none" height="130px"><path stroke="" stroke-width="0" d="M0 100 L100 0 L200 100"></path></svg>';
                    return html;
                }
                if(settings['row_divider'] == 'wave-animation-top' || settings['row_divider'] == 'wave-animation-bottom') {
                    html =  '<svg class="pxl-row-angle" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" viewBox="0 0 1440 150" fill="#fff"><path d="M 0 26.1978 C 275.76 83.8152 430.707 65.0509 716.279 25.6386 C 930.422 -3.86123 1210.32 -3.98357 1439 9.18045 C 2072.34 45.9691 2201.93 62.4429 2560 26.198 V 172.199 L 0 172.199 V 26.1978 Z"><animate repeatCount="indefinite" fill="freeze" attributeName="d" dur="10s" values="M0 25.9086C277 84.5821 433 65.736 720 25.9086C934.818 -3.9019 1214.06 -5.23669 1442 8.06597C2079 45.2421 2208 63.5007 2560 25.9088V171.91L0 171.91V25.9086Z; M0 86.3149C316 86.315 444 159.155 884 51.1554C1324 -56.8446 1320.29 34.1214 1538 70.4063C1814 116.407 2156 188.408 2560 86.315V232.317L0 232.316V86.3149Z; M0 53.6584C158 11.0001 213 0 363 0C513 0 855.555 115.001 1154 115.001C1440 115.001 1626 -38.0004 2560 53.6585V199.66L0 199.66V53.6584Z; M0 25.9086C277 84.5821 433 65.736 720 25.9086C934.818 -3.9019 1214.06 -5.23669 1442 8.06597C2079 45.2421 2208 63.5007 2560 25.9088V171.91L0 171.91V25.9086Z"></animate></path></svg>';
                    return html;
                }
                if(settings['row_divider'] == 'curved-top' || settings['row_divider'] == 'curved-bottom') {
                    html =  '<svg class="pxl-row-angle" xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 1920 128" version="1.1" preserveAspectRatio="none" style="fill:#121518"><path stroke-width="0" d="M-1,126a3693.886,3693.886,0,0,1,1921,2.125V-192H-7Z"></path></svg>';
                    return html;
                }
            }
        } );
    } 

    var PXL_Icon_Contact_Form = function( $scope, $ ) {

        setTimeout(function () {
            $('.pxl--item').each(function () {
                var icon_input = $(this).find(".pxl--form-icon"),
                control_wrap = $(this).find('.wpcf7-form-control');
                control_wrap.before(icon_input.clone());
                icon_input.remove();
            });
        }, 50);

    };
    

    $( window ).on( 'elementor/frontend/init', function() {
        aizan_css_inline_js();
        aizan_zoom_point_js();
        aizan_section_before_render();
        elementorFrontend.hooks.addAction( 'frontend/element_ready/contact_form.default', PXL_Icon_Contact_Form );
    } );

} )( jQuery );
( function( $ ) {

    function aizan_section_start_render(){
        var _elementor = typeof elementor != 'undefined' ? elementor : elementorFrontend;
        _elementor.hooks.addFilter( 'pxl_section_start_render', function( html, settings, el ) {
            if(typeof settings.pxl_parallax_bg_img != 'undefined' && settings.pxl_parallax_bg_img.url != ''){
                html += '<div class="pxl-section-bg-parallax"></div>';
            }
            return html;
        } );
    } 

    $( window ).on( 'elementor/frontend/init', function() {
        aizan_section_start_render();
    } );

} )( jQuery );
( function( $ ) {
    //animation
    function aizan_animation_handler($scope){   
        elementorFrontend.waypoint($scope.find('.pxl-animate'), function () {
            var $animate_el = $(this),
            data = $animate_el.data('settings');  
            if(typeof data != 'undefined' && typeof data['animation'] != 'undefined'){
                setTimeout(function () {
                    $animate_el.removeClass('pxl-invisible').addClass('animated ' + data['animation']);
                }, data['animation_delay']);
            }else{
                setTimeout(function () {
                    $animate_el.removeClass('pxl-invisible').addClass('animated fadeInUp');
                }, 300);
            }
        });


        elementorFrontend.waypoint($scope.find('.pxl-border-animated'), function () {
            $(this).addClass('pxl-animated');
        });

        elementorFrontend.waypoint($scope.find('.elementor-widget-divider'), function () {
            $(this).addClass('pxl-animated');
        });

        elementorFrontend.waypoint($scope.find('.pxl-divider.animated'), function () {
            $(this).addClass('pxl-animated');
        }); 

        elementorFrontend.waypoint($scope.find('.pxl-bd-anm'), function () {
            $(this).addClass('pxl-animated');
        });
        elementorFrontend.waypoint($scope.find('.pxl-hd-bd-left'), function () {  
            $(this).addClass('pxl-animated');
        });
        elementorFrontend.waypoint($scope.find('.pxl-hd-bd-right'), function () {
            $(this).addClass('pxl-animated');
        });
        elementorFrontend.waypoint($scope.find('.pxl-section-line-item'), function () {
            $(this).addClass('pxl-animated');
        });
        elementorFrontend.waypoint($scope.find('.pxl-image-wg.move-from-left'), function () {
            $(this).addClass('pxl-animated');
        });
        elementorFrontend.waypoint($scope.find('.pxl-image-wg.move-from-right'), function () {
            $(this).addClass('pxl-animated');
        });
        elementorFrontend.waypoint($scope.find('.pxl-image-wg.skew-in'), function () {
            $(this).addClass('pxl-animated');
        });
        elementorFrontend.waypoint($scope.find('.pxl-wg-move-from-left>.elementor-widget-container'), function () {
            $(this).addClass('pxl-animated');
        });
        elementorFrontend.waypoint($scope.find('.pxl-wg-move-from-right>.elementor-widget-container'), function () {
            $(this).addClass('pxl-animated');
        });
        elementorFrontend.waypoint($scope.find('.layout-portfolio-list-1 .grid-item .item-title'), function () {
            $(this).addClass('pxl-animated');
        });
        $(document).ajaxComplete(function(event, xhr, settings){  
            "use strict";
            elementorFrontend.waypoint($scope.find('.pxl-bd-anm'), function () {
                $(this).addClass('pxl-animated');
            });
            elementorFrontend.waypoint($scope.find('.layout-portfolio-list-1 .grid-item .item-title'), function () {
                $(this).addClass('pxl-animated');
            });
        }); 
    }

    function aizan_gsap_scroll_trigger($scope){ 
        gsap.registerPlugin(ScrollTrigger);
        const images = gsap.utils.toArray('img');  
        const showDemo = () => {
            document.body.style.overflow = 'auto';
            gsap.utils.toArray($scope.find('.pxl-horizontal-scroll .scroll-trigger')).forEach((section, index) => {
                const w = section;
                var x = w.scrollWidth * -1;
                var xEnd = 0;
                if($(section).closest('.pxl-horizontal-scroll').hasClass('revesal')){   
                    x = '100%';
                    xEnd = (w.scrollWidth - section.offsetWidth) * -1;
                } 
                gsap.fromTo(w, { x }, {
                    x: xEnd,
                    scrollTrigger: { 
                        trigger: section, 
                        scrub: 0.5 
                    }
                });
            });
        }
        showDemo();
    }

    //video button svg 
    function aizan_scroll_progress_svg($scope){  
        if($scope.find('.progress-wrap').length > 0){
            var progressPath = document.querySelector('.progress-wrap path');
            var pathLength = progressPath.getTotalLength();
            progressPath.style.transition = progressPath.style.WebkitTransition = 'none';
            progressPath.style.strokeDasharray = pathLength + ' ' + pathLength;
            progressPath.style.strokeDashoffset = pathLength;
            progressPath.getBoundingClientRect();
            progressPath.style.transition = progressPath.style.WebkitTransition = 'stroke-dashoffset 10ms linear';    
            var updateProgress = function () {
                var scroll = $(window).scrollTop();
                var height = $(window).height() * 1.8;
                var progress = pathLength - (scroll * pathLength / height);
                progressPath.style.strokeDashoffset = progress;
            }
            updateProgress();
            $(window).scroll(updateProgress); 

        }
    }

    function aizan_map_var_css(){ 
        var posX = 0,
        posY = 0;
        var mouseX = 0,
        mouseY = 0;

        var offset_left = 0;
        var offset_right = 0;
        var offset_top = 0;
        var offset_bottom = 0;

        $(document).on("mousemove", function(e) {
            offset_left = e.clientX; 
            offset_right = $(window).width() - offset_left;

            offset_top = e.clientY;
            offset_bottom = $(window).height() - offset_top;
        });

        $('.cursor-map-target').mousemove(function(e){ 
            var offset = $(this).offset();  
            mouseX = (e.pageX - offset.left);
            mouseY = (e.pageY - offset.top);
        });

        var map_content_width = $('.pxl-map-wrap').width();
        var map_content_height = $('.pxl-map-wrap').height();

        TweenMax.to({}, 0.01, {
            repeat: -1,
            onRepeat: function() {
                posX += (mouseX - posX);
                posY += (mouseY - posY);
                if($('.pxl-map-wrap').length > 0){
                    var base_left = posX - (map_content_width / 2) - map_content_width;
                    if(offset_left < (base_left*-1) + mouseX ){
                        base_left = posX + (map_content_width / 2);
                    } 

                    var top_pos = posY - (map_content_width / 2);
                    if($(window).innerWidth() <= 767){
                        base_left = (offset_left * -1) + mouseX + 15;
                        top_pos = (map_content_height * -1) + mouseY - 15;
                    }
                    TweenMax.set($('.pxl-map-wrap:not(.clicked)'), {
                        css: {
                            left: base_left,
                            top: top_pos
                        }
                    });
                }
            }
        });
        $('.cursor-map-target').on("mouseenter", function() {
            $(this).find(".pxl-map-wrap").removeClass("deactive").addClass("active");   
        }); 
        $('.cursor-map-target').on("mouseleave", function() {
            $(this).find(".pxl-map-wrap").removeClass("active").addClass("deactive");   
        }); 

        $(document).on('mousedown','.cursor-map-target.show-popup',function(){
            $(this).find(".pxl-map-wrap").addClass("clicked");
            var p_left = 0;
            var p_top = 0;
            var zoom_w = ($(window).width() / 2);
            var zoom_h = ($(window).height() / 1.8);

            if( offset_right < (zoom_w/2) ){
                p_left = (zoom_w/-2) + mouseX + 15;

            }  
            if( offset_bottom < (zoom_h/2) ){
                p_top = (zoom_h/-2) + mouseY + 30;
            }  
            
            if( offset_left < (zoom_w/2) ){
                p_left = (zoom_w/2) - 15;
            } 

            if($(window).innerWidth() <= 767){
                p_left = (offset_left * -1) + mouseX + 30;
                zoom_w = ($(window).width() - 60);
                zoom_h = ($(window).height() - 200);
            }

            $(this).find(".pxl-map-wrap").css({
                left: p_left,
                top: p_top,
                width: zoom_w,
                height: zoom_h
            }); 
            $(".pxl-cursor-map").addClass('hide') ;
        });

        $(document).on('mouseout','.pxl-map-wrap',function(){
            $(this).removeClass("clicked"); 
            $(".pxl-cursor-map").removeClass('hide') ; 
            $(this).css({
                width: map_content_width,
                height: map_content_height
            });  
        });
        
    }

    function aizan_text_hover_image($scope){
        if($scope.find('.pxl-text-img-wrap').length <= 0) return;
        var mouseX = 0,
        mouseY = 0;

        $scope.find('.pxl-text-img-wrap .content-inner').mousemove(function(e){ 
            var offset = $(this).offset();  
            mouseX = (e.pageX - offset.left);
            mouseY = (e.pageY - offset.top);

        });


        $scope.find('.pxl-text-img-wrap ul>li').on("mouseenter", function() {  
            $(this).removeClass('deactive').addClass('active');   
            var target = $(this).attr('data-target');
            $(this).closest('.content-inner').find(target).removeClass('deactive').addClass('active');   
        }); 
        $scope.find('.pxl-text-img-wrap ul>li').on("mouseleave", function() {
            $(this).addClass('deactive').removeClass('active');  
            var target = $(this).attr('data-target');
            $(this).closest('.content-inner').find(target).addClass('deactive').removeClass('active');  
        });
        const s = {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
        },
        t = gsap.quickSetter($scope.find('.pxl-text-img-wrap .content-inner'), "css"),
        e = gsap.quickSetter($scope.find('.pxl-text-img-wrap .content-inner'), "css");

        gsap.ticker.add((() => {
            const o = .15,
            i = 1 - Math.pow(.85, gsap.ticker.deltaRatio());
            s.x += (mouseX - s.x) * i, 
            s.y += (mouseY - s.y) * i, 
            t({
                "--pxl-mouse-x": `${s.x}px`
            }), e({
                "--pxl-mouse-y": `${s.y}px`
            })
        }))
    }

    function aizan_parallax_bg(){
        $(document).find('.pxl-parallax-background').parallaxBackground({
            event: 'mouse_move',
            animation_type: 'shift',
            animate_duration: 2
        });
        $(document).find('.pxl-pll-basic').parallaxBackground();
        $(document).find('.pxl-pll-rotate').parallaxBackground({
            animation_type: 'rotate',
            zoom: 50,
            rotate_perspective: 500
        });
        $(document).find('.pxl-pll-mouse-move').parallaxBackground({
            event: 'mouse_move',
            animation_type: 'shift',
            animate_duration: 2
        });
        $(document).find('.pxl-pll-mouse-move-rotate').parallaxBackground({
            event: 'mouse_move',
            animation_type: 'rotate',
            animate_duration: 1,
            zoom: 70,
            rotate_perspective: 1000
        });
    }

    function aizan_split_text($scope){
        var st = $scope.find(".pxl-split-text");
        if(st.length == 0) return;
        gsap.registerPlugin(SplitText);
        st.each(function(index, el) {
            el.split = new SplitText(el, { 
                type: "lines,words,chars",
                linesClass: "split-line"
            });
            gsap.set(el, { perspective: 400 });

            if( $(el).hasClass('split-in-fade') ){
                gsap.set(el.split.chars, {
                    opacity: 0,
                    ease: "Back.easeOut",
                });
            }
            if( $(el).hasClass('split-in-right') ){
                gsap.set(el.split.chars, {
                    opacity: 0,
                    x: "50",
                    ease: "Back.easeOut",
                });
            }
            if( $(el).hasClass('split-in-left') ){
                gsap.set(el.split.chars, {
                    opacity: 0,
                    x: "-50",
                    ease: "circ.out",
                });
            }
            if( $(el).hasClass('split-in-up') ){
                gsap.set(el.split.chars, {
                    opacity: 0,
                    y: "80",
                    ease: "circ.out",
                });
            }
            if( $(el).hasClass('split-in-down') ){
                gsap.set(el.split.chars, {
                    opacity: 0,
                    y: "-80",
                    ease: "circ.out",
                });
            }
            if( $(el).hasClass('split-in-rotate') ){
                gsap.set(el.split.chars, {
                    opacity: 0,
                    rotateX: "50deg",
                    ease: "circ.out",
                });
            }
            if( $(el).hasClass('split-in-scale') ){
                gsap.set(el.split.chars, {
                    opacity: 0,
                    scale: "0.5",
                    ease: "circ.out",
                });
            }
            el.anim = gsap.to(el.split.chars, {
                scrollTrigger: {
                    trigger: el,
                    toggleActions: "restart pause resume reverse",
                    start: "top 90%",
                },
                x: "0",
                y: "0",
                rotateX: "0",
                scale: 1,
                opacity: 1,
                duration: 0.8, 
                stagger: 0.02,
            });
        });
        $('.has-mask').each(function(){
            var words = $(this).text().split(" ");
            var total = words.length;
            $(this).empty();
            for (index = 0; index < total; index ++){
                $(this).append($("<span /> ").text(words[index]));
            }
        });
        
        $('.has-mask span').each(function(){
            var words = $(this).text().split(" ");
            var total = words.length;
            $(this).empty();
            for (index = 0; index < total; index ++){
                $(this).append($("<span /> ").text(words[index]));
            }
        });
        
        var hasMask = gsap.utils.toArray('.has-mask');          
        hasMask.forEach(function(hMask) {
            var delayValue = parseInt(hMask.getAttribute("data-delay")) || 0;
            var spanMask = hMask.querySelectorAll("span > span");
            gsap.to(spanMask, {                     
                scrollTrigger: {
                    trigger: hMask,
                    start: "top 85%",
                    onEnter: function() {
                        hMask.classList.add('animated');
                    },
                },
                opacity: 1,
                y:0,
                duration: 0.5,
                ease:Power2.easeOut,
                delay: delayValue / 1000,
            });
        });
        
        $('.has-mask-fill').each(function(){
            var words = $(this).text();
            var total = words;
            $(this).empty();
            $(this).append($("<span /> ").text(words));
        });
        
        $('.has-mask-fill.block-title').each(function(){
            var words = $(this).text().split(" ");
            var total = words.length;
            $(this).empty();
            for (index = 0; index < total; index ++){
                $(this).append($("<span /> ").text(words[index]));
            }           
        });
        
        var hasMaskFill = gsap.utils.toArray('.has-mask-fill');         
        hasMaskFill.forEach(function(hMaskFill) {               
            var spanFillMask = hMaskFill.querySelectorAll("span");
            gsap.to(spanFillMask, {                     
                scrollTrigger: {
                    trigger: hMaskFill,
                    start: "top 60%",
                    end: () => `+=${hMaskFill.offsetHeight * 2}`,
                    scrub: 1,
                },
                duration: 1, 
                backgroundSize:"200% 100%", 
                stagger:0.5,  
                ease:Linear.easeNone,
            });
        });
        
        $('.split-text-opacity').each(function(){
            var words = $(this).text().split(" ");
            var total = words.length;
            $(this).empty();
            for (index = 0; index < total; index ++){
                $(this).append($("<span /> ").text(words[index] + " "));
            }
        });
        
        var hasOpacity = gsap.utils.toArray('.split-text-opacity');            
        hasOpacity.forEach(function(hOpacity) {
            var spanOpacity = hOpacity.querySelectorAll("span");
            gsap.to(spanOpacity, {                  
                scrollTrigger: {
                    trigger: hOpacity,
                    start: "top 85%",
                    end: () => `+=${hOpacity.offsetHeight}`,
                    scrub:1,
                },
                duration: 1,
                opacity:1,
                stagger:0.5,  
                ease:Linear.easeNone,
            });
        });
        // $('.split-line').each(function(){
        //     if (!$(this).find('.line-mask').length) {
        //         $(this).append("<div class='line-mask'></div>");
        //     }
        //     $(".split-line").each(function (index) {
        //         let triggerElement = $(this);
        //         let targetElement = $(this).find('.line-mask');

        //         let tl = gsap.timeline({
        //             scrollTrigger: {
        //                 trigger: triggerElement,
        //                 start: "top center",
        //                 end: "bottom center",
        //                 scrub: 1
        //             }
        //         });
        //         tl.to(targetElement, {
        //             width: "0%",
        //             duration: 20
        //         });
        //     });
        // });
    }

    
    $( window ).on( 'elementor/frontend/init', function() {

        elementorFrontend.hooks.addAction( 'frontend/element_ready/global', function( $scope ) {
            aizan_animation_handler($scope);
        } );
        elementorFrontend.hooks.addAction( 'frontend/element_ready/pxl_horizontal_scroll.default', function( $scope ) {
            aizan_gsap_scroll_trigger($scope);
        } );
        elementorFrontend.hooks.addAction( 'frontend/element_ready/pxl_video.default', function( $scope ) {
            aizan_scroll_progress_svg($scope);
        } );

        aizan_map_var_css();

        elementorFrontend.hooks.addAction( 'frontend/element_ready/pxl_text_image.default', function( $scope ) {
            aizan_text_hover_image($scope);
        } );

        //aizan_parallax_bg(); 

        elementorFrontend.hooks.addAction( 'frontend/element_ready/pxl_heading.default', function( $scope ) {
            aizan_split_text($scope);
        } );
         elementorFrontend.hooks.addAction( 'frontend/element_ready/pxl_text_editor.default', function( $scope ) {
            aizan_split_text($scope);
        } );
    } );

} )( jQuery );

( function( $ ) {
  "use strict";

  $( window ).on( 'elementor/frontend/init', function() {

    const sections = document.querySelectorAll(".pxl-portfolio-spilt .portfolio-item");
    const images = document.querySelectorAll(".pxl-portfolio-spilt .item-image");
    const headings = gsap.utils.toArray(".pxl-portfolio-spilt .item-title");
    const excerpts = gsap.utils.toArray(".pxl-portfolio-spilt .item-excerpt");
    const readmores = gsap.utils.toArray(".pxl-portfolio-spilt .item-readmore");
    const outerWrappers = gsap.utils.toArray(".pxl-portfolio-spilt .item-wrap");
    const innerWrappers = gsap.utils.toArray(".pxl-portfolio-spilt .item-inner");

    document.addEventListener("wheel", handleWheel);
    document.addEventListener("touchstart", handleTouchStart);
    document.addEventListener("touchmove", handleTouchMove);
    document.addEventListener("touchend", handleTouchEnd);

    let listening = false,
    direction = "down",
    current,
    next = 0;

    const touch = {
        startX: 0,
        startY: 0,
        dx: 0,
        dy: 0,
        startTime: 0,
        dt: 0
    };

    const tlDefaults = {
        ease: "slow.inOut",
        duration: 1.25
    };

    const splitHeadings = headings.map((heading) => {
        return new SplitText(heading, {
            type: "chars, words, lines",
                linesClass: "split-line" //clip-text
            });
    });

    elementorFrontend.hooks.addAction( 'frontend/element_ready/pxl_portfolio_spilt.default', function( $scope ) {
        setTimeout(function(){
            if($(document).find('.elementor-editor-active').length > 0) return true;
            gsap.set(outerWrappers, { yPercent: 100 });
            gsap.set(innerWrappers, { yPercent: -100 });
            slideIn(); 
            if( $(window).outerWidth() >= 768){
                $('.pxl-header').css({"position": "relative", "z-index": "3"});
                $('.pxl-header-transparent').css({"position": "fixed", "top": "0"});
            }
        },500);
        $(window).on('resize', function () {
            if($(window).outerWidth() <= 767){
                $('.pxl-header-transparent').css({"position": "absolute", "top": "0"});
            }
        }); 
    } );

    function revealSectionHeading() {
        return gsap.to(splitHeadings[next].chars, {
            autoAlpha: 1,
            yPercent: 0,
            duration: 1.2,
            ease: "power2",
            stagger: {
                each: 0.02,
                from: "random"
            }
        });
    }

    function slideIn() {
            // The first time this function runs, current is undefined
            if (current !== undefined) gsap.set(sections[current], { zIndex: 0 });

            gsap.set(sections[next], { autoAlpha: 1, zIndex: 1 });
            gsap.set(images[next], { yPercent: 0 });
            gsap.set(excerpts[next], { opacity:1, yPercent: 0 });
            gsap.set(readmores[next], { opacity:1, yPercent: 0 });
            gsap.set(splitHeadings[next].chars, { autoAlpha: 0, yPercent: 100 });

            const tl = gsap
            .timeline({
                paused: true,
                defaults: tlDefaults,
                onComplete: () => {
                    listening = true;
                    current = next;
                }
            })
            .to([outerWrappers[next], innerWrappers[next]], { yPercent: 0 }, 0)
            .from(images[next], { yPercent: 15 }, 0)
            .from(excerpts[next], { opacity:0, yPercent: 35 }, 0)
            .from(readmores[next], { opacity:0, yPercent: 50 }, 0)
            .add(revealSectionHeading(), 0)

            if (current !== undefined) {
                tl.add(
                    gsap.to(images[current], {
                        yPercent: -15,
                        ...tlDefaults
                    }),
                    0
                    ).add(
                    gsap
                    .timeline()
                    .set(outerWrappers[current], { yPercent: 100 })
                    .set(innerWrappers[current], { yPercent: -100 })
                    .set(images[current], { yPercent: 0 })
                    .set(excerpts[current], { opacity:1, yPercent: 0 })
                    .set(readmores[current], { opacity:1, yPercent: 0 })
                    .set(sections[current], { autoAlpha: 0 })
                    );
                }

                tl.play(0);
            }


        // Slides a section out on scroll up
        function slideOut() {
            gsap.set(sections[current], { zIndex: 1 });
            gsap.set(sections[next], { autoAlpha: 1, zIndex: 0 });
            gsap.set(splitHeadings[next].chars, { autoAlpha: 0, yPercent: 100 });
            gsap.set([outerWrappers[next], innerWrappers[next]], { yPercent: 0 });
            gsap.set(images[next], { yPercent: 0 });
            gsap.set(excerpts[next], { opacity:1, yPercent: 0 });
            gsap.set(readmores[next], { opacity:1, yPercent: 0 });

            gsap
            .timeline({
                defaults: tlDefaults,
                onComplete: () => {
                    listening = true;
                    current = next;
                }
            })
            .to(outerWrappers[current], { yPercent: 100 }, 0)
            .to(innerWrappers[current], { yPercent: -100 }, 0)
            .to(images[current], { yPercent: 15 }, 0)
            .from(images[next], { yPercent: -15 }, 0)
            .from(excerpts[next], { opacity:0, yPercent: 35 }, 0)
            .from(readmores[next], { opacity:0, yPercent: 50 }, 0)
            .add(revealSectionHeading(), ">-1")
            .set(images[current], { yPercent: 0 })
            .set(excerpts[current], { opacity:0, yPercent: -35 })
            .set(readmores[current], { opacity:0, yPercent: -50 });
        }

        function handleDirection() {
            listening = false;

            if (direction === "down") {
                next = current + 1;
                if (next >= sections.length) next = 0;
                slideIn();
            }

            if (direction === "up") {
                next = current - 1;
                if (next < 0) next = sections.length - 1;
                slideOut();
            }
        }

        function handleWheel(e) {
            if (!listening) return;

            direction = e.wheelDeltaY < 0 ? "down" : "up";
            handleDirection();
        }

        function handleTouchStart(e) {
            if (!listening) return;
            const t = e.changedTouches[0];
            touch.startX = t.pageX;
            touch.startY = t.pageY;
        }

        function handleTouchMove(e) {
            if (!listening) return;
            e.preventDefault();
        }

        function handleTouchEnd(e) {
            if (!listening) return;
            const t = e.changedTouches[0];
            touch.dx = t.pageX - touch.startX;
            touch.dy = t.pageY - touch.startY;
            if (touch.dy > 10) direction = "up";
            if (touch.dy < -10) direction = "down";
            handleDirection();
        }

    } );
jQuery(document).ready(function($){
    //set animation timing
    var animationDelay = 500,
        //loading bar effect
        barAnimationDelay = 3800,
        barWaiting = barAnimationDelay - 3000, //3000 is the duration of the transition on the loading bar - set in the scss/css file
        //letters effect
        lettersDelay = 50,
        //type effect
        typeLettersDelay = 150,
        selectionDuration = 500,
        typeAnimationDelay = selectionDuration + 800,
        //clip effect 
        revealDuration = 1000,
        revealAnimationDelay = 2000;

        initHeadline();


        function initHeadline() {
            $(".tf-text .item-text:nth-child(1)").removeClass("is-hidden");
            $(".tf-text .item-text:nth-child(1)").addClass("is-visible");
        //insert <i> element for each letter of a changing word
        singleLetters($('.animationtext.letters').find('.item-text'));
        //initialise headline animation
        animateHeadline($('.animationtext'));
    }

    function singleLetters($words) {
        $words.each(function(){
            var word = $(this),
            letters = word.text().split(''),
            selected = word.hasClass('is-visible');
            for (i in letters) {
                if(word.parents('.rotate-2').length > 0) letters[i] = '<em>' + letters[i] + '</em>';
                letters[i] = (selected) ? '<i class="in">' + letters[i] + '</i>': '<i>' + letters[i] + '</i>';
            }
            var newLetters = letters.join('');
            word.html(newLetters).css('opacity', 1);
        });
    }

    function animateHeadline($headlines) {
        var duration = animationDelay;
        $headlines.each(function(){
            var headline = $(this);
            
            if(headline.hasClass('loading-bar')) {
                duration = barAnimationDelay;
                setTimeout(function(){ headline.find('.cd-words-wrapper').addClass('is-loading') }, barWaiting);
            } else if (headline.hasClass('clip')){
                var spanWrapper = headline.find('.cd-words-wrapper'),
                newWidth = spanWrapper.width() + 10
                spanWrapper.css('width', newWidth);
            } else if (!headline.hasClass('type') ) {
                //assign to .cd-words-wrapper the width of its longest word
                var words = headline.find('.cd-words-wrapper .item-text'),
                width = 0;
                words.each(function(){
                    var wordWidth = $(this).width();
                    if (wordWidth > width) width = wordWidth;
                });
                headline.find('.cd-words-wrapper').css('width', width);
            };

            //trigger animation
            setTimeout(function(){ hideWord( headline.find('.is-visible').eq(0) ) }, duration);
        });
    }



    function hideWord($word) {
        var nextWord = takeNext($word);
        
        if($word.parents('.animationtext').hasClass('type')) {
            var parentSpan = $word.parent('.cd-words-wrapper');
            parentSpan.addClass('selected').removeClass('waiting'); 
            setTimeout(function(){ 
                parentSpan.removeClass('selected'); 
                $word.removeClass('is-visible').addClass('is-hidden').children('i').removeClass('in').addClass('out');
            }, selectionDuration);
            setTimeout(function(){ showWord(nextWord, typeLettersDelay) }, typeAnimationDelay);

        } else if($word.parents('.animationtext').hasClass('letters')) {
            var bool = ($word.children('i').length >= nextWord.children('i').length) ? true : false;
            hideLetter($word.find('i').eq(0), $word, bool, lettersDelay);
            showLetter(nextWord.find('i').eq(0), nextWord, bool, lettersDelay);

        }  else if($word.parents('.animationtext').hasClass('clip')) {
            $word.parents('.cd-words-wrapper').animate({ width : '2px' }, revealDuration, function(){
                switchWord($word, nextWord);
                showWord(nextWord);
            });

        } else if ($word.parents('.animationtext').hasClass('loading-bar')){
            $word.parents('.cd-words-wrapper').removeClass('is-loading');
            switchWord($word, nextWord);
            setTimeout(function(){ hideWord(nextWord) }, barAnimationDelay);
            setTimeout(function(){ $word.parents('.cd-words-wrapper').addClass('is-loading') }, barWaiting);

        } else {
            switchWord($word, nextWord);
            setTimeout(function(){ hideWord(nextWord) }, animationDelay);
        }
    }

    function showWord($word, $duration) {
        if($word.parents('.animationtext').hasClass('type')) {
            showLetter($word.find('i').eq(0), $word, false, $duration);
            $word.addClass('is-visible').removeClass('is-hidden');

        }  else if($word.parents('.animationtext').hasClass('clip')) {
            $word.parents('.cd-words-wrapper').animate({ 'width' : $word.width() + 10 }, revealDuration, function(){ 
                setTimeout(function(){ hideWord($word) }, revealAnimationDelay); 
            });
        }
    }
    function takeNext($word) {
        return (!$word.is(':last-child')) ? $word.next() : $word.parent().children().eq(0);
    }

    function takePrev($word) {
        return (!$word.is(':first-child')) ? $word.prev() : $word.parent().children().last();
    }

    function switchWord($oldWord, $newWord) {        
        $oldWord.removeClass('is-visible').addClass('is-hidden');
        $newWord.removeClass('is-hidden').addClass('is-visible');
    }
});
} ( jQuery ) ); 

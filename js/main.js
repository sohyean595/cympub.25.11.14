document.addEventListener('DOMContentLoaded', function () {

    // --- 공통 변수 선언 ---
    const wrap = document.getElementById('wrap');


    // --- 1. SimpleBar & 부드러운 스크롤 초기화 ---
    if (wrap) {
        new SimpleBar(wrap, { autoHide: false });
        const el = wrap.querySelector('.simplebar-content-wrapper');

        if (el) {
            const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
            if (!isTouchDevice) {
                let scrollTarget = el.scrollTop;
                let isScrolling = false;

                el.addEventListener('wheel', function (e) {
                    e.preventDefault();
                    scrollTarget += e.deltaY;
                    scrollTarget = Math.max(0, scrollTarget);
                    if (!isScrolling) {
                        isScrolling = true;
                        smoothScroll();
                    }
                }, { passive: false });

                function smoothScroll() {
                    const scrollStep = () => {
                        const diff = scrollTarget - el.scrollTop;
                        el.scrollTop += diff * 0.2;
                        if (Math.abs(diff) > 0.5) {
                            requestAnimationFrame(scrollStep);
                        } else {
                            el.scrollTop = scrollTarget;
                            isScrolling = false;
                        }
                    };
                    requestAnimationFrame(scrollStep);
                }
            }
        }
    }


    // --- 2. GNB 메뉴 이벤트 ---
    const nav = document.querySelector('#header .inner nav');
    const gnb = document.querySelector('#header .inner .gnb');
    const subGnb = document.querySelector('.sub_gnb');

    if (nav && gnb && subGnb) {
        nav.addEventListener('mouseenter', () => {
            gnb.classList.add('is-hovered');
            $(subGnb).stop().slideDown(300);
        });

        nav.addEventListener('mouseleave', () => {
            gnb.classList.remove('is-hovered');
            $(subGnb).stop().slideUp(300);
        });
    }


    // --- 3. 검색 기능 이벤트 ---
    const searchButton = document.querySelector('.search button');
    const searchOverlay = document.getElementById('search-overlay');
    const searchContainer = document.getElementById('search-container');

    if (searchButton && searchOverlay && wrap && searchContainer) {
        // 검색 버튼 클릭 시 오버레이 열기
        searchButton.addEventListener('click', (e) => {
            e.preventDefault();
            searchOverlay.classList.add('is-active');
            wrap.classList.add('no-scroll'); // 배경 스크롤 방지
        });

        // 오버레이 클릭 시 닫기
        searchOverlay.addEventListener('click', () => {
            searchOverlay.classList.remove('is-active');
            wrap.classList.remove('no-scroll'); // 배경 스크롤 방지 해제
        });

        // 검색창 클릭 시 오버레이가 닫히는 현상 방지
        searchContainer.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    }

    // --- 4. Swiper 슬라이더 초기화 ---
    // INFO1 슬라이드
    const info1Swiper = new Swiper('.info1_li.swiper', {
        loop: true,
        centeredSlides: true,

        // --- 기본 설정 (가장 작은 화면 기준) ---
        slidesPerView:'auto',
        spaceBetween: 30,

        // --- 화면 너비별 설정 (점점 커지는 순서대로) ---
        breakpoints: {
            // 화면 너비가 700px 이상일 때
            700: {
                slidesPerView: 2,
                spaceBetween: 60
            },
            // 화면 너비가 850px 이상일 때
            850: {
                slidesPerView: 3,
                spaceBetween: 80
            },
            // 화면 너비가 1000px 이상일 때 (전체화면)
            1300: {
                slidesPerView: 4,
                spaceBetween: 120
            }
        }
    });

    // INFO2 슬라이드
    const info2Swiper = new Swiper(".info2_li", {
        autoHeight: true,
        pagination: {
            el: ".swiper-pagination",
            type: "bullets",
            clickable: true,
        },
        autoplay: {
            delay: 120000,
            disableOnInteraction: false,
        },
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
    });


    // --- 5. INFO2 슬라이드 버튼 애니메이션 ---
    const leftBtn = document.querySelector(".swiper-button-prev");
    const rightBtn = document.querySelector(".swiper-button-next");

    if (leftBtn && rightBtn) {
        setInterval(() => {
            leftBtn.classList.add("bounce-left");
            rightBtn.classList.add("bounce-right");
            setTimeout(() => {
                leftBtn.classList.remove("bounce-left");
                rightBtn.classList.remove("bounce-right");
            }, 1200);
        }, 4000);
    }


    // --- 6. 모바일 메뉴 기능 (추가된 부분) ---
    const hamburgerBtn = document.querySelector('.hamburger-button');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileOverlay = document.querySelector('.mobile-overlay');
    const closeBtn = document.querySelector('.menu-close-btn');

    if (hamburgerBtn && mobileMenu && mobileOverlay && closeBtn) {
        // 메뉴 열기 함수
        function openMenu() {
            mobileMenu.classList.add('is-active');
            mobileOverlay.classList.add('is-active');
            wrap.classList.add('no-scroll'); // 배경 스크롤 방지
        }

        // 메뉴 닫기 함수
        function closeMenu() {
            mobileMenu.classList.remove('is-active');
            mobileOverlay.classList.remove('is-active');
            wrap.classList.remove('no-scroll'); // 배경 스크롤 방지 해제
        }

        // 햄버거 버튼 클릭 시: 메뉴 열기
        hamburgerBtn.addEventListener('click', openMenu);
        
        // 닫기 버튼 클릭 시: 메뉴 닫기
        closeBtn.addEventListener('click', closeMenu);
        
        // 어두운 배경(오버레이) 클릭 시: 메뉴 닫기
        mobileOverlay.addEventListener('click', closeMenu);
    }

});
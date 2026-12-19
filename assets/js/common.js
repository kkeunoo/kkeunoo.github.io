document.addEventListener('DOMContentLoaded', function () {

    initBackToTop();
    initMobileMenu();

});


/* ========================================
   01. 상단 이동 버튼
======================================== */

function initBackToTop() {

    const topBtn = document.querySelector('#topBtn');

    // 상단 이동 버튼이 없는 페이지에서는 실행하지 않음
    if (!topBtn) {
        return;
    }

    topBtn.addEventListener('click', function () {

        // 사용자 환경의 애니메이션 감소 설정 확인
        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches;

        window.scrollTo({
            top: 0,
            behavior: reducedMotion ? 'instant' : 'smooth'
        });

    });

}


/* ========================================
   02. 모바일 메뉴
======================================== */

function initMobileMenu() {

    const menuToggle = document.querySelector('#menuToggle');
    const siteNav = document.querySelector('#siteNav');

    // 모바일 메뉴가 없는 페이지에서는 실행하지 않음
    if (!menuToggle || !siteNav) {
        return;
    }

    const navLinks = siteNav.querySelectorAll('a');


    /* ----------------------------------------
       메뉴 열기
    ---------------------------------------- */

    function openMenu() {

        siteNav.classList.add('is-open');
        menuToggle.classList.add('is-active');

        menuToggle.setAttribute('aria-expanded', 'true');
        menuToggle.setAttribute('aria-label', '메뉴 닫기');

    }


    /* ----------------------------------------
       메뉴 닫기
    ---------------------------------------- */

    function closeMenu() {

        siteNav.classList.remove('is-open');
        menuToggle.classList.remove('is-active');

        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', '메뉴 열기');

    }


    /* ----------------------------------------
       햄버거 버튼 클릭
    ---------------------------------------- */

    menuToggle.addEventListener('click', function () {

        // 사용자가 직접 클릭했을 때만 애니메이션 활성화
        siteNav.classList.add('is-animated');

        const isOpen = siteNav.classList.contains('is-open');

        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }

    });

    /* ----------------------------------------
       메뉴 링크 클릭 시 닫기
    ---------------------------------------- */

    navLinks.forEach(function (link) {

        link.addEventListener('click', function () {

            closeMenu();

        });

    });


    /* ----------------------------------------
       메뉴 외부 클릭 시 닫기
    ---------------------------------------- */

    document.addEventListener('click', function (event) {

        const isOpen = siteNav.classList.contains('is-open');

        if (!isOpen) {
            return;
        }

        const clickedMenu = siteNav.contains(event.target);
        const clickedToggle = menuToggle.contains(event.target);

        if (!clickedMenu && !clickedToggle) {

            closeMenu();

        }

    });


    /* ----------------------------------------
       ESC 키 입력 시 닫기
    ---------------------------------------- */

    document.addEventListener('keydown', function (event) {

        if (
            event.key === 'Escape' &&
            siteNav.classList.contains('is-open')
        ) {

            closeMenu();

            // 키보드 사용자를 위해 메뉴 버튼으로 포커스 이동
            menuToggle.focus();

        }

    });


    /* ----------------------------------------
    PC·모바일 화면 전환 시 메뉴 상태 초기화
    ---------------------------------------- */

    const mobileMedia = window.matchMedia('(max-width: 768px)');

    mobileMedia.addEventListener('change', function () {

        // 화면 크기 전환 시 애니메이션 비활성화
        siteNav.classList.remove('is-animated');

        // 모바일 메뉴 상태 초기화
        closeMenu();

    });

}
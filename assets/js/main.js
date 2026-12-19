document.addEventListener('DOMContentLoaded', function () {

    initProjectReveal();

});


/* ========================================
   01. 프로젝트 카드 등장 애니메이션
======================================== */

function initProjectReveal() {

    // 프로젝트 카드 전체 조회
    const projectCards = document.querySelectorAll('.project-card');


    // 프로젝트 카드가 없는 경우 종료
    if (projectCards.length === 0) {
        return;
    }


    // IntersectionObserver 지원 여부 확인
    if (!('IntersectionObserver' in window)) {
        return;
    }


    // 사용자 환경의 애니메이션 감소 설정 확인
    const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;


    // 애니메이션 감소 설정이 활성화된 경우 종료
    if (reducedMotion) {
        return;
    }


    /* ----------------------------------------
       프로젝트 카드 표시 함수
    ---------------------------------------- */

    function showCard(card) {

        // 등장 애니메이션 실행
        card.classList.add('is-visible');


        // 애니메이션 완료 후 클래스 정리
        window.setTimeout(function () {

            card.classList.remove(
                'is-reveal-pending',
                'is-visible'
            );

        }, 500);

    }


    /* ----------------------------------------
       IntersectionObserver 생성
    ---------------------------------------- */

    const observer = new IntersectionObserver(

        function (entries) {

            entries.forEach(function (entry) {

                // 카드가 화면에 진입하지 않았다면 종료
                if (!entry.isIntersecting) {
                    return;
                }


                // 프로젝트 카드 표시
                showCard(entry.target);


                // 최초 한 번만 실행하도록 관찰 종료
                observer.unobserve(entry.target);

            });

        },

        {
            root: null,

            rootMargin: '0px 0px 60px 0px',

            threshold: 0
        }

    );


    /* ----------------------------------------
       프로젝트 카드별 관찰 시작
    ---------------------------------------- */

    projectCards.forEach(function (card) {

        // 현재 카드의 화면 기준 위치 확인
        const rect = card.getBoundingClientRect();


        // 이미 화면에 보이거나 지나온 카드는
        // 애니메이션을 적용하지 않음
        if (rect.top <= window.innerHeight) {
            return;
        }


        // 등장 대기 상태 적용
        card.classList.add('is-reveal-pending');


        // 카드 관찰 시작
        observer.observe(card);


        // 키보드로 카드 내부 링크에 접근하면 즉시 표시
        card.addEventListener('focusin', function () {

            card.classList.remove(
                'is-reveal-pending',
                'is-visible'
            );

            observer.unobserve(card);

        }, { once: true });

    });

}
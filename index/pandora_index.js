const s2Tpls = Array.from(document.querySelectorAll('template[id^="s2-tpl-"]'));

document.querySelectorAll('#s2 .skill-item').forEach((btn, idx) => {
  btn.addEventListener('click', e => {
    const slide = btn.closest('.swiper-slide');
    if (!slide || !slide.classList.contains('swiper-slide-active')) return;

    e.preventDefault();

    const modal = document.getElementById('item-popup-info');
    if (!modal || s2Tpls.length === 0) return;


    // 2) 그 다음에 타이틀 토글  <-- 액세서리 기술 팝업
    const defaultTitle = modal.querySelector('.acc-detail-popup__title');
    if (defaultTitle) defaultTitle.style.display = 'flex'; // .acc-detail-popup__title 켜기


   // 3) 내용 채우기
    const tpl = s2Tpls[idx % s2Tpls.length];
    if (!tpl) return;

    const titleEl   = modal.querySelector('.acc-detail-popup-con-title');
    const contentEl = modal.querySelector('.acc-detail-popup_info');

    titleEl.textContent = tpl.content.querySelector('h4').textContent;
    contentEl.innerHTML = tpl.innerHTML.replace(/<h4>.*<\/h4>/, '');


    // ★ 여기서 실제로 보여주기
    modal.style.display  = 'block';
    modal.classList.remove('acc-detail-popup--hide');
    modal.classList.add('acc-detail-popup--show');
    document.body.style.overflow = 'hidden';
  });
});


// 페이지 로드 시 한 번만 읽어두기
const s3Tpls = Array.from(document.querySelectorAll('template[id^="s3-tpl-"]'));

document.querySelectorAll('#s3 .skill-item').forEach((btn, idx) => {
  btn.addEventListener('click', e => {
    const slide = btn.closest('.swiper-slide');
    if (!slide || !slide.classList.contains('swiper-slide-active')) return;

    e.preventDefault();

    const modal = document.getElementById('item-popup-info');
    if (!modal || s3Tpls.length === 0) return;

    // 2) 그 다음에 타이틀 토글
    const defaultTitle = modal.querySelector('.acc-detail-popup__title');
    if (defaultTitle) defaultTitle.style.display = 'flex'; // .acc-detail-popup__title 켜기

    // 템플릿 개수만큼만 순환 (1개면 0으로 고정)
    const tpl = s3Tpls[idx % s3Tpls.length];
    if (!tpl) return;

    const titleEl   = modal.querySelector('.acc-detail-popup-con-title');
    const contentEl = modal.querySelector('.acc-detail-popup_info');

    titleEl.textContent  = tpl.content.querySelector('h4').textContent;
    contentEl.innerHTML  = tpl.innerHTML.replace(/<h4>.*<\/h4>/, '');

    modal.style.display  = 'block';
    modal.classList.remove('acc-detail-popup--hide');
    modal.classList.add('acc-detail-popup--show');
    document.body.style.overflow = 'hidden';
  });
});


/* #s3 메달샵 자세히 보기 팝업과 버튼 연동 */
document.querySelector('.popup-royal-medal-exchange').addEventListener('click', e => {
  e.preventDefault();
  const popup = document.getElementById('s3-item-popup-0');
  popup.classList.remove('acc-detail-popup--hide');
  popup.classList.add('acc-detail-popup--show');
  document.body.style.overflow = 'hidden';
});

// …and close it
document.querySelector('#s3-item-popup-0 .acc-detail-popup_close')
.addEventListener('click', e => {
  e.preventDefault();
  const popup = document.getElementById('s3-item-popup-0');
  popup.classList.remove('acc-detail-popup--show');
  popup.classList.add('acc-detail-popup--hide');
  document.body.style.overflow = '';
});


// 닫기 버튼
document.querySelector('.acc-detail-popup_close')
.addEventListener('click', e => {
    e.preventDefault();
    const modal = document.getElementById('item-popup-info');
    modal.style.display = 'block';
    modal.classList.remove('acc-detail-popup--show');
    modal.classList.add('acc-detail-popup--hide');
    document.body.style.overflow = '';
});



let swiperS1, swiperS2, swipers4; // 전역 선언 (모든 함수에서 접근 가능)
let s2KeepReal = 0; // #s2 탭 전환 후에도 현재 슬라이드 유지

document.addEventListener("DOMContentLoaded", function() {
    const SLIDE_SPEED = 600;

    // ----------------------------------------------------------
    // 공용: 슬라이드 이동 애니메이션(stepMove)
    // ----------------------------------------------------------
    function stepMove(swiper, dir, count, speed) {
        if (count <= 0) return;

        // ✅ slideChangeTransitionEnd를 기다렸다가 다음 스텝
        swiper.once("slideChangeTransitionEnd", () => {
            // 다음 프레임으로 넘겨서 탭 active 반영이 먼저 되게
            requestAnimationFrame(() => {
                stepMove(swiper, dir, count - 1, speed);
            });
        });

        swiper[dir](speed);
    }

  // ----------------------------------------------------------
  // SECTION 1 : 액세서리 #s1
  // ----------------------------------------------------------
  const swiperS1Wrap = document.querySelector("#s1 > .swiper"); // S1용 슬라이더 래퍼
const tabsS1 = swiperS1Wrap.querySelectorAll(".acc_item_tabs .tab");

swiperS1 = new Swiper("#s1 > .swiper .swiper-container", {
    loop: true,
    slidesPerView: 3,
    centeredSlides: true,
    spaceBetween: -120,
    speed: SLIDE_SPEED,
    observer: true,
    observeParents: true,
    updateOnImagesReady: true,
    navigation: {
      nextEl: "#s1 .swiper-button-next",
      prevEl: "#s1 .swiper-button-prev",
    },
    breakpoints: {
      0: { slidesPerView: 1, spaceBetween: 0 },
      600: { slidesPerView: 2, spaceBetween: -60 },
      1024: { slidesPerView: 3, spaceBetween: -120 },
    },
   on: {
            slideChangeTransitionEnd(swiper) {
                const tabIndex = swiper.realIndex % tabsS1.length;
                tabsS1.forEach((t, i) =>
                    t.classList.toggle("active", i === tabIndex)
                );
            },
        },
    });
    // ✅ 1. 연타 방지를 위한 잠금 변수 생성
    let isS1Moving = false;

    tabsS1.forEach((tab, idx) => {
        tab.addEventListener("click", () => {
            if (!swiperS1) return;

            // ✅ 2. 연타 철벽 방어: 이동 중이거나, 이미 활성화된 탭이면 클릭 즉시 무시
            if (isS1Moving || tab.classList.contains("active")) return;

            const N = tabsS1.length;
            const currTab = swiperS1.realIndex % N;
            if (currTab === idx) return;

            // ✅ 3. 루프 버그 원인 해결 (최단 거리 계산법 도입)
            const forwardSteps = (idx - currTab + N) % N;
            const backwardSteps = (currTab - idx + N) % N;

            let dir, steps;
            if (forwardSteps < backwardSteps) {
                // 오른쪽이 더 빠를 때
                dir = "slideNext";
                steps = forwardSteps;
            } else if (backwardSteps < forwardSteps) {
                // 왼쪽이 더 빠를 때
                dir = "slidePrev";
                steps = backwardSteps;
            } else {
                // 🎯 거리가 완전히 똑같을 때 (예: 6개 중 3칸 이동)
                // 클릭한 탭(idx)이 현재 탭(currTab)보다 왼쪽에 있으면 왼쪽으로, 아니면 오른쪽으로 이동
                dir = idx < currTab ? "slidePrev" : "slideNext";
                steps = forwardSteps;
            }

            // ✅ 4. 애니메이션 및 연타 잠금 시작
            isS1Moving = true;

            // 시각적으로 탭 색상을 즉시 변경하여 클릭 차단 효과 강화
            tabsS1.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");

            // 원래 쓰시던 부드러운 스텝 이동 함수 실행!
            stepMove(swiperS1, dir, steps, 300);

            // ✅ 5. 이동이 모두 끝날 때쯤 잠금 해제 (스텝 수 * 속도 + 여유시간)
            setTimeout(() => {
                isS1Moving = false;
            }, (steps * 300) + 100);
        });
    });


// ----------------------------------------------------------
  // SECTION 2 : 액세서리 #s2
  // ----------------------------------------------------------
  const swiperSlide2_tab1Wrap = document.querySelector("#slide2_tab1 > .swiper"); // S1용 슬라이더 래퍼
const tabsSlide2_tab1 = swiperSlide2_tab1Wrap.querySelectorAll(".acc_item_tabs .tab");

  swiperSlide2_tab1 = new Swiper("#slide2_tab1 .swiper-container", {
  loop: true,
    loopedSlides: 1,
    slidesPerView: 3,
  centeredSlides: true,
  spaceBetween: -120,
  speed: SLIDE_SPEED,
  observer: true,
  observeParents: true,
  updateOnImagesReady: true,
  navigation: {
      nextEl: "#slide2_tab1 .swiper-button-next",
      prevEl: "#slide2_tab1 .swiper-button-prev",
    },
    breakpoints: {
      0: { slidesPerView: 1, spaceBetween: 0 },
      600: { slidesPerView: 2, spaceBetween: -60 },
      1024: { slidesPerView: 3, spaceBetween: -120 },
    },on: {
      // ✅ 슬라이드가 바뀔 때마다 올바른 탭에 active 반영
      slideChangeTransitionEnd(swiper) {
        const tabIndex = swiper.realIndex % tabsSlide2_tab1.length;
        tabsSlide2_tab1.forEach((t, i) =>
          t.classList.toggle("active", i === tabIndex)
        );
      },
    },
  });

  // ✅ [해결 1] 처음 새로고침/진입 시 첫 번째 탭에 무조건 불이 들어오도록 초기화
  if (tabsSlide2_tab1.length > 0) {
    const initialIndexS2 = swiperSlide2_tab1.realIndex % tabsSlide2_tab1.length;
    tabsSlide2_tab1.forEach((t, i) => t.classList.toggle("active", i === initialIndexS2));
  }

    // ✅ 1. 연타 방지를 위한 잠금 변수 생성
    let isSlide2_tab1Moving = false;

    tabsSlide2_tab1.forEach((tab, idx) => {
        tab.addEventListener("click", () => {
            if (!swiperSlide2_tab1) return;

            // ✅ 2. 연타 철벽 방어: 이동 중이거나, 이미 활성화된 탭이면 클릭 즉시 무시
            if (isSlide2_tab1Moving || tab.classList.contains("active")) return;

            const N = tabsSlide2_tab1.length;
            const currTab = swiperSlide2_tab1.realIndex % N;
            if (currTab === idx) return;

            // ✅ 3. 루프 버그 원인 해결 (최단 거리 계산법 도입)
            const forwardSteps = (idx - currTab + N) % N;
            const backwardSteps = (currTab - idx + N) % N;

            let dir, steps;
            if (forwardSteps < backwardSteps) {
                // 오른쪽이 더 빠를 때
                dir = "slideNext";
                steps = forwardSteps;
            } else if (backwardSteps < forwardSteps) {
                // 왼쪽이 더 빠를 때
                dir = "slidePrev";
                steps = backwardSteps;
            } else {
                // 🎯 거리가 완전히 똑같을 때 (예: 6개 중 3칸 이동)
                // 클릭한 탭(idx)이 현재 탭(currTab)보다 왼쪽에 있으면 왼쪽으로, 아니면 오른쪽으로 이동
                dir = idx < currTab ? "slidePrev" : "slideNext";
                steps = forwardSteps;
            }

            // ✅ 4. 애니메이션 및 연타 잠금 시작
            isSlide2_tab1Moving = true;

            // 시각적으로 탭 색상을 즉시 변경하여 클릭 차단 효과 강화
            tabsSlide2_tab1.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");

            // 원래 쓰시던 부드러운 스텝 이동 함수 실행!
            stepMove(swiperSlide2_tab1, dir, steps, 300);

            // ✅ 5. 이동이 모두 끝날 때쯤 잠금 해제 (스텝 수 * 속도 + 여유시간)
            setTimeout(() => {
                isSlide2_tab1Moving = false;
            }, (steps * 300) + 100);
        });
    });


 // ----------------------------------------------------------
// SECTION 2 : 코디 액세서리 #s2
// ----------------------------------------------------------
const tabsS2 = document.querySelectorAll("#s2 .acc_item_tabs .tab");

function syncS2Tabs() {
  if (!tabsS2.length || !swiperS2) return;
  const tabIndex = swiperS2.realIndex % tabsS2.length;
  tabsS2.forEach((t, i) => t.classList.toggle("active", i === tabIndex));
}

// ✅ 전역 swiperS2에 "할당" (const로 새로 만들지 말기)
swiperS2 = new Swiper("#s2 .swiper-container", {
  init: false,
  loop: true,
  loopedSlides: 1,
  slidesPerView: 3,
  centeredSlides: true,
  spaceBetween: -120,
  speed: SLIDE_SPEED,
  observer: true,
  observeParents: true,
  updateOnImagesReady: true,
  navigation: {
    nextEl: "#s2 .swiper-button-next",
    prevEl: "#s2 .swiper-button-prev",
  },
  breakpoints: {
    0: { slidesPerView: 1, spaceBetween: 0 },
    600: { slidesPerView: 2, spaceBetween: -60 },
    1024: { slidesPerView: 3, spaceBetween: -120 },
  },
 on: {
            slideChangeTransitionEnd(swiper) {
                const tabIndex = swiper.realIndex % tabsS2.length;
                tabsS2.forEach((t, i) =>
                    t.classList.toggle("active", i === tabIndex)
                );
            },
        },
    });

    // ✅ 1. 연타 방지를 위한 잠금 변수 생성
    let isS2Moving = false;

    tabsS2.forEach((tab, idx) => {
        tab.addEventListener("click", () => {
            if (!swiperS2) return;

            // ✅ 2. 연타 철벽 방어: 이동 중이거나, 이미 활성화된 탭이면 클릭 즉시 무시
            if (isS2Moving || tab.classList.contains("active")) return;

            const N = tabsS2.length;
            const currTab = swiperS2.realIndex % N;
            if (currTab === idx) return;

            // ✅ 3. 루프 버그 원인 해결 (최단 거리 계산법 도입)
            const forwardSteps = (idx - currTab + N) % N;
            const backwardSteps = (currTab - idx + N) % N;

            let dir, steps;
            if (forwardSteps < backwardSteps) {
                // 오른쪽이 더 빠를 때
                dir = "slideNext";
                steps = forwardSteps;
            } else if (backwardSteps < forwardSteps) {
                // 왼쪽이 더 빠를 때
                dir = "slidePrev";
                steps = backwardSteps;
            } else {
                // 🎯 거리가 완전히 똑같을 때 (예: 6개 중 3칸 이동)
                // 클릭한 탭(idx)이 현재 탭(currTab)보다 왼쪽에 있으면 왼쪽으로, 아니면 오른쪽으로 이동
                dir = idx < currTab ? "slidePrev" : "slideNext";
                steps = forwardSteps;
            }

            // ✅ 4. 애니메이션 및 연타 잠금 시작
            isS2Moving = true;

            // 시각적으로 탭 색상을 즉시 변경하여 클릭 차단 효과 강화
            tabsS2.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");

            // 원래 쓰시던 부드러운 스텝 이동 함수 실행!
            stepMove(swiperS2, dir, steps, 300);

            // ✅ 5. 이동이 모두 끝날 때쯤 잠금 해제 (스텝 수 * 속도 + 여유시간)
            setTimeout(() => {
                isS2Moving = false;
            }, (steps * 300) + 100);
        });
    });

  // ----------------------------------------------------------
  // SECTION 4 : 로얄 메달 #s4
  // ----------------------------------------------------------
  const tabss4 = document.querySelectorAll("#s4 .acc_item_tabs .tab");

  swipers4 = new Swiper("#s4 .swiper-container", {
    init: false, // 숨김 상태에서 나중에 init
    loop: true,
    loopedSlides: 1,
    slidesPerView: 3,
    centeredSlides: true,
    spaceBetween: -120,
    speed: SLIDE_SPEED,
    observer: true,
    observeParents: true,
    updateOnImagesReady: true,
    navigation: {
      nextEl: "#s4 .swiper-button-next",
      prevEl: "#s4 .swiper-button-prev",
    },
    breakpoints: {
      0: { slidesPerView: 1, spaceBetween: 0 },
      600: { slidesPerView: 2, spaceBetween: -60 },
      1024: { slidesPerView: 3, spaceBetween: -120 },
    },
    on: {
      slideChange(swiper) {
        const real = swiper.realIndex;
        const tabIndex = real % tabss4.length;
        tabss4.forEach((t, i) =>
          t.classList.toggle("active", i === tabIndex)
        );
      },
    },
  });

  tabss4.forEach((tab, idx) => {
    tab.addEventListener("click", () => {
      if (!swipers4 || !swipers4.initialized) return;
      const curr = swipers4.realIndex;
      if (curr === idx) return;
      const dir = idx > curr ? "slideNext" : "slidePrev";
      const steps = Math.abs(idx - curr);
      stepMove(swipers4, dir, steps, 200);
    });
  });

  // ⭐️ 처음 탭 눌렀을 시 active된 첫번째 슬라이드 메뉴 색상 변경 
if (!swipers4.initialized) {
  swipers4.init();

  // ⭐️ 이 줄이 핵심
  const real = swipers4.realIndex;
  tabss4.forEach((t, i) =>
    t.classList.toggle("active", i === real % tabss4.length)
  );
}

swipers4.update();

  // ----------------------------------------------------------
  // 상단 메인 탭 (.tab_first_menu)
  // ----------------------------------------------------------
  const mainTabs = document.querySelectorAll(".tab_first_menu a");
  const sectionIds = ["s1","s2","s3","s4","s5"];

  mainTabs.forEach((tab, idx) => {
  tab.addEventListener("click", (e) => {
    e.preventDefault();


    // ✅ #s2 현재 위치 저장 (다른 메인탭 눌렀다 돌아와도 1칸씩 밀리지 않게)
    if (idx !== 1 && swiperS2 && swiperS2.initialized) s2KeepReal = swiperS2.realIndex % tabsS2.length;
    mainTabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");

    sectionIds.forEach((id, i) => {
      const sec = document.getElementById(id);
      if (!sec) return;
      sec.style.display = i === idx ? "block" : "none";
    });

    // ✅ 각 섹션 Swiper 업데이트/초기화
    if (idx === 0) {
      swiperS1?.update();
    } else if (idx === 1) {
      // ✅ #s2: 탭 전환으로 display:none -> block 되면 Swiper가 폭을 0으로 읽어 slidesPerView가 틀어질 수 있음
      if (!swiperS2.initialized) swiperS2.init();

      // ✅ 강제 리플로우(폭 계산 안정화)
      const s2El = document.querySelector("#s2 > .swiper .swiper-container");
      if (s2El) void s2El.offsetWidth;

      // ✅ 2프레임 뒤에 업데이트/복원 (display 적용 → 레이아웃 확정 → Swiper 계산)
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          swiperS2.update(); // breakpoints 포함 재계산
          swiperS2.slideToLoop(s2KeepReal, 0, false); // 저장해둔 realIndex로 복원
          swiperS2.updateSlidesClasses(); // ✅ prev/next 클래스 재부여 (네 CSS hidden 방어)

          // 탭 색상도 초기 1회 동기화
          tabsS2.forEach((t, i) => t.classList.toggle("active", i === (swiperS2.realIndex % tabsS2.length)));
        });
      });
} 

else if (idx === 2) {
      if (!swipers3.initialized) swipers3.init();

      requestAnimationFrame(() => {
        swipers3.update();
        swipers3.updateSlidesClasses();

        const real = swipers3.realIndex;
        const tabIndex = real % tabss3.length;
        tabss3.forEach((t, i) => t.classList.toggle("active", i === tabIndex));
      });
    }
  });
});


  // ----------------------------------------------------------
  // 비활성 슬라이드의 링크 클릭 방지
  // ----------------------------------------------------------
  document
    .querySelectorAll("#s1 .swiper-slide a, #s2 .swiper-slide a, #s3 .swiper-slide a")
    .forEach((a) => {
      a.addEventListener("click", function (e) {
        const slideEl = this.closest(".swiper-slide");
        if (!slideEl || !slideEl.classList.contains("swiper-slide-active")) {
          e.preventDefault();
        }
      });
    });
});


// 탑버튼 누를 시 상단으로 이동 
$(function(){
    var $btn     = $('.top-button');
    var pkgBottom = $('.pkg_visual').offset().top + $('.pkg_visual').outerHeight();

    // 1) 스크롤 시 .pkg_visual 구역 넘어가면 보이기, 안 넘어가면 숨기기
    $(window).on('scroll', function(){
      if ($(this).scrollTop() > pkgBottom) {
        $btn.addClass('visible');   
    } else {
        $btn.removeClass('visible');
    }
});

    // 2) 클릭 시 #header 로 느리게 스크롤
    $btn.on('click', function(){
      $('html, body').animate({
        scrollTop: $('.pkg_visual').offset().top
      }, 1000); // 1초 동안
  });
});
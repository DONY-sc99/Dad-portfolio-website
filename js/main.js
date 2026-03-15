/* =============================================
   main.js — 페이지 인터랙션 담당
   역할: 네비게이션 스크롤 감지, 스무스 스크롤,
         모바일 햄버거 메뉴 토글
   ============================================= */

/* Hero 섹션 높이를 기준으로 navbar 색상을 전환한다.
   (이름: HERO_THRESHOLD — Hero 영역을 벗어났는지 판단하는 기준점) */
const HERO_THRESHOLD = 80;

/* ── 기능 1: 네비게이션 바 스크롤 감지 ──────────────
   Hero 위 → navbar 투명 + 텍스트 흰색 (사진 배경 위 가독성)
   Hero 아래 → 흰 배경 + 네이비 텍스트로 전환 (라이트 테마).
   만약 이 함수가 없다면 Hero를 벗어난 뒤에도 텍스트가 흰색으로
   남아 밝은 섹션 위에서 보이지 않게 된다. */
function handleNavbarScroll() {
  const navbar = document.getElementById('navbar');

  /* 텍스트 색상 전환 대상: 데스크탑 메뉴 링크 + 햄버거 선 */
  const navLinks = navbar.querySelectorAll('.nav-link');
  const hamburgerLines = navbar.querySelectorAll('.hamburger-line');

  if (window.scrollY > HERO_THRESHOLD) {
    /* Hero 아래로 내려옴 → 흰 배경 + 네이비 텍스트 */
    navbar.classList.add('bg-white', 'shadow-sm');
    navbar.classList.remove('bg-transparent');
    navbar.style.backgroundColor = '';

    /* 메뉴 링크 색상을 딥 네이비(#1C2B3A)로 전환 */
    navLinks.forEach(function(link) {
      link.classList.remove('text-white');
      link.classList.add('text-brand-navy');
    });

    /* 햄버거 버튼 선도 네이비로 전환 */
    hamburgerLines.forEach(function(line) {
      line.classList.remove('bg-white');
      line.classList.add('bg-brand-navy');
    });

  } else {
    /* Hero 영역 내 → 투명 배경 + 흰색 텍스트 (사진 위 가독성) */
    navbar.classList.remove('bg-white', 'shadow-sm');
    navbar.classList.add('bg-transparent');
    navbar.style.backgroundColor = '';

    /* 메뉴 링크 색상을 흰색으로 복원 */
    navLinks.forEach(function(link) {
      link.classList.remove('text-brand-navy');
      link.classList.add('text-white');
    });

    /* 햄버거 버튼 선도 흰색으로 복원 */
    hamburgerLines.forEach(function(line) {
      line.classList.remove('bg-brand-navy');
      line.classList.add('bg-white');
    });
  }
}

/* ── 기능 2: 스무스 스크롤 ───────────────────────────
   `href="#섹션ID"` 형태의 앵커 클릭 시 navbar 높이만큼
   오프셋을 보정하여 부드럽게 이동한다.
   만약 이 함수가 없다면 브라우저 기본 앵커 점프가 실행돼
   콘텐츠 상단이 고정 navbar 뒤에 숨어버린다. */
function initSmoothScroll() {
  /* querySelectorAll: href 속성이 "#"으로 시작하는 모든 <a> 태그 선택 */
  const anchorLinks = document.querySelectorAll('a[href^="#"]');

  /* forEach: 선택된 모든 링크에 이벤트 리스너를 달아준다 */
  anchorLinks.forEach(function(link) {
    link.addEventListener('click', function(event) {
      /* preventDefault: 브라우저 기본 "즉시 이동" 동작을 막는다 */
      event.preventDefault();

      const targetId = link.getAttribute('href'); /* 예: "#about" */
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        /* navbar의 실제 높이를 동적으로 가져와 오프셋으로 사용 */
        const navbarHeight = document.getElementById('navbar').offsetHeight;
        const targetPosition = targetElement.offsetTop - navbarHeight;

        /* scrollTo: behavior: 'smooth' 옵션으로 애니메이션 스크롤 실행 */
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }

      /* 모바일 메뉴가 열려있으면 닫기 */
      closeMobileMenu();
    });
  });
}

/* ── 기능 3: 모바일 햄버거 메뉴 토글 ────────────────
   화면 너비 < 768px(md 브레이크포인트)일 때 표시되는
   햄버거 버튼 클릭 시 드롭다운 메뉴를 열고 닫는다. */
function initMobileMenu() {
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  menuToggle.addEventListener('click', function() {
    /* toggle('hidden'): 클래스가 있으면 제거, 없으면 추가 */
    mobileMenu.classList.toggle('hidden');
  });
}

/* 외부에서도 메뉴를 닫을 수 있도록 별도 함수로 분리
   (스무스 스크롤 함수에서 앵커 클릭 후 메뉴 닫을 때 사용) */
function closeMobileMenu() {
  const mobileMenu = document.getElementById('mobile-menu');
  mobileMenu.classList.add('hidden');
}

/* ── 초기화: DOM이 완전히 로드된 후 모든 기능 실행 ────
   'DOMContentLoaded': HTML 파싱이 끝나는 시점에 발생하는 이벤트.
   만약 이 이벤트 없이 바로 실행하면 getElementById가
   아직 존재하지 않는 요소를 찾아 null을 반환해 오류가 생긴다. */
document.addEventListener('DOMContentLoaded', function() {
  initSmoothScroll();
  initMobileMenu();

  /* scroll 이벤트: 사용자가 스크롤할 때마다 handleNavbarScroll 호출 */
  window.addEventListener('scroll', handleNavbarScroll);

  /* 페이지 첫 로드 시 초기 상태 즉시 적용 */
  handleNavbarScroll();
});

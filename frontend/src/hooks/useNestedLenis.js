import { useEffect } from "react";
import Lenis from "lenis";

// App.jsx가 띄우는 Lenis는 홈 전체를 가로로 스냅시키는 용도(orientation:
// "horizontal")라, #home-products처럼 자기 안에서 세로로 길게 스크롤되는
// hsnap 패널은 아예 그 인스턴스를 안 타게 막아뒀다(section의 data-lenis-prevent +
// onWheel stopPropagation — 안 막으면 휠을 돌릴 때마다 옆 패널로 스냅해버린다).
// 그 결과 이 패널만 네이티브 스크롤이라 나머지 사이트의 관성 스크롤과 느낌이
// 달랐다 — 이 훅은 그 패널 하나에만 스코프된 두 번째 Lenis 인스턴스를 붙여
// 같은 부드러운 관성을 준다. wrapper=content=같은 엘리먼트로 두면 Lenis가
// DOM을 새로 감싸지 않고 그 엘리먼트의 실제 scrollTop을 그대로 부드럽게
// 몰아준다(가상 스크롤/transform 방식이 아니라 네이티브 스크롤을 보간).
// 세로 스크롤 페이지(홈 상품 패널·상세·결제·고객센터)가 모두 이 훅을 쓰므로 관성 느낌이 한 곳에서 정해진다.
//
// duration(고정 시간 이징) 대신 lerp를 쓴다 — duration 방식은 휠 틱이 들어올 때마다 이징
// 애니메이션을 처음부터 다시 시작해서(ease-out이라 시작 속도가 가장 빠름) 휠을 연달아
// 굴리면 속도가 매번 툭툭 튀었다. lerp는 매 프레임 "남은 거리의 일정 비율"만큼 목표를
// 따라가서(Lenis 내부적으로 프레임레이트 독립 감쇠), 목표가 계속 바뀌어도 속도가 연속적이다.
// 예전 0.07은 너무 묵직해서 휠 입력보다 화면이 한참 늦게 따라와 끊기는 느낌이 났다 —
// 0.14로 반응을 빠르게 하고 wheelMultiplier로 틱당 이동량도 키웠다. 작을수록 느긋/묵직, 클수록 즉각적.
export function useNestedLenis(ref, { enabled = true } = {}) {
  useEffect(() => {
    if (!enabled) return;
    const el = ref.current;
    if (!el) return;

    const lenis = new Lenis({ wrapper: el, content: el, lerp: 0.14, wheelMultiplier: 1.4, smoothWheel: true, autoRaf: true });

    // wrapper와 content가 같은 고정 높이 패널이라 콘텐츠만 늘어나면 ResizeObserver가
    // 감지하지 못한다. 상품·리뷰 렌더링 뒤에도 Lenis의 최대 스크롤 범위를 갱신한다.
    let resizeFrame = null;
    const refreshLimit = () => {
      if (resizeFrame !== null) return;
      resizeFrame = requestAnimationFrame(() => {
        resizeFrame = null;
        lenis.resize();
      });
    };
    const contentObserver = new MutationObserver(refreshLimit);
    contentObserver.observe(el, { childList: true, subtree: true });

    // 휠 관성이 아직 진행 중일 때 네이티브 스크롤바를 잡아
    // 끌면 버벅였다 — Lenis는 자기가 만든 보간 애니메이션이 도는 동안
    // (isScrolling === "smooth") 네이티브 scroll 이벤트를 무시하고 매 프레임
    // scrollTop을 자기 목표값으로 계속 되돌려 써서, 드래그로 옮긴 위치가
    // 스냅되듯 튕겨 돌아왔다. 스크롤바 여백(el.clientWidth 바깥) 클릭을 감지해
    // 그 즉시 진행 중이던 보간을 취소하면, 이후 드래그는 순수 네이티브
    // 스크롤이라 부드럽게 먹는다.
    const onPointerDown = (e) => {
      if (e.target === el && e.offsetX >= el.clientWidth) {
        lenis.scrollTo(lenis.actualScroll, { immediate: true });
      }
    };
    el.addEventListener("pointerdown", onPointerDown);

    return () => {
      contentObserver.disconnect();
      if (resizeFrame !== null) cancelAnimationFrame(resizeFrame);
      el.removeEventListener("pointerdown", onPointerDown);
      lenis.destroy();
    };
  }, [ref, enabled]);
}

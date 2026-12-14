import { useGSAP } from '@gsap/react';
import { useWindowStore } from '@store/window';
import { useRef, useState, type ComponentType } from 'react';
import type { WindowKey } from 'src/types/types';
import gsap from 'gsap';
import { Draggable } from 'gsap/all';

// 창을 끌어도 헤더는 화면 안에 남도록 되돌린다
const keepHeaderReachable = (el: HTMLElement) => {
  const NAVBAR_HEIGHT = 32;
  const MIN_VISIBLE = 100;
  const { left, right, top } = el.getBoundingClientRect();

  const dx = Math.max(MIN_VISIBLE - right, 0) + Math.min(window.innerWidth - MIN_VISIBLE - left, 0);
  const dy = Math.max(NAVBAR_HEIGHT - top, 0) + Math.min(window.innerHeight - MIN_VISIBLE - top, 0);

  if (dx || dy) gsap.to(el, { x: `+=${dx}`, y: `+=${dy}`, duration: 0.2 });
};

interface Position {
  initialPosition?: { left: number; top: number };
}

const WindowWrapper = <P extends object>(
  Component: ComponentType<P>,
  windowKey: WindowKey,
  position?: Position
) => {
  const Wrapped = (props: P) => {
    const { focusWindow, windows } = useWindowStore();
    const { isOpen, zIndex } = windows[windowKey];
    const ref = useRef<HTMLElement>(null);
    const isMounted = useRef(false);

    // 처음 열기 전에는 내용을 그리지 않는다 (iframe, PDF 지연 로딩)
    const [hasOpened, setHasOpened] = useState(isOpen);
    if (isOpen && !hasOpened) setHasOpened(true);

    useGSAP(() => {
      const el = ref.current;
      if (!el) return;

      if (!isMounted.current) {
        isMounted.current = true;
        if (!isOpen) {
          el.style.display = 'none';
          return;
        }
      }

      if (isOpen) {
        el.style.display = 'block';

        if (!el.dataset.positioned) {
          gsap.set(el, { x: 100 });
          el.dataset.positioned = 'true';
        }

        // y는 드래그 위치이므로 애니메이션에는 yPercent를 쓴다
        gsap.fromTo(
          el,
          { scale: 0.8, opacity: 0, yPercent: 5 },
          {
            scale: 1,
            opacity: 1,
            yPercent: 0,
            duration: 0.4,
            ease: 'power3.out',
            overwrite: true,
          }
        );
      } else {
        gsap.to(el, {
          scale: 0.8,
          opacity: 0,
          yPercent: 4,
          overwrite: true,
          duration: 0.15,
          ease: 'power3.in',
          onComplete: () => {
            el.style.display = 'none';
          },
        });
      }
    }, [isOpen]);

    useGSAP(() => {
      const el = ref.current;
      const header = el?.querySelector('#window-header');
      if (!el || !header) return;

      const [draggable] = Draggable.create(el, {
        trigger: header,
        dragClickables: false,
        zIndexBoost: false, // z-index는 store에서 관리
        onDragEnd: () => keepHeaderReachable(el),
      });

      // Draggable 생성 후 초기 위치 지정
      if (position?.initialPosition) {
        gsap.set(el, position.initialPosition);
      }

      return () => draggable.kill();
    }, [hasOpened]);

    return (
      <section
        id={windowKey}
        ref={ref}
        style={{ zIndex }}
        className="absolute"
        onPointerDown={() => focusWindow(windowKey)}
      >
        {hasOpened && <Component {...props} />}
      </section>
    );
  };

  Wrapped.displayName = `WindowWrapper(${Component.displayName || Component.name || 'Component'})`;

  return Wrapped;
};

export default WindowWrapper;

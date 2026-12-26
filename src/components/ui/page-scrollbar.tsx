"use client";

import { useEffect, useRef } from "react";

const SHORTEST = 36;
/** 스크롤을 멈추고 막대가 사라지기까지 */
const LINGER = 800;

/** 막대의 길이와, 칸의 맨 위에서 떨어진 거리. 화면 끝에서 더 당겨도 칸을 벗어나지 않는다 */
export function placeThumb(track: number, { scrollY, viewHeight, pageHeight }: { scrollY: number; viewHeight: number; pageHeight: number }) {
  const range = pageHeight - viewHeight;
  if (range <= 0 || track <= 0) return null;
  const height = Math.min(track, Math.max(SHORTEST, (track * viewHeight) / pageHeight));
  return { height, top: (track - height) * Math.min(1, Math.max(0, scrollY / range)) };
}

/** 휴대폰의 스크롤 바. 기본 막대는 제목 줄과 아래 메뉴까지 덮으며 지나가서, 그 사이에만 따로 그린다. 기본 막대는 globals.css 가 감춘다 */
export function PageScrollbar() {
  const track = useRef<HTMLDivElement>(null);
  const thumb = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const draw = () => {
      if (!track.current || !thumb.current) return;
      const bar = [...document.querySelectorAll<HTMLElement>("[data-top-bar]")].find(({ offsetHeight }) => offsetHeight > 0);
      track.current.style.top = `${bar?.offsetHeight ?? 0}px`;
      const { clientHeight, scrollHeight } = document.documentElement;
      const place = placeThumb(track.current.clientHeight, { scrollY, viewHeight: clientHeight, pageHeight: scrollHeight });
      if (!place) return;
      thumb.current.style.height = `${place.height}px`;
      thumb.current.style.transform = `translateY(${place.top}px)`;
      track.current.dataset.shown = "";
      clearTimeout(timer);
      timer = setTimeout(() => delete track.current?.dataset.shown, LINGER);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div
      ref={track}
      aria-hidden="true"
      data-page-scrollbar=""
      className="pointer-events-none fixed right-[3px] bottom-nav z-10 my-[3px] hidden w-1 opacity-0 transition-opacity duration-300 data-shown:opacity-100 data-shown:duration-100 pointer-coarse:max-lg:block"
    >
      <div ref={thumb} className="rounded-full bg-text-dim/60" />
    </div>
  );
}

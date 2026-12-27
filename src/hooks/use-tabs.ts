"use client";

import { useSyncExternalStore } from "react";
import { pathKey } from "@/lib/posts/find";
import { originalPath } from "@/lib/posts/translation";
import { isSameTab, withTab, type Tab } from "@/lib/tabs";

const KEY = "tabs";
const NONE: Tab[] = [];
let tabs: Tab[] | undefined;
const listeners = new Set<() => void>();

/** 새로 고쳐도 남고, 브라우저의 탭을 닫으면 지워진다 */
function read() {
  if (tabs) return tabs;
  try {
    const saved: unknown = JSON.parse(sessionStorage.getItem(KEY) ?? "[]");
    tabs = Array.isArray(saved) ? saved.filter((tab): tab is Tab => typeof tab?.path === "string") : NONE;
  } catch {
    tabs = NONE;
  }
  return tabs;
}

function write(next: Tab[]) {
  tabs = next;
  try {
    sessionStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // 저장하지 못해도 이 화면에서는 쓸 수 있다
  }
  listeners.forEach((notify) => notify());
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  return () => void listeners.delete(notify);
}

export const useTabs = () => useSyncExternalStore(subscribe, read, () => NONE);
export const openTab = (tab: Tab) => write(withTab(read(), tab));
export const closeTab = (path: string) => write(read().filter((tab) => !isSameTab(tab.path, path)));

/** 탭마다 보던 자리 */
const positions = new Map<string, number>();
const keyOf = (path: string) => pathKey(originalPath(path));
let returning = false;

export const rememberPosition = (path: string) => positions.set(keyOf(path), window.scrollY);
/** 탭을 눌러 돌아간다. 링크로 새로 열 때는 처음부터 보인다 */
export const returnToTab = () => {
  returning = true;
};

export function restorePosition(path: string) {
  if (!returning) return;
  returning = false;
  window.scrollTo(0, positions.get(keyOf(path)) ?? 0);
}

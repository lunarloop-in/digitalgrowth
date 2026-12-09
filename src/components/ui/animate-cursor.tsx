"use client";

import * as React from "react";
import {
  Cursor,
  CursorContainer,
  CursorFollow,
  CursorProvider,
  type CursorFollowAlign,
  type CursorFollowSide,
} from "@animate-ui/react/primitives/cursor";

export interface AnimateCursorProps {
  global?: boolean;
  enableCursor?: boolean;
  enableCursorFollow?: boolean;
  followLabel?: string;
  side?: CursorFollowSide;
  sideOffset?: number;
  align?: CursorFollowAlign;
  alignOffset?: number;
}

const DESKTOP_POINTER_QUERY = "(any-hover: hover) and (any-pointer: fine)";

function subscribeDesktopPointer(callback: () => void): () => void {
  const mediaQuery = window.matchMedia(DESKTOP_POINTER_QUERY);
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getDesktopPointerSnapshot(): boolean {
  return window.matchMedia(DESKTOP_POINTER_QUERY).matches;
}

function getServerPointerSnapshot(): boolean {
  return false;
}

/**
 * Global spring-physics cursor using @animate-ui/react primitives, disabled on touch devices.
 */
export function AnimateCursor({
  global = true,
  enableCursor = true,
  enableCursorFollow = true,
  followLabel = "digitalgrowth",
  side = "bottom",
  sideOffset = 14,
  align = "end",
  alignOffset = 6,
}: AnimateCursorProps) {
  const hasDesktopPointer = React.useSyncExternalStore(
    subscribeDesktopPointer,
    getDesktopPointerSnapshot,
    getServerPointerSnapshot
  );

  if (!hasDesktopPointer) {
    return null;
  }

  return (
    <CursorProvider global={global}>
      <CursorContainer>
        {enableCursor ? (
          <Cursor>
            <svg
              className="size-6 text-foreground drop-shadow-[0_1px_1.5px_rgba(255,255,255,0.85)]"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 40 40"
              aria-hidden="true"
            >
              <path
                fill="currentColor"
                stroke="#ffffff"
                strokeWidth="2"
                strokeLinejoin="round"
                d="M1.8 4.4 7 36.2c.3 1.8 2.6 2.3 3.6.8l3.9-5.7c1.7-2.5 4.5-4.1 7.5-4.3l6.9-.5c1.8-.1 2.5-2.4 1.1-3.5L5 2.5c-1.4-1.1-3.5 0-3.3 1.9Z"
              />
            </svg>
          </Cursor>
        ) : null}
        {enableCursorFollow ? (
          <CursorFollow side={side} sideOffset={sideOffset} align={align} alignOffset={alignOffset}>
            <div className="rounded-full border border-white/20 bg-foreground px-2.5 py-0.5 font-display text-[11px] font-semibold tracking-tight text-background shadow-sm">
              {followLabel}
            </div>
          </CursorFollow>
        ) : null}
      </CursorContainer>
    </CursorProvider>
  );
}

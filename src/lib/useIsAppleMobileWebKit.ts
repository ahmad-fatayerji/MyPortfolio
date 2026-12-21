"use client";

import * as React from "react";

function detectAppleMobileWebKit() {
  if (typeof navigator === "undefined") {
    return false;
  }

  const { userAgent, platform, maxTouchPoints } = navigator;
  const isIOSDevice = /iP(hone|ad|od)/i.test(userAgent);
  const isIPadOS = platform === "MacIntel" && maxTouchPoints > 1;
  const isAppleMobile = isIOSDevice || isIPadOS;
  const isWebKit = /WebKit/i.test(userAgent);

  return isAppleMobile && isWebKit;
}

export { detectAppleMobileWebKit };

const subscribe = () => () => {};

export function useIsAppleMobileWebKit() {
  return React.useSyncExternalStore(subscribe, detectAppleMobileWebKit, () => false);
}

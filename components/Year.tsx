"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Current year; read only in the browser so the prerendered shell stays static. */
export default function Year() {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => null,
  );
  return <>{year}</>;
}

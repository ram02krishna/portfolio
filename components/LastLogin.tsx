"use client";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

export default function LastLogin() {
  const dateStr = useSyncExternalStore(
    subscribe,
    () => new Date().toDateString(),
    () => "today"
  );

  return <p className="cmt">Last login: {dateStr} on ttys001</p>;
}

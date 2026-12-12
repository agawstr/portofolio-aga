"use client";
import { useEffect, useState } from "react";

const fmt = () =>
  new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());

export default function LocalClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    setTime(fmt());
    const id = setInterval(() => setTime(fmt()), 30_000);
    return () => clearInterval(id);
  }, []);
  if (!time) return null;
  return <span aria-label="Local time in Malang"> · Malang, {time} WIB</span>;
}

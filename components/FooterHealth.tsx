"use client";
import { useEffect, useState } from "react";

type HealthState =
  | { state: "checking" }
  | { state: "ok"; uptime: number; timestamp: string }
  | { state: "error" };

function formatUptime(seconds: number): string {
  if (seconds < 60) return `${seconds}s`;
  const mins = Math.floor(seconds / 60);
  if (mins < 60) return `${mins}m ${seconds % 60}s`;
  const hrs = Math.floor(mins / 60);
  return `${hrs}h ${mins % 60}m`;
}

export default function FooterHealth() {
  const [health, setHealth] = useState<HealthState>({ state: "checking" });

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/health", { cache: "no-store", signal: controller.signal })
      .then(async (res) => {
        if (!res.ok) throw new Error("Health check failed");
        const data = (await res.json()) as {
          status?: string;
          uptime?: number;
          timestamp?: string;
        };
        if (data.status === "ok" && typeof data.uptime === "number") {
          setHealth({
            state: "ok",
            uptime: data.uptime,
            timestamp: data.timestamp ?? "",
          });
        } else {
          setHealth({ state: "error" });
        }
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setHealth({ state: "error" });
      });

    return () => controller.abort();
  }, []);

  return (
    <a
      href="/api/health"
      target="_blank"
      rel="noopener noreferrer"
      title={
        health.state === "ok" && health.timestamp
          ? `Checked at ${health.timestamp}`
          : "View /api/health JSON response"
      }
      className="inline-flex items-center gap-2 rounded border border-line bg-bg px-2.5 py-1 text-[11px] transition-colors hover:border-emerald/50"
    >
      <span
        className={`h-1.5 w-1.5 shrink-0 rounded-full ${
          health.state === "ok"
            ? "bg-emerald animate-pulse"
            : health.state === "checking"
              ? "bg-cyan animate-pulse"
              : "bg-rose-400"
        }`}
      />
      <span className="text-muted">/api/health:</span>
      {health.state === "checking" && <span className="text-cyan">checking...</span>}
      {health.state === "ok" && (
        <span className="text-emerald">200 OK · up {formatUptime(health.uptime)}</span>
      )}
      {health.state === "error" && <span className="text-rose-400">unavailable</span>}
    </a>
  );
}

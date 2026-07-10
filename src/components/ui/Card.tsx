import type { ReactNode } from "react";

export default function Card({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-xl p-4 bg-zinc-800">
      {children}
    </div>
  );
}

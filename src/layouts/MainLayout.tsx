import type { ReactNode } from "react";
import BottomNavigation from "../components/navigation/BottomNavigation";

export default function MainLayout({children}:{children:ReactNode}){
  return(
    <div className="min-h-screen bg-zinc-950 text-white">
      {children}
      <BottomNavigation/>
    </div>
  );
}

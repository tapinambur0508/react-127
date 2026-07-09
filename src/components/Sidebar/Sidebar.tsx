import { useEffect } from "react";
import { createPortal } from "react-dom";

import css from "./Sidebar.module.css";

interface SidebarProps {
  children: React.ReactNode,
  onClose: () => void;
}

function Sidebar({ children, onClose }: SidebarProps) {
  useEffect(() => {
    const handleKeydown = (event: KeyboardEvent) => {
      if (event.code === "Escape") {
        console.log("Escape");
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeydown);

    return () => {
      window.removeEventListener("keydown", handleKeydown);
    }
  }, [onClose]);

  const element = document.getElementById("sidebar-root");

  if (element === null) {
    return null;
  }

  return createPortal(
    <div className={css.wrapper}>
      <div className={css.sidebar}>
        <button onClick={onClose}>Close</button>
        {children}
      </div>
    </div>,
    element,
  )
}

export default Sidebar;
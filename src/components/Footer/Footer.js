import React, { useEffect, useState } from "react";
import "./Footer.css";

/*
 Footer behavior:
 - Hidden by default, shows when user scrolls down, hides when scrolling up.
 - This satisfies "please make footer that shows when scrolling down".
*/

export default function Footer() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let lastScroll = window.pageYOffset || document.documentElement.scrollTop;
    function onScroll() {
      const current = window.pageYOffset || document.documentElement.scrollTop;
      if (current > lastScroll + 10) {
        setShow(true);
      } else if (current < lastScroll - 10) {
        setShow(false);
      }
      lastScroll = current;
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <footer className={`hc-footer ${show ? "visible" : ""}`}>
      <p>© 2025 Wings Cafe — Faculty of ICT Assignment</p>
    </footer>
  );
}

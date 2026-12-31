(() => {
  const BUTTON_ID = "chesslet-review-btn";
  const GAME_URL_REGEX = /(?:\/analysis)?\/game\/(?:live\/|daily\/)?(\d+)/;

  let lastUrl = location.href;
  let buttonEl = null;

  function extractGameId(url) {
    try {
      const { pathname } = new URL(url);
      const match = pathname.match(GAME_URL_REGEX);
      return match ? match[1] : null;
    } catch {
      return null;
    }
  }

  function createButton() {
    const link = document.createElement("a");
    link.id = BUTTON_ID;
    link.textContent = "Review";
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    Object.assign(link.style, {
      position: "fixed",
      top: "16px",
      right: "16px",
      zIndex: "2147483647",
      display: "none",
      padding: "15px 25px",
      backgroundColor: "#769656",
      color: "#ffffff",
      fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      fontSize: "30px",
      fontWeight: "600",
      lineHeight: "1",
      textDecoration: "none",
      borderRadius: "12px",
      boxShadow: "0 2px 8px rgba(0, 0, 0, 0.25)",
      cursor: "pointer",
      transition: "background-color 0.15s ease, transform 0.15s ease",
      userSelect: "none"
    });

    link.addEventListener("mouseenter", () => {
      link.style.backgroundColor = "#82a660";
      link.style.transform = "translateY(-1px)";
    });

    link.addEventListener("mouseleave", () => {
      link.style.backgroundColor = "#769656";
      link.style.transform = "translateY(0)";
    });

    document.body.appendChild(link);
    return link;
  }

  function updateButton() {
    if (!document.body) return;

    if (!buttonEl || !document.body.contains(buttonEl)) {
      buttonEl = document.getElementById(BUTTON_ID) || createButton();
    }

    const gameId = extractGameId(location.href);

    if (gameId) {
      buttonEl.href = `https://www.chesslet.org/game/${gameId}`;
      buttonEl.title = `Review game #${gameId} on chesslet.org`;
      buttonEl.style.display = "inline-block";
    } else {
      buttonEl.style.display = "none";
      buttonEl.removeAttribute("href");
      buttonEl.removeAttribute("title");
    }
  }

  function checkUrlChange() {
    if (location.href !== lastUrl) {
      lastUrl = location.href;
      updateButton();
    }
  }

  // Initial render
  updateButton();

  // SPA navigation listeners
  window.addEventListener("popstate", checkUrlChange);
  window.addEventListener("hashchange", checkUrlChange);

  const observer = new MutationObserver(() => {
    checkUrlChange();
  });

  if (document.documentElement) {
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true
    });
  }

  // Lightweight fallback for pushState/replaceState changes
  setInterval(checkUrlChange, 1000);
})();

export default function AppStyles() {
  return (
    <style>{`
      :root {
        --bv-forest: #103c30;
        --bv-forest-deep: #0b2d24;
        --bv-forest-light: #195743;
        --bv-green: #16845b;
        --bv-mint: #dff3e8;
        --bv-gold: #c9ad70;
        --bv-ink: #20352d;
        --bv-muted: #718078;
        --bv-border: #e5ede8;
        --bv-surface: #ffffff;
        --bv-background: #f5f9f7;
      }

      /* APPLICATION SHELL */

      .bv-app-shell {
        display: flex;
        min-height: 100vh;
        min-height: 100dvh;
        background: var(--bv-background);
        color: var(--bv-ink);
        font-family: "DM Sans", sans-serif;
      }

      /* GLOBAL SIDEBAR */

      .bv-sidebar {
        width: 280px;
        min-width: 280px;
        height: 100vh;
        height: 100dvh;
        position: sticky;
        top: 0;
        display: flex;
        flex-direction: column;
        padding: 22px 16px 17px;
        overflow-y: auto;
        overflow-x: hidden;
        background:
          radial-gradient(
            circle at 0% 0%,
            rgba(46, 135, 99, .22),
            transparent 38%
          ),
          linear-gradient(
            165deg,
            var(--bv-forest),
            var(--bv-forest-deep)
          );
        color: #ffffff;
        z-index: 100;
        box-shadow: 8px 0 30px rgba(12, 49, 36, .08);
        scrollbar-width: thin;
        scrollbar-color: rgba(255,255,255,.2) transparent;
      }

      /* SIDEBAR BRAND */

      .bv-sidebar-header {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 5px 5px 23px;
        border-bottom: 1px solid rgba(255,255,255,.12);
      }

      .bv-brand {
        min-width: 0;
        display: flex;
        align-items: center;
        gap: 12px;
        color: white;
        text-decoration: none;
      }

      .bv-brand-icon {
        width: 46px;
        height: 46px;
        display: grid;
        place-items: center;
        flex-shrink: 0;
        border: 1px solid rgba(255,255,255,.18);
        border-radius: 15px;
        background: linear-gradient(
          145deg,
          #26845f,
          #15523d
        );
        color: #ffffff;
        box-shadow: 0 7px 18px rgba(0,0,0,.16);
        transition: transform .25s ease;
      }

      .bv-brand:hover .bv-brand-icon {
        transform: rotate(-7deg) scale(1.05);
      }

      .bv-brand strong {
        display: block;
        color: #ffffff;
        font-family: "Outfit", sans-serif;
        font-size: 19px;
        font-weight: 800;
        letter-spacing: 1.8px;
        line-height: 1.2;
      }

      .bv-brand span {
        display: block;
        margin-top: 5px;
        color: #b9d5c7;
        font-size: 9px;
        letter-spacing: .25px;
      }

      .bv-sidebar-close {
        display: none;
        margin-left: auto;
        padding: 8px;
        border: 1px solid rgba(255,255,255,.15);
        border-radius: 9px;
        background: rgba(255,255,255,.08);
        color: white;
      }

      /* SIDEBAR NAVIGATION */

      .bv-sidebar-nav {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 5px;
        padding-top: 23px;
      }

      .bv-sidebar-section-title {
        margin: 0 10px 12px;
        color: #a7c9b8;
        font-size: 9px;
        font-weight: 800;
        letter-spacing: 1.6px;
      }

      .bv-sidebar-link {
        position: relative;
        min-height: 45px;
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 10px 12px;
        border: 1px solid transparent;
        border-radius: 11px;
        color: #c9ded3;
        text-decoration: none;
        font-size: 12px;
        font-weight: 500;
        transition:
          background .22s ease,
          color .22s ease,
          border-color .22s ease,
          transform .22s ease;
      }

      .bv-sidebar-link svg:first-child {
        flex-shrink: 0;
        color: #a8cdb9;
        transition: color .2s ease;
      }

      .bv-sidebar-link span {
        flex: 1;
        min-width: 0;
      }

      .bv-sidebar-link:hover {
        color: #ffffff;
        background: rgba(255,255,255,.09);
        border-color: rgba(255,255,255,.08);
        transform: translateX(3px);
      }

      .bv-sidebar-link:hover svg:first-child {
        color: #ffffff;
      }

      .bv-sidebar-link.active {
        color: #ffffff;
        font-weight: 700;
        background: linear-gradient(
          100deg,
          rgba(45, 139, 99, .95),
          rgba(31, 105, 75, .88)
        );
        border-color: rgba(191, 230, 207, .18);
        box-shadow: 0 5px 15px rgba(0,0,0,.13);
      }

      .bv-sidebar-link.active::before {
        content: "";
        position: absolute;
        left: -1px;
        top: 10px;
        bottom: 10px;
        width: 3px;
        border-radius: 5px;
        background: var(--bv-gold);
      }

      .bv-sidebar-link.active svg:first-child {
        color: #ffffff;
      }

      .bv-sidebar-chevron {
        flex-shrink: 0;
        opacity: .45;
        transition: transform .2s ease;
      }

      .bv-sidebar-link:hover .bv-sidebar-chevron,
      .bv-sidebar-link.active .bv-sidebar-chevron {
        opacity: 1;
        transform: translateX(3px);
      }

      /* SIDEBAR FOOTER */

      .bv-sidebar-footer {
        display: flex;
        flex-direction: column;
        gap: 5px;
        margin-top: 20px;
        padding: 17px 9px 5px;
        border-top: 1px solid rgba(255,255,255,.12);
      }

      .bv-sidebar-footer > span {
        color: var(--bv-gold);
        font-size: 10px;
        font-weight: 800;
        letter-spacing: 1.5px;
      }

      .bv-sidebar-footer small {
        color: #a8c5b7;
        font-size: 9px;
      }

      /* MAIN AREA */

      .bv-main-area {
        flex: 1;
        min-width: 0;
        min-height: 100vh;
        display: flex;
        flex-direction: column;
      }

      /* GLOBAL TOPBAR */

      .bv-topbar {
        position: sticky;
        top: 0;
        z-index: 80;
        min-height: 78px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 18px;
        padding: 12px 28px;
        background: rgba(255,255,255,.94);
        border-bottom: 1px solid var(--bv-border);
        box-shadow: 0 3px 14px rgba(24, 63, 44, .025);
        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);
      }

      .bv-topbar-left {
        min-width: 0;
        display: flex;
        align-items: center;
        gap: 15px;
      }

      .bv-topbar-heading {
        min-width: 0;
      }

      .bv-topbar-heading > span {
        display: block;
        margin-bottom: 3px;
        color: #8b9a91;
        font-size: 9px;
        font-weight: 800;
        letter-spacing: 1.5px;
      }

      .bv-topbar-heading h1 {
        margin: 0;
        color: var(--bv-forest);
        font-family: "Outfit", sans-serif;
        font-size: 21px;
        font-weight: 700;
        line-height: 1.25;
      }

      .bv-topbar-actions {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 12px;
        flex-shrink: 0;
      }

      .bv-menu-button {
        width: 42px;
        height: 42px;
        display: none;
        align-items: center;
        justify-content: center;
        border: 1px solid var(--bv-border);
        border-radius: 12px;
        background: #ffffff;
        color: var(--bv-forest);
        transition: .2s ease;
      }

      .bv-menu-button:hover {
        color: var(--bv-green);
        background: #eff8f2;
        border-color: #c8e5d3;
      }

      .bv-admin-badge {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 8px 11px;
        border: 1px solid #eadfc4;
        border-radius: 9px;
        background: #fbf7ed;
        color: #92743d;
        font-size: 10px;
        font-weight: 800;
      }

      .bv-signout-button {
        min-height: 39px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 9px 14px;
        border: 1px solid #f0dede;
        border-radius: 10px;
        background: #fff7f7;
        color: #a64a4a;
        font-size: 11px;
        font-weight: 700;
        transition: .2s ease;
      }

      .bv-signout-button:hover {
        background: #a94444;
        border-color: #a94444;
        color: white;
      }

      /* PAGE CONTENT */

      .bv-page-content {
        flex: 1;
        min-width: 0;
        padding: 28px;
        overflow-x: hidden;
      }

      /* LOADING */

      .bv-app-loading {
        min-height: 300px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 15px;
        color: var(--bv-muted);
        font-size: 13px;
      }

      .bv-loading-spinner {
        width: 37px;
        height: 37px;
        border: 3px solid #dcebe2;
        border-top-color: var(--bv-green);
        border-radius: 50%;
        animation: bv-spin .8s linear infinite;
      }

      @keyframes bv-spin {
        to {
          transform: rotate(360deg);
        }
      }

      /* NOT FOUND */

      .bv-not-found {
        max-width: 510px;
        margin: 70px auto;
        padding: 38px;
        text-align: center;
        background: white;
        border: 1px solid var(--bv-border);
        border-radius: 20px;
        box-shadow: 0 12px 35px rgba(24, 63, 44, .06);
      }

      .bv-not-found-icon {
        display: flex;
        justify-content: center;
        margin-bottom: 15px;
        color: var(--bv-green);
      }

      .bv-not-found h2 {
        margin-bottom: 10px;
        color: var(--bv-forest);
        font-size: 24px;
      }

      .bv-not-found p {
        color: var(--bv-muted);
        font-size: 13px;
      }

      .bv-not-found a {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        margin-top: 20px;
        padding: 11px 18px;
        border-radius: 10px;
        background: var(--bv-green);
        color: white;
        font-size: 12px;
        font-weight: 700;
        text-decoration: none;
      }

      /* MOBILE OVERLAY */

      .bv-sidebar-overlay {
        display: none;
      }

      /* INTERACTION & ACCESSIBILITY */

      .bv-sidebar button:focus-visible,
      .bv-sidebar a:focus-visible,
      .bv-topbar button:focus-visible {
        outline: 3px solid rgba(201,173,112,.7);
        outline-offset: 3px;
      }

      /* TABLET AND MOBILE */

      @media (max-width: 900px) {
        .bv-sidebar {
          position: fixed;
          top: 0;
          left: 0;
          width: 285px;
          min-width: 285px;
          height: 100vh;
          height: 100dvh;
          transform: translateX(-105%);
          transition: transform .28s cubic-bezier(.2,.8,.2,1);
          z-index: 200;
        }

        .bv-sidebar.bv-sidebar-open {
          transform: translateX(0);
        }

        .bv-sidebar-close {
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .bv-menu-button {
          display: inline-flex;
        }

        .bv-sidebar-overlay {
          display: block;
          position: fixed;
          inset: 0;
          z-index: 190;
          border: 0;
          background: rgba(8, 28, 21, .55);
          backdrop-filter: blur(3px);
          -webkit-backdrop-filter: blur(3px);
          animation: bv-overlay-in .2s ease both;
        }

        .bv-page-content {
          padding: 22px;
        }
      }

      @keyframes bv-overlay-in {
        from { opacity: 0; }
        to { opacity: 1; }
      }

      @media (max-width: 600px) {
        .bv-topbar {
          min-height: 68px;
          gap: 8px;
          padding: 10px 13px;
        }

        .bv-topbar-left {
          gap: 10px;
        }

        .bv-topbar-heading > span {
          font-size: 8px;
        }

        .bv-topbar-heading h1 {
          font-size: 17px;
        }

        .bv-topbar-actions {
          gap: 7px;
        }

        .bv-admin-badge {
          padding: 7px;
          font-size: 0;
        }

        .bv-signout-button {
          display: none;
        }

        .bv-page-content {
          padding: 16px 13px;
        }

        .bv-not-found {
          margin: 35px auto;
          padding: 25px 18px;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .bv-sidebar,
        .bv-sidebar-link,
        .bv-brand-icon,
        .bv-menu-button,
        .bv-signout-button {
          transition: none !important;
        }

        .bv-loading-spinner {
          animation: none;
        }
      }
    `}</style>
  );
}
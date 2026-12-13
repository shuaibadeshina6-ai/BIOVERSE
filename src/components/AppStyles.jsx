export default function AppStyles() {
  return (
    <style>{`
      .bv-app-shell {
        display: flex;
        min-height: 100vh;
        background: #f5f9f7;
        color: #20352d;
        font-family: "DM Sans", sans-serif;
      }

      .bv-sidebar {
        width: 265px;
        min-width: 265px;
        height: 100vh;
        position: sticky;
        top: 0;
        display: flex;
        flex-direction: column;
        background: #123d32;
        color: white;
        padding: 23px 15px;
        z-index: 100;
        overflow-y: auto;
      }

      .bv-sidebar-brand {
        display: flex;
        align-items: center;
        gap: 11px;
        padding: 5px 7px 25px;
        border-bottom: 1px solid rgba(255,255,255,.13);
      }

      .bv-brand-symbol {
        width: 43px;
        height: 43px;
        display: grid;
        place-items: center;
        border-radius: 12px;
        background: #287c60;
        color: white;
        flex-shrink: 0;
      }

      .bv-sidebar-brand h2 {
        font-size: 19px;
        letter-spacing: 1.5px;
        margin: 0;
      }

      .bv-sidebar-brand span {
        display: block;
        margin-top: 4px;
        font-size: 9px;
        color: #b7d4c6;
      }

      .bv-sidebar-close {
        display: none;
        margin-left: auto;
        border: 0;
        background: transparent;
        color: white;
      }

      .bv-sidebar-caption {
        margin: 25px 9px 12px;
        color: #a5c7b6;
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 1px;
      }

      .bv-navigation {
        display: flex;
        flex-direction: column;
        gap: 5px;
      }

      .bv-nav-link {
        min-height: 43px;
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 10px 12px;
        border-radius: 8px;
        color: #d6e8df;
        text-decoration: none;
        font-size: 12px;
        transition: .2s ease;
      }

      .bv-nav-link:hover {
        background: rgba(255,255,255,.09);
        color: white;
      }

      .bv-nav-active {
        background: #267c5e;
        color: white;
        font-weight: 700;
      }

      .bv-nav-indicator {
        margin-left: auto;
      }

      .bv-sidebar-bottom {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-top: auto;
        padding: 15px 7px 5px;
        border-top: 1px solid rgba(255,255,255,.13);
      }

      .bv-sidebar-bottom-icon {
        width: 35px;
        height: 35px;
        display: grid;
        place-items: center;
        border-radius: 10px;
        background: rgba(255,255,255,.1);
      }

      .bv-sidebar-bottom strong {
        display: block;
        font-size: 11px;
      }

      .bv-sidebar-bottom span {
        display: block;
        margin-top: 4px;
        color: #b7d4c6;
        font-size: 9px;
      }

      .bv-main-area {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
      }

      .bv-topbar {
        min-height: 66px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 15px;
        padding: 12px 25px;
        background: white;
        border-bottom: 1px solid #e5eee8;
      }

      .bv-topbar-left,
      .bv-topbar-right,
      .bv-breadcrumb {
        display: flex;
        align-items: center;
        gap: 12px;
      }

      .bv-breadcrumb {
        color: #647a6d;
        font-size: 12px;
      }

      .bv-breadcrumb span {
        color: #214a39;
        font-weight: 700;
      }

      .bv-menu-button {
        display: none;
        border: 0;
        background: transparent;
        color: #214a39;
      }

      .bv-platform-status {
        display: flex;
        align-items: center;
        gap: 7px;
        color: #63796d;
        font-size: 11px;
      }

      .bv-status-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: #27a36b;
      }

      .bv-topbar-brand {
        display: flex;
        align-items: center;
        gap: 6px;
        color: #247451;
        font-size: 12px;
        font-weight: 800;
        letter-spacing: .5px;
      }

      .bv-page-content {
        flex: 1;
        min-width: 0;
        padding: 25px;
        overflow-x: hidden;
      }

      .bv-footer {
        display: flex;
        justify-content: space-between;
        gap: 12px;
        padding: 17px 25px;
        border-top: 1px solid #e5eee8;
        background: white;
        color: #7b8d83;
        font-size: 10px;
      }

      .bv-app-loading {
        min-height: 300px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        gap: 15px;
        color: #527263;
        font-size: 13px;
      }

      .bv-loading-spinner {
        width: 35px;
        height: 35px;
        border: 3px solid #dcebe2;
        border-top-color: #23845c;
        border-radius: 50%;
        animation: bv-spin .8s linear infinite;
      }

      @keyframes bv-spin {
        to { transform: rotate(360deg); }
      }

      .bv-not-found {
        max-width: 500px;
        margin: 70px auto;
        padding: 35px;
        text-align: center;
        background: white;
        border: 1px solid #e5eee8;
        border-radius: 16px;
      }

      .bv-not-found-icon {
        color: #25815c;
      }

      .bv-not-found h2 {
        color: #214a39;
      }

      .bv-not-found p {
        color: #718078;
        font-size: 13px;
      }

      .bv-not-found a {
        display: inline-block;
        margin-top: 15px;
        padding: 11px 17px;
        border-radius: 8px;
        background: #247c59;
        color: white;
        text-decoration: none;
        font-size: 12px;
      }

      .bv-sidebar-overlay {
        display: none;
      }

      @media (max-width: 850px) {
        .bv-sidebar {
          position: fixed;
          left: -280px;
          top: 0;
          height: 100dvh;
          transition: left .25s ease;
        }

        .bv-sidebar-open {
          left: 0;
        }

        .bv-sidebar-close,
        .bv-menu-button {
          display: block;
        }

        .bv-sidebar-overlay {
          display: block;
          position: fixed;
          inset: 0;
          z-index: 90;
          border: 0;
          background: rgba(0,0,0,.4);
        }

        .bv-page-content {
          padding: 17px;
        }
      }

      @media (max-width: 520px) {
        .bv-topbar {
          padding: 12px 15px;
        }

        .bv-platform-status {
          display: none;
        }

        .bv-footer {
          flex-direction: column;
          text-align: center;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .bv-loading-spinner {
          animation: none;
        }

        .bv-sidebar,
        .bv-nav-link {
          transition: none;
        }
      }
    `}</style>
  );
}
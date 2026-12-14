import React from "react";
import { NavLink } from "react-router-dom";
import { navigationSections } from "../data/navigation.js";
import {
  Atom,
  X,
  ChevronRight,
} from "lucide-react";

import { navigationSections } from "../data/navigation.js";

export default function GlobalSidebar({
  mobileOpen,
  closeSidebar,
  isAdmin,
}) {
  const visibleSections = navigationSections
    .map((section) => ({
      ...section,
      items: section.items.filter(
        (item) => !item.adminOnly || isAdmin
      ),
    }))
    .filter(
      (section) =>
        (!section.adminOnly || isAdmin) &&
        section.items.length > 0
    );

  return (
    <>
      {mobileOpen && (
        <div
          className="bv-sidebar-overlay"
          onClick={closeSidebar}
          aria-hidden="true"
        />
      )}

      <aside
        className={`bv-sidebar ${
          mobileOpen ? "bv-sidebar-open" : ""
        }`}
        aria-label="BIOVERSE main navigation"
      >
        <div className="bv-sidebar-header">
          <NavLink
            to="/dashboard"
            className="bv-brand"
            onClick={closeSidebar}
          >
            <div className="bv-brand-icon">
              <Atom size={25} />
            </div>

            <div>
              <strong>BIOVERSE</strong>
              <span>
                Explore Life. Understand Science.
              </span>
            </div>
          </NavLink>

          <button
            type="button"
            className="bv-sidebar-close"
            onClick={closeSidebar}
            aria-label="Close navigation"
          >
            <X size={21} />
          </button>
        </div>

        <nav className="bv-sidebar-nav">
          {visibleSections.map((section) => (
            <section
              className="bv-sidebar-section"
              key={section.title}
            >
              <p className="bv-sidebar-section-title">
                {section.title}
              </p>

              {section.items.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === "/dashboard"}
                    onClick={closeSidebar}
                    className={({ isActive }) =>
                      `bv-sidebar-link ${
                        isActive ? "active" : ""
                      }`
                    }
                  >
                    <Icon size={19} />

                    <span>{item.label}</span>

                    <ChevronRight
                      size={15}
                      className="bv-sidebar-chevron"
                    />
                  </NavLink>
                );
              })}
            </section>
          ))}
        </nav>

        <div className="bv-sidebar-footer">
          <span>BIOVERSE</span>
          <small>
            Life Sciences Learning Platform
          </small>
        </div>
      </aside>
    </>
  );
}
"use client";

import { useEffect } from "react";

/**
 * Attaches interactive behaviors for the landing page preview widgets:
 * mobile menu, dashboard tabs, AI Clerk filters, Drafting Agent suggestions,
 * Research Agent citation copy, and Document Intelligence tabs.
 */
export function LandingInteractions() {
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    // 1. Mobile Navigation Drawer
    const navToggle = document.getElementById("navToggle");
    const mobileMenu = document.getElementById("mobileMenu");

    if (navToggle && mobileMenu) {
      const closeMenu = () => {
        navToggle.setAttribute("aria-expanded", "false");
        mobileMenu.hidden = true;
      };

      navToggle.addEventListener(
        "click",
        () => {
          const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
          navToggle.setAttribute("aria-expanded", String(!isExpanded));
          mobileMenu.hidden = isExpanded;
        },
        { signal },
      );

      mobileMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu, { signal });
      });

      document.addEventListener(
        "keydown",
        (event) => {
          if (event.key === "Escape" && !mobileMenu.hidden) {
            closeMenu();
            navToggle.focus();
          }
        },
        { signal },
      );
    }

    // 2. Main Dashboard Sidebar Preview Interaction
    const dashboardTabs = document.querySelectorAll("[data-dashboard-tab]");
    dashboardTabs.forEach((tab) => {
      tab.addEventListener(
        "click",
        () => {
          dashboardTabs.forEach((t) => t.classList.remove("is-active"));
          tab.classList.add("is-active");
        },
        { signal },
      );
    });

    // 3. AI Clerk Category Tabs
    const clerkTabs = document.querySelectorAll<HTMLElement>("[data-clerk-tab]");
    const clerkSections = document.querySelectorAll<HTMLElement>(
      "[data-clerk-section]",
    );

    clerkTabs.forEach((tab) => {
      tab.addEventListener(
        "click",
        () => {
          const target = tab.dataset.clerkTab;
          clerkTabs.forEach((t) => {
            const active = t === tab;
            t.classList.toggle("is-active", active);
            t.setAttribute("aria-selected", String(active));
          });

          clerkSections.forEach((section) => {
            const show =
              target === "all" || section.dataset.clerkSection === target;
            section.hidden = !show;
          });
        },
        { signal },
      );
    });

    // 4. Drafting Agent Interactions
    document.querySelectorAll(".pref-pill").forEach((pill) => {
      pill.addEventListener(
        "click",
        () => {
          const active = pill.getAttribute("aria-pressed") === "true";
          pill.setAttribute("aria-pressed", String(!active));
          pill.classList.toggle("is-active", !active);
        },
        { signal },
      );
    });

    const suggestionCards = document.querySelectorAll("[data-suggestion]");
    const suggestionCount = document.getElementById("suggestionCount");
    const draftPara3 = document.getElementById("draft-para-3");

    const updateSuggestionCounter = () => {
      if (!suggestionCount) return;
      const remaining = document.querySelectorAll(
        "[data-suggestion]:not([hidden]):not(.is-applied)",
      ).length;
      suggestionCount.textContent = `${remaining} pending`;
    };

    suggestionCards.forEach((card, index) => {
      const dismissBtn = card.querySelector<HTMLButtonElement>(
        ".js-dismiss-suggestion",
      );
      const applyBtn = card.querySelector<HTMLButtonElement>(
        ".js-apply-suggestion",
      );

      if (dismissBtn) {
        dismissBtn.addEventListener(
          "click",
          () => {
            (card as HTMLElement).hidden = true;
            updateSuggestionCounter();
          },
          { signal },
        );
      }

      if (applyBtn) {
        applyBtn.addEventListener(
          "click",
          () => {
            card.classList.add("is-applied");
            applyBtn.textContent = "Applied";
            applyBtn.disabled = true;
            if (dismissBtn) dismissBtn.hidden = true;

            if (index === 0 && draftPara3) {
              draftPara3.innerHTML =
                "<strong>3. BRIEF FACTS:</strong> That Respondent No. 1 issued the impugned Show Cause Notice dated 14.11.2025 (Annexure A-1) strictly in compliance with Section 80 CPC notice timelines, affording the Petitioner thirty (30) days to submit a comprehensive reply.";
            }
            updateSuggestionCounter();
          },
          { signal },
        );
      }
    });

    // 5. Research Agent Citation Copy
    document
      .querySelectorAll<HTMLButtonElement>(".copy-cite-btn")
      .forEach((btn) => {
        btn.addEventListener(
          "click",
          async () => {
            const citation = btn.dataset.citation;
            if (!citation) return;
            try {
              await navigator.clipboard.writeText(citation);
              const original = btn.textContent;
              btn.textContent = "Copied";
              setTimeout(() => {
                btn.textContent = original;
              }, 1600);
            } catch {
              btn.textContent = citation;
            }
          },
          { signal },
        );
      });

    // 6. Document Intelligence Extraction Tabs
    const intelTabs = document.querySelectorAll<HTMLElement>("[data-intel-tab]");
    const intelPanels =
      document.querySelectorAll<HTMLElement>("[data-intel-panel]");

    intelTabs.forEach((tab) => {
      tab.addEventListener(
        "click",
        () => {
          const target = tab.dataset.intelTab;
          intelTabs.forEach((t) => {
            const active = t === tab;
            t.classList.toggle("is-active", active);
            t.setAttribute("aria-selected", String(active));
          });

          intelPanels.forEach((panel) => {
            const active = panel.dataset.intelPanel === target;
            panel.hidden = !active;
            panel.classList.toggle("is-active", active);
          });
        },
        { signal },
      );
    });

    return () => controller.abort();
  }, []);

  return null;
}

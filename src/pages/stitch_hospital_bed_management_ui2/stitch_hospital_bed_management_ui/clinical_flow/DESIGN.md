# Design System Strategy: The Clinical Horizon

## 1. Overview & Creative North Star
**The Creative North Star: "The Curated Sanctuary"**

This design system rejects the cluttered, anxiety-inducing aesthetics of traditional medical software. Instead, it adopts a "Clinical Horizon" approach—a layout characterized by vast horizontal breathing room, editorial-grade typography, and a "No-Line" architecture. 

We move beyond the "standard dashboard" by treating data as a high-end publication. By utilizing intentional asymmetry—such as anchoring navigation to a deep navy monolith while allowing data cards to float on expansive, airy surfaces—we create a sense of calm authority. This system isn't just a tool; it is a serene, high-performance environment designed to reduce cognitive load for healthcare professionals in high-stress situations.

---

## 2. Colors & Tonal Depth
Our palette leverages the "Clinical Horizon" through depth and atmospheric transition rather than hard containment.

### The "No-Line" Rule
**Explicit Instruction:** Traditional 1px solid borders (`#dee2e6` style) are strictly prohibited for sectioning. Boundaries must be established through color-blocking and background shifts. 
- A `surface-container-low` section sitting against a `surface` background provides all the definition required. 
- Use white space as a structural element, not just a gap.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers—like stacked sheets of frosted glass.
*   **Base Layer:** `surface` (#f8f9fa) – The infinite canvas.
*   **Secondary Context:** `surface-container-low` (#f3f4f5) – Use this for large sidebar backgrounds or grouping related modules.
*   **The Hero Element:** `surface-container-lowest` (#ffffff) – Reserved for the most critical data cards to make them "pop" against the off-white background.

### The "Glass & Gradient" Rule
To escape the "flat" feel of legacy enterprise tools:
*   **Glassmorphism:** For overlays, modals, or floating action menus, use `surface` at 80% opacity with a `20px` backdrop-blur. 
*   **Signature Gradients:** Primary actions should use a subtle linear gradient from `primary` (#004983) to `primary-container` (#28619e) at a 135-degree angle. This adds "soul" and a tactile, premium quality to high-priority interactions.

---

## 3. Typography: The Editorial Authority
We utilize a dual-typeface system to balance technical precision with approachable modernism.

*   **The Authority (Display & Headlines):** **Manrope.** Its geometric yet warm proportions evoke modern architecture. Use `display-lg` for high-level ward statistics to make numbers feel like intentional design elements.
*   **The Precision (Body & Labels):** **Inter.** The industry standard for legibility. Its tall x-height ensures that patient names and bed IDs are readable at a glance, even on low-resolution monitors.

**Hierarchy as Brand:** Use `headline-sm` in `primary` for section titles, but keep `body-md` in `on-surface-variant` to ensure the data remains the hero while the metadata recedes.

---

## 4. Elevation & Depth: Tonal Layering
In this system, "Shadows are Light." We avoid dark, heavy drop shadows in favor of ambient occlusion.

*   **The Layering Principle:** Achieve depth by stacking tiers. A `surface-container-lowest` card placed on a `surface-container-high` section creates a natural lift.
*   **Ambient Shadows:** If a floating effect is required (e.g., a "Bed Status" quick-action menu), use a shadow with a 32px blur, 0px offset, and 6% opacity of the `on-surface` color. It should feel like a soft glow, not a dark edge.
*   **The "Ghost Border" Fallback:** If accessibility requirements demand a container edge, use the `outline-variant` token at **15% opacity**. It should be felt, not seen.

---

## 5. Components: Clinical Precision

### Data Cards (The Bed Module)
*   **Constraint:** No borders. Use `surface-container-lowest` on a `surface-container-low` background.
*   **Asymmetry:** Place the Bed Number in `display-sm` (Manrope) in the top left, with status badges tucked into the bottom right. This creates a diagonal flow that leads the eye across all critical information.

### Status Badges (Semantic Indicators)
Avoid "traffic light" circles. Use subtle, high-end pill shapes with a 10% opacity background of the status color and a 100% opacity text label for high-contrast legibility.
*   **Available:** `on-tertiary-fixed-variant` text on `tertiary-fixed` background.
*   **Occupied:** `error` text on `error-container` background.
*   **Cleaning/Maintenance:** Use the `secondary` or `tertiary` tiers to keep the interface from feeling "alarmist."

### Interactive Elements
*   **Buttons:** Primary buttons must have a `xl` (0.75rem) corner radius. Use the signature gradient. Secondary buttons should be "Ghost" style—no background, only a `primary` text label.
*   **Progress Bars:** (e.g., Oxygen levels or Ward capacity). Use a `surface-container-highest` track with a `primary` fill. The fill should have a subtle 1px inner-glow to give it a 3D "liquid" feel.
*   **Input Fields:** Use `surface-container-high` with a 2px bottom-bar in `primary` on focus, rather than a full bounding box. This maintains the "Horizon" aesthetic.

---

## 6. Do's and Don'ts

### Do
*   **Do** embrace negative space. If a layout feels "empty," it’s likely working. Hospital staff are overstimulated; the UI should be their quietest moment.
*   **Do** use `tertiary` (#004e61) for "Deep Navigation" elements to provide a distinct visual break from the `primary` blue of the data.
*   **Do** use "Manrope" for all numerals. Data-driven systems live and die by how their numbers feel.

### Don't
*   **Don't** use 100% black. Use `on-surface` (#191c1d) for text to maintain a premium, softer contrast.
*   **Don't** use dividers (`<hr>`). Use a 24px or 32px vertical gap from the spacing scale to separate content blocks.
*   **Don't** use standard "Alert" boxes for warnings. Use a soft `error-container` full-width "Horizon Bar" at the top of the viewport to indicate system-wide issues.
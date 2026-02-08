# Copilot Instructions for codespaces-react

## Project Overview
React + Vite SPA for Commonwealth Skateboards e-commerce site. Two-page app (product listing + detail) with client-side routing and static product data.

## Architecture & Key Files

**App Structure:**
- [src/App.jsx](src/App.jsx) - Root component with header/nav/routes. Contains site-wide UI (promo banner, main nav, category nav)
- [src/pages/ProductList.jsx](src/pages/ProductList.jsx) - Homepage with sidebar filters and product grid
- [src/pages/ProductDetail.jsx](src/pages/ProductDetail.jsx) - Individual product page with specs and features
- [src/data/products.js](src/data/products.js) - Static product array (no backend/API calls)

**Routing:** React Router v7 in [src/index.jsx](src/index.jsx). Routes defined in App.jsx:
- `/` → ProductList
- `/product/:id` → ProductDetail

**Styling:** Single global CSS file [src/App.css](src/App.css). No CSS modules, no styled-components. All classes are semantic (e.g., `.product-card`, `.sidebar`).

## Build & Development

**Commands:**
- `npm start` - Dev server on port 3000 (Vite with Codespaces-specific flags: `BROWSER=none WDS_SOCKET_PORT=0`)
- `npm test` - Vitest runner with jsdom (not Jest)
- `npm run build` - Production build via Vite

**Testing:** Vitest configured in [vite.config.js](vite.config.js) with `globals: true` and `environment: 'jsdom'`. Test files use `.test.jsx` suffix.

## Current Work: Accessibility Remediation

**Active spec:** [spec.md](spec.md) defines WCAG 2.2 AA compliance work. Primary fixes needed:

1. **Add labels** to search inputs in ProductList (use `<label>` with `htmlFor` or `aria-label`)
2. **Replace emoji icons** with semantic HTML (`<button>` for cart/social icons in header)
3. **Add `aria-label`** to both `<nav>` elements in App.jsx ("Primary navigation", "Category navigation")
4. **Hide decorative emojis** with `aria-hidden="true"` (🛹🧢⚙️📖 in product cards, 🔍 in search)
5. **Improve focus states** in App.css (visible outlines on links/buttons)
6. **Fix color contrast** - `#c9a978` and `#999` don't meet 4.5:1 ratio on white

## Patterns & Conventions

**Product Types:** Products categorized as `deck`, `apparel`, `hardware`, or `magazine`. Each type has corresponding emoji placeholders and conditional feature lists in ProductDetail.

**Navigation Pattern:** Entire product cards wrapped in `<Link to={`/product/${product.id}`} className="product-card-link">` - clickable area includes image, name, and price.

**Product Data Structure:** Each product has `{ id, name, price, type, description, size, brand }`. Filter by `type` or map over for rendering.

**State Management:** No Redux/Context - all state is local component state. Product data is imported directly from static file.

## Common Tasks

**Adding a product:** Update [src/data/products.js](src/data/products.js) array with required fields. ID must be unique.

**Styling changes:** Edit [src/App.css](src/App.css). Class names follow BEM-like patterns (`.product-card`, `.product-card-link`, `.product-detail-title`).

**New routes:** Add `<Route>` in App.jsx and create component in `src/pages/`. Use `useParams()` for route params, `useNavigate()` for programmatic navigation.

**Accessibility fixes:** Reference [spec.md](spec.md) for specific WCAG requirements. All interactive elements must be keyboard accessible and properly labeled.

## Agents

[.github/agents/](.github/agents/) contains Copilot agent definitions for specialized assistance (e.g., accessibility expert for WCAG guidance).

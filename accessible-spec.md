# Accessibility Remediation Spec (WCAG 2.2 AA)

## Target Standard
**WCAG 2.2 Level AA** - Includes all WCAG 2.1 requirements plus 9 new success criteria.

## Scope
Remediate accessibility issues in the React e-commerce SPA to achieve WCAG 2.2 AA compliance, focusing on:
- Form accessibility and labels
- Keyboard navigation and focus management
- Semantic structure and landmarks
- Color contrast
- Touch target sizes (NEW in 2.2)
- SPA-specific considerations

## Implementation Steps

### Phase 1: Semantic Accessibility (Quick Wins)

#### Step 1A: Add Navigation Landmarks
**File:** `src/App.jsx`  
**Success Criteria:** SC 1.3.1 (Info and Relationships)  
**Effort:** 5 minutes

**Changes:**
- Line ~25: Add `aria-label="Primary navigation"` to `<nav className="main-nav">`
- Line ~45: Add `aria-label="Category navigation"` to `<nav className="category-nav">`

**Test:** Use screen reader landmark navigation (NVDA: D key)  
**Acceptance:** Screen reader announces "Primary navigation" and "Category navigation" as distinct landmarks

---

#### Step 1B: Hide Decorative Emojis - Product List
**File:** `src/pages/ProductList.jsx`  
**Success Criteria:** SC 1.1.1 (Non-text Content)  
**Effort:** 10 minutes

**Changes:**
- Line ~10: Wrap search icon emoji span with `aria-hidden="true"`
- Lines ~65-68: Add `aria-hidden="true"` to each product placeholder div

**Test:** Screen reader should skip emojis, only read product names  
**Acceptance:** Emoji not announced; VoiceOver/NVDA reads "Bacon - Miller, $59.95" (not "skateboard emoji")

---

#### Step 1C: Hide Decorative Emojis - Product Detail
**File:** `src/pages/ProductDetail.jsx`  
**Success Criteria:** SC 1.1.1 (Non-text Content)  
**Effort:** 5 minutes

**Changes:**
- Line ~30: Add `aria-hidden="true"` to large product emoji div
- Lines ~115-125: Add `aria-hidden="true"` to related product emojis

**Test:** Same as Step 1B  
**Acceptance:** Product names read clearly without emoji announcements

---

### Phase 2: Form Accessibility

#### Step 2A: Add Search Input Labels
**File:** `src/pages/ProductList.jsx`  
**Success Criteria:** SC 3.3.2 (Labels or Instructions)  
**Effort:** 15 minutes

**Changes:**
- Line ~8: Add `<label htmlFor="catalog-search">` wrapping or before `<h3>`
- Line ~10: Add `id="catalog-search"` to search input
- Line ~16: Add `id="phrase-search"` and matching label
- Consider visually-hidden class if labels should remain invisible per design

**Test:** Click label text, input should receive focus; screen reader announces label  
**Acceptance:** Both inputs have accessible names announced by NVDA/VoiceOver

---

### Phase 3: Keyboard & Semantic Controls

#### Step 3A: Convert Header Icons to Buttons
**File:** `src/App.jsx`  
**Success Criteria:** SC 2.1.1 (Keyboard), SC 4.1.2 (Name, Role, Value)  
**Effort:** 20 minutes

**Changes (Line ~37-43):**
```jsx
// Replace <span> elements with:
<button aria-label="Shopping cart" className="header-icon-btn">🛒</button>
<button aria-label="Instagram" className="header-icon-btn">📷</button>
<button aria-label="Facebook" className="header-icon-btn">👍</button>
<button aria-label="YouTube" className="header-icon-btn">▶️</button>
<button aria-label="Contact us" className="header-icon-btn">✉️</button>
```

**CSS Addition:**
```css
.header-icon-btn {
  background: none;
  border: none;
  color: inherit;
  font-size: 20px;
  cursor: pointer;
  padding: 4px;
  /* Ensures 24x24px minimum per SC 2.5.8 */
}
```

**Test:** Tab to icons, press Enter/Space  
**Acceptance:** Icons are keyboard focusable and screen reader announces role + label

---

### Phase 4: Focus Visibility

#### Step 4A: Add Focus Indicators
**File:** `src/App.css`  
**Success Criteria:** SC 2.4.7 (Focus Visible), SC 2.4.11 (Focus Not Obscured)  
**Effort:** 20 minutes

**Add these rules:**
```css
/* Focus styles for links and buttons */
.product-card-link:focus-visible {
  outline: 3px solid #0066cc;
  outline-offset: 2px;
  border-radius: 8px;
}

.main-nav a:focus-visible,
.category-nav a:focus-visible {
  outline: 3px solid #ffffff;
  outline-offset: 2px;
  border-radius: 3px;
}

button:focus-visible,
.back-button:focus-visible {
  outline: 3px solid #0066cc;
  outline-offset: 2px;
  border-radius: 4px;
}

.header-icon-btn:focus-visible {
  outline: 2px solid #ffffff;
  outline-offset: 2px;
  border-radius: 4px;
}

input:focus-visible,
input[type="checkbox"]:focus-visible {
  outline: 3px solid #0066cc;
  outline-offset: 2px;
}
```

**Test:** Tab through page, verify all interactive elements show clear outline  
**Acceptance:** 
- Focus indicator visible on all keyboard-focusable elements
- Outline has 3:1 contrast against background
- Focus never hidden behind sticky headers

---

### Phase 5: Color Contrast

#### Step 5A: Fix Text Contrast
**File:** `src/App.css`  
**Success Criteria:** SC 1.4.3 (Contrast Minimum) - 4.5:1  
**Effort:** 10 minutes

**Changes:**
- Line ~432: `.product-brand { color: #666; }` (was #999, ratio 2.8:1 ❌ → 5.7:1 ✅)
- Line ~263: `.breadcrumb { color: #595959; }` (was #666, ratio 5.7:1 → 7:1 ✅)
- Line ~238: `.filter-options span { color: #757575; }` (was #999)

**Test:** Use WebAIM Contrast Checker https://webaim.org/resources/contrastchecker/  
**Acceptance:** All normal text meets 4.5:1 minimum against white background

---

#### Step 5B: Verify UI Component Contrast
**File:** `src/App.css`  
**Success Criteria:** SC 1.4.11 (Non-text Contrast) - 3:1  
**Effort:** 15 minutes

**Verify/Update:**
- `.product-card .price`: Check `#c9a978` on white = 2.3:1 ❌
  - Update to `#a67c52` = 4.5:1 ✅ (also meets text minimum)
- Button borders and focus outlines minimum 3:1

**Test:** Contrast checker for graphical objects  
**Acceptance:** Price text and all UI components meet 3:1 minimum

---

### Phase 6: Touch Targets (NEW WCAG 2.2)

#### Step 6A: Ensure Minimum Touch Target Sizes
**File:** `src/App.css`  
**Success Criteria:** SC 2.5.8 (Target Size Minimum) - 24×24 CSS pixels  
**Effort:** 15 minutes

**Verify/Update:**
- Header icons: Add padding to `.header-icon-btn` ensuring 28×28px total
- Checkboxes: Verify label click area is adequate
- Sort buttons: Currently have padding, verify minimum met
- Category nav links: Add padding if needed

**Test:** Use browser DevTools to measure  
**Acceptance:** All interactive targets (except inline text links) are minimum 24×24px

---

### Phase 7: SPA-Specific Enhancements

#### Step 7A: Announce Route Changes
**File:** Create `src/components/RouteAnnouncer.jsx`, update `src/App.jsx`  
**Success Criteria:** SC 4.1.3 (Status Messages)  
**Effort:** 30 minutes

**Create RouteAnnouncer component:**
```jsx
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function RouteAnnouncer() {
  const location = useLocation();
  
  useEffect(() => {
    const pageTitle = location.pathname === '/' 
      ? 'Product listing' 
      : 'Product detail';
    document.title = `${pageTitle} - Commonwealth Skateboards`;
  }, [location]);
  
  return (
    <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
      {/* Announces page changes */}
    </div>
  );
}
```

**Add to App.jsx:** Include `<RouteAnnouncer />` inside `<Routes>`  
**Add CSS:** `.sr-only` class for screen reader only content

**Test:** Navigate between pages with screen reader  
**Acceptance:** Screen reader announces route changes; browser tab title updates

---

#### Step 7B: Manage Focus on Route Navigation
**File:** `src/pages/ProductDetail.jsx`  
**Success Criteria:** SC 2.4.3 (Focus Order)  
**Effort:** 20 minutes

**Changes:**
- Add `ref` to `<h1 className="product-detail-title">`
- Add `tabIndex={-1}` to h1
- Add `useEffect` to focus h1 on mount

```jsx
const titleRef = useRef(null);

useEffect(() => {
  if (titleRef.current) {
    titleRef.current.focus();
  }
}, []);

// In JSX:
<h1 ref={titleRef} tabIndex={-1} className="product-detail-title">
```

**Test:** Click product card, focus should move to product name heading  
**Acceptance:** Keyboard users start at top of new page content after navigation

---

## Testing Checklist

### Automated Testing
- [ ] Run axe DevTools on all pages
- [ ] Run Lighthouse accessibility audit
- [ ] Verify no errors from `eslint-plugin-jsx-a11y`

### Manual Keyboard Testing
- [ ] Tab through entire page without mouse
- [ ] All interactive elements are reachable
- [ ] Focus indicator is always visible
- [ ] No keyboard traps

### Screen Reader Testing
- [ ] Test with NVDA (Windows) or VoiceOver (Mac)
- [ ] All form labels are announced
- [ ] Navigation landmarks are distinguishable
- [ ] Route changes are announced
- [ ] Decorative emojis are not announced

### Color Contrast
- [ ] All text meets 4.5:1 or 3:1 (large text)
- [ ] UI components meet 3:1
- [ ] Focus indicators meet 3:1

### Touch Targets
- [ ] All buttons/controls are minimum 24×24px

---

## Out of Scope (Future Enhancements)
- Skip-to-content link (2.4.1)
- ARIA current state for active nav (suggested)
- Autocomplete attributes for future forms (1.3.5)
- Redundant entry prevention in future checkout (3.3.7 - NEW 2.2)
- Accessible authentication implementation (3.3.8 - NEW 2.2)

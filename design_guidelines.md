# Design Guidelines for مرکز تجارتی المدینه Database Management System

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern business management platforms like Notion and Asana, adapted for Persian/Farsi RTL interface with professional business aesthetics suitable for commercial center management.

## Core Design Elements

### A. Color Palette
**Primary Colors:**
- Deep Navy: 220 85% 15% (primary brand color for headers and navigation)
- Professional Blue: 210 75% 35% (secondary elements, buttons)
- Success Green: 140 65% 45% (positive actions, confirmations)

**Light Mode:**
- Background: 0 0% 98% (clean white background)
- Surface: 0 0% 95% (card backgrounds)
- Text: 220 15% 20% (dark text for readability)

**Dark Mode:**
- Background: 220 15% 8% (dark navy background)
- Surface: 220 12% 12% (elevated surfaces)
- Text: 0 0% 95% (light text)

### B. Typography
**Primary Font:** 'Vazirmatn' via Google Fonts (excellent Persian/Arabic support)
**Secondary Font:** 'Inter' for Latin characters and numbers
- Headers: 24px-32px, font-weight 700
- Body: 16px, font-weight 400
- Labels: 14px, font-weight 500
- Captions: 12px, font-weight 400

### C. Layout System
**Spacing Units:** Tailwind units of 2, 4, 6, and 8 (p-2, m-4, gap-6, h-8)
**Grid:** 12-column responsive grid with RTL support
**Container:** Max-width 1200px with padding 4-6 based on screen size

### D. Component Library

**Navigation:**
- Top navigation bar with company logo and user profile
- Right-to-left sidebar with collapsible menu items
- Breadcrumb navigation for form sections

**Forms:**
- Clean input fields with Persian placeholder text
- Grouped form sections with clear visual separation
- Primary buttons for submit actions (Professional Blue)
- Secondary buttons for cancel/reset (outline variant)

**Data Display:**
- Responsive tables with alternating row colors
- Card-based layout for summary information
- Export buttons with download icons

**Overlays:**
- Modal dialogs for confirmations
- Toast notifications for success/error states
- Loading spinners during Excel export

### E. RTL and Persian-Specific Considerations
- Complete right-to-left layout support
- Persian number formatting (۱۲۳۴۵۶۷۸۹۰)
- Proper Persian date picker integration
- Currency formatting for Afghan Afghani (؋) and USD ($)

## Visual Treatment
**Professional Business Aesthetic:**
- Clean, minimal design with ample whitespace
- Subtle shadows and borders for depth
- Consistent iconography using Heroicons
- Professional color scheme avoiding bright or playful colors

**Form Design:**
- Multi-step form wizard for complex data entry
- Clear section headers in Persian
- Inline validation with helpful error messages
- Progress indicators for multi-page forms

**Data Visualization:**
- Simple charts for financial summaries
- Color-coded status indicators
- Export functionality prominently displayed

This design system ensures a professional, culturally appropriate interface for Persian-speaking users managing commercial center operations, with emphasis on data clarity and efficient workflow management.
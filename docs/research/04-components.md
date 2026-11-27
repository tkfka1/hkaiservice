# Component Inventory & Quality Bar for hkaiservice

## Minimal-but-Complete v1 Component Inventory

### Core Components (Prioritized by Frequency)

| Component | Priority | Source Justification |
|-----------|----------|----------------------|
| Button | P0 | Every system (shadcn, Radix Themes, Primer, Toss TDS, KRDS) includes |
| Icon Button | P0 | Toolbar actions, AI chat controls (Vercel AI Elements, assistant-ui) |
| Input | P0 | Universal form primitive |
| Textarea/Composer | P0 | Chat input, auto-resize essential (AI Elements PromptInput, assistant-ui) |
| Select | P0 | Settings, model selection |
| Checkbox | P1 | Multi-select, feature toggles |
| Switch | P1 | Binary settings, preferences |
| Tabs | P1 | Navigation, content switching (desktop sidebar nav) |
| Card | P1 | Content containers, message grouping |
| Badge | P1 | Status indicators, counts |
| Avatar | P1 | User/AI identity (Primer, Toss, assistant-ui) |
| Tooltip | P1 | Contextual help, keyboard shortcuts |
| Dialog | P1 | Modal interactions, confirmations |
| Toast | P1 | Notifications, feedback |
| Empty State | P1 | Zero-data screens (Primer Blankslate pattern) |
| Skeleton | P1 | Loading states (Toss, Radix Themes) |
| Table | P2 | Data display (shadcn DataTable, Primer DataTable) |
| Chat Message | P0 | AI chat core (assistant-ui Message, AI Elements Message) |
| Citation | P2 | Reference links in AI responses |
| Tool-call Status | P1 | Agent action feedback (assistant-ui Tool fallback, Vercel AI Tool) |

### AI-Chat Specific Components (Derived from AI Kits)

**Vercel AI Elements** (20+ components): Conversation, Message, MessageResponse, PromptInput, Reasoning, Tool, Attachment, File, Image, Follow-up suggestions
**assistant-ui** (15+ components): Thread, Markdown text, Reasoning, Tool fallback, Tool group, Attachment, File, Image, Follow-up suggestions, Tooltip icon button
**CopilotKit**: CopilotChat, CopilotSidebar, CopilotPopup, generative UI integration

### Korean Design System Alignment

**Toss TDS**: Button, Icon Button, Text Button, Badge, Checkbox, Switch, Tab, Toast, Tooltip, Modal, Bottom Sheet, Skeleton, Progress Bar, TextField, TextArea
**KRDS (Government)**: Comprehensive but PDF-only; HANUI implements ~50 components in shadcn style
**Kakao/Naver**: Proprietary, not open-source; reference only for visual direction

---

## Required States & Accessibility

### Universal Requirements (All Components)

| Requirement | Standard | Implementation |
|-------------|----------|----------------|
| Touch target | 44×44px minimum (WCAG 2.5.5) | All interactive elements |
| Focus ring | Visible focus indicator | 2px solid accent, offset 2px |
| Contrast ratio | 4.5:1 (WCAG AA) | Text, icons, borders |
| Keyboard navigation | WAI-ARIA APG | Tab, Enter, Space, Escape, Arrow keys |
| Screen reader | Semantic HTML + ARIA | Labels, roles, states, descriptions |

### Component-Specific States & Patterns

**Button/Icon Button**
- States: default, hover, active, focus, disabled, loading
- WAI-ARIA: `button` role, `aria-pressed` (toggle), `aria-disabled`
- Keyboard: Enter/Space to activate

**Input/Textarea/Composer**
- States: default, focused, error, disabled, readonly
- WAI-ARIA: `aria-invalid`, `aria-describedby` (error message)
- Features: auto-resize (composer), character count, validation

**Select**
- States: closed, open, focused, disabled
- WAI-ARIA: `listbox`, `option` roles, `aria-expanded`, `aria-activedescendant`
- Keyboard: Up/Down arrows, Enter, Escape, typing to filter

**Checkbox/Switch**
- States: unchecked, checked, mixed (checkbox only), disabled
- WAI-ARIA: `aria-checked` (true/false/mixed)
- Keyboard: Space to toggle

**Tabs**
- States: selected, unselected, focused, disabled
- WAI-ARIA: `tablist`, `tab`, `tabpanel` roles, `aria-selected`
- Keyboard: Left/Right arrows, Home/End

**Dialog**
- States: closed, opening, open, closing
- WAI-ARIA: `dialog`/`alertdialog`, `aria-modal="true"`, `aria-labelledby`
- Keyboard: Escape to close, Tab trap, focus management

**Toast**
- States: entering, visible, exiting
- WAI-ARIA: `alert` or `status`, `aria-live="polite"` (non-critical) or `"assertive"` (critical)
- Auto-dismiss: 5-7 seconds default, pause on hover

**Chat Message**
- States: streaming, complete, error, editing
- WAI-ARIA: `article` role, `aria-label` with role (User/Assistant)
- Features: markdown rendering, code syntax highlighting, copy button

**Tool-call Status**
- States: pending, running, success, error
- WAI-ARIA: `status` role, `aria-live="polite"`
- Visual: spinner (running), check (success), error icon

---

## Visual Direction: Avoiding "Generic AI Look"

### Three Style Directions

#### 1. Korean Fintech Minimal (Toss-inspired)
**Palette**: Bright white (#FFFFFF) background, deep charcoal (#191F28) text, signature blue (#0748FF) accent
**Typography**: Pretendard (Korean), Inter (Latin) — clean, high legibility
**Radius**: Generous (12px) — friendly, approachable
**Mood**: Trustworthy, precise, confident — "calm money management" aesthetic
**Why it works**: Korean users recognize Toss's visual language as premium fintech; transfers trust to AI services

#### 2. Soft-Tech Ambient (Recommended Default)
**Palette**: Warm off-white (#FAFAF8) background, soft black (#2D2D2D) text, muted violet (#6366F1) accent, warm grey (#9CA3AF) secondary
**Typography**: Pretendard Variable (Korean), Inter Variable (Latin) — 300-600 weights
**Radius**: Moderate (8px buttons, 12px cards) — balanced, not playful
**Shadows**: Subtle elevation (shadow-sm: 0 1px 2px rgba(0,0,0,0.05)) — depth without drama
**Mood**: Warm, approachable, human — counters "cold AI" perception
**Rationale**: 
- Avoids sterile white (#FFFFFF) that signals "generic AI"
- Warm tones resonate with Korean aesthetic (hanbok, traditional architecture)
- Violet accent differentiates from Toss blue, Kakao yellow, Naver green
- Readable in long chat sessions, mobile-friendly

#### 3. Dark-Mode First
**Palette**: Charcoal (#1A1A1A) background, off-white (#E5E5E5) text, cyan (#00D9FF) accent
**Typography**: Pretendard, Inter — slightly heavier weights (400-700)
**Radius**: Sharp (4px) — technical, precise
**Mood**: Developer-focused, technical, serious
**Why consider**: Developers and AI power users often prefer dark mode; differentiates from consumer apps

### Recommended: Soft-Tech Ambient

**Justification**: 
1. **Cultural resonance**: Warm off-white aligns with Korean design tradition (natural materials, soft palettes)
2. **AI differentiation**: Not sterile white (avoids "generic AI"), not cold dark (welcoming to non-technical users)
3. **Accessibility**: High contrast, warm tones reduce eye strain in long chat sessions
4. **Korean typography**: Pretendard optimized for Hangul, variable font enables responsive scaling
5. **Mobile-first**: Warm backgrounds work well in varied lighting conditions (commute, office, home)

**Token System**:
- `--background`: #FAFAF8
- `--foreground`: #2D2D2D
- `--accent`: #6366F1 (violet)
- `--accent-hover`: #4F46E5
- `--muted`: #F5F5F4
- `--border`: #E5E7EB
- `--radius-sm`: 6px
- `--radius-md`: 8px
- `--radius-lg`: 12px

---

## Sources

- Primer React Components: https://primer.style/components
- Radix Themes Documentation: https://www.radix-ui.com/themes/docs/overview/getting-started
- shadcn/ui Components: https://ui.shadcn.com/docs/components
- Toss TDS Colors: https://tossmini-docs.toss.im/tds-mobile/foundation/colors/
- Toss TDS Components: https://tossmini-docs.toss.im/tds-react-native/components/grid-list/
- KRDS/HANUI: https://dev.to/odada-o/building-a-shadcnui-style-component-library-for-korean-government-design-system-4fle
- Vercel AI Elements: https://vercel.com/academy/ai-sdk/ai-elements
- assistant-ui Components: https://www.assistant-ui.com/components
- CopilotKit Documentation: https://docs.copilotkit.ai/reference/v1/components/chat/CopilotChat
- WAI-ARIA APG Patterns: https://www.w3.org/WAI/ARIA/apg/patterns/
- WCAG 2.5.5 Target Size: https://www.w3.org/WAI/WCAG21/Understanding/target-size
- WCAG C44 Technique: https://www.w3.org/WAI/WCAG21/Techniques/css/C44
- 44px Touch Target Guide: https://accessibility.build/wcag/2-5-5
- AI Chat UI Design Trends: https://www.jotform.com/ai/agents/best-chatbot-ui/
- Korean Design Aesthetics: https://elements.envato.com/learn/korean-packaging-design

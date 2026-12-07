"use strict";
(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __esm = (fn, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err = [e], e;
    }
  };
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };

  // src/catalog/existing.ts
  var EXISTING_23;
  var init_existing = __esm({
    "src/catalog/existing.ts"() {
      "use strict";
      EXISTING_23 = [
        {
          id: "button",
          name: "Button",
          category: "actions",
          source: "shadcn",
          isOriginal23: true,
          isAtom: true,
          description: "Primary, secondary, outline, destructive, and ghost action buttons with full Auto Layout resizing.",
          referenceUrl: "https://ui.shadcn.com/docs/components/button",
          variants: ["Default", "Secondary", "Outline", "Destructive", "Ghost", "Primary + Secondary"],
          defaultVariant: "Default",
          interactiveFeatures: ["Click feedback", "Variant switching", "Loading state preview"],
          responsiveNotes: "Root container uses Fixed/Fill width; inner button frames use Fill horizontal and Hug vertical with centered text.",
          tags: ["cta", "submit", "action", "press"]
        },
        {
          id: "badge",
          name: "Badge",
          category: "display",
          source: "shadcn",
          isOriginal23: true,
          isAtom: true,
          description: "Compact pill status badge with Default, Secondary, Outline, and Destructive variants.",
          referenceUrl: "https://ui.shadcn.com/docs/components/badge",
          variants: ["Default", "Secondary", "Outline", "Destructive"],
          defaultVariant: "Default",
          interactiveFeatures: ["Click to cycle variants", "Custom label editing"],
          responsiveNotes: "Badge frame hugs its text horizontally and vertically while the outer showcase frame scales responsively.",
          tags: ["pill", "tag", "status", "label"]
        },
        {
          id: "input",
          name: "Input",
          category: "forms",
          source: "shadcn",
          isOriginal23: true,
          description: "Labeled text input field with placeholder, helper text, and error/disabled states.",
          referenceUrl: "https://ui.shadcn.com/docs/components/input",
          variants: ["Default", "With Helper", "Error", "Disabled"],
          defaultVariant: "Default",
          interactiveFeatures: ["Live text typing", "Focus ring preview", "Validation state"],
          responsiveNotes: "Label, input container, and text node all use Fill horizontal sizing and Hug vertical sizing.",
          tags: ["text", "field", "form", "email"]
        },
        {
          id: "textarea",
          name: "Textarea",
          category: "forms",
          source: "shadcn",
          isOriginal23: true,
          description: "Multi-line text area field with configurable writing space and character count helper.",
          referenceUrl: "https://ui.shadcn.com/docs/components/textarea",
          variants: ["Default", "With Counter", "Error"],
          defaultVariant: "Default",
          interactiveFeatures: ["Multi-line typing", "Live character counter"],
          responsiveNotes: "Input box fills parent width and maintains a flexible vertical writing zone.",
          tags: ["multiline", "comment", "message", "form"]
        },
        {
          id: "select",
          name: "Select",
          category: "forms",
          source: "shadcn",
          isOriginal23: true,
          description: "Select trigger with chevron indicator and interactive option list in preview.",
          referenceUrl: "https://ui.shadcn.com/docs/components/select",
          variants: ["Closed", "With Options Open"],
          defaultVariant: "Closed",
          interactiveFeatures: ["Open option list", "Pick framework option", "Keyboard selection"],
          responsiveNotes: "Trigger uses horizontal Auto Layout with Fill text and fixed trailing chevron.",
          tags: ["dropdown", "picker", "form", "choice"]
        },
        {
          id: "checkbox",
          name: "Checkbox",
          category: "forms",
          source: "shadcn",
          isOriginal23: true,
          description: "Accessible checkbox row with optional supporting description text.",
          referenceUrl: "https://ui.shadcn.com/docs/components/checkbox",
          variants: ["Checked", "Unchecked", "With Description"],
          defaultVariant: "Checked",
          interactiveFeatures: ["Click to toggle check state"],
          responsiveNotes: "18x18 fixed checkbox box paired with a Fill-width wrapping text column.",
          tags: ["check", "terms", "boolean", "form"]
        },
        {
          id: "switch",
          name: "Switch",
          category: "forms",
          source: "shadcn",
          isOriginal23: true,
          description: "Toggle switch row with label, optional subtitle, and aligned thumb track.",
          referenceUrl: "https://ui.shadcn.com/docs/components/switch",
          variants: ["On", "Off", "Card Row"],
          defaultVariant: "On",
          interactiveFeatures: ["Toggle on/off state"],
          responsiveNotes: "Row uses Fill width with Space-Between alignment; label fills remaining width while 40x24 track stays fixed.",
          tags: ["toggle", "setting", "boolean"]
        },
        {
          id: "radio",
          name: "Radio group",
          category: "forms",
          source: "shadcn",
          isOriginal23: true,
          description: "Vertical radio option group with selectable indicator rings and labels.",
          referenceUrl: "https://ui.shadcn.com/docs/components/radio-group",
          variants: ["Default", "Card Options"],
          defaultVariant: "Default",
          interactiveFeatures: ["Click any option to switch selection"],
          responsiveNotes: "Every radio row uses consistent Auto Layout with a 18x18 fixed indicator and Fill-width label.",
          tags: ["options", "choice", "form"]
        },
        {
          id: "tabs",
          name: "Tabs",
          category: "navigation",
          source: "shadcn",
          isOriginal23: true,
          description: "Segmented tab bar paired with editable tab content panel.",
          referenceUrl: "https://ui.shadcn.com/docs/components/tabs",
          variants: ["2 Tabs", "3 Tabs", "Underline"],
          defaultVariant: "2 Tabs",
          interactiveFeatures: ["Click tabs to switch active panel"],
          responsiveNotes: "Tab list fills container width and each tab item uses equal Fill horizontal sizing.",
          tags: ["segmented", "switcher", "nav"]
        },
        {
          id: "card",
          name: "Card",
          category: "layout",
          source: "shadcn",
          isOriginal23: true,
          description: "Structured card container with header, form fields, and footer action.",
          referenceUrl: "https://ui.shadcn.com/docs/components/card",
          variants: ["Project Card", "Simple Surface", "With Footer Split"],
          defaultVariant: "Project Card",
          interactiveFeatures: ["Editable inputs", "Action button feedback"],
          responsiveNotes: "All inner fields, headers, and action buttons fill parent width cleanly across frame sizes.",
          tags: ["container", "panel", "surface"]
        },
        {
          id: "alert",
          name: "Alert",
          category: "feedback",
          source: "shadcn",
          isOriginal23: true,
          description: "Callout banner with leading icon, title, and descriptive message.",
          referenceUrl: "https://ui.shadcn.com/docs/components/alert",
          variants: ["Default", "Destructive", "Success"],
          defaultVariant: "Default",
          interactiveFeatures: ["Dismissible preview", "Variant styling"],
          responsiveNotes: "Horizontal icon + Fill-width vertical text stack wraps cleanly on narrow frames.",
          tags: ["banner", "notice", "warning", "info"]
        },
        {
          id: "accordion",
          name: "Accordion",
          category: "layout",
          source: "shadcn",
          isOriginal23: true,
          description: "Collapsible FAQ disclosure rows with hairline dividers and expand/collapse toggle.",
          referenceUrl: "https://ui.shadcn.com/docs/components/accordion",
          variants: ["Single Open", "All Collapsed"],
          defaultVariant: "Single Open",
          supportsStateToggle: true,
          interactiveFeatures: ["Click any row to expand/collapse"],
          responsiveNotes: "Rows, triggers, text, and bottom dividers all use Fill horizontal sizing.",
          tags: ["faq", "collapse", "disclosure"]
        },
        {
          id: "apple",
          name: "Apple accordion",
          category: "display",
          source: "chanhdai",
          isOriginal23: true,
          description: "Pill-shaped disclosure stack with an expanded feature card, inspired by Chanh Dai.",
          referenceUrl: "https://chanhdai.com/components/apple-accordion",
          variants: ["Feature Card", "Compact Pills"],
          defaultVariant: "Feature Card",
          supportsStateToggle: true,
          interactiveFeatures: ["Click pills to expand/collapse active feature"],
          responsiveNotes: "Expanded cards fill container width; collapsed pills hug text cleanly without clipping.",
          figmaLimitation: "Static state in Figma; spring morph animation is simulated in browser preview only.",
          tags: ["apple", "chanhdai", "accordion", "pills"]
        },
        {
          id: "dialog",
          name: "Dialog",
          category: "overlays",
          source: "shadcn",
          isOriginal23: true,
          description: "Modal dialog surface with close button, form inputs, and primary/cancel actions.",
          referenceUrl: "https://ui.shadcn.com/docs/components/dialog",
          variants: ["Profile Form", "Confirmation"],
          defaultVariant: "Profile Form",
          interactiveFeatures: ["Open/Close modal trigger in preview", "Live form input editing"],
          responsiveNotes: "Header row uses Space-Between alignment; inputs and footer actions adapt to frame width.",
          tags: ["modal", "popup", "overlay"]
        },
        {
          id: "dropdown",
          name: "Dropdown menu",
          category: "overlays",
          source: "shadcn",
          isOriginal23: true,
          description: "Contextual menu list with grouped actions, keyboard shortcuts, and dividers.",
          referenceUrl: "https://ui.shadcn.com/docs/components/dropdown-menu",
          variants: ["Account Menu", "With Shortcuts"],
          defaultVariant: "Account Menu",
          interactiveFeatures: ["Open/close trigger menu", "Click menu items"],
          responsiveNotes: "Menu rows and hairline separators use Fill width; shortcut badges align right.",
          tags: ["menu", "actions", "popover"]
        },
        {
          id: "progress",
          name: "Progress",
          category: "feedback",
          source: "shadcn",
          isOriginal23: true,
          description: "Linear progress bar with label, percentage readout, and rounded indicator track.",
          referenceUrl: "https://ui.shadcn.com/docs/components/progress",
          variants: ["64%", "25%", "100%"],
          defaultVariant: "64%",
          interactiveFeatures: ["Interactive progress slider / step buttons in preview"],
          responsiveNotes: "Header row spreads label & percentage; track fills width cleanly.",
          tags: ["loading", "bar", "meter"]
        },
        {
          id: "avatar",
          name: "Avatar",
          category: "display",
          source: "shadcn",
          isOriginal23: true,
          description: "Circular user avatar with initials, status dot, and optional stacked group.",
          referenceUrl: "https://ui.shadcn.com/docs/components/avatar",
          variants: ["Single", "With Label", "Avatar Group"],
          defaultVariant: "Single",
          interactiveFeatures: ["Switch initials/variants"],
          responsiveNotes: "48x48 fixed circle avatar with optional Fill-width profile metadata row.",
          tags: ["user", "profile", "initials"]
        },
        {
          id: "table",
          name: "Table",
          category: "data",
          source: "shadcn",
          isOriginal23: true,
          description: "Structured invoice table with header row, status cells, and aligned currency column.",
          referenceUrl: "https://ui.shadcn.com/docs/components/table",
          variants: ["Invoices", "Striped"],
          defaultVariant: "Invoices",
          interactiveFeatures: ["Click rows to highlight", "Sort header toggle in preview"],
          responsiveNotes: "Rows and column cells all use Fill horizontal sizing so columns scale evenly.",
          tags: ["grid", "invoices", "rows"]
        },
        {
          id: "pagination",
          name: "Pagination",
          category: "navigation",
          source: "shadcn",
          isOriginal23: true,
          isAtom: true,
          description: "Page navigation bar with Previous, numbered page pills, and Next controls.",
          referenceUrl: "https://ui.shadcn.com/docs/components/pagination",
          variants: ["Compact", "With Labels"],
          defaultVariant: "Compact",
          interactiveFeatures: ["Click page numbers & prev/next to navigate"],
          responsiveNotes: "Centered horizontal Auto Layout wraps/centers smoothly inside any frame width.",
          tags: ["pages", "pager", "nav"]
        },
        {
          id: "login",
          name: "Sign-in form",
          category: "templates",
          source: "shadcn",
          isOriginal23: true,
          description: "Complete authentication card with OAuth button, divider, email/password fields, and CTA.",
          referenceUrl: "https://ui.shadcn.com/blocks/authentication",
          variants: ["Card", "Minimal"],
          defaultVariant: "Card",
          interactiveFeatures: ["Live email/password typing", "Submit validation feedback"],
          responsiveNotes: "Full vertical Auto Layout stack where every button, divider, and input fills container width.",
          tags: ["auth", "login", "template", "block"]
        },
        {
          id: "pricing",
          name: "Pricing card",
          category: "templates",
          source: "shadcn",
          isOriginal23: true,
          description: "Subscription tier card with price display, included feature checklist, and CTA.",
          referenceUrl: "https://ui.shadcn.com/docs/components/card",
          variants: ["Pro Tier", "Highlighted"],
          defaultVariant: "Pro Tier",
          interactiveFeatures: ["Billing cycle toggle preview", "CTA feedback"],
          responsiveNotes: "All checklist items and CTA button stretch fluidly with Fill width.",
          tags: ["billing", "plan", "saas", "template"]
        },
        {
          id: "settings",
          name: "Settings panel",
          category: "templates",
          source: "shadcn",
          isOriginal23: true,
          description: "Notification preferences card with toggle switches, dividers, and save button.",
          referenceUrl: "https://ui.shadcn.com/docs/components/switch",
          variants: ["Notifications", "Compact"],
          defaultVariant: "Notifications",
          interactiveFeatures: ["Toggle switches live", "Save confirmation"],
          responsiveNotes: "Each setting row uses Space-Between Fill layout with wrapping descriptions.",
          tags: ["preferences", "toggles", "template"]
        },
        {
          id: "dashboard",
          name: "Dashboard overview",
          category: "templates",
          source: "shadcn",
          isOriginal23: true,
          description: "Workspace overview combining KPI metric cards and a responsive recent invoices table.",
          referenceUrl: "https://ui.shadcn.com/blocks/dashboard",
          variants: ["Single KPI + Table", "2-Column KPIs + Table"],
          defaultVariant: "Single KPI + Table",
          interactiveFeatures: ["Interactive table row selection", "Metric range filter preview"],
          responsiveNotes: "KPI cards and table rows use Fill sizing so the dashboard scales from 360px to 1200px.",
          tags: ["analytics", "metrics", "admin", "template"]
        }
      ];
    }
  });

  // src/catalog/shadcn.ts
  var SHADCN_IMPORTED;
  var init_shadcn = __esm({
    "src/catalog/shadcn.ts"() {
      "use strict";
      SHADCN_IMPORTED = [
        {
          id: "alert-dialog-button",
          name: "Alert dialog button",
          category: "overlays",
          source: "shadcn",
          description: "Action trigger button paired with an interruptive confirmation alert dialog.",
          referenceUrl: "https://ui.shadcn.com/docs/components/alert-dialog",
          variants: ["Trigger + Open Dialog", "Trigger Only"],
          defaultVariant: "Trigger + Open Dialog",
          interactiveFeatures: ["Click button to open alert dialog", "Cancel or Confirm destructive action"],
          responsiveNotes: "Trigger hugs width; modal card and footer buttons scale across frame sizes.",
          tags: ["alert", "dialog", "button", "confirm", "delete", "modal"]
        },
        {
          id: "attachment",
          name: "Attachment",
          category: "forms",
          source: "shadcn",
          description: "File upload dropzone and removable file attachment chips with size & type badges.",
          referenceUrl: "https://ui.shadcn.com/docs/components/attachment",
          variants: ["Dropzone + Files", "File Chips Only", "Compact Upload"],
          defaultVariant: "Dropzone + Files",
          interactiveFeatures: ["Click to attach sample file", "Remove attached files"],
          responsiveNotes: "Dropzone and file rows use Fill horizontal sizing with right-aligned remove buttons.",
          tags: ["file", "upload", "dropzone", "attachments", "clip"]
        },
        {
          id: "bubble",
          name: "Chat bubble",
          category: "display",
          source: "shadcn",
          description: "Conversational user and assistant message bubbles with avatar, timestamp, and quick actions.",
          referenceUrl: "https://ui.shadcn.com/docs/components/bubble",
          variants: ["Assistant + User", "Assistant Only"],
          defaultVariant: "Assistant + User",
          interactiveFeatures: ["Click Copy or Helpful/Like reaction buttons"],
          responsiveNotes: "Message bubbles wrap cleanly inside Fill-width chat rows.",
          tags: ["chat", "ai", "message", "conversation"]
        },
        {
          id: "marker",
          name: "Marker",
          category: "feedback",
          source: "shadcn",
          description: "Status marker dots, live pulse indicators, and notification count badges.",
          referenceUrl: "https://ui.shadcn.com/docs/components/marker",
          variants: ["Status List", "Inline Dot"],
          defaultVariant: "Status List",
          interactiveFeatures: ["Cycle status between Online, Busy, and Offline"],
          responsiveNotes: "Fixed 8x8 dot paired with Fill-width status label and timestamp.",
          tags: ["dot", "status", "indicator", "online", "live"]
        },
        {
          id: "message",
          name: "Message composer",
          category: "forms",
          source: "shadcn",
          description: "AI & chat prompt composer with multi-line input, attachment trigger, model pill, and send CTA.",
          referenceUrl: "https://ui.shadcn.com/docs/components/message",
          variants: ["Full Composer", "Compact"],
          defaultVariant: "Full Composer",
          interactiveFeatures: ["Type prompt & send message", "Toggle attachment chip"],
          responsiveNotes: "Input area fills width; toolbar spaces attachment/model pills opposite Send.",
          tags: ["prompt", "chat", "input", "ai", "composer"]
        },
        {
          id: "native-select",
          name: "Native select",
          category: "forms",
          source: "shadcn",
          description: "Accessible OS-native select control styled with shadcn borders and helper text.",
          referenceUrl: "https://ui.shadcn.com/docs/components/native-select",
          variants: ["Default", "With Helper"],
          defaultVariant: "Default",
          interactiveFeatures: ["Pick option from native dropdown"],
          responsiveNotes: "Select field fills container width cleanly.",
          tags: ["select", "dropdown", "form", "native"]
        },
        {
          id: "questionnaire",
          name: "Questionnaire",
          category: "forms",
          source: "shadcn",
          description: "Structured multi-choice question card with progress indicator, options, and Next/Submit footer.",
          referenceUrl: "https://ui.shadcn.com/docs/components/questionnaire",
          variants: ["Single Choice", "Multi Step"],
          defaultVariant: "Single Choice",
          interactiveFeatures: ["Select answers", "Step forward/back through questions"],
          responsiveNotes: "Option cards fill width and stack cleanly on 320px\u20131200px frames.",
          tags: ["survey", "quiz", "onboarding", "form"]
        },
        {
          id: "trace",
          name: "Trace",
          category: "data",
          source: "shadcn",
          description: "Vertical execution trace / timeline showing step statuses, durations, and details.",
          referenceUrl: "https://ui.shadcn.com/docs/components/trace",
          variants: ["Completed + Active", "With Error Step"],
          defaultVariant: "Completed + Active",
          interactiveFeatures: ["Click trace steps to inspect step timing & payload"],
          responsiveNotes: "Left connector rail stays fixed while step title & duration rows fill width.",
          tags: ["timeline", "steps", "logs", "execution", "ai"]
        },
        {
          id: "alert-dialog",
          name: "Alert dialog",
          category: "overlays",
          source: "shadcn",
          description: "Interruptive confirmation modal with destructive or primary action buttons.",
          referenceUrl: "https://ui.shadcn.com/docs/components/alert-dialog",
          variants: ["Destructive", "Default"],
          defaultVariant: "Destructive",
          interactiveFeatures: ["Open confirmation dialog", "Cancel or confirm action"],
          responsiveNotes: "Header text fills width; footer buttons right-align or stack cleanly.",
          tags: ["confirm", "delete", "modal"]
        },
        {
          id: "aspect-ratio",
          name: "Aspect ratio",
          category: "layout",
          source: "shadcn",
          description: "Proportional media placeholder frame with ratio badge and caption.",
          referenceUrl: "https://ui.shadcn.com/docs/components/aspect-ratio",
          variants: ["16:9", "4:3", "1:1"],
          defaultVariant: "16:9",
          interactiveFeatures: ["Switch aspect ratio preset"],
          responsiveNotes: "Container uses Fill width with proportional preview surface.",
          tags: ["media", "video", "image", "ratio", "ratios", "aspect ratios"]
        },
        {
          id: "breadcrumb",
          name: "Breadcrumb",
          category: "navigation",
          source: "shadcn",
          description: "Hierarchical path trail with interactive parent links and current page marker.",
          referenceUrl: "https://ui.shadcn.com/docs/components/breadcrumb",
          variants: ["Default", "With Ellipsis"],
          defaultVariant: "Default",
          interactiveFeatures: ["Click trail segments to navigate"],
          responsiveNotes: "Horizontal Auto Layout hugs items with Wrap enabled for narrow frames.",
          tags: ["path", "hierarchy", "nav"]
        },
        {
          id: "button-group",
          name: "Button group",
          category: "actions",
          source: "shadcn",
          description: "Connected segmented action buttons and split dropdown button group.",
          referenceUrl: "https://ui.shadcn.com/docs/components/button-group",
          variants: ["Segmented", "Split Action"],
          defaultVariant: "Segmented",
          interactiveFeatures: ["Click grouped buttons", "Open split action menu"],
          responsiveNotes: "Group container hugs or fills with seamless 1px internal dividers.",
          tags: ["toolbar", "split", "actions"]
        },
        {
          id: "calendar",
          name: "Calendar",
          category: "data",
          source: "shadcn",
          description: "Monthly date grid with weekday headers, selected day highlight, and month nav.",
          referenceUrl: "https://ui.shadcn.com/docs/components/calendar",
          variants: ["Single Date", "Range Selection"],
          defaultVariant: "Single Date",
          interactiveFeatures: ["Click days to select", "Navigate prev/next month"],
          responsiveNotes: "7-column Auto Layout grid where each day cell fills equal column width.",
          tags: ["date", "month", "schedule"]
        },
        {
          id: "carousel",
          name: "Carousel",
          category: "display",
          source: "shadcn",
          description: "Slide deck container with previous/next controls, slide cards, and index indicator.",
          referenceUrl: "https://ui.shadcn.com/docs/components/carousel",
          variants: ["Single Card", "Multi Slide"],
          defaultVariant: "Single Card",
          interactiveFeatures: ["Prev / Next slide navigation", "Dot pagination"],
          responsiveNotes: "Slide stage fills width; controls center below or flank sides.",
          tags: ["slider", "slides", "gallery"]
        },
        {
          id: "chart",
          name: "Chart",
          category: "data",
          source: "shadcn",
          defaultWidth: 520,
          description: "Responsive bar chart card built from editable Figma vector/frame bars and axis labels.",
          referenceUrl: "https://ui.shadcn.com/docs/components/chart",
          variants: ["Bar Chart", "Stacked Bars"],
          defaultVariant: "Bar Chart",
          interactiveFeatures: ["Hover/click bars to inspect values", "Switch Desktop/Mobile series"],
          responsiveNotes: "Chart columns use Fill horizontal spacing so bars redistribute smoothly across widths.",
          figmaLimitation: "Static editable Figma frames; dynamic hover tooltips are interactive in preview only.",
          tags: ["analytics", "bar", "graph", "metrics"]
        },
        {
          id: "code-block",
          name: "Code block",
          category: "display",
          source: "shadcn",
          description: "Syntax-styled code snippet container with filename header and copy action.",
          referenceUrl: "https://ui.shadcn.com/docs/components/code-block",
          variants: ["With Header", "Minimal"],
          defaultVariant: "With Header",
          interactiveFeatures: ["Copy code to clipboard feedback"],
          responsiveNotes: "Header uses Space-Between Fill layout; code lines wrap cleanly.",
          tags: ["code", "snippet", "developer"]
        },
        {
          id: "collapsible",
          name: "Collapsible",
          category: "layout",
          source: "shadcn",
          description: "Single-toggle expandable panel showing starred repositories or extra rows.",
          referenceUrl: "https://ui.shadcn.com/docs/components/collapsible",
          variants: ["Expanded", "Collapsed"],
          defaultVariant: "Expanded",
          supportsStateToggle: true,
          interactiveFeatures: ["Toggle expand/collapse"],
          responsiveNotes: "Header bar and stacked item boxes fill parent width.",
          tags: ["toggle", "disclosure", "expand"]
        },
        {
          id: "combobox",
          name: "Combobox",
          category: "forms",
          source: "shadcn",
          description: "Searchable autocomplete select input with filterable framework options.",
          referenceUrl: "https://ui.shadcn.com/docs/components/combobox",
          variants: ["Closed", "Dropdown Open"],
          defaultVariant: "Dropdown Open",
          interactiveFeatures: ["Open popover", "Type to filter frameworks", "Select option"],
          responsiveNotes: "Trigger button and dropdown surface share Fill horizontal width.",
          tags: ["autocomplete", "search", "select"]
        },
        {
          id: "command",
          name: "Command",
          category: "navigation",
          source: "shadcn",
          description: "Command palette dialog with live search bar, grouped commands, and Kbd shortcuts.",
          referenceUrl: "https://ui.shadcn.com/docs/components/command",
          variants: ["Palette", "Compact"],
          defaultVariant: "Palette",
          interactiveFeatures: ["Type to filter commands", "Click command items"],
          responsiveNotes: "Search row and every command item row fill width with right-aligned shortcut badges.",
          tags: ["cmdk", "search", "palette", "spotlight"]
        },
        {
          id: "context-menu",
          name: "Context menu",
          category: "overlays",
          source: "shadcn",
          description: "Right-click target surface paired with contextual action menu and shortcut hints.",
          referenceUrl: "https://ui.shadcn.com/docs/components/context-menu",
          variants: ["With Menu Open", "Target Only"],
          defaultVariant: "With Menu Open",
          interactiveFeatures: ["Right-click or click target to open/close menu", "Select action"],
          responsiveNotes: "Target zone fills width; floating menu rows align cleanly.",
          tags: ["right-click", "menu", "shortcuts"]
        },
        {
          id: "data-table",
          name: "Data table",
          category: "data",
          source: "shadcn",
          description: "Full data table with filter input, column visibility pill, checkboxes, and pagination.",
          referenceUrl: "https://ui.shadcn.com/docs/components/data-table",
          variants: ["Full Toolbar", "Compact"],
          defaultVariant: "Full Toolbar",
          interactiveFeatures: ["Filter rows by email", "Toggle row checkboxes", "Paginate"],
          responsiveNotes: "Toolbar, table rows, and columns use Fill sizing to adapt smoothly.",
          tags: ["table", "filter", "crud", "grid"]
        },
        {
          id: "date-picker",
          name: "Date picker",
          category: "forms",
          source: "shadcn",
          description: "Date trigger button paired with optional inline calendar popover.",
          referenceUrl: "https://ui.shadcn.com/docs/components/date-picker",
          variants: ["Trigger + Popover", "Trigger Only"],
          defaultVariant: "Trigger + Popover",
          interactiveFeatures: ["Open/close calendar popover", "Pick date"],
          responsiveNotes: "Trigger button and popover surface both adapt to frame width.",
          tags: ["date", "calendar", "input"]
        },
        {
          id: "drawer",
          name: "Drawer",
          category: "overlays",
          source: "shadcn",
          description: "Bottom sheet drawer with drag handle, goal counter layout, and action footer.",
          referenceUrl: "https://ui.shadcn.com/docs/components/drawer",
          variants: ["Goal Sheet", "Simple"],
          defaultVariant: "Goal Sheet",
          interactiveFeatures: ["Open/close drawer in preview", "Increment/decrement goal value"],
          responsiveNotes: "Drag handle centers horizontally; content and CTA buttons fill width.",
          tags: ["bottom-sheet", "mobile", "modal"]
        },
        {
          id: "empty",
          name: "Empty",
          category: "feedback",
          source: "shadcn",
          description: "Centered empty state placeholder with icon badge, heading, copy, and action.",
          referenceUrl: "https://ui.shadcn.com/docs/components/empty",
          variants: ["Dashed", "Card"],
          defaultVariant: "Dashed",
          interactiveFeatures: ["Click primary CTA button"],
          responsiveNotes: "Centered vertical Auto Layout with Fill-width wrapping text.",
          tags: ["zero-state", "no-results", "placeholder"]
        },
        {
          id: "field",
          name: "Field",
          category: "forms",
          source: "shadcn",
          description: "Unified form field wrapper with label, input, helper description, and error state.",
          referenceUrl: "https://ui.shadcn.com/docs/components/field",
          variants: ["Valid", "Error"],
          defaultVariant: "Valid",
          interactiveFeatures: ["Live input editing", "Toggle validation error"],
          responsiveNotes: "Every sub-element uses Fill horizontal and Hug vertical Auto Layout.",
          tags: ["form", "validation", "label"]
        },
        {
          id: "hover-card",
          name: "Hover card",
          category: "overlays",
          source: "shadcn",
          description: "Rich profile preview popover triggered by hovering or clicking a handle link.",
          referenceUrl: "https://ui.shadcn.com/docs/components/hover-card",
          variants: ["Open", "Trigger Only"],
          defaultVariant: "Open",
          interactiveFeatures: ["Hover/click trigger to reveal card"],
          responsiveNotes: "Avatar stays fixed 40x40 while profile bio column fills remaining space.",
          tags: ["popover", "profile", "preview"]
        },
        {
          id: "input-group",
          name: "Input group",
          category: "forms",
          source: "shadcn",
          description: "Composite input with prefix icon/domain addon and trailing action button.",
          referenceUrl: "https://ui.shadcn.com/docs/components/input-group",
          variants: ["Prefix + Button", "Search + Kbd"],
          defaultVariant: "Prefix + Button",
          interactiveFeatures: ["Type inside input", "Click trailing submit button"],
          responsiveNotes: "Input field uses Fill horizontal sizing between fixed prefix and trailing addons.",
          tags: ["addon", "url", "search", "form"]
        },
        {
          id: "input-otp",
          name: "Input OTP",
          category: "forms",
          source: "shadcn",
          description: "6-digit verification code input split into two grouped 3-slot boxes.",
          referenceUrl: "https://ui.shadcn.com/docs/components/input-otp",
          variants: ["Filled", "Empty"],
          defaultVariant: "Filled",
          interactiveFeatures: ["Type digits with auto-advance", "Backspace navigation"],
          responsiveNotes: "Centered slot groups with consistent gap and crisp focus border.",
          tags: ["2fa", "verification", "code", "pin"]
        },
        {
          id: "item",
          name: "Item",
          category: "display",
          source: "shadcn",
          description: "Versatile list item row with leading icon/avatar, title, subtitle, and trailing action.",
          referenceUrl: "https://ui.shadcn.com/docs/components/item",
          variants: ["Outline", "Muted"],
          defaultVariant: "Outline",
          interactiveFeatures: ["Click row or trailing action"],
          responsiveNotes: "Content stack uses Fill horizontal sizing between fixed leading/trailing slots.",
          tags: ["list", "row", "media"]
        },
        {
          id: "kbd",
          name: "Kbd",
          category: "display",
          source: "shadcn",
          description: "Keyboard shortcut keycap badges and shortcut combination hints.",
          referenceUrl: "https://ui.shadcn.com/docs/components/kbd",
          variants: ["Shortcut Bar", "Keycaps"],
          defaultVariant: "Shortcut Bar",
          interactiveFeatures: ["Click shortcut pills to test trigger"],
          responsiveNotes: "Keycaps hug their glyph width inside a Fill-width reference row.",
          tags: ["keyboard", "hotkey", "shortcut"]
        },
        {
          id: "label",
          name: "Label",
          category: "forms",
          source: "shadcn",
          description: "Accessible form label with required indicator and inline control pairing.",
          referenceUrl: "https://ui.shadcn.com/docs/components/label",
          variants: ["With Required", "Inline Checkbox"],
          defaultVariant: "With Required",
          interactiveFeatures: ["Click label to focus/toggle paired control"],
          responsiveNotes: "Text wraps cleanly inside Fill container.",
          tags: ["typography", "form", "field"]
        },
        {
          id: "menubar",
          name: "Menubar",
          category: "navigation",
          source: "shadcn",
          description: "Desktop-style top menu bar (File, Edit, View, Profiles) with expandable menu.",
          referenceUrl: "https://ui.shadcn.com/docs/components/menubar",
          variants: ["With Open Menu", "Bar Only"],
          defaultVariant: "With Open Menu",
          interactiveFeatures: ["Click top menu triggers to switch open menu"],
          responsiveNotes: "Menu bar hugs items inside a Fill-width border surface.",
          tags: ["toolbar", "desktop", "menu"]
        },
        {
          id: "navigation-menu",
          name: "Navigation menu",
          category: "navigation",
          source: "shadcn",
          description: "Top site navigation with mega-menu dropdown panel and link grid.",
          referenceUrl: "https://ui.shadcn.com/docs/components/navigation-menu",
          variants: ["Mega Menu Open", "Links Bar"],
          defaultVariant: "Mega Menu Open",
          interactiveFeatures: ["Click nav triggers to toggle mega-menu panel"],
          responsiveNotes: "Nav items wrap cleanly; dropdown panel fills container width.",
          tags: ["header", "navbar", "mega-menu"]
        },
        {
          id: "popover",
          name: "Popover",
          category: "overlays",
          source: "shadcn",
          description: "Floating dimensions settings popover anchored to an action trigger button.",
          referenceUrl: "https://ui.shadcn.com/docs/components/popover",
          variants: ["Open", "Closed"],
          defaultVariant: "Open",
          interactiveFeatures: ["Click trigger to toggle popover", "Edit dimension values"],
          responsiveNotes: "Key-value input rows use Space-Between alignment with Fill labels.",
          tags: ["floating", "panel", "settings"]
        },
        {
          id: "resizable",
          name: "Resizable",
          category: "layout",
          source: "shadcn",
          description: "Split-pane layout container with draggable divider handle in preview.",
          referenceUrl: "https://ui.shadcn.com/docs/components/resizable",
          variants: ["Horizontal Split", "Vertical Split"],
          defaultVariant: "Horizontal Split",
          interactiveFeatures: ["Adjust split ratio with preset/slider in preview"],
          responsiveNotes: "Split panels use Fill sizing flanking a 2px divider handle.",
          tags: ["split", "panes", "layout"]
        },
        {
          id: "scroll-area",
          name: "Scroll area",
          category: "layout",
          source: "shadcn",
          description: "Scrollable list container with visible custom scrollbar thumb and tag dividers.",
          referenceUrl: "https://ui.shadcn.com/docs/components/scroll-area",
          variants: ["Tags List", "Horizontal"],
          defaultVariant: "Tags List",
          interactiveFeatures: ["Scrollable tag list in preview"],
          responsiveNotes: "List column fills width alongside a fixed 6px scrollbar track.",
          tags: ["scroll", "list", "overflow"]
        },
        {
          id: "separator",
          name: "Separator",
          category: "layout",
          source: "shadcn",
          description: "Clean horizontal and vertical hairline dividers separating content sections.",
          referenceUrl: "https://ui.shadcn.com/docs/components/separator",
          variants: ["Section + Inline", "Horizontal Only"],
          defaultVariant: "Section + Inline",
          interactiveFeatures: ["Inspect horizontal & vertical spacing"],
          responsiveNotes: "Horizontal divider uses Fill width; vertical divider stretches 16px tall.",
          tags: ["divider", "hr", "line"]
        },
        {
          id: "sheet",
          name: "Sheet",
          category: "overlays",
          source: "shadcn",
          description: "Slide-over side panel for editing profile or workspace details.",
          referenceUrl: "https://ui.shadcn.com/docs/components/sheet",
          variants: ["Right Drawer", "With Trigger"],
          defaultVariant: "Right Drawer",
          interactiveFeatures: ["Open/close side sheet", "Edit inputs & save"],
          responsiveNotes: "Panel content uses Fill horizontal sizing and pushed footer action.",
          tags: ["drawer", "sidebar", "panel"]
        },
        {
          id: "sidebar",
          name: "Sidebar",
          category: "navigation",
          source: "shadcn",
          description: "Application sidebar navigation with workspace switcher, nav groups, and user footer.",
          referenceUrl: "https://ui.shadcn.com/docs/components/sidebar",
          variants: ["Expanded", "Compact"],
          defaultVariant: "Expanded",
          interactiveFeatures: ["Click nav items", "Collapse/expand sidebar in preview"],
          responsiveNotes: "Nav items fill sidebar width with active pill highlight.",
          tags: ["app-shell", "nav", "menu"]
        },
        {
          id: "skeleton",
          name: "Skeleton",
          category: "feedback",
          source: "shadcn",
          description: "Neutral loading placeholder mimicking an avatar, headline, and card lines.",
          referenceUrl: "https://ui.shadcn.com/docs/components/skeleton",
          variants: ["Profile Row", "Card Skeleton"],
          defaultVariant: "Profile Row",
          interactiveFeatures: ["Toggle pulse shimmer in preview"],
          responsiveNotes: "Text skeleton bars use Fill width next to fixed 48x48 circle.",
          tags: ["loading", "placeholder", "shimmer"]
        },
        {
          id: "slider",
          name: "Slider",
          category: "forms",
          source: "shadcn",
          description: "Range slider track with active fill bar, circular thumb, and live value readout.",
          referenceUrl: "https://ui.shadcn.com/docs/components/slider",
          variants: ["Default", "With Value Label"],
          defaultVariant: "With Value Label",
          interactiveFeatures: ["Drag slider to change percentage"],
          responsiveNotes: "Track fills container width cleanly.",
          tags: ["range", "volume", "input"]
        },
        {
          id: "spinner",
          name: "Spinner",
          category: "feedback",
          source: "shadcn",
          description: "Loading indicator paired with status label and button loading state.",
          referenceUrl: "https://ui.shadcn.com/docs/components/spinner",
          variants: ["Inline Row", "Inside Button"],
          defaultVariant: "Inline Row",
          interactiveFeatures: ["Animated spin in preview"],
          responsiveNotes: "Horizontal Auto Layout centers spinner beside Fill-width status text.",
          tags: ["loader", "busy", "async"]
        },
        {
          id: "toast",
          name: "Toast (Sonner)",
          category: "feedback",
          source: "shadcn",
          description: "Floating notification toast with title, timestamp, and Undo action button.",
          referenceUrl: "https://ui.shadcn.com/docs/components/sonner",
          variants: ["With Action", "Success"],
          defaultVariant: "With Action",
          interactiveFeatures: ["Trigger toast notification", "Click Undo"],
          responsiveNotes: "Message stack fills width left of the compact Undo button.",
          tags: ["sonner", "notification", "snackbar"]
        },
        {
          id: "toggle",
          name: "Toggle",
          category: "actions",
          source: "shadcn",
          description: "Two-state pressable formatting button (Bold / Italic / Pin).",
          referenceUrl: "https://ui.shadcn.com/docs/components/toggle",
          variants: ["Pressed", "Default"],
          defaultVariant: "Pressed",
          interactiveFeatures: ["Click to toggle pressed state"],
          responsiveNotes: "Button hugs content with crisp border/fill states.",
          tags: ["button", "formatting", "state"]
        },
        {
          id: "toggle-group",
          name: "Toggle group",
          category: "actions",
          source: "shadcn",
          description: "Grouped formatting toggles (B / I / U / Alignment) with single or multi-select.",
          referenceUrl: "https://ui.shadcn.com/docs/components/toggle-group",
          variants: ["Text Formatting", "View Mode"],
          defaultVariant: "Text Formatting",
          interactiveFeatures: ["Toggle individual formatting buttons"],
          responsiveNotes: "Group wraps/hugs buttons with even 4px gap.",
          tags: ["toolbar", "editor", "buttons"]
        },
        {
          id: "tooltip",
          name: "Tooltip",
          category: "overlays",
          source: "shadcn",
          description: "Compact inverse tooltip bubble paired with an icon or button trigger.",
          referenceUrl: "https://ui.shadcn.com/docs/components/tooltip",
          variants: ["Visible", "Hover Trigger"],
          defaultVariant: "Visible",
          interactiveFeatures: ["Hover/focus trigger to show tooltip"],
          responsiveNotes: "Tooltip bubble hugs text content cleanly above trigger.",
          tags: ["hint", "hover", "info"]
        },
        {
          id: "typography",
          name: "Typography",
          category: "display",
          source: "shadcn",
          description: "Editorial type scale showcase (H1, lead, body, blockquote, inline code).",
          referenceUrl: "https://ui.shadcn.com/docs/components/typography",
          variants: ["Article Scale", "Compact"],
          defaultVariant: "Article Scale",
          interactiveFeatures: ["Inspect type hierarchy across widths"],
          responsiveNotes: "All text layers use Fill width and HEIGHT auto-resize so paragraphs reflow cleanly.",
          tags: ["fonts", "headings", "prose"]
        },
        {
          id: "signup-block",
          name: "Sign-up block",
          category: "templates",
          source: "shadcn",
          description: "Full registration form block with first/last name row, email, password, and OAuth.",
          referenceUrl: "https://ui.shadcn.com/blocks/authentication",
          variants: ["Card", "Compact"],
          defaultVariant: "Card",
          interactiveFeatures: ["Fill out registration inputs", "Submit validation"],
          responsiveNotes: "Two-column name row uses equal Fill inputs inside a full-width card.",
          tags: ["auth", "register", "block", "template"]
        },
        {
          id: "sidebar-layout",
          name: "Sidebar app shell",
          category: "templates",
          source: "shadcn",
          description: "Two-pane application shell combining collapsible sidebar, breadcrumb header, and cards.",
          referenceUrl: "https://ui.shadcn.com/blocks/sidebar",
          variants: ["Default Shell", "Compact"],
          defaultVariant: "Default Shell",
          interactiveFeatures: ["Switch sidebar sections", "Toggle sidebar collapse"],
          responsiveNotes: "Fixed 180px sidebar paired with Fill-width main content column.",
          tags: ["layout", "admin", "shell", "block"]
        }
      ];
    }
  });

  // src/catalog/chanhdai.ts
  var CHANDAI_IMPORTED;
  var init_chanhdai = __esm({
    "src/catalog/chanhdai.ts"() {
      "use strict";
      CHANDAI_IMPORTED = [
        {
          id: "bookshelf",
          name: "Bookshelf",
          category: "display",
          source: "chanhdai",
          description: "Interactive single-row shelf displaying book spines that lift and reveal flat covers on selection, inspired by Chanh Dai.",
          referenceUrl: "https://chanhdai.com/components/bookshelf",
          variants: ["Featured Cover Open", "Spines Row"],
          defaultVariant: "Featured Cover Open",
          interactiveFeatures: ["Click any book spine to open cover & details", "Hover lift animation"],
          responsiveNotes: "Shelf row uses Fill horizontal sizing with Hug-height spines and an expandable active cover card.",
          figmaLimitation: "Spring hover lift physics are simulated in preview; Figma renders an editable static selected-book layout.",
          tags: ["books", "reading", "shelf", "chanhdai", "chandei"]
        },
        {
          id: "apple-carousel",
          name: "Apple carousel",
          category: "display",
          source: "chanhdai",
          description: "Apple-style feature card carousel with category eyebrow, bold headline, peeking card, and dot indicators.",
          referenceUrl: "https://chanhdai.com/components/apple-carousel",
          variants: ["Dark Feature", "Light Feature"],
          defaultVariant: "Dark Feature",
          interactiveFeatures: ["Navigate slides with Next/Prev & indicator pills"],
          responsiveNotes: "Primary feature card fills container width while peeking card aligns neatly.",
          tags: ["apple", "carousel", "showcase", "chanhdai"]
        },
        {
          id: "code-block-command",
          name: "Code block command",
          category: "display",
          source: "chanhdai",
          description: "CLI install command card with package manager tabs (pnpm, npm, yarn, bun) and copy button.",
          referenceUrl: "https://chanhdai.com/components/code-block-command",
          variants: ["pnpm", "npm", "bun"],
          defaultVariant: "pnpm",
          interactiveFeatures: ["Switch package managers", "Click copy button for Copied! feedback"],
          responsiveNotes: "Tab header uses Space-Between Fill layout; command row fills width.",
          tags: ["cli", "install", "npm", "pnpm", "chanhdai"]
        },
        {
          id: "copy-button",
          name: "Copy button",
          category: "actions",
          source: "chanhdai",
          description: "Compact clipboard action pill that transitions between Copy and Copied confirmation.",
          referenceUrl: "https://chanhdai.com/components/copy-button",
          variants: ["Outline", "Ghost"],
          defaultVariant: "Outline",
          interactiveFeatures: ["Click to copy & see temporary checkmark state"],
          responsiveNotes: "Hug horizontal button inside a responsive showcase container.",
          tags: ["clipboard", "action", "chanhdai"]
        },
        {
          id: "consent-manager",
          name: "Consent manager",
          category: "overlays",
          source: "chanhdai",
          description: "Privacy & cookie consent card with Essential, Analytics, and Marketing switches.",
          referenceUrl: "https://chanhdai.com/components/consent-manager",
          variants: ["Preferences Card", "Minimal Banner"],
          defaultVariant: "Preferences Card",
          interactiveFeatures: ["Toggle cookie categories", "Accept all or Save preferences"],
          responsiveNotes: "Toggle rows and dual action footer use Fill horizontal sizing.",
          tags: ["cookies", "gdpr", "privacy", "chanhdai"]
        },
        {
          id: "github-contributions",
          name: "GitHub contributions",
          category: "data",
          source: "chanhdai",
          description: "Yearly activity heatmap grid with 5-level green intensity cells and contribution summary.",
          referenceUrl: "https://chanhdai.com/components/github-contributions",
          variants: ["16-Week Compact", "24-Week Wide"],
          defaultVariant: "16-Week Compact",
          interactiveFeatures: ["Hover/click cells to inspect daily contribution count"],
          responsiveNotes: "Week columns distribute evenly across Fill width with clean 3px cell gaps.",
          tags: ["heatmap", "activity", "graph", "chanhdai"]
        },
        {
          id: "github-stars",
          name: "GitHub stars",
          category: "display",
          source: "chanhdai",
          description: "Compact repository star counter pill with GitHub badge and formatted star total.",
          referenceUrl: "https://chanhdai.com/components/github-stars",
          variants: ["Pill", "With Repo Name"],
          defaultVariant: "Pill",
          interactiveFeatures: ["Click to toggle starred state & increment count"],
          responsiveNotes: "Pill hugs icon, label, and counter cleanly.",
          tags: ["repo", "counter", "badge", "chanhdai"]
        },
        {
          id: "ipod-classic",
          name: "iPod classic",
          category: "display",
          source: "chanhdai",
          description: "Retro metallic handheld music player with LCD Now Playing screen and tactile click wheel.",
          referenceUrl: "https://chanhdai.com/components/ipod-classic",
          variants: ["Silver", "Graphite"],
          defaultVariant: "Silver",
          interactiveFeatures: ["Play/Pause, Next/Prev track on click wheel"],
          responsiveNotes: "Centered device frame scales cleanly inside any outer component width.",
          tags: ["music", "player", "retro", "skeuomorphic", "chanhdai"]
        },
        {
          id: "payment-card",
          name: "Payment card",
          category: "display",
          source: "chanhdai",
          description: "Virtual debit/credit card surface with metallic chip, masked PAN, expiry, and holder name.",
          referenceUrl: "https://chanhdai.com/components/payment-card",
          variants: ["Obsidian", "Minimal Light"],
          defaultVariant: "Obsidian",
          interactiveFeatures: ["Reveal/mask card digits", "Switch card style"],
          responsiveNotes: "Card top, number, and bottom metadata rows use Fill width with Space-Between.",
          tags: ["credit-card", "fintech", "billing", "chanhdai"]
        },
        {
          id: "pull-quote",
          name: "Pull quote",
          category: "display",
          source: "chanhdai",
          description: "Editorial blockquote with vertical accent rule, large serif-feel quote copy, and attribution.",
          referenceUrl: "https://chanhdai.com/components/pull-quote",
          variants: ["Left Accent", "Centered"],
          defaultVariant: "Left Accent",
          interactiveFeatures: ["Inspect editorial layout across widths"],
          responsiveNotes: "Quote body text uses Fill width and auto-height wrapping.",
          tags: ["editorial", "blockquote", "typography", "chanhdai"]
        },
        {
          id: "slide-to-unlock",
          name: "Slide to unlock",
          category: "actions",
          source: "chanhdai",
          description: "Classic iOS-inspired pill slider track with arrow knob and unlock confirmation state.",
          referenceUrl: "https://chanhdai.com/components/slide-to-unlock",
          variants: ["Locked", "Unlocked"],
          defaultVariant: "Locked",
          interactiveFeatures: ["Drag or click track to slide and unlock"],
          responsiveNotes: "Track fills container width with centered prompt and fixed 40x40 knob.",
          figmaLimitation: "Spring drag physics and text shimmer run in preview; Figma stores static Locked/Unlocked frame.",
          tags: ["slider", "ios", "gesture", "chanhdai"]
        },
        {
          id: "status-button",
          name: "Status button",
          category: "actions",
          source: "chanhdai",
          description: "Multi-state action button displaying Idle, Loading, Success, or Error indicators.",
          referenceUrl: "https://chanhdai.com/components/status-button",
          variants: ["Idle", "Loading", "Success", "Error"],
          defaultVariant: "Success",
          interactiveFeatures: ["Click to cycle Idle \u2192 Loading \u2192 Success"],
          responsiveNotes: "Button uses Fill or Hug layout with centered icon + label.",
          tags: ["async", "state", "submit", "chanhdai"]
        },
        {
          id: "testimonial",
          name: "Testimonial",
          category: "display",
          source: "chanhdai",
          description: "Social proof quote card with author avatar, verified checkmark, handle, and quote body.",
          referenceUrl: "https://chanhdai.com/components/testimonial",
          variants: ["Card", "Compact"],
          defaultVariant: "Card",
          interactiveFeatures: ["Cycle sample testimonials"],
          responsiveNotes: "Header metadata and quote paragraph fill container width cleanly.",
          tags: ["review", "social-proof", "quote", "chanhdai"]
        },
        {
          id: "testimonials-marquee",
          name: "Testimonials marquee",
          category: "templates",
          source: "chanhdai",
          description: "Multi-card testimonial strip showcasing user reviews side-by-side or stacked.",
          referenceUrl: "https://chanhdai.com/components/testimonials-marquee",
          variants: ["Row Strip", "Stacked"],
          defaultVariant: "Row Strip",
          interactiveFeatures: ["Pause/resume marquee scroll in preview"],
          responsiveNotes: "Cards use equal Fill sizing inside a responsive container.",
          figmaLimitation: "Infinite marquee animation is preview-only; Figma inserts editable static card rows.",
          tags: ["reviews", "marquee", "landing", "chanhdai"]
        },
        {
          id: "theme-switcher",
          name: "Theme switcher",
          category: "navigation",
          source: "chanhdai",
          description: "Segmented pill switcher for System, Light, and Dark appearance modes.",
          referenceUrl: "https://chanhdai.com/components/theme-switcher",
          variants: ["System", "Light", "Dark"],
          defaultVariant: "System",
          interactiveFeatures: ["Click modes to switch active pill"],
          responsiveNotes: "Compact segmented track hugs three equal mode buttons.",
          tags: ["appearance", "dark-mode", "toggle", "chanhdai"]
        },
        {
          id: "work-experience",
          name: "Work experience",
          category: "templates",
          source: "chanhdai",
          description: "Structured career timeline block with company badge, role, dates, highlights, and stack tags.",
          referenceUrl: "https://chanhdai.com/components/work-experience",
          variants: ["Expanded Role", "Summary"],
          defaultVariant: "Expanded Role",
          interactiveFeatures: ["Expand/collapse role bullet details"],
          responsiveNotes: "Role headers, bullet lines, and wrapped skill pills all adapt to container width.",
          tags: ["resume", "timeline", "portfolio", "chanhdai"]
        },
        {
          id: "share-menu",
          name: "Share menu",
          category: "overlays",
          source: "chanhdai",
          description: "Share popover menu with Copy Link, X/Twitter, LinkedIn, and Email actions.",
          referenceUrl: "https://chanhdai.com/components/share-menu",
          variants: ["Menu Open", "Button Only"],
          defaultVariant: "Menu Open",
          interactiveFeatures: ["Open/close share menu", "Click Copy Link"],
          responsiveNotes: "Action rows fill menu width with leading icons.",
          tags: ["social", "copy", "menu", "chanhdai"]
        },
        {
          id: "toc-minimap",
          name: "TOC minimap",
          category: "navigation",
          source: "chanhdai",
          description: "Table of contents outline widget with active heading indicator and progress track.",
          referenceUrl: "https://chanhdai.com/components/toc-minimap",
          variants: ["With Labels", "Minimap Bars"],
          defaultVariant: "With Labels",
          interactiveFeatures: ["Click any heading to move active indicator"],
          responsiveNotes: "Heading rows fill width with indented hierarchy.",
          tags: ["outline", "docs", "scrollspy", "chanhdai"]
        },
        {
          id: "swipe-actions",
          name: "Swipe actions",
          category: "actions",
          source: "chanhdai",
          description: "Mobile list item row revealing trailing Edit and Delete swipe action buttons.",
          referenceUrl: "https://chanhdai.com/components/swipe-actions",
          variants: ["Revealed", "Closed"],
          defaultVariant: "Revealed",
          interactiveFeatures: ["Toggle swipe reveal", "Trigger Edit/Delete feedback"],
          responsiveNotes: "Main message cell fills remaining width left of fixed action pills.",
          tags: ["mobile", "gesture", "list", "chanhdai"]
        },
        {
          id: "react-wheel-picker",
          name: "Wheel picker",
          category: "forms",
          source: "chanhdai",
          description: "iOS-style vertical drum picker with highlighted active selection band.",
          referenceUrl: "https://chanhdai.com/components/react-wheel-picker",
          variants: ["Time / Unit", "Framework"],
          defaultVariant: "Framework",
          interactiveFeatures: ["Click up/down options to spin selection"],
          responsiveNotes: "Centered drum rows fill container width cleanly.",
          tags: ["ios", "drum", "select", "chanhdai"]
        },
        {
          id: "lightbox",
          name: "Lightbox",
          category: "overlays",
          source: "chanhdai",
          description: "Media viewer overlay frame with image stage, caption bar, and prev/next controls.",
          referenceUrl: "https://chanhdai.com/components/lightbox",
          variants: ["Media Frame", "With Thumbnails"],
          defaultVariant: "Media Frame",
          interactiveFeatures: ["Switch slides", "Open/close zoomed view"],
          responsiveNotes: "Header, stage, and caption bar use Fill width.",
          tags: ["gallery", "modal", "image", "chanhdai"]
        },
        {
          id: "line-nav",
          name: "Line nav",
          category: "navigation",
          source: "chanhdai",
          description: "Minimalist horizontal navigation strip with crisp active bottom underline.",
          referenceUrl: "https://chanhdai.com/components/line-nav",
          variants: ["4 Items", "5 Items"],
          defaultVariant: "4 Items",
          interactiveFeatures: ["Click links to slide active underline"],
          responsiveNotes: "Nav bar uses Fill width with evenly spaced Hug items.",
          tags: ["tabs", "navbar", "underline", "chanhdai"]
        },
        {
          id: "glow-card-grid",
          name: "Glow card grid",
          category: "templates",
          source: "chanhdai",
          description: "2x2 bento feature grid with accented borders, icons, titles, and concise descriptions.",
          referenceUrl: "https://chanhdai.com/components/glow-card-grid",
          variants: ["2x2 Grid", "Single Column"],
          defaultVariant: "2x2 Grid",
          interactiveFeatures: ["Hover/click cards to move spotlight highlight"],
          responsiveNotes: "Two-column rows use equal Fill-width cards.",
          figmaLimitation: "Cursor-following radial spotlight is simulated in preview only.",
          tags: ["bento", "cards", "features", "chanhdai"]
        },
        {
          id: "timescale",
          name: "Timescale",
          category: "data",
          source: "chanhdai",
          description: "Horizontal timeline ruler with major/minor ticks, labels, and active scrub marker.",
          referenceUrl: "https://chanhdai.com/components/timescale",
          variants: ["Years", "Hours"],
          defaultVariant: "Years",
          interactiveFeatures: ["Click ticks to move active time marker"],
          responsiveNotes: "Ruler ticks distribute across Fill width.",
          tags: ["timeline", "ruler", "scrub", "chanhdai"]
        },
        {
          id: "carbon-ads",
          name: "Sponsored card",
          category: "display",
          source: "chanhdai",
          description: "Clean developer sponsor / Carbon-style native placement card.",
          referenceUrl: "https://chanhdai.com/components/carbon-ads",
          variants: ["Horizontal", "Compact"],
          defaultVariant: "Horizontal",
          interactiveFeatures: ["Inspect card layout"],
          responsiveNotes: "Thumbnail stays fixed 72x56 while copy stack fills remaining width.",
          tags: ["ad", "sponsor", "banner", "chanhdai"]
        }
      ];
    }
  });

  // src/catalog/design-kits.ts
  var DESIGN_KITS_IMPORTED;
  var init_design_kits = __esm({
    "src/catalog/design-kits.ts"() {
      "use strict";
      DESIGN_KITS_IMPORTED = [
        // Figcomponents (https://www.figcomponents.com/components/free — CC BY 4.0)
        {
          id: "search-bar",
          name: "Search bar",
          category: "forms",
          source: "figcomponents",
          description: "Global search bar with leading icon, clear button, filter pill, and keyboard shortcut badge.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["With Shortcut", "With Filter Pill"],
          defaultVariant: "With Shortcut",
          interactiveFeatures: ["Type query with live clear button", "Click filter chip"],
          responsiveNotes: "Input text fills remaining horizontal space between fixed icon and trailing shortcut.",
          tags: ["search", "filter", "input", "bar", "figcomponents"]
        },
        {
          id: "stepper",
          name: "Stepper",
          category: "navigation",
          source: "figcomponents",
          description: "Multi-step horizontal progress wizard showing completed, active, and upcoming steps.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["3 Steps", "4 Steps"],
          defaultVariant: "4 Steps",
          interactiveFeatures: ["Click steps or Next/Back to advance wizard"],
          responsiveNotes: "Connector lines use Fill horizontal sizing so steps space evenly across any width.",
          tags: ["wizard", "steps", "onboarding", "progress", "figcomponents"]
        },
        {
          id: "tag-input",
          name: "Tag input",
          category: "forms",
          source: "figcomponents",
          description: "Multi-tag chip input with removable pill badges and inline text entry.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["With Tags", "Empty"],
          defaultVariant: "With Tags",
          interactiveFeatures: ["Type tag + Enter to add", "Click \u2715 on tags to remove"],
          responsiveNotes: "Horizontal Auto Layout uses WRAP so chips flow onto new lines at narrow widths.",
          tags: ["chips", "tags", "pills", "input", "multiselect", "figcomponents"]
        },
        {
          id: "stat-card",
          name: "Stat KPI card",
          category: "data",
          source: "figcomponents",
          description: "Dashboard metric card with KPI figure, delta trend pill, and inline mini sparkline.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Positive Trend", "Negative Trend"],
          defaultVariant: "Positive Trend",
          interactiveFeatures: ["Switch time range (7d / 30d / 90d)"],
          responsiveNotes: "Header row spreads title and trend badge; sparkline bars distribute across Fill width.",
          tags: ["kpi", "metric", "analytics", "stat", "card", "figcomponents"]
        },
        {
          id: "rating",
          name: "Star rating",
          category: "forms",
          source: "figcomponents",
          description: "Interactive 5-star rating row with score readout and review count.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["5-Star Interactive", "Compact Badge"],
          defaultVariant: "5-Star Interactive",
          interactiveFeatures: ["Click any star (1\u20135) to set rating"],
          responsiveNotes: "Horizontal Auto Layout hugs stars and aligns review summary cleanly.",
          tags: ["stars", "review", "feedback", "score", "figcomponents"]
        },
        {
          id: "bottom-nav",
          name: "Mobile bottom nav",
          category: "navigation",
          source: "figcomponents",
          description: "iOS/Android mobile tab bar with icons, labels, active highlight, and notification badge.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["4 Tabs", "5 Tabs"],
          defaultVariant: "4 Tabs",
          interactiveFeatures: ["Tap any tab to switch active mobile view"],
          responsiveNotes: "All tab items use equal Fill horizontal sizing across mobile frame widths.",
          tags: ["mobile", "ios", "tab-bar", "navigation", "figcomponents"]
        },
        {
          id: "mobile-header",
          name: "Mobile app bar",
          category: "navigation",
          source: "figcomponents",
          description: "Mobile screen top bar with status bar indicator, back button, centered title, and action.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["With Back & Action", "Large Title"],
          defaultVariant: "With Back & Action",
          interactiveFeatures: ["Click back or trailing action button"],
          responsiveNotes: "Title fills center space between fixed leading/trailing action slots.",
          tags: ["mobile", "ios", "header", "topbar", "appbar", "figcomponents"]
        },
        {
          id: "product-card",
          name: "E-commerce product card",
          category: "templates",
          source: "figcomponents",
          description: "Webshop product card with media slot, discount pill, rating, price, and Add to Cart button.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["With Discount", "Minimal"],
          defaultVariant: "With Discount",
          interactiveFeatures: ["Click Add to Cart for quantity feedback"],
          responsiveNotes: "Image slot, title, and CTA button all use Fill width.",
          tags: ["ecommerce", "shop", "product", "store", "card", "figcomponents"]
        },
        {
          id: "cart-drawer",
          name: "Shopping cart summary",
          category: "templates",
          source: "figcomponents",
          description: "Checkout cart panel with line items, +/- quantity steppers, subtotal, and Checkout button.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["2 Items", "With Promo Code"],
          defaultVariant: "2 Items",
          interactiveFeatures: ["Increment/decrement item quantity & recalculate subtotal"],
          responsiveNotes: "Item rows, divider, and subtotal rows adapt smoothly to frame width.",
          tags: ["cart", "checkout", "ecommerce", "basket", "figcomponents"]
        },
        {
          id: "blog-card",
          name: "Blog article card",
          category: "display",
          source: "figcomponents",
          description: "Editorial post card with cover frame, category tag, headline, excerpt, and author row.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Vertical Card", "Horizontal Split"],
          defaultVariant: "Vertical Card",
          interactiveFeatures: ["Bookmark/save article toggle"],
          responsiveNotes: "Cover frame and text stack adapt cleanly across mobile and desktop widths.",
          tags: ["article", "post", "blog", "content", "figcomponents"]
        },
        // Figmapaste (https://figmapaste.com/)
        {
          id: "timeline",
          name: "Activity timeline",
          category: "data",
          source: "figmapaste",
          description: "Chronological activity feed with node markers, vertical connector line, and timestamps.",
          referenceUrl: "https://figmapaste.com/",
          variants: ["Detailed", "Compact"],
          defaultVariant: "Detailed",
          interactiveFeatures: ["Filter or click timeline entries"],
          responsiveNotes: "Fixed left rail paired with Fill-width event copy blocks.",
          tags: ["feed", "history", "events", "timeline", "figmapaste"]
        },
        {
          id: "service-cards",
          name: "Service feature cards",
          category: "templates",
          source: "figmapaste",
          description: "3-card service & capability showcase with icon badges, titles, descriptions, and links.",
          referenceUrl: "https://figmapaste.com/",
          variants: ["3-Column Row", "Stacked"],
          defaultVariant: "3-Column Row",
          interactiveFeatures: ["Click service cards to inspect details"],
          responsiveNotes: "Cards use equal Fill horizontal sizing in row mode or full width when stacked.",
          tags: ["services", "features", "grid", "landing", "figmapaste"]
        },
        {
          id: "newsletter-box",
          name: "Newsletter signup",
          category: "forms",
          source: "figmapaste",
          description: "Inline email capture section with headline, privacy note, email input, and Subscribe CTA.",
          referenceUrl: "https://figmapaste.com/",
          variants: ["Inline Row", "Centered Card"],
          defaultVariant: "Inline Row",
          interactiveFeatures: ["Enter email & subscribe with instant validation"],
          responsiveNotes: "Input field fills available space next to Hug-width Subscribe button.",
          tags: ["email", "subscribe", "newsletter", "form", "figmapaste"]
        },
        // Tilebit (https://www.tilebit.io/figma-components)
        {
          id: "announcement-banner",
          name: "Announcement banner",
          category: "feedback",
          source: "tilebit",
          description: "Dismissible top-of-page release or promo banner with badge, message, CTA link, and close.",
          referenceUrl: "https://www.tilebit.io/figma-components",
          variants: ["Inverse Dark", "Subtle Surface"],
          defaultVariant: "Inverse Dark",
          interactiveFeatures: ["Dismiss & restore banner in preview"],
          responsiveNotes: "Centered message fills row between optional badge and right-aligned close button.",
          tags: ["banner", "promo", "announcement", "topbar", "tilebit"]
        },
        {
          id: "navbar-section",
          name: "Website navbar",
          category: "navigation",
          source: "tilebit",
          description: "Responsive site header with brand logo, center nav links, and Sign in / Get started CTAs.",
          referenceUrl: "https://www.tilebit.io/figma-components",
          variants: ["Standard", "With Search"],
          defaultVariant: "Standard",
          interactiveFeatures: ["Click nav links & toggle mobile menu preview"],
          responsiveNotes: "Horizontal Space-Between Auto Layout with WRAP support on narrow viewports.",
          tags: ["navbar", "header", "website", "menu", "tilebit"]
        },
        {
          id: "hero-section",
          name: "Hero header",
          category: "templates",
          source: "tilebit",
          description: "Landing page hero section with eyebrow pill, display headline, subtitle, dual CTAs, and media frame.",
          referenceUrl: "https://www.tilebit.io/figma-components",
          variants: ["Centered", "Split Media"],
          defaultVariant: "Centered",
          interactiveFeatures: ["Click primary/secondary CTAs"],
          responsiveNotes: "Headline, copy, and media slot all fill width and scale cleanly from 360px to 1200px.",
          tags: ["hero", "landing", "header", "above-the-fold", "tilebit"]
        },
        {
          id: "cta-section",
          name: "CTA section",
          category: "templates",
          source: "tilebit",
          description: "High-contrast call-to-action banner section with heading, supporting text, and action buttons.",
          referenceUrl: "https://www.tilebit.io/figma-components",
          variants: ["Inverse Card", "Light Bordered"],
          defaultVariant: "Inverse Card",
          interactiveFeatures: ["Click CTA buttons for action feedback"],
          responsiveNotes: "Copy stack and button group adapt cleanly in centered or split layouts.",
          tags: ["cta", "conversion", "banner", "section", "tilebit"]
        },
        {
          id: "logo-cloud",
          name: "Logo cloud",
          category: "display",
          source: "tilebit",
          description: 'Partner & customer logo strip ("Trusted by teams at") using editable monochrome badge slots.',
          referenceUrl: "https://www.tilebit.io/figma-components",
          variants: ["5-Logo Strip", "Grid"],
          defaultVariant: "5-Logo Strip",
          interactiveFeatures: ["Inspect partner logo spacing"],
          responsiveNotes: "Horizontal Auto Layout with WRAP distributes logo tiles smoothly across widths.",
          tags: ["logos", "partners", "trust", "social-proof", "tilebit"]
        },
        {
          id: "pricing-grid",
          name: "Pricing section (3-tier)",
          category: "templates",
          source: "tilebit",
          description: "Multi-tier Starter / Pro / Enterprise pricing comparison cards with highlighted Pro plan.",
          referenceUrl: "https://www.tilebit.io/figma-components",
          variants: ["3-Column Grid", "Monthly / Annual"],
          defaultVariant: "3-Column Grid",
          interactiveFeatures: ["Toggle Monthly / Annual pricing & select a plan"],
          responsiveNotes: "Tier cards share equal Fill width in row layout.",
          tags: ["pricing", "plans", "tiers", "saas", "tilebit"]
        },
        {
          id: "team-section",
          name: "Team section",
          category: "templates",
          source: "tilebit",
          description: "Team directory grid featuring member avatars, names, roles, and short bios.",
          referenceUrl: "https://www.tilebit.io/figma-components",
          variants: ["3-Column Grid", "List"],
          defaultVariant: "3-Column Grid",
          interactiveFeatures: ["Click team member cards"],
          responsiveNotes: "Member cards use equal Fill width with wrapping text bios.",
          tags: ["team", "about", "people", "directory", "tilebit"]
        },
        {
          id: "contact-section",
          name: "Contact section",
          category: "templates",
          source: "tilebit",
          description: "Contact Us block with company details alongside Name, Email, Message, and Send CTA.",
          referenceUrl: "https://www.tilebit.io/figma-components",
          variants: ["Split Layout", "Card Form"],
          defaultVariant: "Split Layout",
          interactiveFeatures: ["Fill out contact fields & send test inquiry"],
          responsiveNotes: "Form inputs and submit button fill width inside split or stacked layout.",
          tags: ["contact", "support", "inquiry", "form", "tilebit"]
        },
        {
          id: "gallery-section",
          name: "Gallery bento section",
          category: "display",
          source: "tilebit",
          description: "Multi-image gallery grid combining wide featured slot and supporting aspect-ratio tiles.",
          referenceUrl: "https://www.tilebit.io/figma-components",
          variants: ["1+2 Bento", "3-Column Grid"],
          defaultVariant: "1+2 Bento",
          interactiveFeatures: ["Click gallery tiles to highlight"],
          responsiveNotes: "Image slots use equal Fill horizontal sizing.",
          tags: ["gallery", "images", "media", "bento", "tilebit"]
        },
        {
          id: "footer-section",
          name: "Website footer",
          category: "templates",
          source: "tilebit",
          description: "Multi-column site footer with brand summary, Product/Company/Legal link columns, and copyright.",
          referenceUrl: "https://www.tilebit.io/figma-components",
          variants: ["3 Columns", "With Newsletter"],
          defaultVariant: "3 Columns",
          interactiveFeatures: ["Click footer links & subscribe"],
          responsiveNotes: "Link columns use Fill horizontal sizing above a full-width copyright divider.",
          tags: ["footer", "links", "sitemap", "website", "tilebit"]
        }
      ];
    }
  });

  // src/catalog/framer.ts
  var FRAMER_IMPORTED;
  var init_framer = __esm({
    "src/catalog/framer.ts"() {
      "use strict";
      FRAMER_IMPORTED = [
        // Full Imported Websites (from .make archives)
        {
          id: "site-websitetodesign",
          name: "Website to Design (Full Site)",
          category: "templates",
          source: "framer",
          defaultWidth: 960,
          description: "Complete multi-section landing page from websitetodesign.com: blush navbar, mint/amber highlighted hero, testimonials, benefits grid, Free/Pro pricing, and footer.",
          referenceUrl: "https://websitetodesign.com/",
          variants: ["Full Page", "Hero + Pricing"],
          defaultVariant: "Full Page",
          interactiveFeatures: ["Click nav links, CTA button, and Free/Pro plan cards"],
          responsiveNotes: "Every section, 3-column testimonial row, benefit list, and pricing tier uses Fill horizontal sizing.",
          tags: ["websitetodesign", "full site", "landing", "website", "saas", "make", "imported"]
        },
        {
          id: "site-kaimarlow",
          name: "Kai Marlow Portfolio (Full Site)",
          category: "templates",
          source: "chanhdai",
          defaultWidth: 960,
          description: "Complete brand designer portfolio from kaimarlow.framer.website: minimal editorial header, strategic hero, 6-project case study grid, and contact footer.",
          referenceUrl: "https://kaimarlow.framer.website/",
          variants: ["Cream Light", "Obsidian Dark"],
          defaultVariant: "Cream Light",
          interactiveFeatures: ["Filter projects by service tag (Visual Identity, Packaging, Art Direction)"],
          responsiveNotes: "2-column project rows and case study cards adapt fluidly across desktop and mobile widths.",
          tags: ["kaimarlow", "portfolio", "framer", "full site", "website", "agency", "make", "imported"]
        },
        // Specialty Buttons & Essential UI
        {
          id: "glass-button",
          name: "Glassmorphism button",
          category: "actions",
          source: "framer",
          isAtom: true,
          description: "Frosted translucent glass button with specular border highlight and subtle backdrop glow.",
          referenceUrl: "https://www.framer.com/marketplace/templates",
          variants: ["Frosted Light", "Frosted Dark", "Iridescent Pill"],
          defaultVariant: "Frosted Light",
          interactiveFeatures: ["Hover/click specular glass press feedback"],
          responsiveNotes: "Hugs label and icon horizontally by default; switches cleanly to Fill inside cards.",
          figmaLimitation: "Background blur effect can be enhanced in Figma by adding Layer/Background Blur on the glass frame.",
          tags: ["glass", "glassmorphism", "frosted", "button", "buttons", "translucent"]
        },
        {
          id: "cartoon-button",
          name: "Cartoon / 3D button",
          category: "actions",
          source: "framer",
          isAtom: true,
          description: "Playful neo-brutalist cartoon button with bold 2px ink outline and solid offset 3D drop shadow.",
          referenceUrl: "https://www.framer.com/marketplace/templates",
          variants: ["Sunny Yellow", "Sky Blue", "Coral Pink"],
          defaultVariant: "Sunny Yellow",
          interactiveFeatures: ["Click tactile press-down animation"],
          responsiveNotes: "Hugs label tightly with crisp 2px stroke and offset shadow layer.",
          tags: ["cartoon", "neobrutalist", "3d", "tactile", "button", "buttons", "playful"]
        },
        {
          id: "gradient-button",
          name: "Gradient CTA button",
          category: "actions",
          source: "framer",
          isAtom: true,
          description: "Modern SaaS pill CTA button with vibrant accent fill, sparkle icon, and trailing arrow.",
          referenceUrl: "https://www.framer.com/marketplace/templates",
          variants: ["Indigo Violet", "Emerald", "Mono Pill"],
          defaultVariant: "Indigo Violet",
          interactiveFeatures: ["Click action feedback & variant preview"],
          responsiveNotes: "Hugs text & icon cleanly with pill corner radius.",
          tags: ["gradient", "cta", "saas", "pill", "button", "buttons"]
        },
        {
          id: "notifications-popover",
          name: "Notifications popover",
          category: "overlays",
          source: "shadcn",
          description: "Notification inbox popover with unread dot indicators, timestamps, and Mark all read.",
          referenceUrl: "https://ui.shadcn.com/docs/components/popover",
          variants: ["With Unread", "All Read"],
          defaultVariant: "With Unread",
          interactiveFeatures: ["Click Mark all read to clear unread dots"],
          responsiveNotes: "Rows use Fill width with fixed unread indicators and right-aligned timestamps.",
          tags: ["notifications", "inbox", "bell", "alerts", "popover"]
        },
        {
          id: "floating-dock",
          name: "Floating dock",
          category: "navigation",
          source: "framer",
          isAtom: true,
          description: "macOS & Framer-inspired floating bottom dock pill with icon tiles and active indicator dot.",
          referenceUrl: "https://www.framer.com/marketplace/templates",
          variants: ["Glass Dock", "Solid Pill"],
          defaultVariant: "Glass Dock",
          interactiveFeatures: ["Click dock icons to switch active app indicator"],
          responsiveNotes: "Hugs icon tiles horizontally with clean 8px spacing.",
          tags: ["dock", "macos", "toolbar", "floating", "navigation"]
        },
        {
          id: "user-menu",
          name: "User profile menu",
          category: "overlays",
          source: "shadcn",
          description: "Account switcher menu showing avatar, email, Pro badge, workspace actions, and Log out.",
          referenceUrl: "https://ui.shadcn.com/docs/components/dropdown-menu",
          variants: ["Menu Open", "Compact Trigger"],
          defaultVariant: "Menu Open",
          interactiveFeatures: ["Toggle menu & click account actions"],
          responsiveNotes: "Avatar stays fixed 32x32 while user metadata and action rows fill width.",
          tags: ["account", "profile", "user", "avatar", "menu"]
        },
        {
          id: "kanban-card",
          name: "Kanban task card",
          category: "data",
          source: "figcomponents",
          description: "Project task card with priority badge, title, checklist progress pill, and assignee.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["High Priority", "Completed"],
          defaultVariant: "High Priority",
          interactiveFeatures: ["Toggle task completion checkbox"],
          responsiveNotes: "Title, tags, and footer spread cleanly across Fill width.",
          tags: ["task", "board", "jira", "linear", "kanban", "card"]
        },
        {
          id: "editor-toolbar",
          name: "Rich text toolbar",
          category: "actions",
          source: "shadcn",
          isAtom: true,
          description: "Compact formatting toolbar with Heading select, B/I/U/Code toggles, alignment, and link.",
          referenceUrl: "https://ui.shadcn.com/docs/components/toggle-group",
          variants: ["Full Bar", "Compact"],
          defaultVariant: "Full Bar",
          interactiveFeatures: ["Toggle bold, italic, code, and alignment states"],
          responsiveNotes: "Horizontal Auto Layout with WRAP adapts across mobile and desktop widths.",
          tags: ["editor", "wysiwyg", "toolbar", "formatting", "buttons"]
        },
        {
          id: "error-404",
          name: "404 Not Found screen",
          category: "templates",
          source: "tilebit",
          description: "Clean error page layout with 404 display badge, helpful explanation, and navigation actions.",
          referenceUrl: "https://www.tilebit.io/figma-components",
          variants: ["Centered", "Minimal"],
          defaultVariant: "Centered",
          interactiveFeatures: ["Click Go home or Contact support"],
          responsiveNotes: "Centered vertical stack with wrapping text and Hug action buttons.",
          tags: ["404", "error", "empty", "page", "template"]
        },
        // Free Framer Marketplace Templates (https://www.framer.com/marketplace/templates)
        {
          id: "framer-saas-kit",
          name: "SaaS Landing (Framer Kit)",
          category: "templates",
          source: "framer",
          description: "Free Framer SaaS Website UI Kit layout combining navbar, hero, dashboard frame, logo bar, and feature cards.",
          referenceUrl: "https://www.framer.com/marketplace/templates",
          variants: ["Full Landing", "Hero + Features"],
          defaultVariant: "Full Landing",
          interactiveFeatures: ["Click navbar links & hero CTAs"],
          responsiveNotes: "Every section uses Fill width and responsive multi-column rows.",
          tags: ["framer", "saas", "website", "landing", "template", "free"]
        },
        {
          id: "framer-ai-dark",
          name: "Maya AI Startup (Framer)",
          category: "templates",
          source: "framer",
          description: "Dark-themed AI launch page inspired by free Framer AI templates with waitlist input and capability cards.",
          referenceUrl: "https://www.framer.com/marketplace/templates",
          variants: ["Obsidian AI", "Midnight Violet"],
          defaultVariant: "Obsidian AI",
          interactiveFeatures: ["Enter email to join waitlist"],
          responsiveNotes: "Centered hero and Fill-width feature cards adapt cleanly across viewports.",
          tags: ["framer", "ai", "startup", "dark", "waitlist", "template"]
        },
        {
          id: "framer-b2b-agency",
          name: "Echo B2B SaaS (Framer)",
          category: "templates",
          source: "framer",
          description: "Conversion-focused B2B SaaS template with headline, KPI stat strip (99.9% / 10x / 24/7), and 2-tier pricing.",
          referenceUrl: "https://www.framer.com/marketplace/templates",
          variants: ["KPIs + Pricing", "Compact"],
          defaultVariant: "KPIs + Pricing",
          interactiveFeatures: ["Switch pricing tiers & click demo CTA"],
          responsiveNotes: "KPI columns and pricing cards share equal Fill width.",
          tags: ["framer", "b2b", "saas", "agency", "metrics", "template"]
        },
        {
          id: "framer-mobile-app",
          name: "Active Mobile App (Framer)",
          category: "templates",
          source: "framer",
          description: "App launch template pairing marketing headline and download buttons with a sleek mobile device mockup.",
          referenceUrl: "https://www.framer.com/marketplace/templates",
          variants: ["Split Showcase", "Stacked"],
          defaultVariant: "Split Showcase",
          interactiveFeatures: ["Click App Store / Google Play CTA"],
          responsiveNotes: "Copy column fills space alongside the framed mobile screen preview.",
          tags: ["framer", "mobile", "app", "ios", "showcase", "template"]
        },
        {
          id: "framer-changelog",
          name: "Changelog Feed (Framer)",
          category: "templates",
          source: "framer",
          description: "Product release notes section with version pills (v2.4, v2.3), date stamps, and New/Fixed badges.",
          referenceUrl: "https://www.framer.com/marketplace/templates",
          variants: ["2 Releases", "Compact"],
          defaultVariant: "2 Releases",
          interactiveFeatures: ["Filter release notes by New / Improved"],
          responsiveNotes: "Release cards and bullet points wrap cleanly across all widths.",
          tags: ["framer", "changelog", "releases", "updates", "template"]
        },
        {
          id: "framer-waitlist",
          name: "Waitlist Early Access (Framer)",
          category: "templates",
          source: "framer",
          description: "Pre-launch waitlist card with live status pill, social proof avatar stack, and inline email capture.",
          referenceUrl: "https://www.framer.com/marketplace/templates",
          variants: ["Card", "Minimal"],
          defaultVariant: "Card",
          interactiveFeatures: ["Submit email for early access confirmation"],
          responsiveNotes: "Email input fills width beside Hug-width Join CTA.",
          tags: ["framer", "waitlist", "launch", "signup", "template"]
        },
        {
          id: "framer-bento-portfolio",
          name: "Studio Bento Grid (Framer)",
          category: "templates",
          source: "framer",
          description: "Asymmetric Framer-style bento grid with availability badge, featured case study, stack tags, and contact tile.",
          referenceUrl: "https://www.framer.com/marketplace/templates",
          variants: ["2-Row Bento", "Compact"],
          defaultVariant: "2-Row Bento",
          interactiveFeatures: ["Click bento tiles to highlight case study"],
          responsiveNotes: "Grid rows use equal/weighted Fill cards for fluid resizing.",
          tags: ["framer", "bento", "portfolio", "studio", "website", "template"]
        }
      ];
    }
  });

  // src/catalog/packs/dev-code.ts
  var DEV_CODE_PACK;
  var init_dev_code = __esm({
    "src/catalog/packs/dev-code.ts"() {
      "use strict";
      DEV_CODE_PACK = [
        {
          id: "code-box",
          name: "Code box",
          category: "display",
          source: "shadcn",
          description: "Syntax-highlighted code box with language pill, line numbers, and copy-to-clipboard button.",
          referenceUrl: "https://ui.shadcn.com/docs/components/code-block",
          variants: ["With Line Numbers", "Compact"],
          defaultVariant: "With Line Numbers",
          interactiveFeatures: ["Copy code & switch line numbers"],
          responsiveNotes: "Header spaces filename & copy button; code lines fill container width.",
          tags: ["code", "box", "syntax", "snippet", "developer", "highlight"]
        },
        {
          id: "code-preview-box",
          name: "Code preview box",
          category: "display",
          source: "shadcn",
          description: "Tabbed Preview | Code showcase container used in design system docs to toggle live UI and JSX.",
          referenceUrl: "https://ui.shadcn.com/docs/components/tabs",
          variants: ["Preview Active", "Code Active"],
          defaultVariant: "Preview Active",
          interactiveFeatures: ["Switch between Preview and Code tabs", "Copy snippet"],
          responsiveNotes: "Tab bar, preview stage, and code box all use Fill horizontal sizing.",
          tags: ["code preview", "preview box", "docs", "playground", "tabs", "showcase"]
        },
        {
          id: "terminal-window",
          name: "Terminal window",
          category: "display",
          source: "chanhdai",
          description: "Dark macOS terminal shell window with traffic-light dots, prompt, and command output.",
          referenceUrl: "https://chanhdai.com/components/code-block-command",
          variants: ["macOS Dark", "Minimal"],
          defaultVariant: "macOS Dark",
          interactiveFeatures: ["Run sample command & copy output"],
          responsiveNotes: "Prompt and log lines wrap cleanly across container widths.",
          tags: ["cli", "shell", "bash", "console", "terminal"]
        },
        {
          id: "api-endpoint-card",
          name: "API endpoint card",
          category: "data",
          source: "shadcn",
          description: "REST endpoint documentation row with GET/POST/DELETE badge, route path, and Try It CTA.",
          referenceUrl: "https://ui.shadcn.com/",
          variants: ["GET", "POST", "DELETE"],
          defaultVariant: "GET",
          interactiveFeatures: ["Click Try It to simulate 200 OK response"],
          responsiveNotes: "Endpoint path fills horizontal space between method pill and Try It button.",
          tags: ["rest", "api", "docs", "http", "endpoint"]
        },
        {
          id: "json-viewer",
          name: "JSON inspector",
          category: "data",
          source: "shadcn",
          description: "Formatted JSON payload tree card with expandable braces, type colors, and Copy JSON.",
          referenceUrl: "https://ui.shadcn.com/",
          variants: ["Expanded", "Compact"],
          defaultVariant: "Expanded",
          interactiveFeatures: ["Expand/collapse JSON object nodes"],
          responsiveNotes: "Indented key/value lines use Fill width.",
          tags: ["json", "payload", "debug", "inspector", "code"]
        },
        {
          id: "diff-viewer",
          name: "Code diff box",
          category: "display",
          source: "shadcn",
          description: "Unified git diff box showing removed (-) and added (+) code lines with hunk header.",
          referenceUrl: "https://ui.shadcn.com/",
          variants: ["Unified Diff", "Summary"],
          defaultVariant: "Unified Diff",
          interactiveFeatures: ["Toggle line diff view"],
          responsiveNotes: "Diff rows stretch full width with tinted green/red row backgrounds.",
          tags: ["git", "diff", "pr", "code", "review"]
        },
        {
          id: "env-vars-card",
          name: "Environment variables",
          category: "forms",
          source: "shadcn",
          description: "Secret key-value manager card with masked values, reveal toggle, and Add variable row.",
          referenceUrl: "https://ui.shadcn.com/",
          variants: ["Masked", "Revealed"],
          defaultVariant: "Masked",
          interactiveFeatures: ["Reveal/hide secret values"],
          responsiveNotes: "Key and value fields share equal Fill width.",
          tags: ["env", "secrets", "keys", "config", "settings"]
        },
        {
          id: "webhook-log-row",
          name: "Webhook delivery log",
          category: "data",
          source: "shadcn",
          description: "Webhook event delivery row showing 200 OK badge, event name, latency, and Retry CTA.",
          referenceUrl: "https://ui.shadcn.com/",
          variants: ["200 OK", "500 Failed"],
          defaultVariant: "200 OK",
          interactiveFeatures: ["Click Retry delivery"],
          responsiveNotes: "Event details fill width between status badge and Retry button.",
          tags: ["webhook", "events", "logs", "api"]
        },
        {
          id: "cli-install-tabs",
          name: "CLI install box",
          category: "display",
          source: "chanhdai",
          description: "Compact package manager install bar (npm / pnpm / yarn / bun) with single-click copy.",
          referenceUrl: "https://chanhdai.com/components/code-block-command",
          variants: ["pnpm", "npm"],
          defaultVariant: "pnpm",
          interactiveFeatures: ["Switch package manager & copy CLI command"],
          responsiveNotes: "Command string fills width left of Copy button.",
          tags: ["cli", "npm", "pnpm", "install", "code"]
        },
        {
          id: "shortcut-cheat-sheet",
          name: "Shortcut cheat sheet",
          category: "display",
          source: "shadcn",
          description: "Keyboard shortcut reference card pairing action descriptions with aligned Kbd badges.",
          referenceUrl: "https://ui.shadcn.com/docs/components/kbd",
          variants: ["General", "Canvas"],
          defaultVariant: "General",
          interactiveFeatures: ["Filter shortcuts"],
          responsiveNotes: "Rows use Space-Between Fill layout.",
          tags: ["hotkeys", "kbd", "shortcuts", "help"]
        },
        {
          id: "package-card",
          name: "Package registry card",
          category: "display",
          source: "figcomponents",
          description: "Open-source package summary card with version tag, weekly downloads, and MIT license badge.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Default", "Compact"],
          defaultVariant: "Default",
          interactiveFeatures: ["Copy install string"],
          responsiveNotes: "Metadata badges wrap cleanly inside Fill card.",
          tags: ["npm", "library", "package", "version"]
        },
        {
          id: "markdown-editor",
          name: "Markdown editor",
          category: "forms",
          source: "shadcn",
          description: "Write | Preview markdown box with formatting toolbar and editable prose area.",
          referenceUrl: "https://ui.shadcn.com/",
          variants: ["Write Mode", "Preview Mode"],
          defaultVariant: "Write Mode",
          interactiveFeatures: ["Type markdown & toggle Write/Preview tabs"],
          responsiveNotes: "Toolbar wraps cleanly above Fill-width text area.",
          tags: ["markdown", "editor", "prose", "write"]
        },
        {
          id: "snippet-inline",
          name: "Inline code token",
          category: "display",
          source: "shadcn",
          isAtom: true,
          description: "Monospace inline code pill with copy trigger for documentation and chat.",
          referenceUrl: "https://ui.shadcn.com/docs/components/typography",
          variants: ["With Copy", "Plain"],
          defaultVariant: "With Copy",
          interactiveFeatures: ["Click to copy token"],
          responsiveNotes: "Hugs code text horizontally.",
          tags: ["code", "inline", "pill", "mono"]
        },
        {
          id: "log-stream",
          name: "Live log viewer",
          category: "data",
          source: "shadcn",
          description: "Scrollable runtime log panel with timestamped INFO, WARN, and ERROR level pills.",
          referenceUrl: "https://ui.shadcn.com/",
          variants: ["Mixed Levels", "Errors Only"],
          defaultVariant: "Mixed Levels",
          interactiveFeatures: ["Filter log levels"],
          responsiveNotes: "Log message text fills width beside fixed timestamp and level pills.",
          tags: ["logs", "console", "observability", "stream"]
        },
        {
          id: "schema-table",
          name: "API schema table",
          category: "data",
          source: "shadcn",
          description: "Property specification table with field name, Type badge, Required indicator, and notes.",
          referenceUrl: "https://ui.shadcn.com/docs/components/table",
          variants: ["Props Spec", "Compact"],
          defaultVariant: "Props Spec",
          interactiveFeatures: ["Click property row to inspect"],
          responsiveNotes: "Columns distribute cleanly across Fill width.",
          tags: ["schema", "props", "api", "docs", "table"]
        },
        {
          id: "release-tag-card",
          name: "Git release card",
          category: "display",
          source: "chanhdai",
          description: "GitHub-style release card with tag pill, Latest badge, commit hash, and asset downloads.",
          referenceUrl: "https://chanhdai.com/components",
          variants: ["Latest Release", "Pre-release"],
          defaultVariant: "Latest Release",
          interactiveFeatures: ["Expand release assets"],
          responsiveNotes: "Header and asset rows fill width.",
          tags: ["git", "release", "tag", "github"]
        },
        {
          id: "status-page-uptime",
          name: "Uptime bar monitor",
          category: "data",
          source: "figcomponents",
          description: "Service health status card with 99.98% uptime metric and 24-day status bar strip.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Operational", "Degraded"],
          defaultVariant: "Operational",
          interactiveFeatures: ["Inspect day uptime bars"],
          responsiveNotes: "Vertical bar ticks distribute evenly across Fill width.",
          tags: ["uptime", "status", "monitoring", "health"]
        },
        {
          id: "integration-tile",
          name: "Integration connect card",
          category: "layout",
          source: "figcomponents",
          description: "App integration card with service icon, status badge, description, and Connect switch.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Connected", "Disconnected"],
          defaultVariant: "Connected",
          interactiveFeatures: ["Toggle integration connection switch"],
          responsiveNotes: "Header spaces icon/title opposite toggle switch.",
          tags: ["integration", "plugin", "oauth", "connect"]
        }
      ];
    }
  });

  // src/catalog/packs/actions-buttons.ts
  var ACTIONS_BUTTONS_PACK;
  var init_actions_buttons = __esm({
    "src/catalog/packs/actions-buttons.ts"() {
      "use strict";
      ACTIONS_BUTTONS_PACK = [
        { id: "icon-button", name: "Icon button", category: "actions", source: "shadcn", isAtom: true, description: "Compact 36\xD736 square icon button in Default, Outline, and Ghost styles.", referenceUrl: "https://ui.shadcn.com/docs/components/button", variants: ["Outline", "Default", "Ghost"], defaultVariant: "Outline", interactiveFeatures: ["Click feedback"], responsiveNotes: "Fixed 36\xD736 hug container.", tags: ["icon", "button", "square"] },
        { id: "split-button", name: "Split dropdown button", category: "actions", source: "shadcn", isAtom: true, description: "Primary action button joined with a trailing dropdown chevron trigger.", referenceUrl: "https://ui.shadcn.com/docs/components/button-group", variants: ["Primary", "Outline"], defaultVariant: "Primary", interactiveFeatures: ["Click action or open dropdown"], responsiveNotes: "Hugs label and chevron tightly.", tags: ["split", "button", "dropdown"] },
        { id: "loading-button", name: "Loading button", category: "actions", source: "shadcn", isAtom: true, description: "Submit button with inline spinner and disabled-while-busy state.", referenceUrl: "https://ui.shadcn.com/docs/components/button", variants: ["Spinning", "Idle"], defaultVariant: "Spinning", interactiveFeatures: ["Click to simulate loading cycle"], responsiveNotes: "Hugs spinner and text.", tags: ["spinner", "async", "button"] },
        { id: "social-login-buttons", name: "Social auth buttons", category: "actions", source: "shadcn", description: "Stacked or row OAuth buttons for Google, GitHub, and Apple sign-in.", referenceUrl: "https://ui.shadcn.com/blocks/authentication", variants: ["Stacked", "Icon Row"], defaultVariant: "Stacked", interactiveFeatures: ["Click provider buttons"], responsiveNotes: "Buttons fill container width evenly.", tags: ["oauth", "google", "github", "apple", "buttons"] },
        { id: "fab-button", name: "Floating action button", category: "actions", source: "figcomponents", isAtom: true, description: "Rounded circular or extended mobile FAB for primary creation actions.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Extended", "Circle"], defaultVariant: "Extended", interactiveFeatures: ["Click FAB"], responsiveNotes: "Hugs icon and optional label.", tags: ["fab", "mobile", "create", "button"] },
        { id: "pill-cta-bar", name: "Dual pill CTA bar", category: "actions", source: "framer", isAtom: true, description: "Centered hero action pair with primary pill CTA and subtle secondary link button.", referenceUrl: "https://www.framer.com/marketplace/templates", variants: ["Light", "Inverse"], defaultVariant: "Light", interactiveFeatures: ["Click CTAs"], responsiveNotes: "Wraps cleanly on narrow screens.", tags: ["cta", "hero", "buttons", "framer"] },
        { id: "download-button", name: "Download button", category: "actions", source: "figcomponents", isAtom: true, description: "File download button showing format pill and file size badge.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Outline", "Primary"], defaultVariant: "Outline", interactiveFeatures: ["Click to simulate download"], responsiveNotes: "Hugs label and size tag.", tags: ["download", "export", "button"] },
        { id: "share-pill-button", name: "Share pill button", category: "actions", source: "chanhdai", isAtom: true, description: "Compact social share pill with share glyph and counter.", referenceUrl: "https://chanhdai.com/components/share-menu", variants: ["Pill", "Icon Only"], defaultVariant: "Pill", interactiveFeatures: ["Click to share"], responsiveNotes: "Hugs icon and text.", tags: ["share", "social", "button"] },
        { id: "like-reaction-bar", name: "Reaction counter bar", category: "actions", source: "chanhdai", isAtom: true, description: "Interactive emoji/like reaction pills with live increment counts.", referenceUrl: "https://chanhdai.com/components", variants: ["Multi Emoji", "Single Heart"], defaultVariant: "Multi Emoji", interactiveFeatures: ["Click reactions to increment/decrement"], responsiveNotes: "Wraps reaction pills smoothly.", tags: ["like", "emoji", "reactions", "counter"] },
        { id: "bookmark-button", name: "Bookmark toggle", category: "actions", source: "figcomponents", isAtom: true, description: "Save/Bookmark icon-and-label toggle pill for articles and components.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Saved", "Unsaved"], defaultVariant: "Saved", interactiveFeatures: ["Toggle saved state"], responsiveNotes: "Hugs icon and label.", tags: ["save", "bookmark", "favorite"] },
        { id: "upvote-button", name: "Upvote button", category: "actions", source: "figcomponents", isAtom: true, description: "Product Hunt / community style vertical or inline upvote counter button.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Upvoted", "Default"], defaultVariant: "Upvoted", interactiveFeatures: ["Toggle upvote count"], responsiveNotes: "Hugs arrow and count.", tags: ["upvote", "vote", "community", "button"] },
        { id: "back-to-top-button", name: "Back to top pill", category: "actions", source: "tilebit", isAtom: true, description: "Floating scroll-to-top pill button with upward arrow.", referenceUrl: "https://www.tilebit.io/figma-components", variants: ["Pill", "Icon"], defaultVariant: "Pill", interactiveFeatures: ["Click feedback"], responsiveNotes: "Hugs label.", tags: ["scroll", "top", "button"] },
        { id: "hold-to-confirm", name: "Hold to confirm button", category: "actions", source: "chanhdai", isAtom: true, description: "Destructive action button showing progressive hold-to-delete fill bar.", referenceUrl: "https://chanhdai.com/components", variants: ["Armed", "Idle"], defaultVariant: "Armed", interactiveFeatures: ["Click/hold simulation"], responsiveNotes: "Hugs or fills cleanly.", tags: ["delete", "confirm", "safety", "button"] },
        { id: "expandable-fab", name: "Expandable speed dial", category: "actions", source: "figcomponents", isAtom: true, description: "Floating action button paired with stacked quick-action mini pills.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Open", "Closed"], defaultVariant: "Open", interactiveFeatures: ["Toggle speed dial menu"], responsiveNotes: "Right-aligned vertical stack.", tags: ["fab", "menu", "mobile", "actions"] },
        { id: "quick-action-grid", name: "Quick action tiles", category: "actions", source: "figcomponents", description: "2\xD72 grid of shortcut action buttons with icons and labels for dashboards.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["2x2 Grid", "Row"], defaultVariant: "2x2 Grid", interactiveFeatures: ["Click action tiles"], responsiveNotes: "Tiles share equal Fill width.", tags: ["shortcuts", "dashboard", "grid", "actions"] },
        { id: "copy-link-bar", name: "Copy invite link bar", category: "actions", source: "shadcn", description: "Readonly URL input paired with a high-contrast Copy link button.", referenceUrl: "https://ui.shadcn.com/docs/components/input-group", variants: ["Default", "Copied"], defaultVariant: "Default", interactiveFeatures: ["Click Copy link"], responsiveNotes: "URL field fills space beside Copy button.", tags: ["share", "invite", "url", "copy"] },
        { id: "print-export-bar", name: "Export action toolbar", category: "actions", source: "shadcn", isAtom: true, description: "Report export strip with PDF, CSV, and Share action buttons.", referenceUrl: "https://ui.shadcn.com/docs/components/button-group", variants: ["3 Actions", "Compact"], defaultVariant: "3 Actions", interactiveFeatures: ["Trigger export toast"], responsiveNotes: "Wraps buttons cleanly.", tags: ["export", "csv", "pdf", "toolbar"] },
        { id: "language-switcher", name: "Language selector pill", category: "actions", source: "tilebit", isAtom: true, description: "Locale switcher pill (EN / ES / FR / JP) with globe icon.", referenceUrl: "https://www.tilebit.io/figma-components", variants: ["Dropdown", "Pills"], defaultVariant: "Dropdown", interactiveFeatures: ["Switch active language"], responsiveNotes: "Hugs globe and locale code.", tags: ["i18n", "locale", "language", "switcher"] },
        { id: "currency-switcher", name: "Currency switcher", category: "actions", source: "figcomponents", isAtom: true, description: "Segmented USD / EUR / GBP pricing currency toggle.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Segmented", "Compact"], defaultVariant: "Segmented", interactiveFeatures: ["Switch currency"], responsiveNotes: "Hugs 3 currency pills.", tags: ["currency", "pricing", "usd", "eur"] },
        { id: "zoom-controls", name: "Canvas zoom controls", category: "actions", source: "figcomponents", isAtom: true, description: "Editor zoom pill bar (\u2212, 100%, +, Fit) for canvas and map interfaces.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Full", "Compact"], defaultVariant: "Full", interactiveFeatures: ["Zoom in/out percentage"], responsiveNotes: "Hugs controls horizontally.", tags: ["zoom", "canvas", "controls", "map"] },
        { id: "undo-redo-bar", name: "Undo / Redo bar", category: "actions", source: "shadcn", isAtom: true, description: "Compact history controls (\u21B6 Undo, \u21B7 Redo) for editors.", referenceUrl: "https://ui.shadcn.com/docs/components/button-group", variants: ["Both Enabled", "Redo Disabled"], defaultVariant: "Both Enabled", interactiveFeatures: ["Click Undo/Redo"], responsiveNotes: "Hugs buttons.", tags: ["history", "editor", "undo", "redo"] },
        { id: "bulk-action-bar", name: "Bulk selection bar", category: "actions", source: "shadcn", description: 'Floating action bar shown when table rows are selected ("3 selected \xB7 Archive \xB7 Delete").', referenceUrl: "https://ui.shadcn.com/docs/components/data-table", variants: ["Dark Floating", "Light"], defaultVariant: "Dark Floating", interactiveFeatures: ["Clear selection or run bulk action"], responsiveNotes: "Selection count fills space left of action buttons.", tags: ["table", "bulk", "selection", "toolbar"] },
        { id: "play-pause-pill", name: "Media play/pause pill", category: "actions", source: "framer", isAtom: true, description: "Minimalist audio/video preview trigger button with duration label.", referenceUrl: "https://www.framer.com/marketplace/templates", variants: ["Playing", "Paused"], defaultVariant: "Paused", interactiveFeatures: ["Toggle play/pause"], responsiveNotes: "Hugs icon and timer.", tags: ["play", "media", "video", "button"] },
        { id: "filter-reset-pill", name: "Active filter chip", category: "actions", source: "shadcn", isAtom: true, description: 'Removable active filter badge ("Status: Paid \u2715") for search toolbars.', referenceUrl: "https://ui.shadcn.com/docs/components/badge", variants: ["Removable", "Count"], defaultVariant: "Removable", interactiveFeatures: ["Click \u2715 to clear filter"], responsiveNotes: "Hugs label and close glyph.", tags: ["filter", "chip", "badge", "search"] }
      ];
    }
  });

  // src/catalog/packs/forms-pickers.ts
  var FORMS_PICKERS_PACK;
  var init_forms_pickers = __esm({
    "src/catalog/packs/forms-pickers.ts"() {
      "use strict";
      FORMS_PICKERS_PACK = [
        { id: "password-input", name: "Password input", category: "forms", source: "shadcn", description: "Password field with show/hide toggle and 4-segment strength meter.", referenceUrl: "https://ui.shadcn.com/docs/components/input", variants: ["With Strength", "Simple"], defaultVariant: "With Strength", interactiveFeatures: ["Toggle password visibility & type"], responsiveNotes: "Input and strength bars fill container width.", tags: ["password", "auth", "strength", "input"] },
        { id: "phone-input", name: "Phone number input", category: "forms", source: "shadcn", description: "International phone input with country dial code selector (+1) and formatted field.", referenceUrl: "https://ui.shadcn.com/docs/components/input-group", variants: ["US (+1)", "UK (+44)"], defaultVariant: "US (+1)", interactiveFeatures: ["Switch country code & enter phone"], responsiveNotes: "Phone input fills space beside fixed country code trigger.", tags: ["phone", "tel", "country", "input"] },
        { id: "currency-input", name: "Currency amount input", category: "forms", source: "shadcn", description: "Numeric money input with $ prefix and trailing USD currency selector.", referenceUrl: "https://ui.shadcn.com/docs/components/input-group", variants: ["USD", "EUR"], defaultVariant: "USD", interactiveFeatures: ["Type monetary amount"], responsiveNotes: "Amount field fills center between prefix and currency.", tags: ["money", "price", "currency", "input"] },
        { id: "credit-card-input", name: "Card checkout fields", category: "forms", source: "figcomponents", description: "Payment form block with Card number, Expiry (MM/YY), and CVC inputs.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Standard", "Compact"], defaultVariant: "Standard", interactiveFeatures: ["Enter card details"], responsiveNotes: "Expiry and CVC share equal 50/50 Fill width below card number.", tags: ["stripe", "checkout", "payment", "card", "form"] },
        { id: "color-picker", name: "Color swatch picker", category: "forms", source: "figcomponents", description: "Design token color picker with preset swatch grid and editable #HEX input.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Swatches + Hex", "Compact"], defaultVariant: "Swatches + Hex", interactiveFeatures: ["Click swatches to update hex value"], responsiveNotes: "Swatches wrap cleanly above Fill-width hex input.", tags: ["color", "hex", "swatch", "picker", "tokens"] },
        { id: "time-picker", name: "Time picker", category: "forms", source: "shadcn", description: "Hour, minute, and AM/PM segmented time selector field.", referenceUrl: "https://ui.shadcn.com/docs/components/select", variants: ["12-Hour", "24-Hour"], defaultVariant: "12-Hour", interactiveFeatures: ["Adjust hour/minute/AM-PM"], responsiveNotes: "Time segments share width evenly.", tags: ["clock", "time", "schedule", "picker"] },
        { id: "date-range-picker", name: "Date range picker", category: "forms", source: "shadcn", description: 'Range trigger ("Dec 01 \u2013 Dec 14, 2026") paired with preset range pills.', referenceUrl: "https://ui.shadcn.com/docs/components/date-picker", variants: ["With Presets", "Trigger Only"], defaultVariant: "With Presets", interactiveFeatures: ["Pick Last 7d / 30d / Quarter"], responsiveNotes: "Trigger fills width cleanly.", tags: ["date", "range", "analytics", "calendar"] },
        { id: "range-slider", name: "Dual range slider", category: "forms", source: "shadcn", description: "Price or filter min-max range bar with two thumbs and range readout.", referenceUrl: "https://ui.shadcn.com/docs/components/slider", variants: ["Price Range", "Default"], defaultVariant: "Price Range", interactiveFeatures: ["Adjust min/max bounds"], responsiveNotes: "Track fills container width.", tags: ["slider", "min", "max", "filter"] },
        { id: "number-stepper", name: "Number stepper", category: "forms", source: "shadcn", isAtom: true, description: "Compact decrement/value/increment (\u2212 2 +) quantity input control.", referenceUrl: "https://ui.shadcn.com/", variants: ["Default", "Labeled"], defaultVariant: "Default", interactiveFeatures: ["Increment/decrement counter"], responsiveNotes: "Hugs buttons and numeric value.", tags: ["quantity", "stepper", "counter", "number"] },
        { id: "mention-input", name: "Mention & @tag input", category: "forms", source: "shadcn", description: "Comment input showing highlighted @alex mention pill and suggestion list.", referenceUrl: "https://ui.shadcn.com/", variants: ["With Suggestions", "Input Only"], defaultVariant: "With Suggestions", interactiveFeatures: ["Click @mention to insert"], responsiveNotes: "Input and suggestion list fill width.", tags: ["mention", "comment", "chat", "autocomplete"] },
        { id: "url-slug-input", name: "Domain / Slug input", category: "forms", source: "shadcn", description: "Subdomain or route slug input with fixed https://app.com/ prefix.", referenceUrl: "https://ui.shadcn.com/docs/components/input-group", variants: ["Prefix", "Suffix"], defaultVariant: "Prefix", interactiveFeatures: ["Type custom URL slug"], responsiveNotes: "Slug input fills remaining width.", tags: ["url", "slug", "domain", "input"] },
        { id: "search-filter-bar", name: "Search + filter bar", category: "forms", source: "shadcn", description: "Combined table/catalog toolbar with search input, Status dropdown, and Sort button.", referenceUrl: "https://ui.shadcn.com/docs/components/data-table", variants: ["Full Toolbar", "Compact"], defaultVariant: "Full Toolbar", interactiveFeatures: ["Type search & toggle filter dropdown"], responsiveNotes: "Search expands while filter selects hug content.", tags: ["search", "filter", "toolbar", "table"] },
        { id: "multi-select-combobox", name: "Multi-select combobox", category: "forms", source: "shadcn", description: "Dropdown selector displaying multiple selected tag pills inside the trigger.", referenceUrl: "https://ui.shadcn.com/docs/components/combobox", variants: ["2 Selected", "Open List"], defaultVariant: "2 Selected", interactiveFeatures: ["Toggle selected options"], responsiveNotes: "Selected pills wrap smoothly inside trigger.", tags: ["multiselect", "tags", "combobox", "select"] },
        { id: "checkbox-card-group", name: "Checkbox card group", category: "forms", source: "shadcn", description: "Selectable bordered feature cards with top-right checkbox indicators.", referenceUrl: "https://ui.shadcn.com/docs/components/checkbox", variants: ["2 Cards", "3 Cards"], defaultVariant: "2 Cards", interactiveFeatures: ["Toggle selection on each card"], responsiveNotes: "Cards use Fill width and wrap cleanly.", tags: ["checkbox", "cards", "plan", "select"] },
        { id: "radio-tile-grid", name: "Radio icon tiles", category: "forms", source: "shadcn", description: "Payment or shipping method selector cards with icon, label, and active border.", referenceUrl: "https://ui.shadcn.com/docs/components/radio-group", variants: ["3 Tiles", "2 Tiles"], defaultVariant: "3 Tiles", interactiveFeatures: ["Click tile to select method"], responsiveNotes: "Tiles share equal Fill width.", tags: ["radio", "tiles", "payment", "shipping"] },
        { id: "toggle-card", name: "Switch setting card", category: "forms", source: "shadcn", description: "Bordered preference card pairing icon, title, subtitle, and aligned switch.", referenceUrl: "https://ui.shadcn.com/docs/components/switch", variants: ["Enabled", "Disabled"], defaultVariant: "Enabled", interactiveFeatures: ["Toggle card switch"], responsiveNotes: "Description fills space beside switch.", tags: ["switch", "setting", "card", "toggle"] },
        { id: "pin-code-box", name: "4-digit PIN box", category: "forms", source: "shadcn", description: "Compact 4-slot security PIN entry card with Clear and Verify buttons.", referenceUrl: "https://ui.shadcn.com/docs/components/input-otp", variants: ["Masked", "Visible"], defaultVariant: "Masked", interactiveFeatures: ["Enter 4 digits"], responsiveNotes: "Slots center cleanly inside card.", tags: ["pin", "security", "otp", "auth"] },
        { id: "signature-pad", name: "E-signature pad", category: "forms", source: "figcomponents", description: "Contract signing box with signature canvas area, baseline, and Clear button.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Signed", "Empty"], defaultVariant: "Signed", interactiveFeatures: ["Clear or apply signature"], responsiveNotes: "Signing surface fills container width.", tags: ["signature", "legal", "contract", "form"] },
        { id: "avatar-upload", name: "Profile photo uploader", category: "forms", source: "shadcn", description: "Avatar circle paired with Upload photo and Remove buttons + size hint.", referenceUrl: "https://ui.shadcn.com/docs/components/avatar", variants: ["With Photo", "Empty"], defaultVariant: "With Photo", interactiveFeatures: ["Simulate photo upload"], responsiveNotes: "Avatar stays 56\xD756 while actions wrap cleanly.", tags: ["avatar", "upload", "profile", "photo"] },
        { id: "address-form", name: "Shipping address form", category: "forms", source: "figcomponents", description: "Complete street, city, state/zip, and country form block.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Full Form", "Compact"], defaultVariant: "Full Form", interactiveFeatures: ["Edit address fields"], responsiveNotes: "City/Postal fields share 50/50 row width.", tags: ["shipping", "checkout", "address", "form"] },
        { id: "timezone-select", name: "Timezone selector", category: "forms", source: "shadcn", description: "Timezone picker showing UTC offset and local city time.", referenceUrl: "https://ui.shadcn.com/docs/components/select", variants: ["UTC-5", "UTC+0"], defaultVariant: "UTC-5", interactiveFeatures: ["Switch timezone"], responsiveNotes: "Trigger fills width.", tags: ["timezone", "utc", "settings", "select"] },
        { id: "emoji-reaction-picker", name: "Emoji picker grid", category: "forms", source: "chanhdai", description: "Quick emoji reaction popover with search bar and categorized emoji grid.", referenceUrl: "https://chanhdai.com/components", variants: ["Grid", "Quick Row"], defaultVariant: "Grid", interactiveFeatures: ["Click emoji to select"], responsiveNotes: "Emoji tiles wrap cleanly.", tags: ["emoji", "picker", "chat", "reactions"] },
        { id: "feedback-nps-scale", name: "NPS score scale (0\u201310)", category: "forms", source: "figmapaste", description: "Net Promoter Score horizontal 0\u201310 rating selector with Low/High labels.", referenceUrl: "https://figmapaste.com/", variants: ["0\u201310 Scale", "1\u20135 Scale"], defaultVariant: "0\u201310 Scale", interactiveFeatures: ["Click score button 0\u201310"], responsiveNotes: "Score buttons distribute evenly across width.", tags: ["nps", "survey", "feedback", "rating"] },
        { id: "poll-voting-card", name: "Live poll card", category: "forms", source: "figcomponents", description: "Interactive poll options with percentage progress bars and total vote count.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Results Visible", "Before Vote"], defaultVariant: "Results Visible", interactiveFeatures: ["Vote for any option to update %"], responsiveNotes: "Option bars fill card width.", tags: ["poll", "vote", "survey", "community"] },
        { id: "inline-edit-field", name: "Inline click-to-edit field", category: "forms", source: "shadcn", description: "Display text row that converts into an input with Save \u2713 and Cancel \u2715 buttons.", referenceUrl: "https://ui.shadcn.com/", variants: ["Editing", "Readonly"], defaultVariant: "Editing", interactiveFeatures: ["Toggle edit/save mode"], responsiveNotes: "Input fills space left of Save/Cancel icons.", tags: ["inline", "edit", "input", "table"] },
        { id: "schedule-availability", name: "Availability day row", category: "forms", source: "figcomponents", description: "Calendar booking day toggle row (Monday 09:00 AM \u2013 05:00 PM) with switch.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Enabled", "Unavailable"], defaultVariant: "Enabled", interactiveFeatures: ["Toggle day availability"], responsiveNotes: "Hours slot fills space cleanly.", tags: ["cal", "booking", "schedule", "hours"] },
        { id: "api-key-generator", name: "API key input & copy", category: "forms", source: "shadcn", description: "Token display field with sk_live_\u2022\u2022\u2022\u2022 masked key, Copy, and Regenerate button.", referenceUrl: "https://ui.shadcn.com/", variants: ["Masked", "Generated"], defaultVariant: "Masked", interactiveFeatures: ["Copy or regenerate key"], responsiveNotes: "Key field fills width.", tags: ["token", "api-key", "secret", "developer"] },
        { id: "cron-schedule-picker", name: "Schedule frequency pills", category: "forms", source: "shadcn", description: "Recurring schedule selector (Hourly, Daily, Weekly, Monthly) with time summary.", referenceUrl: "https://ui.shadcn.com/", variants: ["Daily", "Weekly"], defaultVariant: "Daily", interactiveFeatures: ["Switch cadence pill"], responsiveNotes: "Pills wrap cleanly.", tags: ["cron", "schedule", "automation", "picker"] },
        { id: "file-rename-modal", name: "Rename item input card", category: "forms", source: "shadcn", description: "Compact rename card with focused input, extension badge, and Save button.", referenceUrl: "https://ui.shadcn.com/", variants: ["Default", "With Error"], defaultVariant: "Default", interactiveFeatures: ["Edit file name"], responsiveNotes: "Input fills width.", tags: ["rename", "input", "modal", "form"] },
        { id: "form-section-card", name: "Settings form section", category: "forms", source: "shadcn", description: "Two-column or stacked settings card with title, input fields, and Save footer.", referenceUrl: "https://ui.shadcn.com/docs/components/card", variants: ["Workspace Name", "Billing Email"], defaultVariant: "Workspace Name", interactiveFeatures: ["Edit field & save"], responsiveNotes: "Footer separates cleanly with 1px border.", tags: ["settings", "form", "card", "account"] }
      ];
    }
  });

  // src/catalog/packs/navigation-chrome.ts
  var NAVIGATION_CHROME_PACK;
  var init_navigation_chrome = __esm({
    "src/catalog/packs/navigation-chrome.ts"() {
      "use strict";
      NAVIGATION_CHROME_PACK = [
        { id: "top-app-bar", name: "Dashboard top app bar", category: "navigation", source: "shadcn", description: "App header with breadcrumb trail, global search trigger, notification bell, and avatar.", referenceUrl: "https://ui.shadcn.com/blocks/sidebar", variants: ["With Search", "Minimal"], defaultVariant: "With Search", interactiveFeatures: ["Click search or bell"], responsiveNotes: "Spaces left trail opposite right utility icons.", tags: ["topbar", "header", "dashboard", "nav"] },
        { id: "tab-pills", name: "Pill tabs bar", category: "navigation", source: "shadcn", isAtom: true, description: "Rounded pill tab switcher (All, Active, Draft, Archived) with count badges.", referenceUrl: "https://ui.shadcn.com/docs/components/tabs", variants: ["With Counts", "Plain"], defaultVariant: "With Counts", interactiveFeatures: ["Switch active pill tab"], responsiveNotes: "Wraps cleanly across viewports.", tags: ["tabs", "pills", "filter", "nav"] },
        { id: "vertical-tabs", name: "Vertical settings tabs", category: "navigation", source: "shadcn", description: "Left-rail vertical navigation list paired with active content panel.", referenceUrl: "https://ui.shadcn.com/docs/components/tabs", variants: ["Profile / Security / Billing", "Compact"], defaultVariant: "Profile / Security / Billing", interactiveFeatures: ["Click vertical nav items"], responsiveNotes: "Sidebar rail sits cleanly beside Fill content pane.", tags: ["settings", "vertical", "tabs", "sidebar"] },
        { id: "workspace-switcher", name: "Workspace switcher", category: "navigation", source: "shadcn", description: "Team/Org dropdown trigger with logo badge, plan tier, and workspace list.", referenceUrl: "https://ui.shadcn.com/blocks/sidebar", variants: ["Menu Open", "Trigger Only"], defaultVariant: "Menu Open", interactiveFeatures: ["Switch workspace"], responsiveNotes: "Full-width trigger and menu.", tags: ["org", "team", "switcher", "sidebar"] },
        { id: "tree-view", name: "File explorer tree", category: "navigation", source: "shadcn", description: "Nested folder & file tree navigation with expand chevrons and active file highlight.", referenceUrl: "https://ui.shadcn.com/", variants: ["Expanded Folders", "Compact"], defaultVariant: "Expanded Folders", interactiveFeatures: ["Expand/collapse folders & select files"], responsiveNotes: "Tree rows fill width with clean indentation.", tags: ["tree", "files", "folders", "sidebar", "explorer"] },
        { id: "step-sidebar", name: "Vertical onboarding steps", category: "navigation", source: "figcomponents", description: "Vertical step checklist showing completed checkmarks, current step, and upcoming steps.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Step 2 Active", "All Done"], defaultVariant: "Step 2 Active", interactiveFeatures: ["Click steps to jump"], responsiveNotes: "Step copy fills width beside 24px step circles.", tags: ["onboarding", "wizard", "steps", "vertical"] },
        { id: "anchor-toc", name: "Docs table of contents", category: "navigation", source: "chanhdai", description: "Documentation right-rail outline with active blue/dark left indicator border.", referenceUrl: "https://chanhdai.com/components/toc-minimap", variants: ["Default", "Nested"], defaultVariant: "Default", interactiveFeatures: ["Click heading links"], responsiveNotes: "Links fill width.", tags: ["toc", "docs", "outline", "nav"] },
        { id: "mobile-drawer-nav", name: "Mobile slide-out menu", category: "navigation", source: "tilebit", description: "Responsive hamburger navigation drawer with links, divider, and Sign in / Get started CTAs.", referenceUrl: "https://www.tilebit.io/figma-components", variants: ["Open Drawer", "Header Bar"], defaultVariant: "Open Drawer", interactiveFeatures: ["Toggle mobile menu"], responsiveNotes: "Full-width menu rows and stacked CTAs.", tags: ["mobile", "hamburger", "drawer", "navbar"] },
        { id: "segmented-nav", name: "Icon + label segmented bar", category: "navigation", source: "chanhdai", isAtom: true, description: "Compact 3-way view switcher (Grid | List | Board) with icons.", referenceUrl: "https://chanhdai.com/components/theme-switcher", variants: ["3 Views", "2 Views"], defaultVariant: "3 Views", interactiveFeatures: ["Switch view mode"], responsiveNotes: "Hugs mode buttons.", tags: ["view", "grid", "list", "segmented"] },
        { id: "pill-navbar", name: "Floating pill navbar", category: "navigation", source: "framer", description: "Centered floating pill website header inspired by modern Framer SaaS sites.", referenceUrl: "https://www.framer.com/marketplace/templates", variants: ["Light Glass", "Dark Pill"], defaultVariant: "Light Glass", interactiveFeatures: ["Click nav items"], responsiveNotes: "Spaces brand, links, and pill CTA.", tags: ["navbar", "floating", "pill", "framer"] },
        { id: "sub-navigation-bar", name: "Project sub-nav bar", category: "navigation", source: "shadcn", description: "Secondary project tabs bar (Overview, Deployments, Analytics, Logs, Settings) with bottom border.", referenceUrl: "https://ui.shadcn.com/", variants: ["5 Tabs", "With Badge"], defaultVariant: "5 Tabs", interactiveFeatures: ["Switch sub-nav tabs"], responsiveNotes: "Wraps smoothly on smaller widths.", tags: ["vercel", "tabs", "subnav", "dashboard"] },
        { id: "footer-compact", name: "Compact single-row footer", category: "navigation", source: "tilebit", description: "Minimal 1-row footer with brand, 4 legal/social links, and copyright.", referenceUrl: "https://www.tilebit.io/figma-components", variants: ["Light", "Subtle"], defaultVariant: "Light", interactiveFeatures: ["Click footer links"], responsiveNotes: "Space-Between with WRAP.", tags: ["footer", "minimal", "copyright"] },
        { id: "pagination-load-more", name: "Load more pagination", category: "navigation", source: "shadcn", description: "Showing 20 of 120 items progress indicator with Load more button.", referenceUrl: "https://ui.shadcn.com/docs/components/pagination", variants: ["Default", "Loading"], defaultVariant: "Default", interactiveFeatures: ["Click Load more to increment count"], responsiveNotes: "Centered vertical Auto Layout.", tags: ["pagination", "load-more", "feed"] },
        { id: "pagination-cursor", name: "Prev / Next page summary", category: "navigation", source: "shadcn", description: 'Clean table footer showing "Page 2 of 10" beside Previous and Next buttons.', referenceUrl: "https://ui.shadcn.com/docs/components/pagination", variants: ["Default", "First Page"], defaultVariant: "Default", interactiveFeatures: ["Navigate Prev/Next"], responsiveNotes: "Space-Between Fill row.", tags: ["pagination", "table", "pager"] },
        { id: "rail-navigation", name: "Icon-only app rail", category: "navigation", source: "shadcn", isAtom: true, description: "Compact 56px vertical icon navigation rail with active pill and bottom settings.", referenceUrl: "https://ui.shadcn.com/blocks/sidebar", variants: ["Default", "Dark"], defaultVariant: "Default", interactiveFeatures: ["Click rail icons"], responsiveNotes: "Vertical 56px rail.", tags: ["rail", "sidebar", "icons", "nav"] },
        { id: "filter-pills-row", name: "Category filter bar", category: "navigation", source: "figcomponents", description: "Horizontal filter chips row (All, Design, Engineering, Marketing, AI) with active state.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["All Active", "With Count"], defaultVariant: "All Active", interactiveFeatures: ["Click category chips"], responsiveNotes: "Wraps smoothly across widths.", tags: ["chips", "categories", "filter"] },
        { id: "breadcrumbs-dropdown", name: "Breadcrumb with switcher", category: "navigation", source: "shadcn", isAtom: true, description: "Breadcrumb trail featuring an inline workspace/branch dropdown badge.", referenceUrl: "https://ui.shadcn.com/docs/components/breadcrumb", variants: ["Default", "With Branch"], defaultVariant: "With Branch", interactiveFeatures: ["Click breadcrumb levels"], responsiveNotes: "Wraps cleanly.", tags: ["breadcrumb", "branch", "nav"] },
        { id: "command-bar", name: "Spotlight command trigger", category: "navigation", source: "shadcn", description: 'Clickable search bar pill ("Search documentation\u2026 \u2318K") opening a command modal.', referenceUrl: "https://ui.shadcn.com/docs/components/command", variants: ["Light", "Subtle"], defaultVariant: "Light", interactiveFeatures: ["Click to preview command palette"], responsiveNotes: "Input prompt fills space left of \u2318K.", tags: ["search", "cmdk", "header"] },
        { id: "back-forward-bar", name: "Browser / App history bar", category: "navigation", source: "figcomponents", isAtom: true, description: "Back \u2039, Forward \u203A, Refresh \u21BB, and current route title bar.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Default", "Compact"], defaultVariant: "Default", interactiveFeatures: ["Click back/forward/refresh"], responsiveNotes: "Route pill fills center.", tags: ["browser", "history", "nav"] },
        { id: "mega-menu-card", name: "2-column mega menu", category: "navigation", source: "shadcn", description: "Expanded navigation dropdown with Products list on left and Featured promo card on right.", referenceUrl: "https://ui.shadcn.com/docs/components/navigation-menu", variants: ["2-Column", "3-Column"], defaultVariant: "2-Column", interactiveFeatures: ["Click product items"], responsiveNotes: "Columns share Fill width.", tags: ["megamenu", "navbar", "dropdown"] },
        { id: "project-selector", name: "Project & environment pill", category: "navigation", source: "shadcn", isAtom: true, description: "Vercel-style project / production branch selector with status dot.", referenceUrl: "https://ui.shadcn.com/", variants: ["Production", "Preview"], defaultVariant: "Production", interactiveFeatures: ["Toggle environment"], responsiveNotes: "Hugs project and branch pills.", tags: ["vercel", "env", "selector"] },
        { id: "bottom-sheet-nav", name: "Mobile action sheet menu", category: "navigation", source: "figcomponents", description: "iOS-style bottom menu list with drag handle, action rows, and Cancel pill.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["4 Actions", "Destructive"], defaultVariant: "4 Actions", interactiveFeatures: ["Click sheet actions"], responsiveNotes: "Action rows fill width.", tags: ["mobile", "ios", "sheet", "menu"] },
        { id: "help-support-menu", name: "Help & docs menu", category: "navigation", source: "shadcn", description: "Floating help popover with Docs, Keyboard shortcuts, Changelog, and Contact support.", referenceUrl: "https://ui.shadcn.com/", variants: ["Open", "Trigger"], defaultVariant: "Open", interactiveFeatures: ["Click help links"], responsiveNotes: "Menu rows fill width.", tags: ["help", "docs", "support", "menu"] },
        { id: "footer-newsletter", name: "Split newsletter footer", category: "navigation", source: "tilebit", description: "Modern website footer combining 2 link columns with an inline newsletter subscribe form.", referenceUrl: "https://www.tilebit.io/figma-components", variants: ["Light", "Dark"], defaultVariant: "Light", interactiveFeatures: ["Subscribe in footer"], responsiveNotes: "Columns and form adapt responsively.", tags: ["footer", "newsletter", "website"] }
      ];
    }
  });

  // src/catalog/packs/overlays-feedback.ts
  var OVERLAYS_FEEDBACK_PACK;
  var init_overlays_feedback = __esm({
    "src/catalog/packs/overlays-feedback.ts"() {
      "use strict";
      OVERLAYS_FEEDBACK_PACK = [
        { id: "cookie-banner", name: "Cookie consent bar", category: "overlays", source: "chanhdai", description: "Compact bottom-corner cookie notice with Preferences and Accept All buttons.", referenceUrl: "https://chanhdai.com/components/consent-manager", variants: ["Floating Card", "Full Bar"], defaultVariant: "Floating Card", interactiveFeatures: ["Accept or dismiss banner"], responsiveNotes: "Text fills width above action buttons.", tags: ["cookie", "gdpr", "privacy", "banner"] },
        { id: "modal-confirm-delete", name: "Delete confirmation modal", category: "overlays", source: "shadcn", description: 'High-safety modal requiring typed confirmation ("DELETE") before destructive action.', referenceUrl: "https://ui.shadcn.com/docs/components/alert-dialog", variants: ["Safety Input", "Simple"], defaultVariant: "Safety Input", interactiveFeatures: ["Type DELETE to enable button"], responsiveNotes: "Input and footer buttons align cleanly.", tags: ["delete", "modal", "confirm", "safety"] },
        { id: "modal-invite-team", name: "Invite members modal", category: "overlays", source: "shadcn", description: "Team invitation dialog with email input, Role selector (Editor/Admin), and Copy link.", referenceUrl: "https://ui.shadcn.com/docs/components/dialog", variants: ["With Pending List", "Minimal"], defaultVariant: "With Pending List", interactiveFeatures: ["Add email & send invite"], responsiveNotes: "Email + role row adapts cleanly.", tags: ["invite", "team", "modal", "collaboration"] },
        { id: "modal-api-key", name: "Create API key modal", category: "overlays", source: "shadcn", description: "Dialog to name a token, pick expiration (30 days / Never), and generate key.", referenceUrl: "https://ui.shadcn.com/docs/components/dialog", variants: ["Form", "Key Created"], defaultVariant: "Form", interactiveFeatures: ["Generate sample key"], responsiveNotes: "Fields fill dialog width.", tags: ["api", "token", "modal", "developer"] },
        { id: "modal-upgrade-plan", name: "Upgrade to Pro modal", category: "overlays", source: "figcomponents", description: "In-app paywall dialog highlighting Pro features, $19/mo pricing, and Upgrade CTA.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Pro Highlight", "Annual Save"], defaultVariant: "Pro Highlight", interactiveFeatures: ["Toggle billing & upgrade"], responsiveNotes: "Feature checklist fills width.", tags: ["paywall", "upgrade", "pro", "modal"] },
        { id: "spotlight-search-modal", name: "Global search modal", category: "overlays", source: "shadcn", description: "Search overlay with recent searches, quick jump filters, and keyboard footer.", referenceUrl: "https://ui.shadcn.com/docs/components/command", variants: ["With Recents", "Empty"], defaultVariant: "With Recents", interactiveFeatures: ["Filter recent items live"], responsiveNotes: "Rows fill width.", tags: ["search", "spotlight", "modal"] },
        { id: "onboarding-tour-popover", name: "Feature tour tooltip", category: "overlays", source: "figcomponents", description: 'Step-by-step product tour popover ("Step 2 of 4") with Skip and Next buttons.', referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Dark Spotlight", "Light Card"], defaultVariant: "Dark Spotlight", interactiveFeatures: ["Step through tour tips"], responsiveNotes: "Footer spaces progress count opposite buttons.", tags: ["tour", "onboarding", "popover", "tip"] },
        { id: "tooltip-rich", name: "Rich tooltip card", category: "overlays", source: "shadcn", description: "Multi-line tooltip with bold title, short explanation, and keyboard shortcut.", referenceUrl: "https://ui.shadcn.com/docs/components/tooltip", variants: ["Dark", "Light"], defaultVariant: "Dark", interactiveFeatures: ["Toggle tooltip visibility"], responsiveNotes: "Text wraps cleanly.", tags: ["tooltip", "hint", "help"] },
        { id: "banner-warning", name: "Warning / Trial banner", category: "feedback", source: "shadcn", description: 'Amber-tinted warning callout ("3 days left in your Pro trial") with Upgrade CTA.', referenceUrl: "https://ui.shadcn.com/docs/components/alert", variants: ["Trial Warning", "Billing Past Due"], defaultVariant: "Trial Warning", interactiveFeatures: ["Click action button"], responsiveNotes: "Copy fills space left of CTA.", tags: ["warning", "trial", "alert", "banner"] },
        { id: "banner-maintenance", name: "Scheduled maintenance bar", category: "feedback", source: "tilebit", description: "System notice bar showing scheduled window and status page link.", referenceUrl: "https://www.tilebit.io/figma-components", variants: ["Info", "Urgent"], defaultVariant: "Info", interactiveFeatures: ["Dismiss notice"], responsiveNotes: "Text wraps smoothly.", tags: ["status", "maintenance", "banner"] },
        { id: "toast-stack", name: "Stacked Sonner toasts", category: "feedback", source: "shadcn", description: "Multi-toast notification stack showing Success, Info, and Warning toasts.", referenceUrl: "https://ui.shadcn.com/docs/components/sonner", variants: ["3 Toasts", "Success + Undo"], defaultVariant: "3 Toasts", interactiveFeatures: ["Dismiss individual toasts"], responsiveNotes: "Toast cards fill width.", tags: ["toast", "sonner", "stack", "notifications"] },
        { id: "toast-progress", name: "Upload progress toast", category: "feedback", source: "shadcn", description: "Floating toast displaying active file upload filename, percentage, and progress bar.", referenceUrl: "https://ui.shadcn.com/docs/components/sonner", variants: ["Uploading 68%", "Complete"], defaultVariant: "Uploading 68%", interactiveFeatures: ["Simulate upload completion"], responsiveNotes: "Progress track fills toast width.", tags: ["upload", "progress", "toast"] },
        { id: "snackbar-undo", name: "Dark snackbar with Undo", category: "feedback", source: "figcomponents", description: 'Bottom dark pill snackbar ("Item archived \xB7 Undo") for instant action reversal.', referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Dark", "With Close"], defaultVariant: "Dark", interactiveFeatures: ["Click Undo"], responsiveNotes: "Message fills space left of Undo.", tags: ["snackbar", "undo", "toast"] },
        { id: "empty-search", name: "No search results state", category: "feedback", source: "shadcn", description: "Empty search card with magnifying icon, query hint, and Clear search button.", referenceUrl: "https://ui.shadcn.com/docs/components/empty", variants: ["Centered", "Dashed"], defaultVariant: "Centered", interactiveFeatures: ["Click Clear search"], responsiveNotes: "Text wraps cleanly.", tags: ["empty", "search", "zero-state"] },
        { id: "empty-inbox", name: "Inbox zero empty state", category: "feedback", source: "shadcn", description: 'Clean "All caught up!" empty inbox illustration card with Refresh CTA.', referenceUrl: "https://ui.shadcn.com/docs/components/empty", variants: ["Default", "Minimal"], defaultVariant: "Default", interactiveFeatures: ["Click Refresh"], responsiveNotes: "Centered stack.", tags: ["empty", "inbox", "done"] },
        { id: "permission-denied-card", name: "Access restricted card", category: "feedback", source: "shadcn", description: "403 permission card explaining missing workspace role with Request Access button.", referenceUrl: "https://ui.shadcn.com/docs/components/alert", variants: ["403 Lock", "Plan Gate"], defaultVariant: "403 Lock", interactiveFeatures: ["Click Request access"], responsiveNotes: "Centered vertical stack.", tags: ["403", "lock", "permission", "gate"] },
        { id: "offline-banner", name: "Offline status banner", category: "feedback", source: "figcomponents", description: 'Subtle offline connection alert ("Changes saved locally \xB7 Retry") with reconnect button.', referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Offline", "Reconnecting"], defaultVariant: "Offline", interactiveFeatures: ["Click Retry connection"], responsiveNotes: "Fill-width banner.", tags: ["offline", "network", "status", "banner"] },
        { id: "loading-skeleton-table", name: "Table loading skeleton", category: "feedback", source: "shadcn", description: "Multi-row table skeleton placeholder with column header and pill placeholders.", referenceUrl: "https://ui.shadcn.com/docs/components/skeleton", variants: ["4 Rows", "Compact"], defaultVariant: "4 Rows", interactiveFeatures: ["Toggle pulse animation"], responsiveNotes: "Cell bars use equal Fill width.", tags: ["skeleton", "table", "loading"] },
        { id: "loading-skeleton-feed", name: "Card feed skeleton", category: "feedback", source: "shadcn", description: "2-card social/blog feed skeleton with media rectangle, avatar, and text lines.", referenceUrl: "https://ui.shadcn.com/docs/components/skeleton", variants: ["Row", "Single"], defaultVariant: "Row", interactiveFeatures: ["Toggle shimmer"], responsiveNotes: "Cards share equal Fill width.", tags: ["skeleton", "feed", "loading"] },
        { id: "progress-steps-bar", name: "Segmented step progress", category: "feedback", source: "shadcn", description: '4-segment onboarding progress bar ("2 of 4 completed") with percentage.', referenceUrl: "https://ui.shadcn.com/docs/components/progress", variants: ["2 of 4", "3 of 4"], defaultVariant: "2 of 4", interactiveFeatures: ["Step progress forward/back"], responsiveNotes: "4 equal Fill bars.", tags: ["progress", "steps", "onboarding"] },
        { id: "circular-progress-ring", name: "Storage meter summary", category: "feedback", source: "figcomponents", description: 'Quota ring/badge summary ("72% used \xB7 7.2 GB of 10 GB") with Manage storage link.', referenceUrl: "https://www.figcomponents.com/components/free", variants: ["72% Normal", "94% Warning"], defaultVariant: "72% Normal", interactiveFeatures: ["Simulate cleanup"], responsiveNotes: "Text and bar fill width.", tags: ["storage", "quota", "progress"] },
        { id: "callout-tip-box", name: "Docs callout tip", category: "feedback", source: "chanhdai", description: "Documentation tip/note callout block with left accent bar and bold Tip label.", referenceUrl: "https://chanhdai.com/components", variants: ["Tip", "Warning"], defaultVariant: "Tip", interactiveFeatures: ["Toggle Tip/Warning"], responsiveNotes: "Body wraps cleanly beside 3px accent bar.", tags: ["docs", "callout", "note", "tip"] },
        { id: "verification-pending-card", name: "Verify email card", category: "feedback", source: "shadcn", description: 'Post-signup verification prompt ("Check your inbox") with Resend email button.', referenceUrl: "https://ui.shadcn.com/blocks/authentication", variants: ["Default", "Resent"], defaultVariant: "Default", interactiveFeatures: ["Click Resend email"], responsiveNotes: "Centered card.", tags: ["auth", "verify", "email", "card"] },
        { id: "command-shortcut-toast", name: "Keypress HUD overlay", category: "overlays", source: "chanhdai", isAtom: true, description: "Floating dark keycap HUD showing pressed shortcut combination (\u2318 + Shift + P).", referenceUrl: "https://chanhdai.com/components", variants: ["Dark HUD", "Light"], defaultVariant: "Dark HUD", interactiveFeatures: ["Click to cycle sample shortcuts"], responsiveNotes: "Hugs keycap badges.", tags: ["hud", "kbd", "shortcut", "overlay"] }
      ];
    }
  });

  // src/catalog/packs/data-dashboards.ts
  var DATA_DASHBOARDS_PACK;
  var init_data_dashboards = __esm({
    "src/catalog/packs/data-dashboards.ts"() {
      "use strict";
      DATA_DASHBOARDS_PACK = [
        { id: "metric-comparison-card", name: "Metric comparison card", category: "data", source: "shadcn", description: "KPI card comparing current month vs previous period with delta pill.", referenceUrl: "https://ui.shadcn.com/blocks/dashboard", variants: ["Up +14.2%", "Down -3.1%"], defaultVariant: "Up +14.2%", interactiveFeatures: ["Toggle comparison period"], responsiveNotes: "Values and badges fill card.", tags: ["kpi", "metric", "comparison", "dashboard"] },
        { id: "area-chart-card", name: "Area / Line trend card", category: "data", source: "shadcn", description: "Stepped revenue trend chart card with period switcher (7D | 30D | 1Y) and axis.", referenceUrl: "https://ui.shadcn.com/docs/components/chart", variants: ["30 Days", "12 Months"], defaultVariant: "30 Days", interactiveFeatures: ["Switch 7D / 30D / 1Y"], responsiveNotes: "Plot bars distribute across Fill width.", tags: ["chart", "area", "trend", "analytics"] },
        { id: "donut-chart-card", name: "Category breakdown card", category: "data", source: "shadcn", description: "Traffic/spend breakdown card with proportional stacked bar and color legend.", referenceUrl: "https://ui.shadcn.com/docs/components/chart", variants: ["Traffic Sources", "Storage"], defaultVariant: "Traffic Sources", interactiveFeatures: ["Click legend items to highlight"], responsiveNotes: "Breakdown rows use Space-Between Fill.", tags: ["breakdown", "legend", "chart", "analytics"] },
        { id: "sparkline-kpi-row", name: "3-card KPI metric row", category: "data", source: "shadcn", description: "Horizontal row of 3 compact stat cards (MRR, Active Users, Churn Rate).", referenceUrl: "https://ui.shadcn.com/blocks/dashboard", variants: ["3 Columns", "Stacked"], defaultVariant: "3 Columns", interactiveFeatures: ["Click KPI cards"], responsiveNotes: "Cards share equal Fill width.", tags: ["kpi", "stats", "row", "dashboard"] },
        { id: "leaderboard-table", name: "Top contributors table", category: "data", source: "figcomponents", description: "Ranked leaderboard list with rank #, avatar, name, score bar, and total.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Top 4", "Compact"], defaultVariant: "Top 4", interactiveFeatures: ["Click rows to inspect"], responsiveNotes: "Name fills space between rank and score.", tags: ["leaderboard", "ranking", "table", "users"] },
        { id: "activity-audit-log", name: "Security audit log", category: "data", source: "shadcn", description: "Structured audit table recording Actor, Event badge, IP address, and Timestamp.", referenceUrl: "https://ui.shadcn.com/docs/components/table", variants: ["Full Log", "Compact"], defaultVariant: "Full Log", interactiveFeatures: ["Filter events"], responsiveNotes: "Columns distribute across Fill width.", tags: ["audit", "security", "logs", "table"] },
        { id: "invoice-summary-card", name: "Invoice detail card", category: "data", source: "figcomponents", description: "Formatted invoice summary with invoice #, status pill, line items, tax, and total.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Paid", "Due"], defaultVariant: "Paid", interactiveFeatures: ["Download or print preview"], responsiveNotes: "Line item rows use Space-Between.", tags: ["invoice", "billing", "receipt", "finance"] },
        { id: "billing-usage-meter", name: "Plan usage & limits card", category: "data", source: "shadcn", description: "Resource consumption meters (Seats 8/10, Bandwidth 64%, API Calls) + Upgrade link.", referenceUrl: "https://ui.shadcn.com/docs/components/progress", variants: ["3 Meters", "Warning"], defaultVariant: "3 Meters", interactiveFeatures: ["Inspect usage breakdown"], responsiveNotes: "Progress tracks fill width.", tags: ["usage", "limits", "billing", "saas"] },
        { id: "user-profile-card", name: "User profile header card", category: "display", source: "figcomponents", description: "Profile summary card with avatar, verified badge, role, location, and Follow/Message CTAs.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["With Bio", "Compact"], defaultVariant: "With Bio", interactiveFeatures: ["Toggle Follow state"], responsiveNotes: "Bio and action buttons adapt cleanly.", tags: ["profile", "user", "bio", "social"] },
        { id: "team-member-row", name: "Team member permission row", category: "data", source: "shadcn", description: "Settings member row with avatar, email, Role dropdown (Admin/Member), and Remove.", referenceUrl: "https://ui.shadcn.com/docs/components/card", variants: ["Admin", "Pending Invite"], defaultVariant: "Admin", interactiveFeatures: ["Switch member role"], responsiveNotes: "Name/email fills space left of role pill.", tags: ["team", "members", "roles", "settings"] },
        { id: "role-permissions-matrix", name: "Permissions matrix table", category: "data", source: "shadcn", description: "RBAC capability table comparing Admin, Editor, and Viewer permissions with checkmarks.", referenceUrl: "https://ui.shadcn.com/docs/components/table", variants: ["3 Roles", "Compact"], defaultVariant: "3 Roles", interactiveFeatures: ["Toggle role permissions"], responsiveNotes: "Columns fill width evenly.", tags: ["rbac", "permissions", "matrix", "table"] },
        { id: "feature-comparison-table", name: "Plan comparison table", category: "data", source: "tilebit", description: "SaaS Free vs Pro vs Enterprise feature matrix table with \u2713 and \u2014 cells.", referenceUrl: "https://www.tilebit.io/figma-components", variants: ["3 Plans", "2 Plans"], defaultVariant: "3 Plans", interactiveFeatures: ["Highlight Pro column"], responsiveNotes: "Columns fill width cleanly.", tags: ["pricing", "comparison", "matrix", "saas"] },
        { id: "calendar-event-card", name: "Meeting event card", category: "data", source: "figcomponents", description: "Calendar event card with color bar, time slot, video link pill, and attendee avatars.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Upcoming", "Live Now"], defaultVariant: "Upcoming", interactiveFeatures: ["Click Join meeting"], responsiveNotes: "Details fill width beside accent bar.", tags: ["calendar", "meeting", "event", "schedule"] },
        { id: "agenda-day-list", name: "Daily schedule agenda", category: "data", source: "figcomponents", description: "Chronological day schedule showing time slots, meeting titles, and duration pills.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["3 Events", "Compact"], defaultVariant: "3 Events", interactiveFeatures: ["Click events to expand"], responsiveNotes: "Rows use Fill width.", tags: ["agenda", "calendar", "schedule", "list"] },
        { id: "countdown-timer-card", name: "Launch countdown timer", category: "data", source: "framer", description: "4-unit countdown tiles (Days, Hours, Mins, Secs) for launches and promos.", referenceUrl: "https://www.framer.com/marketplace/templates", variants: ["Dark", "Light"], defaultVariant: "Dark", interactiveFeatures: ["Tick countdown in preview"], responsiveNotes: "4 tiles share equal Fill width.", tags: ["timer", "countdown", "launch", "promo"] },
        { id: "weather-widget", name: "Weather forecast widget", category: "data", source: "figcomponents", description: "Clean city weather card with current temp (22\xB0C), condition, and 4-day mini forecast.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Sunny", "Compact"], defaultVariant: "Sunny", interactiveFeatures: ["Toggle \xB0C / \xB0F"], responsiveNotes: "Forecast columns distribute evenly.", tags: ["weather", "widget", "temperature", "ios"] },
        { id: "wallet-balance-card", name: "Fintech wallet balance", category: "data", source: "figcomponents", description: "Account balance card ($12,480.50) with +2.4% badge, Deposit, and Send buttons.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Light", "Dark"], defaultVariant: "Light", interactiveFeatures: ["Click Deposit / Send"], responsiveNotes: "Action buttons share 50/50 row width.", tags: ["wallet", "fintech", "balance", "crypto"] },
        { id: "transaction-row", name: "Transaction history list", category: "data", source: "figcomponents", description: "Bank/wallet transaction rows with merchant icon, category, date, and +/- amount.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["3 Rows", "Single Row"], defaultVariant: "3 Rows", interactiveFeatures: ["Click row for receipt details"], responsiveNotes: "Merchant copy fills space left of amount.", tags: ["transactions", "fintech", "payments", "list"] },
        { id: "order-tracking-stepper", name: "Order tracking card", category: "data", source: "figcomponents", description: "E-commerce delivery status tracker (Ordered \u2192 Packed \u2192 Shipped \u2192 Delivered) + ETA.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["In Transit", "Delivered"], defaultVariant: "In Transit", interactiveFeatures: ["Advance delivery step"], responsiveNotes: "Stepper connectors fill width.", tags: ["shipping", "ecommerce", "tracking", "order"] },
        { id: "analytics-funnel-card", name: "Conversion funnel card", category: "data", source: "shadcn", description: "4-stage conversion funnel (Visitors 100% \u2192 Signups 42% \u2192 Paid 12%) with dropoff rates.", referenceUrl: "https://ui.shadcn.com/docs/components/chart", variants: ["4 Stages", "Compact"], defaultVariant: "4 Stages", interactiveFeatures: ["Inspect stage conversion %"], responsiveNotes: "Funnel rows fill width.", tags: ["funnel", "conversion", "analytics", "saas"] },
        { id: "stock-ticker-card", name: "Asset ticker card", category: "data", source: "figcomponents", description: "Market asset row/card with symbol badge, price, +3.8% green pill, and mini bars.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Bullish +", "Bearish -"], defaultVariant: "Bullish +", interactiveFeatures: ["Switch timeframe"], responsiveNotes: "Symbol and price spread cleanly.", tags: ["stock", "crypto", "finance", "ticker"] },
        { id: "project-health-card", name: "Project status card", category: "data", source: "shadcn", description: "Project summary card with On Track green pill, progress %, due date, and owner avatars.", referenceUrl: "https://ui.shadcn.com/docs/components/card", variants: ["On Track", "At Risk"], defaultVariant: "On Track", interactiveFeatures: ["Toggle project status"], responsiveNotes: "Header and footer spread cleanly.", tags: ["project", "pm", "status", "card"] },
        { id: "storage-breakdown-bar", name: "Multi-segment storage bar", category: "data", source: "figcomponents", description: "Single horizontal segmented bar showing Code, Images, Video, and Free space.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["With Legend", "Compact"], defaultVariant: "With Legend", interactiveFeatures: ["Inspect segment sizes"], responsiveNotes: "Segments and legend wrap cleanly.", tags: ["storage", "bar", "segments", "disk"] },
        { id: "summary-stat-banner", name: "4-stat metrics strip", category: "data", source: "tilebit", description: 'Website social-proof stats strip ("10K+ Users \xB7 99.9% Uptime \xB7 150+ Countries \xB7 4.9\u2605").', referenceUrl: "https://www.tilebit.io/figma-components", variants: ["4 Stats", "3 Stats"], defaultVariant: "4 Stats", interactiveFeatures: ["Inspect metrics"], responsiveNotes: "Stat cells distribute evenly.", tags: ["stats", "metrics", "landing", "numbers"] }
      ];
    }
  });

  // src/catalog/packs/ai-media-blocks.ts
  var AI_MEDIA_BLOCKS_PACK;
  var init_ai_media_blocks = __esm({
    "src/catalog/packs/ai-media-blocks.ts"() {
      "use strict";
      AI_MEDIA_BLOCKS_PACK = [
        { id: "ai-prompt-suggestions", name: "AI prompt starter chips", category: "actions", source: "shadcn", description: "2\xD72 or row of clickable starter prompt cards with icons for AI assistants.", referenceUrl: "https://ui.shadcn.com/", variants: ["2x2 Cards", "Pill Row"], defaultVariant: "2x2 Cards", interactiveFeatures: ["Click prompt chip to populate"], responsiveNotes: "Cards share equal Fill width.", tags: ["ai", "prompts", "chat", "suggestions"] },
        { id: "ai-model-selector", name: "AI model picker pill", category: "forms", source: "shadcn", isAtom: true, description: "Compact LLM model selector pill showing model name, speed/pro tag, and chevron.", referenceUrl: "https://ui.shadcn.com/docs/components/select", variants: ["Pro Model", "Fast Model"], defaultVariant: "Pro Model", interactiveFeatures: ["Cycle models"], responsiveNotes: "Hugs model title and badge.", tags: ["ai", "llm", "model", "selector"] },
        { id: "ai-thinking-card", name: "AI reasoning / thinking box", category: "feedback", source: "shadcn", description: 'Collapsible "Thought for 3.2s" accordion block displaying agent reasoning steps.', referenceUrl: "https://ui.shadcn.com/docs/components/accordion", variants: ["Expanded", "Collapsed"], defaultVariant: "Expanded", supportsStateToggle: true, interactiveFeatures: ["Expand/collapse reasoning steps"], responsiveNotes: "Steps wrap cleanly inside subtle border.", tags: ["ai", "reasoning", "thinking", "accordion"] },
        { id: "ai-citation-sources", name: "AI source citations strip", category: "display", source: "shadcn", description: "Inline numbered citation cards ([1] Docs, [2] GitHub) below an AI answer.", referenceUrl: "https://ui.shadcn.com/", variants: ["3 Sources", "Compact Pills"], defaultVariant: "3 Sources", interactiveFeatures: ["Click citation cards"], responsiveNotes: "Source tiles share equal Fill width.", tags: ["ai", "sources", "citations", "rag"] },
        { id: "ai-artifact-card", name: "AI generated artifact card", category: "display", source: "shadcn", description: "Clickable document/code artifact attachment inside chat with Open preview button.", referenceUrl: "https://ui.shadcn.com/", variants: ["Code Artifact", "Document"], defaultVariant: "Code Artifact", interactiveFeatures: ["Click Open artifact"], responsiveNotes: "Metadata fills space left of Open CTA.", tags: ["ai", "artifact", "card", "preview"] },
        { id: "voice-recorder-bar", name: "Voice memo / audio input", category: "forms", source: "chanhdai", description: "Audio recording pill with red live dot, waveform bars, timer (0:14), and Stop button.", referenceUrl: "https://chanhdai.com/components", variants: ["Recording", "Ready"], defaultVariant: "Recording", interactiveFeatures: ["Start/stop recording simulation"], responsiveNotes: "Waveform bars distribute across center.", tags: ["audio", "voice", "mic", "waveform"] },
        { id: "audio-player-card", name: "Audio / Podcast player", category: "display", source: "chanhdai", description: "Track player card with cover art slot, Play/Pause button, scrub bar, and duration.", referenceUrl: "https://chanhdai.com/components", variants: ["Full Card", "Compact Bar"], defaultVariant: "Full Card", interactiveFeatures: ["Play/pause & scrub progress"], responsiveNotes: "Scrub bar fills width.", tags: ["audio", "music", "podcast", "player"] },
        { id: "video-player-controls", name: "Video player frame", category: "display", source: "figcomponents", description: "16:9 video frame with centered play button, bottom timeline bar, and fullscreen icon.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["16:9 Player", "Paused"], defaultVariant: "16:9 Player", interactiveFeatures: ["Play/pause video frame"], responsiveNotes: "Timeline bar fills width.", tags: ["video", "player", "media", "controls"] },
        { id: "image-comparison-slider", name: "Before / After image compare", category: "display", source: "chanhdai", description: "Split before/after comparison frame with center divider handle and labels.", referenceUrl: "https://chanhdai.com/components", variants: ["50/50 Split", "70/30"], defaultVariant: "50/50 Split", interactiveFeatures: ["Slide comparison split %"], responsiveNotes: "Left/right panes adapt smoothly.", tags: ["compare", "before-after", "image", "slider"] },
        { id: "pdf-preview-card", name: "Document / PDF file card", category: "display", source: "shadcn", description: "File attachment preview card with PDF badge, page count, size, and Download.", referenceUrl: "https://ui.shadcn.com/docs/components/attachment", variants: ["PDF Card", "Figma File"], defaultVariant: "PDF Card", interactiveFeatures: ["Preview/download trigger"], responsiveNotes: "File metadata fills width.", tags: ["pdf", "file", "document", "attachment"] },
        { id: "file-folder-card", name: "Folder card", category: "display", source: "figcomponents", description: 'Cloud drive folder tile with folder icon, item count ("24 files"), and menu dots.', referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Default", "Shared"], defaultVariant: "Default", interactiveFeatures: ["Click to open folder"], responsiveNotes: "Header spreads icon and menu.", tags: ["folder", "drive", "files", "storage"] },
        { id: "comment-thread", name: "Comment thread card", category: "display", source: "shadcn", description: "Nested discussion comment with author avatar, timestamp, body, Reply, and reactions.", referenceUrl: "https://ui.shadcn.com/", variants: ["With Reply", "Single"], defaultVariant: "With Reply", interactiveFeatures: ["Toggle Reply input"], responsiveNotes: "Indented reply fills width.", tags: ["comments", "discussion", "thread", "social"] },
        { id: "review-summary-card", name: "Product reviews summary", category: "display", source: "figcomponents", description: "4.9 \u2605 overall rating card with 5-star to 1-star horizontal distribution bars.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Full Breakdown", "Compact"], defaultVariant: "Full Breakdown", interactiveFeatures: ["Filter by star count"], responsiveNotes: "Distribution bars fill width.", tags: ["reviews", "stars", "ecommerce", "rating"] },
        { id: "checkout-summary-box", name: "Order checkout summary", category: "templates", source: "figcomponents", description: "E-commerce order breakdown (Subtotal, Shipping, Tax, Total) with Pay Now CTA.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Standard", "With Discount"], defaultVariant: "Standard", interactiveFeatures: ["Apply promo discount"], responsiveNotes: "Line rows use Space-Between.", tags: ["checkout", "order", "payment", "ecommerce"] },
        { id: "order-confirmation-card", name: "Order confirmed receipt", category: "templates", source: "figcomponents", description: "Thank-you confirmation card with green checkmark, Order #4821, and Track Order.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Success", "Compact"], defaultVariant: "Success", interactiveFeatures: ["Click Track order"], responsiveNotes: "Centered header and Space-Between summary.", tags: ["receipt", "success", "ecommerce", "order"] },
        { id: "promo-coupon-banner", name: "Discount / Coupon card", category: "display", source: "figcomponents", description: 'Dashed-border promo code box ("SAVE25 \u2014 25% off") with Copy code button.', referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Dashed", "Inverse"], defaultVariant: "Dashed", interactiveFeatures: ["Copy coupon code"], responsiveNotes: "Code text fills space left of Copy.", tags: ["coupon", "discount", "promo", "ecommerce"] },
        { id: "faq-two-column", name: "2-column FAQ section", category: "templates", source: "tilebit", description: "Website FAQ section with intro + Support button on left and Accordion stack on right.", referenceUrl: "https://www.tilebit.io/figma-components", variants: ["Split 2-Col", "Centered"], defaultVariant: "Split 2-Col", interactiveFeatures: ["Expand/collapse FAQ rows"], responsiveNotes: "Left intro and right FAQ stack share Fill width.", tags: ["faq", "questions", "section", "website"] },
        { id: "feature-checklist-section", name: "Feature checklist split", category: "templates", source: "tilebit", description: "Marketing section pairing headline & 4 checkmark benefits beside a visual mockup.", referenceUrl: "https://www.tilebit.io/figma-components", variants: ["Split", "Centered"], defaultVariant: "Split", interactiveFeatures: ["Inspect benefits"], responsiveNotes: "Text and visual slot adapt cleanly.", tags: ["features", "checklist", "landing", "section"] },
        { id: "stats-banner-section", name: "Impact stats hero band", category: "templates", source: "tilebit", description: "Full-width dark or light metric showcase highlighting 3 large company numbers.", referenceUrl: "https://www.tilebit.io/figma-components", variants: ["Dark Band", "Light"], defaultVariant: "Dark Band", interactiveFeatures: ["Inspect metrics"], responsiveNotes: "3 metric blocks share equal Fill width.", tags: ["stats", "metrics", "hero", "section"] },
        { id: "split-testimonial-banner", name: "Featured customer quote", category: "templates", source: "tilebit", description: "Large customer quote with company badge, portrait slot, and Read case study link.", referenceUrl: "https://www.tilebit.io/figma-components", variants: ["Split", "Centered"], defaultVariant: "Split", interactiveFeatures: ["Click case study link"], responsiveNotes: "Quote fills space beside portrait slot.", tags: ["testimonial", "quote", "case-study", "website"] },
        { id: "app-download-banner", name: "App Store download CTA", category: "templates", source: "figcomponents", description: "Mobile app download banner with QR/phone badge and App Store + Play Store buttons.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Light", "Dark"], defaultVariant: "Light", interactiveFeatures: ["Click store badges"], responsiveNotes: "Store buttons wrap smoothly.", tags: ["mobile", "download", "appstore", "banner"] },
        { id: "social-proof-bar", name: "Avatars + rating trust bar", category: "display", source: "framer", description: 'Overlapping avatar stack paired with 5 stars and "Loved by 4,000+ makers".', referenceUrl: "https://www.framer.com/marketplace/templates", variants: ["Inline", "Card"], defaultVariant: "Inline", interactiveFeatures: ["Inspect social proof"], responsiveNotes: "Wraps cleanly on narrow frames.", tags: ["avatars", "stars", "social-proof", "framer"] },
        { id: "newsletter-modal", name: "Newsletter popup modal", category: "overlays", source: "figmapaste", description: "Clean modal signup card with badge, headline, email input, and Subscribe CTA.", referenceUrl: "https://figmapaste.com/", variants: ["Modal", "Minimal"], defaultVariant: "Modal", interactiveFeatures: ["Submit email"], responsiveNotes: "Inputs and CTA fill modal width.", tags: ["newsletter", "modal", "popup", "signup"] },
        { id: "pricing-toggle-header", name: "Pricing header + billing switch", category: "templates", source: "tilebit", description: 'Centered pricing title with Monthly / Annual switch and "Save 20%" pill badge.', referenceUrl: "https://www.tilebit.io/figma-components", variants: ["Annual (-20%)", "Monthly"], defaultVariant: "Annual (-20%)", interactiveFeatures: ["Toggle Monthly/Annual"], responsiveNotes: "Centered vertical stack.", tags: ["pricing", "toggle", "annual", "saas"] }
      ];
    }
  });

  // src/catalog/families/auth-identity.ts
  var AUTH_IDENTITY_FAMILY;
  var init_auth_identity = __esm({
    "src/catalog/families/auth-identity.ts"() {
      "use strict";
      AUTH_IDENTITY_FAMILY = [
        {
          id: "social-auth-card",
          name: "Login with social providers",
          category: "templates",
          source: "shadcn",
          level: "composition",
          description: "Sign-in card with Google, GitHub, and Apple OAuth buttons above an email divider.",
          referenceUrl: "https://ui.shadcn.com/blocks/authentication",
          variants: ["Full Card", "Buttons Only"],
          defaultVariant: "Full Card",
          interactiveFeatures: ["Click provider buttons & type email"],
          responsiveNotes: "OAuth buttons and divider fill container width.",
          tags: ["login", "oauth", "social", "google", "github", "apple", "auth"],
          keywords: ["social login", "sign in with google", "authentication card", "sso"],
          related: ["login", "two-factor-auth", "passkey-auth"]
        },
        {
          id: "two-factor-auth",
          name: "Two-factor authentication",
          category: "forms",
          source: "shadcn",
          level: "composition",
          description: "6-digit 2FA authenticator verification card with OTP slots, resend timer, and Verify CTA.",
          referenceUrl: "https://ui.shadcn.com/docs/components/input-otp",
          variants: ["6-Digit Card", "Backup Code"],
          defaultVariant: "6-Digit Card",
          interactiveFeatures: ["Enter 6 digits with auto-advance & verify"],
          responsiveNotes: "OTP slot groups center cleanly inside Fill card.",
          tags: ["2fa", "mfa", "otp", "security", "auth", "login"],
          keywords: ["two factor", "authenticator code", "verification code"],
          related: ["input-otp", "passkey-auth", "email-verification"]
        },
        {
          id: "email-verification",
          name: "Email verification screen",
          category: "templates",
          source: "shadcn",
          level: "template",
          description: "Post-signup verification screen showing target email, Open inbox CTA, and Resend link.",
          referenceUrl: "https://ui.shadcn.com/blocks/authentication",
          variants: ["Card", "Minimal"],
          defaultVariant: "Card",
          interactiveFeatures: ["Click Resend verification email"],
          responsiveNotes: "Centered vertical Auto Layout with wrapping copy.",
          tags: ["email", "verify", "auth", "onboarding", "signup"],
          keywords: ["confirm email", "check inbox", "verification screen"],
          related: ["two-factor-auth", "signup-block", "login"]
        },
        {
          id: "password-reset",
          name: "Password reset form",
          category: "forms",
          source: "shadcn",
          level: "composition",
          description: "Forgot/reset password form with email input, Send reset link CTA, and Back to login.",
          referenceUrl: "https://ui.shadcn.com/blocks/authentication",
          variants: ["Request Link", "Set New Password"],
          defaultVariant: "Request Link",
          interactiveFeatures: ["Submit reset email & preview confirmation"],
          responsiveNotes: "Fields and CTA stretch with Fill width.",
          tags: ["password", "reset", "forgot", "auth", "login"],
          keywords: ["forgot password", "recover account", "change password"],
          related: ["password-strength", "login", "social-auth-card"]
        },
        {
          id: "password-strength",
          name: "Password strength indicator",
          category: "forms",
          source: "shadcn",
          level: "primitive",
          description: "Password input paired with 4-bar strength meter and live requirement checkmarks.",
          referenceUrl: "https://ui.shadcn.com/docs/components/input",
          variants: ["Strong (4/4)", "Weak (1/4)"],
          defaultVariant: "Strong (4/4)",
          interactiveFeatures: ["Type password to update live strength meter"],
          responsiveNotes: "4 strength bars share equal Fill width.",
          tags: ["password", "strength", "security", "meter", "auth"],
          keywords: ["password meter", "password validation", "signup field"],
          related: ["password-reset", "password-input", "signup-block"]
        },
        {
          id: "passkey-auth",
          name: "Passkey authentication",
          category: "actions",
          source: "shadcn",
          level: "composition",
          description: "Biometric / Face ID / WebAuthn passkey sign-in prompt with security key badge.",
          referenceUrl: "https://ui.shadcn.com/blocks/authentication",
          variants: ["Prompt Card", "Inline Button"],
          defaultVariant: "Prompt Card",
          interactiveFeatures: ["Simulate Touch ID / Passkey scan"],
          responsiveNotes: "Centered icon badge and Fill CTA.",
          tags: ["passkey", "webauthn", "biometric", "faceid", "auth", "login"],
          keywords: ["passwordless", "fingerprint", "security key"],
          related: ["two-factor-auth", "social-auth-card", "login"]
        },
        {
          id: "profile-card",
          name: "User profile card",
          category: "display",
          source: "figcomponents",
          level: "composition",
          description: "Compact profile card with avatar, full name, role badge, bio, and Message CTA.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["With Bio", "Compact"],
          defaultVariant: "With Bio",
          interactiveFeatures: ["Click Message or Follow"],
          responsiveNotes: "Avatar stays fixed while text and buttons adapt.",
          tags: ["profile", "user", "avatar", "card", "identity"],
          keywords: ["user card", "member card", "profile summary"],
          related: ["public-profile-header", "account-switcher", "profile-status-menu"]
        },
        {
          id: "profile-status-menu",
          name: "Profile dropdown with status",
          category: "overlays",
          source: "shadcn",
          level: "composition",
          description: 'User menu featuring custom status selector ("In a meeting"), workspace links, and Sign out.',
          referenceUrl: "https://ui.shadcn.com/docs/components/dropdown-menu",
          variants: ["Menu Open", "Online Status"],
          defaultVariant: "Menu Open",
          interactiveFeatures: ["Switch user status & click menu actions"],
          responsiveNotes: "Menu rows and status input fill container width.",
          tags: ["profile", "dropdown", "status", "menu", "user"],
          keywords: ["user dropdown", "status menu", "profile menu"],
          related: ["user-presence", "account-switcher", "user-menu"]
        },
        {
          id: "team-invitation-card",
          name: "Team invitation card",
          category: "forms",
          source: "shadcn",
          level: "composition",
          description: "Workspace invite panel with email input, role picker (Admin/Editor), and pending invites.",
          referenceUrl: "https://ui.shadcn.com/docs/components/card",
          variants: ["With Pending", "Compact"],
          defaultVariant: "With Pending",
          interactiveFeatures: ["Add teammate email & send invite"],
          responsiveNotes: "Invite row and pending member rows fill width.",
          tags: ["team", "invite", "members", "workspace", "auth"],
          keywords: ["invite team", "add member", "share workspace"],
          related: ["user-directory", "modal-invite-team", "team-member-row"]
        },
        {
          id: "user-presence",
          name: "User presence indicator",
          category: "display",
          source: "shadcn",
          level: "primitive",
          isAtom: true,
          description: "Avatar with corner presence dot (Online, Away, Busy, Offline) and optional status label.",
          referenceUrl: "https://ui.shadcn.com/docs/components/avatar",
          variants: ["Online", "Busy", "Away"],
          defaultVariant: "Online",
          interactiveFeatures: ["Cycle presence status"],
          responsiveNotes: "Hugs avatar and status label.",
          tags: ["presence", "online", "avatar", "status", "dot", "profile"],
          keywords: ["online dot", "availability badge", "active user"],
          related: ["avatar", "online-users", "profile-status-menu"]
        },
        {
          id: "account-switcher",
          name: "User account switcher",
          category: "navigation",
          source: "shadcn",
          level: "composition",
          description: "Multi-account dropdown switching between Personal and Work accounts with Add account.",
          referenceUrl: "https://ui.shadcn.com/blocks/sidebar",
          variants: ["Open List", "Trigger Only"],
          defaultVariant: "Open List",
          interactiveFeatures: ["Switch active account"],
          responsiveNotes: "Account rows fill width.",
          tags: ["account", "switcher", "profile", "user", "auth"],
          keywords: ["switch user", "multi account", "workspace switcher"],
          related: ["workspace-switcher", "profile-status-menu", "profile-card"]
        },
        {
          id: "profile-completion",
          name: "Profile completion progress",
          category: "feedback",
          source: "figcomponents",
          level: "composition",
          description: 'Onboarding checklist card showing "75% complete" progress bar and next profile step.',
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["75% Complete", "100% Done"],
          defaultVariant: "75% Complete",
          interactiveFeatures: ["Toggle checklist steps to update %"],
          responsiveNotes: "Progress bar and checklist items fill width.",
          tags: ["profile", "onboarding", "progress", "checklist"],
          keywords: ["profile progress", "complete profile", "setup checklist"],
          related: ["setup-checklist", "profile-card", "progress"]
        },
        {
          id: "user-directory",
          name: "User directory",
          category: "data",
          source: "shadcn",
          level: "template",
          description: "Searchable team directory list with avatars, roles, departments, and status badges.",
          referenceUrl: "https://ui.shadcn.com/docs/components/table",
          variants: ["List View", "Compact"],
          defaultVariant: "List View",
          interactiveFeatures: ["Search directory users live"],
          responsiveNotes: "User rows and search input fill container width.",
          tags: ["directory", "users", "team", "people", "members"],
          keywords: ["member list", "staff directory", "people search"],
          related: ["team-invitation-card", "team-section", "profile-card"]
        },
        {
          id: "contact-info-card",
          name: "Contact information card",
          category: "display",
          source: "figcomponents",
          level: "composition",
          description: "Structured contact card displaying email, phone, location, timezone, and Copy buttons.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Detailed", "Compact"],
          defaultVariant: "Detailed",
          interactiveFeatures: ["Copy email or phone"],
          responsiveNotes: "Contact rows use Space-Between Fill layout.",
          tags: ["contact", "profile", "email", "phone", "info"],
          keywords: ["contact card", "user details", "vcard"],
          related: ["profile-card", "public-profile-header", "contact-section"]
        },
        {
          id: "public-profile-header",
          name: "Public profile header",
          category: "templates",
          source: "figcomponents",
          level: "template",
          description: "Full cover-banner profile header with avatar, handle, follower counts, and Follow CTA.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Cover + Stats", "Minimal"],
          defaultVariant: "Cover + Stats",
          interactiveFeatures: ["Toggle Follow / Following state"],
          responsiveNotes: "Banner, stats row, and action buttons adapt fluidly.",
          tags: ["profile", "header", "social", "banner", "cover"],
          keywords: ["profile page header", "creator profile", "user banner"],
          related: ["profile-card", "user-profile-card", "contact-info-card"]
        }
      ];
    }
  });

  // src/catalog/families/ecommerce.ts
  var ECOMMERCE_FAMILY;
  var init_ecommerce = __esm({
    "src/catalog/families/ecommerce.ts"() {
      "use strict";
      ECOMMERCE_FAMILY = [
        {
          id: "product-details",
          name: "Product details section",
          category: "templates",
          source: "figcomponents",
          level: "template",
          defaultWidth: 760,
          description: "Full e-commerce product detail layout combining image gallery, rating, price, variants, and Add to Bag.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Split 2-Column", "Stacked"],
          defaultVariant: "Split 2-Column",
          interactiveFeatures: ["Select size/color & Add to bag"],
          responsiveNotes: "Gallery column and buy-box column share Fill width.",
          tags: ["ecommerce", "product", "pdp", "shop", "details"],
          keywords: ["product page", "buy box", "item details"],
          related: ["product-gallery", "product-variants", "cart-item"]
        },
        {
          id: "product-gallery",
          name: "Product image gallery",
          category: "display",
          source: "figcomponents",
          level: "composition",
          description: "Main product media frame paired with clickable thumbnail strip below.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Bottom Thumbs", "Side Thumbs"],
          defaultVariant: "Bottom Thumbs",
          interactiveFeatures: ["Click thumbnails to switch main image"],
          responsiveNotes: "Main frame fills width; thumbnails share equal Fill slots.",
          tags: ["gallery", "product", "images", "ecommerce", "thumbnails"],
          keywords: ["product photos", "image carousel", "media gallery"],
          related: ["product-details", "product-image-zoom", "gallery-section"]
        },
        {
          id: "product-variants",
          name: "Product variant selector",
          category: "forms",
          source: "figcomponents",
          level: "primitive",
          description: "Size / Edition pill selector (XS, S, M, L, XL) showing selected and out-of-stock states.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Sizes", "Storage Tiers"],
          defaultVariant: "Sizes",
          interactiveFeatures: ["Click size pills to switch active variant"],
          responsiveNotes: "Option pills wrap cleanly across widths.",
          tags: ["variants", "size", "ecommerce", "selector", "options"],
          keywords: ["size selector", "sku selector", "product options"],
          related: ["product-color-selector", "product-details", "quantity-selector"]
        },
        {
          id: "product-color-selector",
          name: "Product color selector",
          category: "forms",
          source: "figcomponents",
          level: "primitive",
          isAtom: true,
          description: "Circular color swatch buttons with active selection ring and color name readout.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["4 Swatches", "6 Swatches"],
          defaultVariant: "4 Swatches",
          interactiveFeatures: ["Click swatches to update color label"],
          responsiveNotes: "Hugs swatch row and label.",
          tags: ["color", "swatches", "ecommerce", "variants"],
          keywords: ["color picker", "finish selector", "swatch circles"],
          related: ["product-variants", "color-picker", "product-details"]
        },
        {
          id: "quantity-selector",
          name: "Product quantity selector",
          category: "forms",
          source: "figcomponents",
          level: "primitive",
          isAtom: true,
          description: "E-commerce quantity stepper (\u2212 1 +) with stock limit validation.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Outline", "Pill"],
          defaultVariant: "Outline",
          interactiveFeatures: ["Increment/decrement item quantity"],
          responsiveNotes: "Hugs \u2212, count, and + controls.",
          tags: ["quantity", "stepper", "cart", "ecommerce"],
          keywords: ["qty", "counter", "add more"],
          related: ["cart-item", "number-stepper", "product-details"]
        },
        {
          id: "product-comparison",
          name: "Product comparison",
          category: "data",
          source: "figcomponents",
          level: "template",
          description: "Side-by-side product spec comparison table with price, rating, and key specs.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["3 Products", "2 Products"],
          defaultVariant: "3 Products",
          interactiveFeatures: ["Highlight differences"],
          responsiveNotes: "Comparison columns share equal Fill width.",
          tags: ["compare", "products", "specs", "ecommerce", "table"],
          keywords: ["compare items", "spec table", "product matrix"],
          related: ["feature-comparison-table", "product-grid", "product-details"]
        },
        {
          id: "product-grid",
          name: "Product listing grid",
          category: "templates",
          source: "figcomponents",
          level: "template",
          defaultWidth: 720,
          description: "Multi-card shop catalog grid with product thumbnails, prices, ratings, and quick Add.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["2-Column", "3-Column"],
          defaultVariant: "2-Column",
          interactiveFeatures: ["Quick add items to bag"],
          responsiveNotes: "Product cards share equal Fill width per row.",
          tags: ["shop", "catalog", "grid", "ecommerce", "products"],
          keywords: ["storefront", "plp", "product list"],
          related: ["product-card", "product-filter-sidebar", "product-sort"]
        },
        {
          id: "product-filter-sidebar",
          name: "Product filter sidebar",
          category: "navigation",
          source: "figcomponents",
          level: "composition",
          description: "E-commerce facet sidebar with Category checkboxes, Price range, and Color filters.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Expanded", "Compact"],
          defaultVariant: "Expanded",
          interactiveFeatures: ["Toggle filter checkboxes & reset"],
          responsiveNotes: "Filter groups and checkboxes fill sidebar width.",
          tags: ["filter", "facets", "sidebar", "ecommerce", "shop"],
          keywords: ["catalog filters", "price filter", "category sidebar"],
          related: ["product-grid", "product-sort", "range-slider"]
        },
        {
          id: "product-sort",
          name: "Product sorting dropdown",
          category: "forms",
          source: "figcomponents",
          level: "primitive",
          description: 'Shop sorting bar showing item count ("48 products") and Sort by dropdown.',
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Best Selling", "Price Low-High"],
          defaultVariant: "Best Selling",
          interactiveFeatures: ["Change sort order"],
          responsiveNotes: "Count fills left space opposite sort trigger.",
          tags: ["sort", "dropdown", "ecommerce", "shop"],
          keywords: ["sort by", "ordering", "catalog bar"],
          related: ["product-grid", "product-filter-sidebar", "select"]
        },
        {
          id: "wishlist-card",
          name: "Wishlist card",
          category: "display",
          source: "figcomponents",
          level: "composition",
          description: "Saved item card with heart toggle, price drop badge, and Move to cart CTA.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["In Stock", "Price Drop"],
          defaultVariant: "Price Drop",
          interactiveFeatures: ["Move to cart or remove from wishlist"],
          responsiveNotes: "Thumbnail and CTA fill card cleanly.",
          tags: ["wishlist", "saved", "heart", "ecommerce"],
          keywords: ["favorites", "saved items", "move to bag"],
          related: ["product-card", "cart-item", "mini-cart"]
        },
        {
          id: "cart-item",
          name: "Shopping cart item",
          category: "display",
          source: "figcomponents",
          level: "composition",
          description: "Cart line-item row with thumbnail, title, variant label, quantity stepper, and remove.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Default", "With Discount"],
          defaultVariant: "Default",
          interactiveFeatures: ["Adjust quantity & recalculate line price"],
          responsiveNotes: "Metadata fills middle space between thumb and price.",
          tags: ["cart", "item", "checkout", "ecommerce", "bag"],
          keywords: ["line item", "basket row", "cart product"],
          related: ["mini-cart", "cart-drawer", "order-summary"]
        },
        {
          id: "mini-cart",
          name: "Mini cart",
          category: "overlays",
          source: "figcomponents",
          level: "composition",
          description: "Compact floating cart popover with free-shipping progress bar, items, and Checkout CTA.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["With Items", "Free Shipping Bar"],
          defaultVariant: "Free Shipping Bar",
          interactiveFeatures: ["Remove item or proceed to checkout"],
          responsiveNotes: "Shipping progress and item rows fill width.",
          tags: ["cart", "popover", "ecommerce", "checkout", "bag"],
          keywords: ["cart dropdown", "bag preview", "mini basket"],
          related: ["cart-item", "order-summary", "cart-drawer"]
        },
        {
          id: "checkout-address",
          name: "Checkout address step",
          category: "forms",
          source: "figcomponents",
          level: "composition",
          description: "Checkout shipping address step with saved address selector and new address fields.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Saved + Form", "New Address"],
          defaultVariant: "Saved + Form",
          interactiveFeatures: ["Switch saved address or edit fields"],
          responsiveNotes: "City/Postal fields share 50/50 row width.",
          tags: ["checkout", "address", "shipping", "ecommerce", "payment"],
          keywords: ["delivery address", "billing address", "checkout form"],
          related: ["shipping-selector", "payment-method-selector", "order-summary"]
        },
        {
          id: "shipping-selector",
          name: "Shipping method selector",
          category: "forms",
          source: "figcomponents",
          level: "composition",
          description: "Radio card selector comparing Standard Free, Express ($12), and Next-Day ($24) delivery.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["3 Options", "2 Options"],
          defaultVariant: "3 Options",
          interactiveFeatures: ["Select shipping tier & update delivery ETA"],
          responsiveNotes: "Radio cards fill width with right-aligned prices.",
          tags: ["shipping", "delivery", "checkout", "ecommerce"],
          keywords: ["delivery method", "express shipping", "checkout step"],
          related: ["checkout-address", "payment-method-selector", "order-summary"]
        },
        {
          id: "payment-method-selector",
          name: "Payment method selector",
          category: "forms",
          source: "figcomponents",
          level: "composition",
          description: "Checkout payment tabs/radios for Credit Card, Apple Pay, and PayPal with card inputs.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Card Selected", "Wallet Options"],
          defaultVariant: "Card Selected",
          interactiveFeatures: ["Switch payment method"],
          responsiveNotes: "Method tiles share equal width above card fields.",
          tags: ["payment", "checkout", "credit-card", "apple-pay", "ecommerce"],
          keywords: ["pay with card", "payment options", "billing step"],
          related: ["credit-card-input", "order-summary", "shipping-selector"]
        },
        {
          id: "order-summary",
          name: "Order summary",
          category: "templates",
          source: "figcomponents",
          level: "composition",
          description: "Checkout sidebar summary with promo code input, subtotal, shipping, tax, and total.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["With Promo", "Compact"],
          defaultVariant: "With Promo",
          interactiveFeatures: ["Apply promo code & update total"],
          responsiveNotes: "Key-value lines use Space-Between Fill.",
          tags: ["order", "summary", "checkout", "payment", "ecommerce"],
          keywords: ["checkout total", "price breakdown", "invoice summary"],
          related: ["checkout-summary-box", "cart-item", "payment-method-selector"]
        },
        {
          id: "product-image-zoom",
          name: "Product image zoom",
          category: "display",
          source: "figcomponents",
          level: "composition",
          description: "Product visual slot with magnifying zoom lens overlay and 2\xD7 detail preview badge.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Zoom Active", "Default"],
          defaultVariant: "Zoom Active",
          interactiveFeatures: ["Toggle 2\xD7 zoom preview"],
          responsiveNotes: "Media frame fills width cleanly.",
          tags: ["zoom", "product", "image", "magnifier", "ecommerce"],
          keywords: ["image loupe", "zoom preview", "product detail"],
          related: ["product-gallery", "lightbox", "product-details"]
        },
        {
          id: "stock-indicator",
          name: "Product availability indicator",
          category: "feedback",
          source: "figcomponents",
          level: "primitive",
          isAtom: true,
          description: 'Inventory status pill ("\u25CF In stock \xB7 Ships today" / "Only 3 left" / "Out of stock").',
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["In Stock", "Low Stock", "Out of Stock"],
          defaultVariant: "In Stock",
          interactiveFeatures: ["Cycle inventory state"],
          responsiveNotes: "Hugs dot and status copy.",
          tags: ["stock", "inventory", "availability", "ecommerce", "badge"],
          keywords: ["in stock", "low stock", "out of stock"],
          related: ["product-details", "marker", "badge"]
        },
        {
          id: "recently-viewed",
          name: "Recently viewed products",
          category: "templates",
          source: "figcomponents",
          level: "template",
          description: "Horizontal 3-card shelf displaying recently browsed items with prices and ratings.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["3 Cards", "2 Cards"],
          defaultVariant: "3 Cards",
          interactiveFeatures: ["Click item cards"],
          responsiveNotes: "Item cards share equal Fill width.",
          tags: ["recently-viewed", "recommendations", "ecommerce", "shop"],
          keywords: ["recommended products", "related items", "product shelf"],
          related: ["product-grid", "product-card", "wishlist-card"]
        },
        {
          id: "subscription-product",
          name: "Subscription product card",
          category: "templates",
          source: "figcomponents",
          level: "composition",
          description: "Subscribe & Save (15% off) vs One-time purchase selector card with cadence dropdown.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Subscribe Selected", "One-Time"],
          defaultVariant: "Subscribe Selected",
          interactiveFeatures: ["Toggle One-time vs Subscribe & Save"],
          responsiveNotes: "Option cards and CTA fill width.",
          tags: ["subscription", "recurring", "ecommerce", "save"],
          keywords: ["subscribe and save", "auto-deliver", "recurring purchase"],
          related: ["product-details", "pricing", "order-summary"]
        }
      ];
    }
  });

  // src/catalog/families/chat-messaging.ts
  var CHAT_MESSAGING_FAMILY;
  var init_chat_messaging = __esm({
    "src/catalog/families/chat-messaging.ts"() {
      "use strict";
      CHAT_MESSAGING_FAMILY = [
        {
          id: "conversation-list",
          name: "Chat conversation list",
          category: "navigation",
          source: "shadcn",
          level: "composition",
          description: "Inbox sidebar list with avatars, online dots, message previews, timestamps, and unread badges.",
          referenceUrl: "https://ui.shadcn.com/",
          variants: ["4 Threads", "Compact"],
          defaultVariant: "4 Threads",
          interactiveFeatures: ["Click threads to switch active chat"],
          responsiveNotes: "Preview text truncates cleanly inside Fill middle column.",
          tags: ["chat", "inbox", "conversations", "messages", "sidebar"],
          keywords: ["dm list", "chat sidebar", "message list"],
          related: ["conversation-search", "chat-header", "message-thread"]
        },
        {
          id: "message-group",
          name: "Chat message group",
          category: "display",
          source: "shadcn",
          level: "composition",
          description: "Grouped consecutive chat messages under a single author avatar and timestamp.",
          referenceUrl: "https://ui.shadcn.com/docs/components/bubble",
          variants: ["Incoming + Outgoing", "Incoming"],
          defaultVariant: "Incoming + Outgoing",
          interactiveFeatures: ["Hover/click bubbles"],
          responsiveNotes: "Bubbles wrap text cleanly.",
          tags: ["chat", "messages", "bubbles", "group"],
          keywords: ["chat bubbles", "grouped messages", "dm thread"],
          related: ["bubble", "message-reactions", "message-thread"]
        },
        {
          id: "message-reactions",
          name: "Message with reactions",
          category: "display",
          source: "chanhdai",
          level: "composition",
          description: "Chat message bubble with attached emoji reaction chips (\u{1F44D} 4, \u{1F389} 2, \u2764\uFE0F 1).",
          referenceUrl: "https://chanhdai.com/components",
          variants: ["With Reactions", "Add Reaction"],
          defaultVariant: "With Reactions",
          interactiveFeatures: ["Click reaction pills to toggle counts"],
          responsiveNotes: "Reaction strip wraps neatly below bubble.",
          tags: ["chat", "reactions", "emoji", "message"],
          keywords: ["emoji reactions", "slack message", "chat bubble"],
          related: ["message-emoji-bar", "like-reaction-bar", "message-group"]
        },
        {
          id: "message-reply",
          name: "Message reply preview",
          category: "display",
          source: "shadcn",
          level: "composition",
          description: "Quoted reply banner showing original sender, excerpt, and dismiss button above composer.",
          referenceUrl: "https://ui.shadcn.com/",
          variants: ["In Composer", "Inline Quote"],
          defaultVariant: "In Composer",
          interactiveFeatures: ["Dismiss reply quote"],
          responsiveNotes: "Quote excerpt fills space beside 3px accent bar.",
          tags: ["reply", "quote", "chat", "message"],
          keywords: ["quoted message", "replying to", "thread reply"],
          related: ["message", "message-thread", "pinned-message"]
        },
        {
          id: "message-thread",
          name: "Message thread",
          category: "templates",
          source: "shadcn",
          level: "template",
          description: 'Slack-style side thread panel with parent message, "3 replies" divider, and reply composer.',
          referenceUrl: "https://ui.shadcn.com/",
          variants: ["Open Thread", "Compact"],
          defaultVariant: "Open Thread",
          interactiveFeatures: ["Type and post a reply in thread"],
          responsiveNotes: "Replies and input bar fill thread panel width.",
          tags: ["thread", "chat", "replies", "slack", "discussion"],
          keywords: ["side thread", "reply thread", "chat panel"],
          related: ["message-reply", "message-group", "message"]
        },
        {
          id: "typing-indicator",
          name: "Chat typing indicator",
          category: "feedback",
          source: "shadcn",
          level: "primitive",
          isAtom: true,
          description: 'Animated-style three-dot typing pill ("Samira is typing\u2026").',
          referenceUrl: "https://ui.shadcn.com/",
          variants: ["With Name", "Dots Only"],
          defaultVariant: "With Name",
          interactiveFeatures: ["Pulse animation in preview"],
          responsiveNotes: "Hugs avatar, dots, and label.",
          tags: ["typing", "chat", "indicator", "live"],
          keywords: ["is typing", "typing dots", "chat status"],
          related: ["online-users", "message-group", "bubble"]
        },
        {
          id: "online-users",
          name: "Online user list",
          category: "display",
          source: "shadcn",
          level: "composition",
          description: "Active participants list showing green presence dots, names, and current activity.",
          referenceUrl: "https://ui.shadcn.com/",
          variants: ["With Status", "Compact"],
          defaultVariant: "With Status",
          interactiveFeatures: ["Click user to start DM"],
          responsiveNotes: "User rows fill panel width.",
          tags: ["online", "users", "chat", "presence", "members"],
          keywords: ["active members", "who is online", "presence list"],
          related: ["user-presence", "conversation-list", "group-chat-info"]
        },
        {
          id: "voice-message",
          name: "Voice message player",
          category: "display",
          source: "chanhdai",
          level: "composition",
          description: "Chat voice note bubble with Play button, audio waveform bars, 1\xD7 speed pill, and duration.",
          referenceUrl: "https://chanhdai.com/components",
          variants: ["Incoming", "Outgoing"],
          defaultVariant: "Incoming",
          interactiveFeatures: ["Play/pause voice note & cycle 1\xD7/1.5\xD7/2\xD7"],
          responsiveNotes: "Waveform bars distribute across bubble width.",
          tags: ["voice", "audio", "chat", "waveform", "message"],
          keywords: ["voice note", "audio message", "whatsapp voice"],
          related: ["voice-recorder-bar", "audio-player-card", "message-group"]
        },
        {
          id: "audio-call",
          name: "Audio call interface",
          category: "templates",
          source: "figcomponents",
          level: "template",
          description: "Active voice call card with caller avatar, timer (04:12), Mute, Speaker, and End Call.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Active Call", "Ringing"],
          defaultVariant: "Active Call",
          interactiveFeatures: ["Toggle Mute, Speaker, and End Call"],
          responsiveNotes: "Controls center cleanly below caller info.",
          tags: ["call", "audio", "voice", "chat", "phone"],
          keywords: ["voice call", "calling screen", "audio huddle"],
          related: ["video-call", "chat-header", "voice-message"]
        },
        {
          id: "video-call",
          name: "Video call interface",
          category: "templates",
          source: "figcomponents",
          level: "template",
          description: "Video meeting stage with participant tiles, PiP self-view, Mic/Cam/Share/Leave controls.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["2-Up Grid", "Speaker View"],
          defaultVariant: "2-Up Grid",
          interactiveFeatures: ["Toggle Mic, Camera, and Screen Share"],
          responsiveNotes: "Video tiles share equal Fill width above control bar.",
          tags: ["video", "call", "meeting", "zoom", "chat"],
          keywords: ["video chat", "meeting ui", "video conference"],
          related: ["audio-call", "meeting-participants", "chat-header"]
        },
        {
          id: "chat-attachment",
          name: "Chat attachment preview",
          category: "display",
          source: "shadcn",
          level: "composition",
          description: "Inline chat file/image attachment card showing thumbnail, file size, and Download.",
          referenceUrl: "https://ui.shadcn.com/docs/components/attachment",
          variants: ["Image + File", "Document"],
          defaultVariant: "Image + File",
          interactiveFeatures: ["Preview or download attachment"],
          responsiveNotes: "File metadata fills width beside icon.",
          tags: ["attachment", "file", "chat", "media"],
          keywords: ["chat file", "shared image", "message attachment"],
          related: ["attachment", "pdf-preview-card", "message-group"]
        },
        {
          id: "chat-date-separator",
          name: "Chat date separator",
          category: "layout",
          source: "shadcn",
          level: "primitive",
          description: 'Centered date pill ("Today \xB7 Dec 6") flanked by horizontal hairline dividers.',
          referenceUrl: "https://ui.shadcn.com/docs/components/separator",
          variants: ["With Pill", "Minimal Line"],
          defaultVariant: "With Pill",
          interactiveFeatures: ["Inspect divider alignment"],
          responsiveNotes: "Flanking lines use Fill horizontal sizing.",
          tags: ["date", "divider", "separator", "chat"],
          keywords: ["today separator", "chat divider", "timeline divider"],
          related: ["unread-divider", "separator", "message-group"]
        },
        {
          id: "unread-divider",
          name: "Unread message divider",
          category: "feedback",
          source: "shadcn",
          level: "primitive",
          description: 'High-contrast "NEW MESSAGES" red/accent divider line marking unread position in chat.',
          referenceUrl: "https://ui.shadcn.com/docs/components/separator",
          variants: ["Red Accent", "Pill Badge"],
          defaultVariant: "Red Accent",
          interactiveFeatures: ["Mark as read"],
          responsiveNotes: "Accent line fills remaining width.",
          tags: ["unread", "divider", "new", "chat"],
          keywords: ["new messages line", "unread marker", "chat divider"],
          related: ["chat-date-separator", "message-group", "chat-notification"]
        },
        {
          id: "pinned-message",
          name: "Pinned message card",
          category: "display",
          source: "shadcn",
          level: "composition",
          description: "Top-of-chat pinned announcement bar with pin icon, excerpt, and Jump to message.",
          referenceUrl: "https://ui.shadcn.com/",
          variants: ["Single Pin", "Pinned List"],
          defaultVariant: "Single Pin",
          interactiveFeatures: ["Unpin or jump to message"],
          responsiveNotes: "Excerpt fills space between pin icon and Jump button.",
          tags: ["pinned", "chat", "announcement", "message"],
          keywords: ["pin banner", "pinned item", "chat header bar"],
          related: ["chat-header", "message-reply", "announcement-banner"]
        },
        {
          id: "chat-header",
          name: "Chat contact header",
          category: "navigation",
          source: "shadcn",
          level: "composition",
          description: "Conversation top bar with contact avatar, online status, Search, Call, Video, and Info.",
          referenceUrl: "https://ui.shadcn.com/",
          variants: ["1-on-1 DM", "Group Channel"],
          defaultVariant: "1-on-1 DM",
          interactiveFeatures: ["Click Call, Video, or Info actions"],
          responsiveNotes: "Contact info fills space left of action icons.",
          tags: ["chat", "header", "navbar", "contact"],
          keywords: ["dm header", "conversation bar", "chat topbar"],
          related: ["conversation-list", "audio-call", "group-chat-info"]
        },
        {
          id: "group-chat-info",
          name: "Group chat information",
          category: "templates",
          source: "figcomponents",
          level: "composition",
          description: "Right-hand chat details drawer showing channel description, shared media, and members.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Full Panel", "Members Only"],
          defaultVariant: "Full Panel",
          interactiveFeatures: ["Toggle Mute notifications & expand members"],
          responsiveNotes: "Sections and member rows fill drawer width.",
          tags: ["group", "chat", "info", "sidebar", "members"],
          keywords: ["channel details", "group info", "chat drawer"],
          related: ["chat-header", "online-users", "shared-file-card"]
        },
        {
          id: "message-status",
          name: "Message delivery status",
          category: "feedback",
          source: "shadcn",
          level: "primitive",
          isAtom: true,
          description: "Compact timestamp + delivery indicator (Sending, Sent \u2713, Delivered \u2713\u2713, Read blue \u2713\u2713).",
          referenceUrl: "https://ui.shadcn.com/",
          variants: ["Read", "Delivered", "Sent"],
          defaultVariant: "Read",
          interactiveFeatures: ["Cycle delivery states"],
          responsiveNotes: "Hugs timestamp and checkmarks.",
          tags: ["status", "read-receipt", "checkmarks", "chat"],
          keywords: ["seen receipt", "delivered check", "message tick"],
          related: ["message-group", "marker", "typing-indicator"]
        },
        {
          id: "message-emoji-bar",
          name: "Emoji reaction bar",
          category: "actions",
          source: "chanhdai",
          level: "primitive",
          isAtom: true,
          description: "Floating quick-react pill toolbar (\u{1F44D} \u2764\uFE0F \u{1F602} \u{1F389} \u{1F525} +) shown on message hover.",
          referenceUrl: "https://chanhdai.com/components",
          variants: ["Floating Pill", "With More"],
          defaultVariant: "Floating Pill",
          interactiveFeatures: ["Click emoji to react"],
          responsiveNotes: "Hugs 6 emoji buttons.",
          tags: ["emoji", "reactions", "chat", "toolbar"],
          keywords: ["quick react", "emoji bar", "hover reactions"],
          related: ["message-reactions", "emoji-reaction-picker", "like-reaction-bar"]
        },
        {
          id: "conversation-search",
          name: "Conversation search",
          category: "forms",
          source: "shadcn",
          level: "composition",
          description: 'In-chat message search bar with result counter ("2 of 14"), Up/Down arrows, and Close.',
          referenceUrl: "https://ui.shadcn.com/docs/components/input",
          variants: ["With Results", "Empty"],
          defaultVariant: "With Results",
          interactiveFeatures: ["Step through search matches"],
          responsiveNotes: "Search input fills space left of match counter.",
          tags: ["search", "chat", "find", "messages"],
          keywords: ["find in chat", "message search", "search bar"],
          related: ["conversation-list", "search-bar", "chat-header"]
        },
        {
          id: "chat-notification",
          name: "Chat notification preview",
          category: "feedback",
          source: "figcomponents",
          level: "composition",
          description: "Toast/push notification card showing sender avatar, channel badge, message preview, and Reply.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["With Quick Reply", "Compact"],
          defaultVariant: "With Quick Reply",
          interactiveFeatures: ["Send quick reply from notification"],
          responsiveNotes: "Message stack fills width.",
          tags: ["notification", "chat", "toast", "push", "alert"],
          keywords: ["new message alert", "dm notification", "push preview"],
          related: ["toast", "notifications-popover", "unread-divider"]
        }
      ];
    }
  });

  // src/catalog/families/file-management.ts
  var FILE_MANAGEMENT_FAMILY;
  var init_file_management = __esm({
    "src/catalog/families/file-management.ts"() {
      "use strict";
      FILE_MANAGEMENT_FAMILY = [
        {
          id: "dropzone",
          name: "Drag and drop upload zone",
          category: "forms",
          source: "shadcn",
          level: "composition",
          description: "Dashed border upload area with cloud icon, drag-and-drop prompt, and Browse files CTA.",
          referenceUrl: "https://ui.shadcn.com/docs/components/attachment",
          variants: ["Dashed Default", "Active Drag Hover"],
          defaultVariant: "Dashed Default",
          interactiveFeatures: ["Click to simulate adding files"],
          responsiveNotes: "Centered vertical Auto Layout fills container width.",
          tags: ["upload", "dropzone", "drag", "drop", "file", "attachment"],
          keywords: ["file upload", "upload area", "drag and drop files", "file picker"],
          related: ["upload-queue", "multi-file-upload", "file-upload-card"]
        },
        {
          id: "upload-queue",
          name: "File upload queue",
          category: "feedback",
          source: "shadcn",
          level: "composition",
          description: "Multi-file upload progress panel with individual progress bars, Pause, and Cancel buttons.",
          referenceUrl: "https://ui.shadcn.com/docs/components/progress",
          variants: ["In Progress", "Completed"],
          defaultVariant: "In Progress",
          interactiveFeatures: ["Pause/resume or cancel queued uploads"],
          responsiveNotes: "Progress bars and file rows fill width.",
          tags: ["upload", "queue", "progress", "files"],
          keywords: ["upload list", "file progress", "batch upload"],
          related: ["dropzone", "multi-file-upload", "toast-progress"]
        },
        {
          id: "file-upload-card",
          name: "File upload card",
          category: "forms",
          source: "figcomponents",
          level: "composition",
          description: "Complete upload modal/card combining dropzone, max size rules, and uploaded file list.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["With Files", "Empty"],
          defaultVariant: "With Files",
          interactiveFeatures: ["Add or remove files"],
          responsiveNotes: "Dropzone and file rows fill width.",
          tags: ["upload", "file", "card", "attachment"],
          keywords: ["upload box", "file card", "attachment card"],
          related: ["dropzone", "upload-queue", "attachment"]
        },
        {
          id: "multi-file-upload",
          name: "Multiple file uploader",
          category: "forms",
          source: "shadcn",
          level: "composition",
          description: 'Batch uploader showing file thumbnails, total count ("4 files \xB7 8.2 MB"), and Upload All.',
          referenceUrl: "https://ui.shadcn.com/docs/components/attachment",
          variants: ["Grid Thumbs", "List"],
          defaultVariant: "Grid Thumbs",
          interactiveFeatures: ["Add batch files & click Upload All"],
          responsiveNotes: "Thumbnail tiles wrap smoothly.",
          tags: ["upload", "multi", "batch", "files"],
          keywords: ["bulk upload", "multiple files", "gallery upload"],
          related: ["dropzone", "upload-queue", "file-upload-card"]
        },
        {
          id: "file-preview-modal",
          name: "File preview modal",
          category: "overlays",
          source: "figcomponents",
          level: "template",
          description: "Document preview modal with filename header, Zoom controls, stage, and Download/Share.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Document", "Image"],
          defaultVariant: "Document",
          interactiveFeatures: ["Zoom or download file"],
          responsiveNotes: "Header, preview stage, and footer fill width.",
          tags: ["file", "preview", "modal", "document"],
          keywords: ["file viewer", "document modal", "preview dialog"],
          related: ["image-file-preview", "lightbox", "pdf-preview-card"]
        },
        {
          id: "image-file-preview",
          name: "Image file preview",
          category: "display",
          source: "figcomponents",
          level: "composition",
          description: "Image asset card with 16:9 preview, dimensions badge (1920\xD71080), and Quick Actions.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["With Metadata", "Minimal"],
          defaultVariant: "With Metadata",
          interactiveFeatures: ["Inspect dimensions & download"],
          responsiveNotes: "Preview slot and metadata row fill width.",
          tags: ["image", "file", "preview", "media"],
          keywords: ["photo card", "asset preview", "image thumbnail"],
          related: ["video-file-preview", "file-preview-modal", "aspect-ratio"]
        },
        {
          id: "video-file-preview",
          name: "Video file preview",
          category: "display",
          source: "figcomponents",
          level: "composition",
          description: "MP4 video asset card with play overlay, duration pill (02:45), and codec size.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Card", "Compact"],
          defaultVariant: "Card",
          interactiveFeatures: ["Toggle play preview"],
          responsiveNotes: "Video stage and footer fill width.",
          tags: ["video", "file", "preview", "mp4"],
          keywords: ["video attachment", "clip preview", "media card"],
          related: ["video-player-controls", "image-file-preview", "audio-file-preview"]
        },
        {
          id: "audio-file-preview",
          name: "Audio file preview",
          category: "display",
          source: "figcomponents",
          level: "composition",
          description: "MP3/WAV file row with play button, mini waveform, bitrate badge, and duration.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Waveform", "Compact"],
          defaultVariant: "Waveform",
          interactiveFeatures: ["Play/pause audio preview"],
          responsiveNotes: "Waveform fills middle space.",
          tags: ["audio", "file", "mp3", "preview"],
          keywords: ["sound file", "audio attachment", "track preview"],
          related: ["audio-player-card", "voice-message", "video-file-preview"]
        },
        {
          id: "file-details-sidebar",
          name: "File details sidebar",
          category: "display",
          source: "figcomponents",
          level: "composition",
          description: "Inspector panel displaying file thumbnail, Type, Size, Modified date, Owner, and Tags.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Properties", "With Access"],
          defaultVariant: "Properties",
          interactiveFeatures: ["Edit file tags or copy link"],
          responsiveNotes: "Key-value metadata rows use Space-Between Fill.",
          tags: ["file", "details", "inspector", "sidebar", "metadata"],
          keywords: ["file info", "properties panel", "asset inspector"],
          related: ["file-activity", "file-version-history", "shared-file-card"]
        },
        {
          id: "file-breadcrumb",
          name: "File breadcrumb",
          category: "navigation",
          source: "shadcn",
          level: "primitive",
          isAtom: true,
          description: 'Drive path navigation ("My Drive \u203A Design System \u203A Components \u203A Buttons").',
          referenceUrl: "https://ui.shadcn.com/docs/components/breadcrumb",
          variants: ["Full Path", "Collapsed"],
          defaultVariant: "Full Path",
          interactiveFeatures: ["Click folder segments"],
          responsiveNotes: "Wraps path items cleanly.",
          tags: ["file", "breadcrumb", "folder", "path"],
          keywords: ["folder path", "drive breadcrumb", "directory trail"],
          related: ["breadcrumb", "folder-sidebar", "file-list-row"]
        },
        {
          id: "file-list-row",
          name: "File list row",
          category: "data",
          source: "figcomponents",
          level: "primitive",
          description: "Drive/Finder list row with checkbox, file type icon, name, size, modified date, and \u22EF.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Selected", "Default"],
          defaultVariant: "Default",
          interactiveFeatures: ["Toggle selection checkbox"],
          responsiveNotes: "Filename fills space left of size and date.",
          tags: ["file", "row", "list", "drive", "table"],
          keywords: ["file item", "drive row", "document row"],
          related: ["recent-files", "trash-item", "file-breadcrumb"]
        },
        {
          id: "folder-sidebar",
          name: "Folder navigation sidebar",
          category: "navigation",
          source: "figcomponents",
          level: "composition",
          description: "Cloud storage left sidebar with New Upload CTA, My Drive folders, Shared, and Trash.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Expanded", "Compact"],
          defaultVariant: "Expanded",
          interactiveFeatures: ["Switch active folder"],
          responsiveNotes: "Folder rows and storage bar fill sidebar width.",
          tags: ["folder", "sidebar", "drive", "storage", "navigation"],
          keywords: ["drive sidebar", "file manager nav", "directories"],
          related: ["tree-view", "storage-dashboard", "sidebar"]
        },
        {
          id: "storage-dashboard",
          name: "Storage usage dashboard",
          category: "data",
          source: "figcomponents",
          level: "template",
          description: "Cloud storage overview card with total usage bar, file type breakdown, and Upgrade CTA.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Breakdown", "Warning 90%"],
          defaultVariant: "Breakdown",
          interactiveFeatures: ["Inspect file category sizes"],
          responsiveNotes: "Breakdown segments and rows fill width.",
          tags: ["storage", "dashboard", "quota", "drive", "files"],
          keywords: ["disk usage", "cloud quota", "storage meter"],
          related: ["storage-breakdown-bar", "billing-usage-meter", "folder-sidebar"]
        },
        {
          id: "shared-file-card",
          name: "Shared file access card",
          category: "display",
          source: "figcomponents",
          level: "composition",
          description: 'Shared document card showing collaborator avatars, "Anyone with link" badge, and Copy link.',
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Link Public", "Restricted"],
          defaultVariant: "Link Public",
          interactiveFeatures: ["Copy share link"],
          responsiveNotes: "Avatar stack and link bar fill width.",
          tags: ["shared", "file", "access", "collaboration"],
          keywords: ["shared document", "link access", "collaborators"],
          related: ["file-sharing-dialog", "file-permissions", "copy-link-bar"]
        },
        {
          id: "file-permissions",
          name: "File permission selector",
          category: "forms",
          source: "shadcn",
          level: "primitive",
          description: "Collaborator access row with user info and Can Edit / Can View / Owner selector.",
          referenceUrl: "https://ui.shadcn.com/docs/components/select",
          variants: ["Can Edit", "Can View"],
          defaultVariant: "Can Edit",
          interactiveFeatures: ["Switch permission role"],
          responsiveNotes: "User info fills space left of role dropdown.",
          tags: ["permissions", "access", "file", "roles"],
          keywords: ["access control", "share role", "can edit"],
          related: ["file-sharing-dialog", "team-member-row", "shared-file-card"]
        },
        {
          id: "recent-files",
          name: "Recent files list",
          category: "data",
          source: "figcomponents",
          level: "composition",
          description: 'Recent documents card with type icons, timestamps ("Edited 5m ago"), and quick open.',
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["4 Files", "Grid"],
          defaultVariant: "4 Files",
          interactiveFeatures: ["Click file to preview"],
          responsiveNotes: "Rows fill width.",
          tags: ["recent", "files", "documents", "list"],
          keywords: ["latest files", "recent docs", "file history"],
          related: ["file-list-row", "file-folder-card", "folder-sidebar"]
        },
        {
          id: "trash-item",
          name: "Trash bin item",
          category: "data",
          source: "figcomponents",
          level: "composition",
          description: "Deleted file row showing days until permanent deletion plus Restore and Delete forever.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Single Row", "Empty Trash Banner"],
          defaultVariant: "Single Row",
          interactiveFeatures: ["Click Restore or Delete forever"],
          responsiveNotes: "File copy fills space left of action buttons.",
          tags: ["trash", "deleted", "restore", "file"],
          keywords: ["recycle bin", "restore file", "deleted item"],
          related: ["file-list-row", "folder-sidebar", "modal-confirm-delete"]
        },
        {
          id: "file-version-history",
          name: "File version history",
          category: "data",
          source: "figcomponents",
          level: "composition",
          description: "Version timeline card (v2.4 Current, v2.3, v2.2) with author, timestamp, and Restore.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["3 Versions", "Compact"],
          defaultVariant: "3 Versions",
          interactiveFeatures: ["Select or restore a prior version"],
          responsiveNotes: "Version rows fill width.",
          tags: ["versions", "history", "file", "restore"],
          keywords: ["revision history", "document versions", "changelog"],
          related: ["file-activity", "file-details-sidebar", "timeline"]
        },
        {
          id: "file-activity",
          name: "File activity history",
          category: "data",
          source: "figcomponents",
          level: "composition",
          description: "Audit feed of file edits, comments, and shares with avatars and timestamps.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Detailed", "Compact"],
          defaultVariant: "Detailed",
          interactiveFeatures: ["Filter file activity"],
          responsiveNotes: "Activity entries fill width.",
          tags: ["activity", "file", "history", "audit"],
          keywords: ["file log", "who edited", "document activity"],
          related: ["file-version-history", "activity-feed", "file-details-sidebar"]
        },
        {
          id: "file-sharing-dialog",
          name: "File sharing dialog",
          category: "overlays",
          source: "shadcn",
          level: "template",
          description: "Google-Drive / Figma style share modal with invite field, people list, and Copy link.",
          referenceUrl: "https://ui.shadcn.com/docs/components/dialog",
          variants: ["Full Modal", "Link Settings"],
          defaultVariant: "Full Modal",
          interactiveFeatures: ["Change link permissions & copy URL"],
          responsiveNotes: "Member rows and link footer fill modal width.",
          tags: ["share", "modal", "file", "permissions", "dialog"],
          keywords: ["share modal", "invite collaborators", "copy share link"],
          related: ["file-permissions", "shared-file-card", "modal-invite-team"]
        }
      ];
    }
  });

  // src/catalog/families/tables-data.ts
  var TABLES_DATA_FAMILY;
  var init_tables_data = __esm({
    "src/catalog/families/tables-data.ts"() {
      "use strict";
      TABLES_DATA_FAMILY = [
        { id: "spreadsheet", name: "Spreadsheet grid", category: "data", source: "shadcn", level: "template", defaultWidth: 680, description: "Excel/Sheets-style grid with column letters (A, B, C), row numbers, formula bar, and active cell.", referenceUrl: "https://ui.shadcn.com/docs/components/table", variants: ["With Formula Bar", "Grid Only"], defaultVariant: "With Formula Bar", interactiveFeatures: ["Click cells & edit formula bar"], responsiveNotes: "Grid columns share equal Fill width.", tags: ["spreadsheet", "excel", "sheets", "grid", "table"], keywords: ["cells", "formula bar", "data grid"], related: ["editable-table", "data-inspector", "table"] },
        { id: "editable-table", name: "Editable data table", category: "data", source: "shadcn", level: "template", defaultWidth: 640, description: "Inline-editable table cells with active input state, status selects, and Save row.", referenceUrl: "https://ui.shadcn.com/docs/components/data-table", variants: ["Inline Edit", "Compact"], defaultVariant: "Inline Edit", interactiveFeatures: ["Click cells to edit inline"], responsiveNotes: "Columns use Fill horizontal sizing.", tags: ["table", "editable", "crud", "grid"], keywords: ["inline table", "edit row", "admin table"], related: ["spreadsheet", "table-row-actions", "data-table"] },
        { id: "column-visibility", name: "Table column selector", category: "overlays", source: "shadcn", level: "composition", description: "Columns dropdown popover with search and toggle checkboxes for showing/hiding table columns.", referenceUrl: "https://ui.shadcn.com/docs/components/data-table", variants: ["Open List", "Trigger"], defaultVariant: "Open List", interactiveFeatures: ["Toggle visible columns"], responsiveNotes: "Checkbox rows fill popover width.", tags: ["columns", "table", "visibility", "filter"], keywords: ["show columns", "hide columns", "table menu"], related: ["table-toolbar", "data-table", "dropdown"] },
        { id: "filter-builder", name: "Table filter builder", category: "forms", source: "shadcn", level: "composition", description: 'Query rule builder ("Where [Status] [is] [Paid] + Add filter") for advanced tables.', referenceUrl: "https://ui.shadcn.com/docs/components/data-table", variants: ["2 Rules", "Single Rule"], defaultVariant: "2 Rules", interactiveFeatures: ["Add/remove filter rules"], responsiveNotes: "Condition selects share Fill row.", tags: ["filter", "query", "builder", "table"], keywords: ["advanced filter", "where clause", "table query"], related: ["table-toolbar", "search-filter-bar", "data-table"] },
        { id: "table-toolbar", name: "Advanced table toolbar", category: "navigation", source: "shadcn", level: "composition", description: "Complete table header bar with Search, Filter chip, Density, Columns, and Export.", referenceUrl: "https://ui.shadcn.com/docs/components/data-table", variants: ["Full Bar", "Compact"], defaultVariant: "Full Bar", interactiveFeatures: ["Search & toggle toolbar controls"], responsiveNotes: "Search input fills space left of action buttons.", tags: ["toolbar", "table", "search", "export"], keywords: ["data table header", "table controls"], related: ["column-visibility", "table-export", "table-density"] },
        { id: "table-row-actions", name: "Table row actions", category: "overlays", source: "shadcn", level: "primitive", description: "Table row trailing \u22EF menu with Edit, Duplicate, View details, and Delete.", referenceUrl: "https://ui.shadcn.com/docs/components/dropdown-menu", variants: ["Menu Open", "Button Only"], defaultVariant: "Menu Open", interactiveFeatures: ["Open row action menu"], responsiveNotes: "Menu items fill popover width.", tags: ["actions", "row", "table", "menu"], keywords: ["kebab menu", "row menu", "table dropdown"], related: ["dropdown", "editable-table", "table-selection"] },
        { id: "table-selection", name: "Table bulk selection", category: "actions", source: "shadcn", level: "composition", description: 'Multi-row selection bar ("4 of 24 rows selected \xB7 Select all \xB7 Export \xB7 Delete").', referenceUrl: "https://ui.shadcn.com/docs/components/data-table", variants: ["Selected Bar", "Dark Floating"], defaultVariant: "Selected Bar", interactiveFeatures: ["Clear selection or bulk export"], responsiveNotes: "Selection count fills space opposite buttons.", tags: ["selection", "bulk", "table", "checkbox"], keywords: ["select rows", "bulk edit", "multi select table"], related: ["bulk-action-bar", "table-toolbar", "data-table"] },
        { id: "table-grouping", name: "Table grouping", category: "data", source: "shadcn", level: "template", description: 'Grouped table rows with collapsible group headers ("Status: Paid (12)") and subtotals.', referenceUrl: "https://ui.shadcn.com/docs/components/table", variants: ["Expanded Groups", "Collapsed"], defaultVariant: "Expanded Groups", interactiveFeatures: ["Expand/collapse table groups"], responsiveNotes: "Group headers and rows fill width.", tags: ["grouping", "table", "accordion", "data"], keywords: ["grouped rows", "group by", "collapsible table"], related: ["nested-table", "tree-table", "pivot-table"] },
        { id: "table-density", name: "Table density selector", category: "actions", source: "shadcn", level: "primitive", isAtom: true, description: "Segmented control switching table row padding between Compact, Standard, and Comfortable.", referenceUrl: "https://ui.shadcn.com/docs/components/toggle-group", variants: ["Compact", "Standard", "Comfortable"], defaultVariant: "Standard", interactiveFeatures: ["Switch row density"], responsiveNotes: "Hugs density buttons.", tags: ["density", "spacing", "table", "toggle"], keywords: ["row height", "compact table", "view density"], related: ["table-toolbar", "column-visibility", "table-export"] },
        { id: "table-export", name: "Table export dropdown", category: "overlays", source: "shadcn", level: "composition", description: "Export menu offering CSV, Excel (.xlsx), JSON, and PDF download options.", referenceUrl: "https://ui.shadcn.com/docs/components/dropdown-menu", variants: ["Open Menu", "Button"], defaultVariant: "Open Menu", interactiveFeatures: ["Select export format"], responsiveNotes: "Menu rows fill width.", tags: ["export", "csv", "json", "table", "download"], keywords: ["download table", "export data", "csv export"], related: ["print-export-bar", "table-toolbar", "column-visibility"] },
        { id: "nested-table", name: "Nested data table", category: "data", source: "shadcn", level: "template", description: "Expandable parent row revealing an indented sub-table of order/line items.", referenceUrl: "https://ui.shadcn.com/docs/components/table", variants: ["Row Expanded", "Collapsed"], defaultVariant: "Row Expanded", interactiveFeatures: ["Expand/collapse nested sub-table"], responsiveNotes: "Sub-table indents cleanly inside Fill container.", tags: ["nested", "expandable", "subtable", "table"], keywords: ["master detail", "expandable row", "child table"], related: ["tree-table", "table-grouping", "table"] },
        { id: "tree-table", name: "Tree table", category: "data", source: "shadcn", level: "template", description: "Hierarchical parent/child table with folder chevrons and indented metrics.", referenceUrl: "https://ui.shadcn.com/docs/components/table", variants: ["Expanded", "Compact"], defaultVariant: "Expanded", interactiveFeatures: ["Toggle tree branches"], responsiveNotes: "Columns distribute across Fill width.", tags: ["tree", "hierarchy", "table", "nested"], keywords: ["hierarchical table", "folder table", "org table"], related: ["nested-table", "tree-view", "table-grouping"] },
        { id: "pivot-table", name: "Pivot table", category: "data", source: "shadcn", level: "template", description: "Cross-tabulated summary matrix with row/column totals and grand total footer.", referenceUrl: "https://ui.shadcn.com/docs/components/table", variants: ["Quarterly", "Summary"], defaultVariant: "Quarterly", interactiveFeatures: ["Click summary cells"], responsiveNotes: "Numeric columns right-align across Fill width.", tags: ["pivot", "matrix", "analytics", "table"], keywords: ["cross tab", "summary table", "bi table"], related: ["spreadsheet", "comparison-table", "feature-comparison-table"] },
        { id: "comparison-table", name: "Data comparison table", category: "data", source: "shadcn", level: "template", description: "Side-by-side metric comparison table highlighting delta % between Dataset A and B.", referenceUrl: "https://ui.shadcn.com/docs/components/table", variants: ["Delta Highlight", "Clean"], defaultVariant: "Delta Highlight", interactiveFeatures: ["Toggle baseline column"], responsiveNotes: "Columns fill width evenly.", tags: ["comparison", "delta", "table", "analytics"], keywords: ["compare data", "diff table", "benchmark table"], related: ["product-comparison", "pivot-table", "metric-comparison-card"] },
        { id: "data-inspector", name: "Data inspector panel", category: "data", source: "shadcn", level: "composition", description: "Right-hand record inspector showing selected row fields, JSON tab, and Edit actions.", referenceUrl: "https://ui.shadcn.com/", variants: ["Fields Tab", "JSON Tab"], defaultVariant: "Fields Tab", interactiveFeatures: ["Switch Fields / JSON tabs"], responsiveNotes: "Key-value rows use Space-Between Fill.", tags: ["inspector", "record", "drawer", "data"], keywords: ["row details", "record panel", "detail drawer"], related: ["json-viewer", "editable-table", "file-details-sidebar"] }
      ];
    }
  });

  // src/catalog/families/editors-creative.ts
  var EDITORS_CREATIVE_FAMILY;
  var init_editors_creative = __esm({
    "src/catalog/families/editors-creative.ts"() {
      "use strict";
      EDITORS_CREATIVE_FAMILY = [
        { id: "rich-text-editor", name: "Rich text editor", category: "forms", source: "shadcn", level: "template", description: "WYSIWYG document editor with formatting toolbar, editable prose surface, and word count.", referenceUrl: "https://ui.shadcn.com/", variants: ["Full Editor", "Minimal"], defaultVariant: "Full Editor", interactiveFeatures: ["Type prose & toggle Bold/Italic"], responsiveNotes: "Toolbar wraps cleanly above Fill prose surface.", tags: ["editor", "wysiwyg", "richtext", "prose"], keywords: ["text editor", "tiptap", "document editor"], related: ["editor-toolbar", "block-editor", "formatting-bubble"] },
        { id: "block-editor", name: "Block editor", category: "forms", source: "shadcn", level: "template", description: "Notion-style block editor with drag handles (\u22EE\u22EE), slash-command hint, and heading/callout blocks.", referenceUrl: "https://ui.shadcn.com/", variants: ["With Slash Hint", "Clean"], defaultVariant: "With Slash Hint", interactiveFeatures: ["Click blocks or add block"], responsiveNotes: "Blocks fill width beside fixed drag handle.", tags: ["notion", "blocks", "editor", "docs"], keywords: ["slash command", "block notes", "document blocks"], related: ["rich-text-editor", "markdown-preview", "formatting-bubble"] },
        { id: "markdown-preview", name: "Markdown preview", category: "display", source: "shadcn", level: "composition", description: "Rendered markdown card showing H2, inline code, bullet list, and syntax-styled block.", referenceUrl: "https://ui.shadcn.com/docs/components/typography", variants: ["Rendered Docs", "Split"], defaultVariant: "Rendered Docs", interactiveFeatures: ["Toggle raw vs rendered preview"], responsiveNotes: "All prose blocks wrap cleanly.", tags: ["markdown", "preview", "docs", "prose"], keywords: ["md viewer", "rendered markdown", "readme preview"], related: ["markdown-editor", "code-box", "typography"] },
        { id: "formatting-bubble", name: "Text formatting bubble", category: "overlays", source: "shadcn", level: "primitive", isAtom: true, description: "Floating selection toolbar (Bold, Italic, Strike, Code, Link, Highlight) for editors.", referenceUrl: "https://ui.shadcn.com/docs/components/toggle-group", variants: ["Dark Floating", "Light"], defaultVariant: "Dark Floating", interactiveFeatures: ["Toggle active text formats"], responsiveNotes: "Hugs formatting icon buttons.", tags: ["bubble", "toolbar", "formatting", "editor"], keywords: ["selection menu", "floating toolbar", "inline format"], related: ["editor-toolbar", "rich-text-editor", "block-editor"] },
        { id: "image-crop-editor", name: "Image crop editor", category: "templates", source: "figcomponents", level: "template", description: "Photo cropper with rule-of-thirds overlay grid, aspect ratio pills (1:1, 16:9), Rotate, and Apply.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["1:1 Square", "16:9 Wide"], defaultVariant: "1:1 Square", interactiveFeatures: ["Switch crop aspect ratio"], responsiveNotes: "Stage and aspect controls fill width.", tags: ["crop", "image", "photo", "editor"], keywords: ["photo cropper", "resize image", "aspect crop"], related: ["image-filter-controls", "image-adjustments", "aspect-ratio"] },
        { id: "image-filter-controls", name: "Image filter controls", category: "forms", source: "figcomponents", level: "composition", description: "Preset photo filter strip (Original, Vivid, Mono, Warm, Cool) with thumbnail previews.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["5 Presets", "Compact"], defaultVariant: "5 Presets", interactiveFeatures: ["Click filter preset"], responsiveNotes: "Filter tiles share equal Fill width.", tags: ["filters", "photo", "image", "editor"], keywords: ["photo filters", "presets", "instagram filters"], related: ["image-adjustments", "image-crop-editor", "image-file-preview"] },
        { id: "image-adjustments", name: "Image adjustment panel", category: "forms", source: "figcomponents", level: "composition", description: "Photo tuning sliders for Exposure, Contrast, Saturation, and Sharpness with Reset.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["4 Sliders", "Compact"], defaultVariant: "4 Sliders", interactiveFeatures: ["Drag adjustment sliders"], responsiveNotes: "Sliders fill panel width.", tags: ["adjustments", "sliders", "photo", "editor"], keywords: ["brightness contrast", "color grading", "photo panel"], related: ["image-filter-controls", "image-crop-editor", "slider"] },
        { id: "gradient-editor", name: "Color gradient editor", category: "forms", source: "figcomponents", level: "composition", description: "Linear/Radial gradient builder with live preview bar, angle input (135\xB0), and CSS output.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Linear 135\xB0", "Radial"], defaultVariant: "Linear 135\xB0", interactiveFeatures: ["Switch Linear/Radial & angle"], responsiveNotes: "Gradient bar and stop inputs fill width.", tags: ["gradient", "color", "editor", "css"], keywords: ["linear gradient", "color builder", "figma fill"], related: ["gradient-stops", "color-picker", "canvas-properties"] },
        { id: "gradient-stops", name: "Gradient stop selector", category: "forms", source: "figcomponents", level: "primitive", description: "Interactive gradient track with color stop handles (0%, 50%, 100%) and hex swatches.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["2 Stops", "3 Stops"], defaultVariant: "3 Stops", interactiveFeatures: ["Select gradient stop to edit color"], responsiveNotes: "Track fills container width.", tags: ["gradient", "stops", "color", "editor"], keywords: ["color stops", "gradient bar", "stop handles"], related: ["gradient-editor", "color-picker"] },
        { id: "layers-panel", name: "Layer panel", category: "navigation", source: "figcomponents", level: "template", description: "Figma-style layer tree sidebar with Search layers, Frames, Auto Layout, and Eye/Lock toggles.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Expanded", "Compact"], defaultVariant: "Expanded", interactiveFeatures: ["Select layers & toggle visibility"], responsiveNotes: "Layer rows fill sidebar width.", tags: ["layers", "figma", "tree", "editor", "sidebar"], keywords: ["layer tree", "design tool panel", "outline"], related: ["layer-item", "canvas-properties", "tree-view"] },
        { id: "layer-item", name: "Layer item", category: "navigation", source: "figcomponents", level: "primitive", description: "Single Figma layer row with type icon (Frame/Text), name, visibility eye, and lock toggle.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Selected", "Default"], defaultVariant: "Selected", interactiveFeatures: ["Toggle visibility & lock icons"], responsiveNotes: "Layer name fills middle space.", tags: ["layer", "row", "figma", "editor"], keywords: ["layer row", "frame item", "tree row"], related: ["layers-panel", "canvas-properties"] },
        { id: "canvas-toolbar", name: "Canvas toolbar", category: "navigation", source: "figcomponents", level: "primitive", isAtom: true, description: "Floating design-tool bottom bar (Move, Frame, Shape, Pen, Text, Hand, Comment).", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Dark Pill", "Light"], defaultVariant: "Dark Pill", interactiveFeatures: ["Click tool buttons to switch active tool"], responsiveNotes: "Hugs tool icons horizontally.", tags: ["toolbar", "canvas", "figma", "tools", "editor"], keywords: ["design toolbar", "tool palette", "floating tools"], related: ["shape-selector", "zoom-controls", "floating-dock"] },
        { id: "canvas-properties", name: "Canvas properties panel", category: "forms", source: "figcomponents", level: "template", description: "Right-hand design inspector with Alignment bar, X/Y/W/H inputs, Auto Layout, and Fill.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Frame Selected", "Text Selected"], defaultVariant: "Frame Selected", interactiveFeatures: ["Edit X/Y/W/H & alignment"], responsiveNotes: "2-column numeric fields share equal Fill width.", tags: ["properties", "inspector", "figma", "editor"], keywords: ["design panel", "right sidebar", "frame inspector"], related: ["layers-panel", "font-picker", "color-picker"] },
        { id: "shape-selector", name: "Shape selector", category: "actions", source: "figcomponents", level: "primitive", description: "Shape tool menu listing Rectangle (R), Line (L), Arrow, Ellipse (O), Polygon, and Star.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Open Menu", "Icon Grid"], defaultVariant: "Open Menu", interactiveFeatures: ["Select shape tool"], responsiveNotes: "Rows fill popover width.", tags: ["shapes", "tools", "figma", "editor"], keywords: ["geometry menu", "rectangle ellipse", "drawing tools"], related: ["canvas-toolbar", "icon-picker", "layers-panel"] },
        { id: "icon-picker", name: "Icon picker", category: "overlays", source: "shadcn", level: "composition", description: "Searchable icon grid popover with category tabs and 20 selectable vector glyph tiles.", referenceUrl: "https://ui.shadcn.com/docs/components/popover", variants: ["Open Grid", "Compact"], defaultVariant: "Open Grid", interactiveFeatures: ["Search & pick an icon"], responsiveNotes: "Icon grid wraps cleanly.", tags: ["icons", "picker", "grid", "editor"], keywords: ["icon selector", "lucide picker", "glyphs"], related: ["emoji-reaction-picker", "shape-selector", "font-picker"] },
        { id: "font-picker", name: "Font picker", category: "forms", source: "figcomponents", level: "composition", description: "Typography selector dropdown previewing Inter, Geist, Playfair Display, and JetBrains Mono.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Dropdown Open", "Trigger"], defaultVariant: "Dropdown Open", interactiveFeatures: ["Search & select font family"], responsiveNotes: "Font rows fill width.", tags: ["font", "typography", "picker", "editor"], keywords: ["font family", "typeface selector", "text style"], related: ["font-size-control", "canvas-properties", "typography"] },
        { id: "font-size-control", name: "Font size control", category: "forms", source: "figcomponents", level: "primitive", isAtom: true, description: "Combined font weight selector (Medium), size stepper (\u2212 16 +), and line-height pill.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Full Control", "Size Only"], defaultVariant: "Full Control", interactiveFeatures: ["Step font size up/down"], responsiveNotes: "Hugs weight and size controls.", tags: ["font-size", "typography", "stepper", "editor"], keywords: ["text size", "weight picker", "type controls"], related: ["font-picker", "canvas-properties", "number-stepper"] },
        { id: "code-editor", name: "Code editor", category: "display", source: "shadcn", level: "template", defaultWidth: 560, description: "IDE code editor frame with file tabs, gutter line numbers, active line highlight, and status bar.", referenceUrl: "https://ui.shadcn.com/docs/components/code-block", variants: ["Dark IDE", "Light IDE"], defaultVariant: "Dark IDE", interactiveFeatures: ["Switch open file tabs"], responsiveNotes: "Tabs, code lines, and status bar fill editor width.", tags: ["ide", "code", "editor", "vscode", "developer"], keywords: ["monaco", "source editor", "code panel"], related: ["split-code-editor", "diff-editor", "code-box"] },
        { id: "split-code-editor", name: "Split code editor", category: "templates", source: "shadcn", level: "template", defaultWidth: 680, description: "Side-by-side code editor and live rendered component preview with split handle.", referenceUrl: "https://ui.shadcn.com/", variants: ["Code + Preview", "Two Files"], defaultVariant: "Code + Preview", interactiveFeatures: ["Toggle split ratio or edit code"], responsiveNotes: "Both panes share equal Fill width.", tags: ["playground", "split", "code", "preview", "editor"], keywords: ["live playground", "side by side code", "sandbox"], related: ["code-preview-box", "code-editor", "resizable"] },
        { id: "diff-editor", name: "Diff editor", category: "display", source: "shadcn", level: "template", defaultWidth: 640, description: "Side-by-side Before vs After code comparison view with highlighted additions and removals.", referenceUrl: "https://ui.shadcn.com/", variants: ["Side-by-Side", "Inline"], defaultVariant: "Side-by-Side", interactiveFeatures: ["Toggle side-by-side vs unified view"], responsiveNotes: "Left and right panes share 50/50 Fill width.", tags: ["diff", "git", "merge", "code", "editor"], keywords: ["code compare", "pr diff", "merge conflict"], related: ["diff-viewer", "code-editor", "code-box"] }
      ];
    }
  });

  // src/catalog/families/calendar-maps.ts
  var CALENDAR_MAPS_FAMILY;
  var init_calendar_maps = __esm({
    "src/catalog/families/calendar-maps.ts"() {
      "use strict";
      CALENDAR_MAPS_FAMILY = [
        // G. Calendar & Scheduling (15)
        { id: "month-calendar", name: "Monthly calendar grid", category: "data", source: "figcomponents", level: "template", defaultWidth: 640, description: "Full month calendar grid with colored event pills inside day cells and Today jump button.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["With Events", "Clean Grid"], defaultVariant: "With Events", interactiveFeatures: ["Click days & inspect events"], responsiveNotes: "7 columns share equal Fill width.", tags: ["calendar", "month", "events", "schedule"], keywords: ["full calendar", "monthly view", "event calendar"], related: ["week-calendar", "day-calendar", "event-block"] },
        { id: "week-calendar", name: "Weekly calendar view", category: "data", source: "figcomponents", level: "template", defaultWidth: 640, description: "7-day hourly timeline columns with scheduled meeting blocks and current-time red line.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Work Week", "7 Days"], defaultVariant: "Work Week", interactiveFeatures: ["Click time blocks"], responsiveNotes: "Day columns distribute evenly.", tags: ["calendar", "week", "timeline", "schedule"], keywords: ["weekly schedule", "time blocks", "gcal week"], related: ["month-calendar", "day-calendar", "event-block"] },
        { id: "day-calendar", name: "Daily calendar view", category: "data", source: "figcomponents", level: "composition", description: "Single-day hourly schedule from 9 AM to 5 PM with overlapping event cards.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Hourly", "Compact"], defaultVariant: "Hourly", interactiveFeatures: ["Click time slot to add event"], responsiveNotes: "Event cards fill space right of hour rail.", tags: ["calendar", "day", "hourly", "schedule"], keywords: ["daily agenda", "day view", "today schedule"], related: ["agenda-day-list", "week-calendar", "event-create-panel"] },
        { id: "event-block", name: "Calendar event block", category: "display", source: "figcomponents", level: "primitive", description: "Color-accented calendar chip showing meeting title, time range, and video badge.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Blue", "Purple", "Green"], defaultVariant: "Blue", interactiveFeatures: ["Click to open event details"], responsiveNotes: "Left accent bar stays fixed 3px while text fills width.", tags: ["event", "calendar", "meeting", "pill"], keywords: ["calendar item", "meeting block", "appointment"], related: ["event-details", "month-calendar", "calendar-event-card"] },
        { id: "event-create-panel", name: "Event creation panel", category: "forms", source: "shadcn", level: "composition", description: "Quick event composer with Title, Date/Time pickers, Guests input, Video toggle, and Save.", referenceUrl: "https://ui.shadcn.com/docs/components/dialog", variants: ["Full Form", "Quick Add"], defaultVariant: "Full Form", interactiveFeatures: ["Edit title & save event"], responsiveNotes: "Fields and date row fill panel width.", tags: ["event", "create", "calendar", "form"], keywords: ["new meeting", "add event", "schedule meeting"], related: ["event-details", "datetime-range", "recurring-event-editor"] },
        { id: "event-details", name: "Event details popover", category: "overlays", source: "figcomponents", level: "composition", description: "Calendar event card popover with Edit/Delete icons, time, Meet link button, and RSVP status.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["With RSVP", "Simple"], defaultVariant: "With RSVP", interactiveFeatures: ["Toggle Yes / Maybe / No RSVP"], responsiveNotes: "RSVP buttons share equal Fill width.", tags: ["event", "popover", "rsvp", "calendar"], keywords: ["meeting popover", "event card", "calendar details"], related: ["event-block", "meeting-participants", "event-create-panel"] },
        { id: "datetime-range", name: "Date and time range selector", category: "forms", source: "shadcn", level: "composition", description: "Start Date + Start Time \u2192 End Date + End Time paired picker row.", referenceUrl: "https://ui.shadcn.com/docs/components/date-picker", variants: ["Inline Row", "Stacked"], defaultVariant: "Inline Row", interactiveFeatures: ["Adjust start/end date & time"], responsiveNotes: "Start and end groups wrap smoothly.", tags: ["datetime", "range", "calendar", "picker"], keywords: ["start end time", "duration picker", "booking range"], related: ["date-range-picker", "time-picker", "event-create-panel"] },
        { id: "appointment-booking", name: "Appointment booking card", category: "templates", source: "figcomponents", level: "template", defaultWidth: 640, description: "Cal.com-style booking card with host bio on left, mini calendar center, and time slots right.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["3-Column", "Compact"], defaultVariant: "3-Column", interactiveFeatures: ["Pick date & time slot to book"], responsiveNotes: "Columns share Fill width.", tags: ["booking", "cal", "appointment", "calendar"], keywords: ["calendly", "book a call", "meeting scheduler"], related: ["time-slot-grid", "calendar-mini-nav", "schedule-availability"] },
        { id: "time-slot-grid", name: "Time slot grid", category: "forms", source: "figcomponents", level: "composition", description: "Selectable appointment time pills (09:00, 09:30, 10:00, 11:30, 14:00) with timezone.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["2-Column Grid", "Vertical List"], defaultVariant: "2-Column Grid", interactiveFeatures: ["Click slot to select time"], responsiveNotes: "Slot buttons share equal Fill width.", tags: ["slots", "time", "booking", "calendar"], keywords: ["available times", "booking slots", "time picker"], related: ["appointment-booking", "time-picker", "day-calendar"] },
        { id: "resource-scheduler", name: "Resource scheduling", category: "data", source: "figcomponents", level: "template", defaultWidth: 680, description: "Team/room allocation grid showing assignees on rows and booked blocks across days.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Team Swimlanes", "Rooms"], defaultVariant: "Team Swimlanes", interactiveFeatures: ["Click resource allocation bars"], responsiveNotes: "Day tracks fill space right of resource column.", tags: ["resource", "scheduler", "swimlanes", "calendar"], keywords: ["room booking", "team schedule", "capacity planner"], related: ["gantt-chart", "team-workload-chart", "week-calendar"] },
        { id: "calendar-mini-nav", name: "Calendar mini navigator", category: "navigation", source: "shadcn", level: "composition", description: "Compact sidebar date navigator with month arrows, 7-col day pills, and Today button.", referenceUrl: "https://ui.shadcn.com/docs/components/calendar", variants: ["Light", "Compact"], defaultVariant: "Light", interactiveFeatures: ["Pick date & switch month"], responsiveNotes: "7-column cells scale evenly.", tags: ["mini calendar", "sidebar", "date", "navigator"], keywords: ["small calendar", "date nav", "sidebar calendar"], related: ["calendar", "calendar-selector", "appointment-booking"] },
        { id: "calendar-selector", name: "Multi-calendar selector", category: "forms", source: "figcomponents", level: "composition", description: "Colored checkbox list toggling Work, Personal, Holidays, and Team Sync calendars.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["4 Calendars", "Grouped"], defaultVariant: "4 Calendars", interactiveFeatures: ["Toggle individual calendar visibility"], responsiveNotes: "Checkbox rows fill sidebar width.", tags: ["calendars", "filter", "checkbox", "sidebar"], keywords: ["my calendars", "calendar list", "toggle calendars"], related: ["calendar-mini-nav", "month-calendar", "checkbox"] },
        { id: "recurring-event-editor", name: "Recurring event editor", category: "forms", source: "shadcn", level: "composition", description: "Repeat cadence editor (Every 1 Week on M / W / F, ends After 10 occurrences).", referenceUrl: "https://ui.shadcn.com/", variants: ["Weekly Days", "Monthly"], defaultVariant: "Weekly Days", interactiveFeatures: ["Toggle weekday pills (M T W T F)"], responsiveNotes: "Weekday buttons wrap smoothly.", tags: ["recurring", "repeat", "calendar", "schedule"], keywords: ["repeat rule", "rrule", "weekly schedule"], related: ["cron-schedule-picker", "event-create-panel", "datetime-range"] },
        { id: "gantt-chart", name: "Gantt timeline", category: "data", source: "figcomponents", level: "template", defaultWidth: 680, description: "Project Gantt roadmap with task labels on left and horizontal duration bars across weeks.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["4 Tasks", "With Milestones"], defaultVariant: "4 Tasks", interactiveFeatures: ["Click task bars to inspect dates"], responsiveNotes: "Timeline tracks fill remaining width.", tags: ["gantt", "timeline", "roadmap", "project"], keywords: ["project schedule", "gantt bars", "sprint plan"], related: ["gantt-task-bar", "project-timeline", "resource-scheduler"] },
        { id: "meeting-participants", name: "Meeting participants list", category: "display", source: "figcomponents", level: "composition", description: "Attendee RSVP list showing Organizer badge, Accepted \u2713, Pending ?, and Declined \u2715.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["With Status", "Compact"], defaultVariant: "With Status", interactiveFeatures: ["Filter by RSVP status"], responsiveNotes: "Attendee rows fill width.", tags: ["participants", "attendees", "rsvp", "meeting"], keywords: ["guest list", "meeting attendees", "invitees"], related: ["event-details", "video-call", "team-member-row"] },
        // H. Maps & Location (10)
        { id: "map-card", name: "Map preview card", category: "display", source: "figcomponents", level: "composition", description: "Embedded map surface with street grid styling, zoom +/- pills, and pinned address footer.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["With Footer", "Clean Map"], defaultVariant: "With Footer", interactiveFeatures: ["Zoom in/out map preview"], responsiveNotes: "Map canvas and address bar fill width.", tags: ["map", "location", "geo", "card"], keywords: ["google maps", "mapbox", "location card"], related: ["map-location-picker", "map-marker-card", "location-details"] },
        { id: "map-location-picker", name: "Select a location", category: "forms", source: "figcomponents", level: "template", description: "Interactive map picker with search bar, draggable center pin, coordinates, and Confirm CTA.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Pin Picker", "Compact"], defaultVariant: "Pin Picker", interactiveFeatures: ["Drop pin & confirm location"], responsiveNotes: "Search bar and Confirm CTA fill width.", tags: ["map", "picker", "pin", "location"], keywords: ["pick address", "drop pin", "select location"], related: ["map-card", "address-autocomplete", "location-details"] },
        { id: "map-marker-card", name: "Location marker card", category: "overlays", source: "figcomponents", level: "composition", description: "Floating map pin popover displaying place name, 4.8\u2605 rating, Open now badge, and Directions.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["With Photo", "Compact"], defaultVariant: "With Photo", interactiveFeatures: ["Click Directions or Save"], responsiveNotes: "Metadata and action buttons fill card.", tags: ["marker", "pin", "map", "popover"], keywords: ["place card", "map popup", "poi card"], related: ["map-card", "location-details", "nearby-places-list"] },
        { id: "address-autocomplete", name: "Address search autocomplete", category: "forms", source: "shadcn", level: "composition", description: "Location search input with live address suggestions dropdown and Current Location option.", referenceUrl: "https://ui.shadcn.com/docs/components/combobox", variants: ["With Suggestions", "Closed"], defaultVariant: "With Suggestions", interactiveFeatures: ["Type to filter street addresses"], responsiveNotes: "Input and suggestions popover fill width.", tags: ["address", "autocomplete", "search", "location", "maps"], keywords: ["places search", "street lookup", "geo input"], related: ["checkout-address", "map-location-picker", "combobox"] },
        { id: "location-details", name: "Location information card", category: "display", source: "figcomponents", level: "composition", description: "Place summary card with address, opening hours, phone, website, and Copy coordinates.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Full Details", "Compact"], defaultVariant: "Full Details", interactiveFeatures: ["Copy address or view hours"], responsiveNotes: "Info rows fill width.", tags: ["location", "address", "hours", "place"], keywords: ["store info", "venue details", "branch card"], related: ["store-locator", "map-marker-card", "contact-info-card"] },
        { id: "location-permission", name: "Location access prompt", category: "overlays", source: "figcomponents", level: "composition", description: "Geolocation permission modal explaining why location is needed with Allow and Not Now.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Modal Card", "Banner"], defaultVariant: "Modal Card", interactiveFeatures: ["Allow or decline location access"], responsiveNotes: "Action buttons share equal Fill width.", tags: ["permission", "location", "gps", "prompt"], keywords: ["allow location", "gps modal", "geolocation prompt"], related: ["push-permission-prompt", "map-location-picker", "dialog"] },
        { id: "route-preview", name: "Route information card", category: "display", source: "figcomponents", level: "composition", description: "Transit/driving route summary showing Origin \u2192 Destination, 24 min, 12.4 km, and Start.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Driving", "Walking"], defaultVariant: "Driving", interactiveFeatures: ["Switch Driving / Transit / Walking mode"], responsiveNotes: "Stops and ETA bar fill width.", tags: ["route", "directions", "navigation", "maps"], keywords: ["turn by turn", "eta card", "trip preview"], related: ["delivery-tracking-map", "map-card", "location-details"] },
        {
          id: "delivery-tracking-map",
          name: "Delivery tracking map",
          category: "templates",
          source: "figcomponents",
          level: "template",
          description: "Live courier tracking card combining map route preview, driver badge, ETA (12 mins), and status.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Out for Delivery", "Arriving"],
          defaultVariant: "Out for Delivery",
          interactiveFeatures: ["Call courier or refresh ETA"],
          responsiveNotes: "Map, status bar, and driver row fill width.",
          tags: ["delivery", "tracking", "logistics", "maps", "order"],
          keywords: ["track package", "courier map", "live delivery"],
          related: ["order-tracking-stepper", "route-preview", "map-card"]
        },
        { id: "nearby-places-list", name: "Nearby locations list", category: "data", source: "figcomponents", level: "composition", description: "Scrollable list of nearby branches/places with distance pills (0.4 km), ratings, and arrows.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["3 Places", "Compact"], defaultVariant: "3 Places", interactiveFeatures: ["Click place to focus"], responsiveNotes: "Place copy fills space left of distance pill.", tags: ["nearby", "places", "maps", "list"], keywords: ["closest stores", "nearby spots", "places list"], related: ["store-locator", "map-marker-card", "location-details"] },
        { id: "store-locator", name: "Store finder", category: "templates", source: "figcomponents", level: "template", defaultWidth: 680, description: "Split store locator combining search + store list on left with interactive map preview on right.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Split View", "List Only"], defaultVariant: "Split View", interactiveFeatures: ["Search city/ZIP & select store"], responsiveNotes: "List pane and map pane share Fill width.", tags: ["store", "locator", "finder", "maps", "branches"], keywords: ["find a store", "branch locator", "retail map"], related: ["nearby-places-list", "map-card", "address-autocomplete"] }
      ];
    }
  });

  // src/catalog/families/dashboard-charts-more.ts
  var DASHBOARD_CHARTS_MORE_FAMILY;
  var init_dashboard_charts_more = __esm({
    "src/catalog/families/dashboard-charts-more.ts"() {
      "use strict";
      DASHBOARD_CHARTS_MORE_FAMILY = [
        // I. Dashboard & SaaS (25)
        { id: "dashboard-widget-grid", name: "Dashboard widget grid", category: "templates", source: "shadcn", level: "template", defaultWidth: 720, description: "2\xD72 modular SaaS dashboard widget grid combining KPIs, chart card, and activity.", referenceUrl: "https://ui.shadcn.com/blocks/dashboard", variants: ["2x2 Grid", "Stacked"], defaultVariant: "2x2 Grid", interactiveFeatures: ["Click widgets to inspect"], responsiveNotes: "Rows use equal Fill width.", tags: ["dashboard", "widgets", "grid", "saas"], keywords: ["bento dashboard", "analytics grid", "admin widgets"], related: ["dashboard", "dashboard-widget-header", "sparkline-kpi-row"] },
        { id: "dashboard-widget-header", name: "Dashboard widget header", category: "navigation", source: "shadcn", level: "primitive", description: "Widget title + subtitle paired with timeframe pill and \u22EF options trigger.", referenceUrl: "https://ui.shadcn.com/blocks/dashboard", variants: ["With Filter", "Minimal"], defaultVariant: "With Filter", interactiveFeatures: ["Switch timeframe"], responsiveNotes: "Title fills space left of controls.", tags: ["widget", "header", "dashboard", "card"], keywords: ["panel header", "card toolbar", "chart header"], related: ["dashboard-widget-grid", "dashboard-date-filter"] },
        { id: "dashboard-date-filter", name: "Dashboard date filter", category: "forms", source: "shadcn", level: "primitive", isAtom: true, description: "Preset analytics window selector (Today, 7D, 30D, 90D, Custom) with calendar icon.", referenceUrl: "https://ui.shadcn.com/blocks/dashboard", variants: ["Segmented", "Dropdown"], defaultVariant: "Segmented", interactiveFeatures: ["Switch date preset"], responsiveNotes: "Hugs preset buttons.", tags: ["date", "filter", "dashboard", "analytics"], keywords: ["timeframe picker", "range filter", "7d 30d"], related: ["date-range-picker", "dashboard-filter-panel"] },
        { id: "dashboard-filter-panel", name: "Dashboard filter panel", category: "forms", source: "shadcn", level: "composition", description: "Multi-facet dashboard filter bar with Search, Environment, Status, and Reset filters.", referenceUrl: "https://ui.shadcn.com/blocks/dashboard", variants: ["Inline Bar", "Card"], defaultVariant: "Inline Bar", interactiveFeatures: ["Toggle filters & reset"], responsiveNotes: "Filter controls wrap cleanly.", tags: ["filter", "panel", "dashboard", "saas"], keywords: ["report filters", "dashboard toolbar"], related: ["search-filter-bar", "dashboard-date-filter"] },
        { id: "dashboard-command-center", name: "Dashboard command center", category: "templates", source: "shadcn", level: "template", defaultWidth: 720, description: "Executive admin command bar with live status, quick actions, KPIs, and search.", referenceUrl: "https://ui.shadcn.com/blocks/dashboard", variants: ["Dark Command", "Light"], defaultVariant: "Dark Command", interactiveFeatures: ["Trigger quick actions"], responsiveNotes: "All panes fill container width.", tags: ["command", "dashboard", "admin", "saas"], keywords: ["control center", "ops dashboard", "admin header"], related: ["dashboard", "top-app-bar", "command"] },
        { id: "activity-feed", name: "Activity feed", category: "data", source: "shadcn", level: "composition", description: "Team activity stream displaying avatar, action description, target pill, and timestamp.", referenceUrl: "https://ui.shadcn.com/", variants: ["4 Events", "Compact"], defaultVariant: "4 Events", interactiveFeatures: ["Filter activity type"], responsiveNotes: "Feed items fill width.", tags: ["activity", "feed", "stream", "saas"], keywords: ["audit stream", "recent events", "changelog feed"], related: ["activity-feed-item", "recent-activity-card", "timeline"] },
        { id: "activity-feed-item", name: "Activity feed item", category: "display", source: "shadcn", level: "primitive", description: "Single activity row with actor avatar, bold action text, badge, and relative timestamp.", referenceUrl: "https://ui.shadcn.com/", variants: ["With Badge", "Simple"], defaultVariant: "With Badge", interactiveFeatures: ["Click item"], responsiveNotes: "Action copy fills width.", tags: ["activity", "item", "row", "feed"], keywords: ["event row", "feed entry", "notification row"], related: ["activity-feed", "team-activity-card"] },
        { id: "recent-activity-card", name: "Recent activity card", category: "data", source: "shadcn", level: "composition", description: "Card summarizing latest workspace updates with View all link and status dots.", referenceUrl: "https://ui.shadcn.com/blocks/dashboard", variants: ["Default", "Compact"], defaultVariant: "Default", interactiveFeatures: ["Click View all"], responsiveNotes: "Rows fill card width.", tags: ["recent", "activity", "card", "dashboard"], keywords: ["latest updates", "recent logs"], related: ["activity-feed", "team-activity-card"] },
        { id: "team-activity-card", name: "Team activity card", category: "data", source: "figcomponents", level: "composition", description: "Per-member contribution summary showing commits, reviews, and active status.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["3 Members", "Compact"], defaultVariant: "3 Members", interactiveFeatures: ["Inspect teammate stats"], responsiveNotes: "Member rows use Space-Between Fill.", tags: ["team", "activity", "stats", "saas"], keywords: ["member activity", "team pulse"], related: ["team-workload-chart", "activity-feed"] },
        { id: "project-list-card", name: "Project list card", category: "data", source: "shadcn", level: "composition", description: "Active projects table/list with health dot, progress bar, due date, and member avatars.", referenceUrl: "https://ui.shadcn.com/docs/components/card", variants: ["3 Projects", "Compact"], defaultVariant: "3 Projects", interactiveFeatures: ["Click project row"], responsiveNotes: "Rows fill card width.", tags: ["projects", "list", "pm", "saas"], keywords: ["workspace projects", "project table"], related: ["project-overview", "project-health-card", "task-list"] },
        { id: "project-overview", name: "Project overview", category: "templates", source: "shadcn", level: "template", description: "Project summary header card with status pill, description, milestone progress, and owners.", referenceUrl: "https://ui.shadcn.com/blocks/dashboard", variants: ["Full Overview", "Compact"], defaultVariant: "Full Overview", interactiveFeatures: ["Toggle project status"], responsiveNotes: "Metadata and progress fill width.", tags: ["project", "overview", "pm", "template"], keywords: ["project header", "initiative summary"], related: ["project-list-card", "project-milestone", "project-member-avatars"] },
        { id: "project-member-avatars", name: "Project member avatars", category: "display", source: "shadcn", level: "primitive", isAtom: true, description: "Overlapping avatar stack with +5 overflow badge and Add member circle button.", referenceUrl: "https://ui.shadcn.com/docs/components/avatar", variants: ["With Add", "Stack Only"], defaultVariant: "With Add", interactiveFeatures: ["Click + to invite"], responsiveNotes: "Hugs avatar stack.", tags: ["avatars", "members", "stack", "project"], keywords: ["avatar group", "team stack", "collaborators"], related: ["avatar", "team-invitation-card"] },
        { id: "task-list", name: "Task list", category: "data", source: "shadcn", level: "composition", description: "Linear-style interactive checklist with task IDs, priority icons, status pills, and Add task.", referenceUrl: "https://ui.shadcn.com/", variants: ["4 Tasks", "Compact"], defaultVariant: "4 Tasks", interactiveFeatures: ["Check/uncheck tasks & add new task"], responsiveNotes: "Task titles fill space left of priority/status.", tags: ["tasks", "todo", "linear", "checklist", "pm"], keywords: ["issue list", "todo list", "sprint tasks"], related: ["task-detail-panel", "kanban-card", "task-priority-selector"] },
        { id: "task-detail-panel", name: "Task detail panel", category: "templates", source: "shadcn", level: "template", description: "Issue detail view with breadcrumb, editable title, description, Status/Priority/Assignee fields.", referenceUrl: "https://ui.shadcn.com/", variants: ["Split Properties", "Stacked"], defaultVariant: "Split Properties", interactiveFeatures: ["Change status or priority"], responsiveNotes: "Body and sidebar properties adapt smoothly.", tags: ["task", "issue", "detail", "linear", "pm"], keywords: ["ticket view", "issue modal", "task drawer"], related: ["task-list", "task-priority-selector", "task-assignee-selector"] },
        { id: "task-priority-selector", name: "Task priority selector", category: "forms", source: "shadcn", level: "primitive", description: "Priority dropdown/menu offering Urgent, High, Medium, Low with color indicators.", referenceUrl: "https://ui.shadcn.com/docs/components/select", variants: ["Open Menu", "Trigger"], defaultVariant: "Open Menu", interactiveFeatures: ["Select task priority"], responsiveNotes: "Options fill menu width.", tags: ["priority", "task", "urgent", "selector"], keywords: ["issue priority", "severity picker"], related: ["task-assignee-selector", "task-detail-panel"] },
        { id: "task-assignee-selector", name: "Task assignee selector", category: "forms", source: "shadcn", level: "primitive", description: "Member picker dropdown with search, avatars, and Unassigned option.", referenceUrl: "https://ui.shadcn.com/docs/components/combobox", variants: ["Open Menu", "Trigger"], defaultVariant: "Open Menu", interactiveFeatures: ["Assign task to teammate"], responsiveNotes: "Member rows fill width.", tags: ["assignee", "member", "task", "picker"], keywords: ["assign user", "owner picker"], related: ["task-priority-selector", "task-detail-panel"] },
        { id: "task-dependency", name: "Task dependency card", category: "data", source: "shadcn", level: "composition", description: 'Issue relationship box showing "Blocked by DES-104" and "Blocks DES-148" pills.', referenceUrl: "https://ui.shadcn.com/", variants: ["Blocked", "Blocking"], defaultVariant: "Blocked", interactiveFeatures: ["Click linked issue"], responsiveNotes: "Dependency rows fill width.", tags: ["dependency", "blocker", "task", "pm"], keywords: ["blocked by", "related issues", "linear link"], related: ["task-detail-panel", "project-milestone"] },
        { id: "project-milestone", name: "Project milestone card", category: "data", source: "figcomponents", level: "composition", description: 'Milestone target card ("Beta Launch \xB7 Dec 20") with completion %, due badge, and tasks.', referenceUrl: "https://www.figcomponents.com/components/free", variants: ["On Track", "Completed"], defaultVariant: "On Track", interactiveFeatures: ["Inspect milestone tasks"], responsiveNotes: "Progress bar fills width.", tags: ["milestone", "project", "target", "pm"], keywords: ["release milestone", "sprint goal"], related: ["project-timeline", "project-roadmap", "project-overview"] },
        { id: "project-timeline", name: "Project timeline", category: "data", source: "figcomponents", level: "template", description: "Multi-phase vertical project timeline (Discovery \u2192 Design \u2192 Build \u2192 Launch) with dates.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["4 Phases", "Compact"], defaultVariant: "4 Phases", interactiveFeatures: ["Click phases to inspect"], responsiveNotes: "Phase cards fill space beside rail.", tags: ["timeline", "phases", "project", "roadmap"], keywords: ["project schedule", "phase tracker"], related: ["project-roadmap", "timeline", "gantt-chart"] },
        { id: "project-roadmap", name: "Project roadmap", category: "templates", source: "figcomponents", level: "template", defaultWidth: 680, description: "Quarterly Now / Next / Later product roadmap columns with feature cards.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["3 Columns", "2 Columns"], defaultVariant: "3 Columns", interactiveFeatures: ["Click roadmap cards"], responsiveNotes: "Columns share equal Fill width.", tags: ["roadmap", "now-next-later", "product", "pm"], keywords: ["product roadmap", "quarterly plan"], related: ["feature-request-card", "gantt-chart", "project-timeline"] },
        { id: "gantt-task-bar", name: "Gantt task bar", category: "data", source: "figcomponents", level: "primitive", description: "Single Gantt bar pill showing task label, completion fill %, and assignee avatar.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["70% Complete", "Milestone"], defaultVariant: "70% Complete", interactiveFeatures: ["Click bar to inspect"], responsiveNotes: "Bar stretches with Fill width.", tags: ["gantt", "bar", "task", "timeline"], keywords: ["timeline bar", "schedule bar"], related: ["gantt-chart", "progress"] },
        { id: "team-workload-chart", name: "Team workload chart", category: "data", source: "figcomponents", level: "composition", description: "Horizontal capacity bars per teammate showing assigned hours vs 40h limit.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Balanced", "Overloaded"], defaultVariant: "Balanced", interactiveFeatures: ["Inspect teammate load"], responsiveNotes: "Bars fill space between name and hours.", tags: ["workload", "capacity", "team", "chart"], keywords: ["resource load", "team bandwidth"], related: ["team-capacity-card", "resource-scheduler"] },
        { id: "team-capacity-card", name: "Team capacity card", category: "data", source: "figcomponents", level: "composition", description: 'Sprint capacity summary ("82% allocated \xB7 24 pts remaining") with member breakdown.', referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Sprint 14", "Compact"], defaultVariant: "Sprint 14", interactiveFeatures: ["Toggle sprint view"], responsiveNotes: "Meter and rows fill width.", tags: ["capacity", "sprint", "team", "pm"], keywords: ["sprint capacity", "team utilization"], related: ["team-workload-chart", "billing-usage-meter"] },
        { id: "release-progress-card", name: "Release progress card", category: "feedback", source: "shadcn", level: "composition", description: 'Release readiness card ("v2.5 \xB7 18/20 checks passed") with QA/Docs/Security pills.', referenceUrl: "https://ui.shadcn.com/", variants: ["Ready to Ship", "Blocked"], defaultVariant: "Ready to Ship", interactiveFeatures: ["Toggle check items"], responsiveNotes: "Checks and progress fill width.", tags: ["release", "deployment", "progress", "pm"], keywords: ["ship checklist", "release readiness"], related: ["release-tag-card", "project-milestone"] },
        { id: "feature-request-card", name: "Feature request card", category: "display", source: "figcomponents", level: "composition", description: "Canny-style feedback card with upvote counter, Planned badge, title, and comment count.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Planned", "In Progress"], defaultVariant: "Planned", interactiveFeatures: ["Click upvote counter"], responsiveNotes: "Copy fills space beside upvote button.", tags: ["feedback", "feature", "upvote", "roadmap"], keywords: ["canny card", "feature vote", "user feedback"], related: ["upvote-button", "project-roadmap"] },
        // J. Charts & Visualization (20)
        { id: "bar-chart-vertical", name: "Vertical bar chart", category: "data", source: "shadcn", level: "composition", defaultWidth: 520, description: "Clean vertical column bar chart with Y-axis ticks, rounded top bars, and X labels.", referenceUrl: "https://ui.shadcn.com/docs/components/chart", variants: ["6 Months", "12 Months"], defaultVariant: "6 Months", interactiveFeatures: ["Click bars to inspect values"], responsiveNotes: "Columns distribute evenly across Fill width.", tags: ["chart", "bar", "vertical", "analytics"], keywords: ["column chart", "bar graph", "monthly chart"], related: ["bar-chart-horizontal", "stacked-bar-chart", "grouped-bar-chart"] },
        { id: "bar-chart-horizontal", name: "Horizontal bar chart", category: "data", source: "shadcn", level: "composition", defaultWidth: 520, description: "Ranked horizontal bars comparing channels or browsers with right-aligned totals.", referenceUrl: "https://ui.shadcn.com/docs/components/chart", variants: ["Browsers", "Regions"], defaultVariant: "Browsers", interactiveFeatures: ["Click bars to highlight"], responsiveNotes: "Bars scale inside Fill tracks.", tags: ["chart", "horizontal", "bar", "ranking"], keywords: ["horizontal bars", "channel breakdown"], related: ["bar-chart-vertical", "progress-comparison"] },
        { id: "stacked-bar-chart", name: "Stacked bar chart", category: "data", source: "shadcn", level: "composition", defaultWidth: 520, description: "Multi-series stacked vertical bars comparing Mobile vs Desktop with legend.", referenceUrl: "https://ui.shadcn.com/docs/components/chart", variants: ["2 Series", "3 Series"], defaultVariant: "2 Series", interactiveFeatures: ["Toggle legend series"], responsiveNotes: "Stacked columns distribute evenly.", tags: ["chart", "stacked", "bar", "series"], keywords: ["stacked columns", "multi series bar"], related: ["grouped-bar-chart", "bar-chart-vertical", "chart-legend"] },
        { id: "grouped-bar-chart", name: "Grouped bar chart", category: "data", source: "shadcn", level: "composition", defaultWidth: 520, description: "Side-by-side paired bars comparing This Year vs Last Year per quarter.", referenceUrl: "https://ui.shadcn.com/docs/components/chart", variants: ["Quarterly", "Monthly"], defaultVariant: "Quarterly", interactiveFeatures: ["Inspect paired quarter values"], responsiveNotes: "Quarter groups distribute evenly.", tags: ["chart", "grouped", "comparison", "bar"], keywords: ["paired bars", "year over year chart"], related: ["stacked-bar-chart", "bar-chart-vertical"] },
        { id: "radar-chart", name: "Radar chart", category: "data", source: "shadcn", level: "composition", defaultWidth: 520, description: "Multi-axis spider/radar skill comparison card with polygon rings and legend.", referenceUrl: "https://ui.shadcn.com/docs/components/chart", variants: ["6 Axes", "Comparison"], defaultVariant: "6 Axes", interactiveFeatures: ["Inspect axis scores"], responsiveNotes: "Centered radar plot with Fill legend.", tags: ["radar", "spider", "chart", "skills"], keywords: ["spider chart", "polar chart", "capability plot"], related: ["chart-legend", "donut-chart-card"] },
        { id: "scatter-chart", name: "Scatter plot", category: "data", source: "shadcn", level: "composition", defaultWidth: 520, description: "X/Y correlation scatter plot card with plotted data points and trend summary.", referenceUrl: "https://ui.shadcn.com/docs/components/chart", variants: ["2 Clusters", "Single"], defaultVariant: "2 Clusters", interactiveFeatures: ["Click data points"], responsiveNotes: "Plot grid fills card width.", tags: ["scatter", "plot", "correlation", "chart"], keywords: ["xy plot", "data points", "distribution"], related: ["bubble-chart", "histogram-chart"] },
        { id: "bubble-chart", name: "Bubble chart", category: "data", source: "shadcn", level: "composition", defaultWidth: 520, description: "Weighted 3-dimension bubble plot showing size, impact, and category colors.", referenceUrl: "https://ui.shadcn.com/docs/components/chart", variants: ["Multi Color", "Mono"], defaultVariant: "Multi Color", interactiveFeatures: ["Click bubbles for metrics"], responsiveNotes: "Plot surface fills card width.", tags: ["bubble", "chart", "weighted", "analytics"], keywords: ["bubble plot", "matrix chart"], related: ["scatter-chart", "treemap-chart"] },
        { id: "heatmap-chart", name: "Heatmap matrix", category: "data", source: "shadcn", level: "composition", defaultWidth: 520, description: "Day-of-week \xD7 Hour-of-day intensity matrix with 5-step color scale legend.", referenceUrl: "https://ui.shadcn.com/docs/components/chart", variants: ["Blue Scale", "Emerald Scale"], defaultVariant: "Blue Scale", interactiveFeatures: ["Click heatmap cells"], responsiveNotes: "Matrix cells distribute evenly across Fill width.", tags: ["heatmap", "matrix", "chart", "activity"], keywords: ["hourly heatmap", "intensity grid"], related: ["calendar-heatmap", "github-contributions"] },
        { id: "treemap-chart", name: "Treemap chart", category: "data", source: "shadcn", level: "composition", defaultWidth: 520, description: "Proportional nested rectangles visualizing budget or disk share by category.", referenceUrl: "https://ui.shadcn.com/docs/components/chart", variants: ["Portfolio Share", "Categories"], defaultVariant: "Portfolio Share", interactiveFeatures: ["Click treemap blocks"], responsiveNotes: "Proportional rows use Fill width.", tags: ["treemap", "hierarchy", "chart", "share"], keywords: ["proportional blocks", "allocation map"], related: ["donut-chart-card", "storage-breakdown-bar"] },
        { id: "waterfall-chart", name: "Waterfall chart", category: "data", source: "shadcn", level: "composition", defaultWidth: 520, description: "Financial bridge chart showing Starting MRR, +Expansion, \u2212Churn, and Ending MRR.", referenceUrl: "https://ui.shadcn.com/docs/components/chart", variants: ["MRR Bridge", "Cashflow"], defaultVariant: "MRR Bridge", interactiveFeatures: ["Inspect positive/negative steps"], responsiveNotes: "Columns distribute across Fill width.", tags: ["waterfall", "finance", "mrr", "chart"], keywords: ["bridge chart", "revenue waterfall"], related: ["bar-chart-vertical", "funnel-chart"] },
        { id: "funnel-chart", name: "Funnel visualization", category: "data", source: "shadcn", level: "composition", defaultWidth: 520, description: "Centered tapering conversion funnel stages (Visits \u2192 Trial \u2192 Activated \u2192 Paid).", referenceUrl: "https://ui.shadcn.com/docs/components/chart", variants: ["4 Stages", "With Dropoff"], defaultVariant: "4 Stages", interactiveFeatures: ["Inspect stage conversion"], responsiveNotes: "Centered bars scale proportionally.", tags: ["funnel", "conversion", "chart", "saas"], keywords: ["sales funnel", "pipeline chart"], related: ["analytics-funnel-card", "waterfall-chart"] },
        { id: "gauge-chart", name: "Gauge chart", category: "data", source: "shadcn", level: "composition", defaultWidth: 520, description: "Semi-circular speedometer score gauge (86 / 100 \xB7 Excellent) with threshold bands.", referenceUrl: "https://ui.shadcn.com/docs/components/chart", variants: ["Score 86", "Warning 42"], defaultVariant: "Score 86", interactiveFeatures: ["Test score threshold"], responsiveNotes: "Gauge and score card center cleanly.", tags: ["gauge", "meter", "score", "chart"], keywords: ["speedometer", "lighthouse score", "kpi gauge"], related: ["circular-progress-ring", "stat-card"] },
        { id: "candlestick-chart", name: "Candlestick chart", category: "data", source: "figcomponents", level: "composition", defaultWidth: 520, description: "Financial OHLC candlestick plot with bullish green and bearish red wicks + price.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Bullish", "Compact"], defaultVariant: "Bullish", interactiveFeatures: ["Inspect OHLC candle values"], responsiveNotes: "Candle columns distribute evenly.", tags: ["candlestick", "trading", "stocks", "crypto", "chart"], keywords: ["ohlc chart", "trading chart", "price candles"], related: ["stock-ticker-card", "area-chart-card"] },
        { id: "box-plot-chart", name: "Box plot distribution", category: "data", source: "shadcn", level: "composition", defaultWidth: 520, description: "Statistical min / Q1 / median / Q3 / max whisker plot across experiment cohorts.", referenceUrl: "https://ui.shadcn.com/docs/components/chart", variants: ["3 Cohorts", "Latency p95"], defaultVariant: "3 Cohorts", interactiveFeatures: ["Inspect quartiles"], responsiveNotes: "Cohort columns distribute evenly.", tags: ["boxplot", "statistics", "quartiles", "chart"], keywords: ["whisker plot", "latency distribution"], related: ["histogram-chart", "scatter-chart"] },
        { id: "sankey-chart", name: "Sankey flow diagram", category: "data", source: "shadcn", level: "composition", defaultWidth: 520, description: "Multi-stage node flow diagram mapping Traffic Sources \u2192 Landing \u2192 Checkout.", referenceUrl: "https://ui.shadcn.com/docs/components/chart", variants: ["3 Stages", "User Flow"], defaultVariant: "3 Stages", interactiveFeatures: ["Highlight flow path"], responsiveNotes: "Stage columns distribute across Fill width.", tags: ["sankey", "flow", "diagram", "chart"], keywords: ["user flow chart", "attribution flow"], related: ["funnel-chart", "network-graph"] },
        { id: "network-graph", name: "Network graph", category: "data", source: "shadcn", level: "composition", defaultWidth: 520, description: "Connected node-and-edge cluster diagram showing central hub and linked entities.", referenceUrl: "https://ui.shadcn.com/docs/components/chart", variants: ["Cluster", "Dependencies"], defaultVariant: "Cluster", interactiveFeatures: ["Click graph nodes"], responsiveNotes: "Graph container fills width.", tags: ["network", "graph", "nodes", "chart"], keywords: ["force graph", "entity map", "knowledge graph"], related: ["sankey-chart", "treemap-chart"] },
        { id: "histogram-chart", name: "Histogram chart", category: "data", source: "shadcn", level: "composition", defaultWidth: 520, description: "Continuous frequency distribution bars showing latency or score buckets.", referenceUrl: "https://ui.shadcn.com/docs/components/chart", variants: ["Bell Curve", "Skewed"], defaultVariant: "Bell Curve", interactiveFeatures: ["Inspect bucket counts"], responsiveNotes: "Bins distribute evenly across Fill width.", tags: ["histogram", "distribution", "chart", "bins"], keywords: ["frequency chart", "bucket distribution"], related: ["bar-chart-vertical", "box-plot-chart"] },
        { id: "calendar-heatmap", name: "Calendar heatmap", category: "data", source: "chanhdai", level: "composition", defaultWidth: 520, description: "Monthly/yearly daily activity heatmap grid with intensity legend.", referenceUrl: "https://chanhdai.com/components/github-contributions", variants: ["Green", "Violet"], defaultVariant: "Green", interactiveFeatures: ["Click days to inspect activity"], responsiveNotes: "Columns distribute across Fill width.", tags: ["calendar", "heatmap", "activity", "chart"], keywords: ["activity calendar", "streak grid"], related: ["github-contributions", "heatmap-chart"] },
        { id: "progress-comparison", name: "Progress comparison", category: "data", source: "shadcn", level: "composition", defaultWidth: 520, description: "Target vs Actual horizontal bar rows comparing Q4 goals across 3 metrics.", referenceUrl: "https://ui.shadcn.com/docs/components/progress", variants: ["3 Metrics", "Compact"], defaultVariant: "3 Metrics", interactiveFeatures: ["Toggle Target marker"], responsiveNotes: "Progress tracks fill width.", tags: ["progress", "comparison", "goals", "chart"], keywords: ["target vs actual", "okr progress"], related: ["bar-chart-horizontal", "billing-usage-meter"] },
        { id: "chart-legend", name: "Chart legend component", category: "data", source: "shadcn", level: "primitive", isAtom: true, description: "Interactive color dot legend strip with series names and toggleable visibility.", referenceUrl: "https://ui.shadcn.com/docs/components/chart", variants: ["Horizontal", "With Values"], defaultVariant: "Horizontal", interactiveFeatures: ["Toggle series active state"], responsiveNotes: "Wraps legend items cleanly.", tags: ["legend", "chart", "series", "labels"], keywords: ["chart key", "series toggles"], related: ["stacked-bar-chart", "donut-chart-card"] },
        // K. Smaller Essential Families (Reviews, Notifications, Onboarding, Settings, Privacy, Audio — 15)
        { id: "review-item", name: "Customer review item", category: "display", source: "figcomponents", level: "composition", description: "Individual product review with 5 stars, Verified Buyer badge, quote, and Helpful counter.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Verified Buyer", "With Photo"], defaultVariant: "Verified Buyer", interactiveFeatures: ["Click Helpful upvote"], responsiveNotes: "Review text and metadata fill width.", tags: ["review", "rating", "verified", "ecommerce"], keywords: ["customer review", "testimonial row"], related: ["review-summary-card", "review-form", "verified-buyer-badge"] },
        { id: "review-form", name: "Write a review form", category: "forms", source: "figcomponents", level: "composition", description: "Interactive star selector + headline + review textarea + Submit Review CTA.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Full Form", "Quick Rating"], defaultVariant: "Full Form", interactiveFeatures: ["Pick stars & write review"], responsiveNotes: "Inputs and CTA fill width.", tags: ["review", "form", "stars", "feedback"], keywords: ["leave a review", "submit rating"], related: ["review-item", "rating", "review-summary-card"] },
        { id: "verified-buyer-badge", name: "Verified buyer badge", category: "display", source: "figcomponents", level: "primitive", isAtom: true, description: 'Trusted green checkmark pill ("\u2713 Verified Buyer") for reviews and testimonials.', referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Green Pill", "Subtle"], defaultVariant: "Green Pill", interactiveFeatures: ["Inspect badge"], responsiveNotes: "Hugs icon and label.", tags: ["verified", "badge", "trust", "review"], keywords: ["verified purchase", "trust pill"], related: ["review-item", "badge"] },
        { id: "notification-center", name: "Notification center", category: "overlays", source: "shadcn", level: "template", description: "Full notification inbox with All / Unread tabs, grouped alerts, and Mark all read.", referenceUrl: "https://ui.shadcn.com/docs/components/popover", variants: ["Unread Tab", "Grouped"], defaultVariant: "Unread Tab", interactiveFeatures: ["Switch All/Unread & mark read"], responsiveNotes: "Notification rows fill width.", tags: ["notifications", "inbox", "center", "alerts"], keywords: ["notification feed", "alerts panel"], related: ["notifications-popover", "push-permission-prompt"] },
        { id: "push-permission-prompt", name: "Push permission prompt", category: "overlays", source: "figcomponents", level: "composition", description: "In-app prompt asking to enable desktop/push notifications with Enable and Later.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Banner Card", "Modal"], defaultVariant: "Banner Card", interactiveFeatures: ["Enable or dismiss prompt"], responsiveNotes: "Buttons share width cleanly.", tags: ["push", "notifications", "permission", "prompt"], keywords: ["enable notifications", "alert permission"], related: ["location-permission", "notification-center"] },
        { id: "welcome-screen", name: "Onboarding welcome screen", category: "templates", source: "figmapaste", level: "template", description: "First-run welcome modal/screen with illustration slot, value props, and Get Started CTA.", referenceUrl: "https://figmapaste.com/", variants: ["Modal", "Split"], defaultVariant: "Modal", interactiveFeatures: ["Click Get started"], responsiveNotes: "Centered vertical Auto Layout.", tags: ["welcome", "onboarding", "intro", "screen"], keywords: ["first run", "welcome modal", "getting started"], related: ["onboarding-carousel", "setup-checklist"] },
        { id: "onboarding-carousel", name: "Onboarding carousel", category: "templates", source: "figcomponents", level: "template", description: "3-slide walkthrough card with feature slide, dot indicators, Skip, and Next.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Slide 1/3", "Mobile"], defaultVariant: "Slide 1/3", interactiveFeatures: ["Step Next/Skip through onboarding slides"], responsiveNotes: "Slide stage and footer fill width.", tags: ["onboarding", "carousel", "walkthrough", "slides"], keywords: ["app tour", "intro slides"], related: ["welcome-screen", "setup-checklist", "carousel"] },
        { id: "setup-checklist", name: "Onboarding setup checklist", category: "feedback", source: "shadcn", level: "composition", description: "Expandable workspace setup checklist (3/5 steps done) with clickable step links.", referenceUrl: "https://ui.shadcn.com/", variants: ["3 of 5 Done", "Collapsed"], defaultVariant: "3 of 5 Done", interactiveFeatures: ["Toggle checklist steps"], responsiveNotes: "Checklist rows and progress bar fill width.", tags: ["setup", "checklist", "onboarding", "progress"], keywords: ["getting started checklist", "launch checklist"], related: ["profile-completion", "welcome-screen"] },
        { id: "privacy-controls", name: "Privacy controls group", category: "forms", source: "shadcn", level: "composition", description: "Grouped privacy toggles for Public profile, Activity status, Telemetry, and Search indexing.", referenceUrl: "https://ui.shadcn.com/docs/components/switch", variants: ["4 Toggles", "Compact"], defaultVariant: "4 Toggles", interactiveFeatures: ["Toggle privacy switches"], responsiveNotes: "Rows use Space-Between Fill.", tags: ["privacy", "settings", "security", "toggles"], keywords: ["privacy settings", "data controls"], related: ["settings", "consent-manager", "active-sessions-card"] },
        { id: "device-management", name: "Trusted devices list", category: "data", source: "shadcn", level: "composition", description: "Signed-in devices card (MacBook Pro \xB7 Linux Desktop \xB7 iPhone) with Current badge & Revoke.", referenceUrl: "https://ui.shadcn.com/", variants: ["3 Devices", "Compact"], defaultVariant: "3 Devices", interactiveFeatures: ["Revoke device session"], responsiveNotes: "Device copy fills space left of Revoke.", tags: ["devices", "security", "sessions", "auth"], keywords: ["trusted devices", "logged in devices"], related: ["active-sessions-card", "privacy-controls"] },
        { id: "active-sessions-card", name: "Active sessions card", category: "data", source: "shadcn", level: "composition", description: "Security sessions table showing browser, IP location, last active time, and Sign out all.", referenceUrl: "https://ui.shadcn.com/", variants: ["Active", "With Alert"], defaultVariant: "Active", interactiveFeatures: ["Revoke all other sessions"], responsiveNotes: "Session rows fill width.", tags: ["sessions", "security", "privacy", "auth"], keywords: ["login history", "active logins"], related: ["device-management", "activity-audit-log"] },
        { id: "audio-waveform", name: "Audio waveform bar", category: "display", source: "chanhdai", level: "primitive", description: "Interactive multi-bar audio waveform scrubber with played vs unplayed bar colors.", referenceUrl: "https://chanhdai.com/components", variants: ["Playing", "Muted"], defaultVariant: "Playing", interactiveFeatures: ["Click waveform bars to scrub"], responsiveNotes: "Bars distribute evenly across Fill width.", tags: ["waveform", "audio", "music", "bars"], keywords: ["sound wave", "audio scrubber"], related: ["voice-message", "audio-player-card", "audio-equalizer"] },
        { id: "playlist-item", name: "Music playlist row", category: "display", source: "figcomponents", level: "primitive", description: "Track row with cover thumb, song title, artist, explicit badge, duration (3:42), and \u2665.", referenceUrl: "https://www.figcomponents.com/components/free", variants: ["Now Playing", "Default"], defaultVariant: "Now Playing", interactiveFeatures: ["Toggle play or favorite heart"], responsiveNotes: "Track metadata fills center space.", tags: ["playlist", "music", "track", "audio"], keywords: ["song row", "spotify row", "track item"], related: ["audio-player-card", "ipod-classic", "lyrics-display"] },
        { id: "audio-equalizer", name: "Audio equalizer card", category: "forms", source: "chanhdai", level: "composition", description: "5-band EQ sliders (60Hz, 230Hz, 910Hz, 4kHz, 14kHz) with preset pill (Acoustic / Bass).", referenceUrl: "https://chanhdai.com/components", variants: ["Bass Boost", "Flat"], defaultVariant: "Bass Boost", interactiveFeatures: ["Switch EQ preset"], responsiveNotes: "EQ bands distribute evenly across Fill width.", tags: ["equalizer", "eq", "audio", "sliders"], keywords: ["sound eq", "frequency sliders"], related: ["audio-waveform", "audio-player-card"] },
        { id: "lyrics-display", name: "Synced lyrics card", category: "display", source: "chanhdai", level: "composition", description: "Music lyrics card highlighting the current active line above muted upcoming lyrics.", referenceUrl: "https://chanhdai.com/components", variants: ["Dark Stage", "Light"], defaultVariant: "Dark Stage", interactiveFeatures: ["Click lyric lines to jump"], responsiveNotes: "Lyric lines wrap cleanly.", tags: ["lyrics", "music", "audio", "player"], keywords: ["karaoke lyrics", "now playing lyrics"], related: ["playlist-item", "audio-player-card"] }
      ];
    }
  });

  // src/catalog/families/mobile-design-system.ts
  var MOBILE_DESIGN_SYSTEM_FAMILY;
  var init_mobile_design_system = __esm({
    "src/catalog/families/mobile-design-system.ts"() {
      "use strict";
      MOBILE_DESIGN_SYSTEM_FAMILY = [
        // 1. Advanced Mobile App Components (20)
        {
          id: "dynamic-island",
          name: "Dynamic Island",
          category: "feedback",
          source: "figcomponents",
          level: "primitive",
          isAtom: true,
          description: "iOS Dynamic Island pill showing compact active timer/music status and expanded split view.",
          referenceUrl: "https://developer.apple.com/design/human-interface-guidelines/live-activities",
          variants: ["Expanded", "Compact", "Minimal"],
          defaultVariant: "Expanded",
          interactiveFeatures: ["Toggle compact and expanded island states"],
          responsiveNotes: "Pill hugs width in compact mode and expands to fill 360px frame.",
          tags: ["mobile", "ios", "dynamic-island", "live-activity", "pill"],
          keywords: ["apple island", "notch widget", "ios status pill"],
          related: ["live-activity", "mobile-notification", "lock-screen-widget"]
        },
        {
          id: "live-activity",
          name: "Live activity widget",
          category: "display",
          source: "figcomponents",
          level: "composition",
          description: "Real-time lock screen tracking card with courier progress route, ETA badge, and status bar.",
          referenceUrl: "https://developer.apple.com/design/human-interface-guidelines/live-activities",
          variants: ["Delivery ETA", "Sports Score"],
          defaultVariant: "Delivery ETA",
          interactiveFeatures: ["Live ETA progress update simulation"],
          responsiveNotes: "Lock-screen banner fills mobile width cleanly.",
          tags: ["mobile", "ios", "live-activity", "widget", "delivery"],
          keywords: ["lock screen activity", "eta tracker", "real time mobile card"],
          related: ["dynamic-island", "delivery-tracking-map", "lock-screen-widget"]
        },
        {
          id: "lock-screen-widget",
          name: "Lock screen widget",
          category: "display",
          source: "figcomponents",
          level: "composition",
          description: "Compact iOS/Android lock screen accessory cluster with weather, ring gauge, and calendar slot.",
          referenceUrl: "https://developer.apple.com/design/human-interface-guidelines/widgets",
          variants: ["Cluster", "Circular Gauge"],
          defaultVariant: "Cluster",
          interactiveFeatures: ["Cycle widget readout mode"],
          responsiveNotes: "Multi-widget horizontal wrap row inside mobile frame.",
          tags: ["mobile", "ios", "android", "widget", "lock-screen"],
          keywords: ["home widget", "accessory widget", "weather battery widget"],
          related: ["battery-widget", "live-activity", "mobile-notification"]
        },
        {
          id: "app-icon-grid",
          name: "App icon grid",
          category: "navigation",
          source: "figcomponents",
          level: "composition",
          description: "4-column mobile home screen launcher grid with rounded squircle icons, badges, and labels.",
          referenceUrl: "https://developer.apple.com/design/human-interface-guidelines/app-icons",
          variants: ["Home 4-Col", "Dock Bar"],
          defaultVariant: "Home 4-Col",
          interactiveFeatures: ["Click app tiles with notification badges"],
          responsiveNotes: "4-column equal Auto Layout grid.",
          tags: ["mobile", "ios", "android", "icons", "launcher"],
          keywords: ["home screen", "squircle grid", "mobile launcher"],
          related: ["mobile-notification", "lock-screen-widget", "device-frame"]
        },
        {
          id: "mobile-notification",
          name: "Mobile notification card",
          category: "feedback",
          source: "figcomponents",
          level: "composition",
          description: "iOS/Material push notification banner with app icon, timestamp, rich preview, and quick actions.",
          referenceUrl: "https://m3.material.io/styles",
          variants: ["iOS Banner", "Material Expanded"],
          defaultVariant: "iOS Banner",
          interactiveFeatures: ["Expand reply actions or dismiss notification"],
          responsiveNotes: "Fills 360px\u2013420px mobile notification tray width.",
          tags: ["mobile", "notification", "push", "ios", "android"],
          keywords: ["push banner", "alert card", "mobile toast"],
          related: ["notification-center", "dynamic-island", "permission-request"]
        },
        {
          id: "permission-request",
          name: "Permission request screen",
          category: "overlays",
          source: "figcomponents",
          level: "template",
          defaultWidth: 375,
          description: "Pre-permission modal explaining camera/location benefits with Allow and Not Now CTAs.",
          referenceUrl: "https://m3.material.io/",
          variants: ["Location", "Notifications"],
          defaultVariant: "Location",
          interactiveFeatures: ["Grant or defer permission state"],
          responsiveNotes: "Mobile centered sheet with Fill CTA stack.",
          tags: ["mobile", "permission", "onboarding", "location", "camera"],
          keywords: ["allow notifications", "privacy prompt", "native dialog"],
          related: ["biometric-auth", "onboarding-slider", "device-pairing"]
        },
        {
          id: "biometric-auth",
          name: "Biometric authentication",
          category: "forms",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 375,
          description: "Face ID and fingerprint biometric prompt card with sensor ring, status label, and fallback passcode link.",
          referenceUrl: "https://developer.apple.com/design/human-interface-guidelines/biometrics",
          variants: ["Face ID", "Fingerprint"],
          defaultVariant: "Face ID",
          interactiveFeatures: ["Trigger simulated biometric scan success/retry"],
          responsiveNotes: "Centered mobile prompt panel.",
          tags: ["mobile", "biometric", "faceid", "fingerprint", "security", "auth"],
          keywords: ["touch id", "face id", "passkey"],
          related: ["pin-keypad", "passkey-auth", "permission-request"]
        },
        {
          id: "pin-keypad",
          name: "PIN keypad",
          category: "forms",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 360,
          description: "Numeric 0\u20139 mobile passcode entry pad with 4/6 PIN dot indicators and backspace button.",
          referenceUrl: "https://m3.material.io/",
          variants: ["4-Digit", "6-Digit"],
          defaultVariant: "4-Digit",
          interactiveFeatures: ["Tap keypad digits & backspace in live sandbox"],
          responsiveNotes: "3x4 circular key Auto Layout grid.",
          tags: ["mobile", "pin", "keypad", "passcode", "dialer", "numpad"],
          keywords: ["numeric keypad", "lock passcode", "otp numpad"],
          related: ["biometric-auth", "two-factor-auth", "qr-payment-card"]
        },
        {
          id: "gesture-hint",
          name: "Mobile gesture hint",
          category: "feedback",
          source: "figcomponents",
          level: "primitive",
          description: "Coachmark overlay illustrating swipe left/up/pinch gestures with directional indicator.",
          referenceUrl: "https://m3.material.io/",
          variants: ["Swipe Up", "Swipe Horizontal"],
          defaultVariant: "Swipe Up",
          interactiveFeatures: ["Switch gesture direction hint"],
          responsiveNotes: "Hugs mobile hint pill/card width.",
          tags: ["mobile", "gesture", "swipe", "hint", "onboarding"],
          keywords: ["swipe coachmark", "touch tutorial", "drag hint"],
          related: ["swipe-card-stack", "snap-bottom-sheet", "onboarding-slider"]
        },
        {
          id: "pull-refresh",
          name: "Pull-to-refresh indicator",
          category: "feedback",
          source: "figcomponents",
          level: "primitive",
          description: "Mobile feed top pull-down spinner pill with Last updated timestamp and sync state.",
          referenceUrl: "https://m3.material.io/",
          variants: ["Syncing", "Pulling"],
          defaultVariant: "Syncing",
          interactiveFeatures: ["Trigger simulated feed refresh cycle"],
          responsiveNotes: "Header bar fills mobile viewport width.",
          tags: ["mobile", "pull-to-refresh", "loading", "spinner", "feed"],
          keywords: ["swipe refresh", "spinner header", "reload list"],
          related: ["infinite-feed", "spinner", "network-status"]
        },
        {
          id: "swipe-card-stack",
          name: "Swipeable card stack",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 375,
          description: "Layered Tinder/flashcard deck with depth cards behind the active card and Pass/Like buttons.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Deck Stack", "Flashcard"],
          defaultVariant: "Deck Stack",
          interactiveFeatures: ["Swipe card left/right to advance stack"],
          responsiveNotes: "Stacked card layers fill mobile container.",
          tags: ["mobile", "swipe", "cards", "stack", "carousel"],
          keywords: ["card deck", "tinder swipe", "flashcard stack"],
          related: ["swipeable-carousel", "gesture-hint", "onboarding-slider"]
        },
        {
          id: "snap-bottom-sheet",
          name: "Bottom sheet with snap points",
          category: "overlays",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 375,
          description: "Mobile draggable bottom sheet with grabber handle, 30%/65%/95% snap indicator, and action list.",
          referenceUrl: "https://m3.material.io/components/bottom-sheets/overview",
          variants: ["Half Sheet (50%)", "Peek (25%)"],
          defaultVariant: "Half Sheet (50%)",
          interactiveFeatures: ["Cycle Peek / Half / Full snap height"],
          responsiveNotes: "Bottom-anchored sheet fills 375px\u2013440px frame.",
          tags: ["mobile", "bottom-sheet", "drawer", "modal", "ios", "android"],
          keywords: ["modal sheet", "snap drawer", "grab handle"],
          related: ["drawer", "long-press-menu", "map-location-picker"]
        },
        {
          id: "onboarding-slider",
          name: "Mobile onboarding slider",
          category: "templates",
          source: "figcomponents",
          level: "template",
          defaultWidth: 375,
          description: "Swipeable 3-slide welcome walkthrough with hero artwork block, pagination dots, and Continue CTA.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Slide 1 of 3", "Final Slide"],
          defaultVariant: "Slide 1 of 3",
          interactiveFeatures: ["Step next/prev across slides with progress dots"],
          responsiveNotes: "Full mobile screen layout with bottom sticky CTA.",
          tags: ["mobile", "onboarding", "slider", "walkthrough", "carousel"],
          keywords: ["welcome screens", "intro carousel", "app walkthrough"],
          related: ["permission-request", "swipeable-carousel", "step-progress-tracker"]
        },
        {
          id: "app-update-prompt",
          name: "App update prompt",
          category: "overlays",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 375,
          description: "Forced or optional version update sheet listing version badge, release highlights, and Update CTA.",
          referenceUrl: "https://developer.apple.com/design/",
          variants: ["Recommended", "Required Update"],
          defaultVariant: "Recommended",
          interactiveFeatures: ["Click Update Now or Skip Version"],
          responsiveNotes: "Mobile modal card with full-width button row.",
          tags: ["mobile", "update", "version", "modal", "app"],
          keywords: ["new version modal", "app store update", "release notes"],
          related: ["changelog-timeline", "mobile-notification", "announcement-banner"]
        },
        {
          id: "network-status",
          name: "Network connectivity indicator",
          category: "feedback",
          source: "figcomponents",
          level: "primitive",
          description: "Compact online/offline/reconnecting banner with signal indicator and manual Retry trigger.",
          referenceUrl: "https://m3.material.io/",
          variants: ["Offline Banner", "Reconnected"],
          defaultVariant: "Offline Banner",
          interactiveFeatures: ["Toggle Online / Offline / Syncing states"],
          responsiveNotes: "Status strip spans viewport width.",
          tags: ["mobile", "network", "offline", "status", "connectivity"],
          keywords: ["no internet banner", "offline alert", "wifi status"],
          related: ["pull-refresh", "status-button", "alert"]
        },
        {
          id: "device-pairing",
          name: "Device pairing screen",
          category: "templates",
          source: "figcomponents",
          level: "template",
          defaultWidth: 375,
          description: "Hardware/earbuds setup card showing signal pulse waves, battery readout, and Connect button.",
          referenceUrl: "https://developer.apple.com/design/",
          variants: ["Ready to Pair", "Connected"],
          defaultVariant: "Ready to Pair",
          interactiveFeatures: ["Connect / Disconnect hardware state toggle"],
          responsiveNotes: "Mobile half-sheet pairing card.",
          tags: ["mobile", "pairing", "bluetooth", "hardware", "iot"],
          keywords: ["airpods sheet", "device connect", "bluetooth setup"],
          related: ["bluetooth-device-picker", "battery-widget", "qr-scanner"]
        },
        {
          id: "qr-scanner",
          name: "QR scanner frame",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 375,
          description: "Viewfinder camera overlay with corner brackets, scan laser line, flashlight toggle, and gallery button.",
          referenceUrl: "https://m3.material.io/",
          variants: ["Scanning", "Code Detected"],
          defaultVariant: "Scanning",
          interactiveFeatures: ["Toggle flashlight & simulate QR detection"],
          responsiveNotes: "Mobile camera viewfinder card.",
          tags: ["mobile", "qr", "scanner", "camera", "barcode"],
          keywords: ["scan qr code", "camera frame", "barcode reader"],
          related: ["qr-code-card", "qr-payment-card", "qr-share-panel"]
        },
        {
          id: "qr-code-card",
          name: "QR code display card",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 360,
          description: "Crisp high-contrast QR matrix block with vector Finder modules, copy link, and share CTA.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Invite Card", "Ticket Pass"],
          defaultVariant: "Invite Card",
          interactiveFeatures: ["Regenerate / copy share link"],
          responsiveNotes: "Vector finder matrix scales cleanly in card.",
          tags: ["mobile", "qr", "share", "ticket", "pass"],
          keywords: ["qr display", "ticket qr", "profile qr"],
          related: ["qr-share-panel", "qr-payment-card", "boarding-pass"]
        },
        {
          id: "bluetooth-device-picker",
          name: "Bluetooth device selector",
          category: "forms",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 375,
          description: "Available wireless devices list showing signal strength, battery percentage, and pair toggles.",
          referenceUrl: "https://m3.material.io/",
          variants: ["Scanning List", "Paired"],
          defaultVariant: "Scanning List",
          interactiveFeatures: ["Connect/disconnect listed Bluetooth devices"],
          responsiveNotes: "Scrollable mobile settings rows.",
          tags: ["mobile", "bluetooth", "audio", "devices", "picker"],
          keywords: ["wireless speakers", "device list", "peripheral selector"],
          related: ["device-pairing", "battery-widget", "settings"]
        },
        {
          id: "battery-widget",
          name: "Battery status widget",
          category: "display",
          source: "figcomponents",
          level: "primitive",
          description: "Multi-device battery widget showing Phone, Watch, and Earbuds charge rings and percentages.",
          referenceUrl: "https://developer.apple.com/design/human-interface-guidelines/widgets",
          variants: ["4-Device Grid", "Single Bar"],
          defaultVariant: "4-Device Grid",
          interactiveFeatures: ["Simulate charging / low-power mode"],
          responsiveNotes: "Rounded 2x2 widget card.",
          tags: ["mobile", "battery", "widget", "ios", "charge"],
          keywords: ["power widget", "device battery", "ios battery card"],
          related: ["lock-screen-widget", "bluetooth-device-picker", "device-pairing"]
        },
        // 2. Advanced Design-System Components (15)
        {
          id: "design-token-viewer",
          name: "Design token viewer",
          category: "data",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 560,
          description: "Searchable semantic token table mapping CSS/Figma variables to resolved Light/Dark hex values.",
          referenceUrl: "https://ui.shadcn.com/docs/theming",
          variants: ["Semantic Table", "JSON View"],
          defaultVariant: "Semantic Table",
          interactiveFeatures: ["Click tokens to copy variable name"],
          responsiveNotes: "Token rows expand horizontally across 400px\u2013900px panels.",
          tags: ["design-system", "tokens", "variables", "css", "figma"],
          keywords: ["design tokens", "css variables", "figma variables"],
          related: ["color-token-palette", "theme-token-editor", "token-export-panel"]
        },
        {
          id: "color-token-palette",
          name: "Color token palette",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 560,
          description: "50\u2013950 color ramp swatches showing scale steps, hex values, and WCAG contrast badges.",
          referenceUrl: "https://ui.shadcn.com/colors",
          variants: ["Scale Ramp", "Semantic Swatches"],
          defaultVariant: "Scale Ramp",
          interactiveFeatures: ["Click swatch to inspect hex & contrast"],
          responsiveNotes: "Evenly distributed Fill swatch columns.",
          tags: ["design-system", "color", "palette", "swatches", "tokens"],
          keywords: ["color scale", "tailwind shades", "brand colors"],
          related: ["contrast-checker", "design-token-viewer", "theme-token-editor"]
        },
        {
          id: "type-scale-preview",
          name: "Typography scale preview",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 560,
          description: "Display through Caption font ramp documenting font size, line-height, tracking, and weight.",
          referenceUrl: "https://ui.shadcn.com/docs/components/typography",
          variants: ["Sans Ramp", "Mono Scale"],
          defaultVariant: "Sans Ramp",
          interactiveFeatures: ["Inspect size/line-height specs"],
          responsiveNotes: "Vertical specimen rows with aligned token labels.",
          tags: ["design-system", "typography", "type-scale", "fonts", "headings"],
          keywords: ["font scale", "type specimen", "headings h1 h2"],
          related: ["font-picker", "design-doc-card", "spacing-scale"]
        },
        {
          id: "spacing-scale",
          name: "Spacing scale visualizer",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 520,
          description: "4px\u201364px spatial token ladder with proportional highlighted measurement bars and rem values.",
          referenceUrl: "https://ui.shadcn.com/",
          variants: ["4px Base", "8px Grid"],
          defaultVariant: "4px Base",
          interactiveFeatures: ["Highlight spacing step measurements"],
          responsiveNotes: "Proportional fixed bars inside Fill Auto Layout rows.",
          tags: ["design-system", "spacing", "tokens", "grid", "layout"],
          keywords: ["padding scale", "4px grid", "gap tokens"],
          related: ["radius-selector", "type-scale-preview", "design-token-viewer"]
        },
        {
          id: "shadow-token-gallery",
          name: "Shadow token gallery",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 520,
          description: "Elevation cards showcasing xs, sm, md, lg, and xl drop-shadow tokens with CSS offset specs.",
          referenceUrl: "https://ui.shadcn.com/",
          variants: ["Elevation Cards", "Border + Shadow"],
          defaultVariant: "Elevation Cards",
          interactiveFeatures: ["Select elevation specimen"],
          responsiveNotes: "Wrapping elevation tiles.",
          tags: ["design-system", "shadow", "elevation", "tokens", "effects"],
          keywords: ["drop shadow", "elevation scale", "box shadow"],
          related: ["radius-selector", "spacing-scale", "design-doc-card"]
        },
        {
          id: "radius-selector",
          name: "Border radius selector",
          category: "forms",
          source: "shadcn",
          level: "primitive",
          description: "Interactive corner-radius preset strip (0, 0.3rem, 0.5rem, 0.75rem, full) with live preview box.",
          referenceUrl: "https://ui.shadcn.com/themes",
          variants: ["All Presets", "Minimal"],
          defaultVariant: "All Presets",
          interactiveFeatures: ["Switch border radius preset live"],
          responsiveNotes: "Horizontal Wrap pill bar.",
          tags: ["design-system", "radius", "border-radius", "theming", "tokens"],
          keywords: ["rounded corners", "theme customizer", "radius tokens"],
          related: ["theme-token-editor", "shadow-token-gallery", "color-token-palette"]
        },
        {
          id: "variant-matrix",
          name: "Component variant matrix",
          category: "data",
          source: "figcomponents",
          level: "template",
          defaultWidth: 640,
          description: "2D Figma-style variant grid cross-tabulating Size \xD7 Intent/State properties with live instances.",
          referenceUrl: "https://www.figma.com/best-practices/",
          variants: ["Button Matrix", "Badge Matrix"],
          defaultVariant: "Button Matrix",
          interactiveFeatures: ["Inspect size and state intersection cells"],
          responsiveNotes: "Tabular Auto Layout matrix.",
          tags: ["design-system", "variants", "matrix", "figma", "documentation"],
          keywords: ["prop matrix", "variant grid", "state table"],
          related: ["component-properties", "component-comparison", "design-doc-card"]
        },
        {
          id: "component-properties",
          name: "Component property panel",
          category: "forms",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 360,
          description: "Figma right-sidebar style prop inspector with booleans, enum dropdowns, and slot text inputs.",
          referenceUrl: "https://www.figma.com/",
          variants: ["Inspector Panel", "Compact"],
          defaultVariant: "Inspector Panel",
          interactiveFeatures: ["Toggle component prop switches and selects"],
          responsiveNotes: "280px\u2013380px inspector sidebar column.",
          tags: ["design-system", "properties", "inspector", "props", "figma"],
          keywords: ["props playground", "storybook controls", "variant inspector"],
          related: ["variant-matrix", "theme-token-editor", "design-doc-card"]
        },
        {
          id: "design-doc-card",
          name: "Design system documentation card",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 520,
          description: "Zeroheight/Storybook-style Do / Don\u2019t usage card with anatomy callouts and accessibility notes.",
          referenceUrl: "https://ui.shadcn.com/",
          variants: ["Do / Dont Split", "Anatomy Notes"],
          defaultVariant: "Do / Dont Split",
          interactiveFeatures: ["Toggle Do vs Don\u2019t guideline focus"],
          responsiveNotes: "Two-column comparison layout.",
          tags: ["design-system", "documentation", "guidelines", "do-dont", "a11y"],
          keywords: ["styleguide card", "usage guidelines", "component specs"],
          related: ["variant-matrix", "contrast-checker", "design-system-changelog"]
        },
        {
          id: "theme-token-editor",
          name: "Theme token editor",
          category: "forms",
          source: "shadcn",
          level: "composition",
          defaultWidth: 400,
          description: "Live theme configurator picking base gray, accent primary, radius, and dark mode variables.",
          referenceUrl: "https://ui.shadcn.com/themes",
          variants: ["Popover Customizer", "Sidebar"],
          defaultVariant: "Popover Customizer",
          interactiveFeatures: ["Switch theme palette, radius, and light/dark"],
          responsiveNotes: "Compact editor panel.",
          tags: ["design-system", "theme", "editor", "tokens", "customizer"],
          keywords: ["theme builder", "shadcn customizer", "css theme editor"],
          related: ["color-token-palette", "radius-selector", "token-export-panel"]
        },
        {
          id: "contrast-checker",
          name: "Color contrast checker",
          category: "feedback",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 400,
          description: "WCAG AA/AAA foreground-vs-background contrast ratio calculator with pass/fail pill badges.",
          referenceUrl: "https://www.w3.org/TR/WCAG21/",
          variants: ["Pass AAA (14.2:1)", "Warning (3.4:1)"],
          defaultVariant: "Pass AAA (14.2:1)",
          interactiveFeatures: ["Swap foreground/background presets and check WCAG score"],
          responsiveNotes: "Swatch + WCAG badge card.",
          tags: ["design-system", "contrast", "wcag", "accessibility", "a11y", "color"],
          keywords: ["wcag checker", "color accessibility", "contrast ratio"],
          related: ["color-token-palette", "design-doc-card", "theme-token-editor"]
        },
        {
          id: "breakpoint-preview",
          name: "Responsive breakpoint preview",
          category: "layout",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 640,
          description: "Side-by-side Mobile (375), Tablet (768), and Desktop (1280) responsive viewport comparison.",
          referenceUrl: "https://ui.shadcn.com/",
          variants: ["Multi-Device", "Grid Columns"],
          defaultVariant: "Multi-Device",
          interactiveFeatures: ["Switch active responsive viewport frame"],
          responsiveNotes: "Horizontal container comparing device widths.",
          tags: ["design-system", "responsive", "breakpoint", "viewport", "mobile", "desktop"],
          keywords: ["device preview", "media queries", "screen sizes"],
          related: ["device-frame", "component-comparison", "variant-matrix"]
        },
        {
          id: "component-comparison",
          name: "Component comparison",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 560,
          description: "Before/After or v1 vs v2 component visual comparison card highlighting spacing and contrast diffs.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["v1 vs v2", "Light vs Dark"],
          defaultVariant: "v1 vs v2",
          interactiveFeatures: ["Toggle side-by-side or diff overlay"],
          responsiveNotes: "Equal 2-column Auto Layout frames.",
          tags: ["design-system", "comparison", "diff", "before-after", "review"],
          keywords: ["component diff", "side by side", "visual review"],
          related: ["comparison-slider", "design-doc-card", "variant-matrix"]
        },
        {
          id: "design-system-changelog",
          name: "Design system changelog",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 520,
          description: "Structured release log with Breaking / Added / Deprecated semantic pills per library version.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Release Feed", "Breaking Alert"],
          defaultVariant: "Release Feed",
          interactiveFeatures: ["Filter Added / Fixed / Breaking changes"],
          responsiveNotes: "Timeline feed with semantic badges.",
          tags: ["design-system", "changelog", "releases", "versioning", "semver"],
          keywords: ["version notes", "library updates", "breaking changes"],
          related: ["changelog-timeline", "version-history-panel", "design-doc-card"]
        },
        {
          id: "token-export-panel",
          name: "Token export panel",
          category: "data",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 440,
          description: "Export panel switching between CSS Variables, Tailwind v4 @theme, and W3C Design Tokens JSON.",
          referenceUrl: "https://ui.shadcn.com/",
          variants: ["CSS Variables", "W3C JSON", "Tailwind v4"],
          defaultVariant: "CSS Variables",
          interactiveFeatures: ["Switch export format and copy snippet"],
          responsiveNotes: "Tabbed code export panel.",
          tags: ["design-system", "tokens", "export", "css", "json", "tailwind"],
          keywords: ["export tokens", "style dictionary", "tailwind config"],
          related: ["design-token-viewer", "theme-token-editor", "code-block"]
        }
      ];
    }
  });

  // src/catalog/families/industry-verticals.ts
  var INDUSTRY_VERTICALS_FAMILY;
  var init_industry_verticals = __esm({
    "src/catalog/families/industry-verticals.ts"() {
      "use strict";
      INDUSTRY_VERTICALS_FAMILY = [
        // Healthcare (8)
        {
          id: "patient-summary-card",
          name: "Patient summary card",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 440,
          description: "Clinical patient header card with MRN badge, blood type, allergies alert, and primary physician.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Full Summary", "Compact Header"],
          defaultVariant: "Full Summary",
          interactiveFeatures: ["Expand allergy alerts & chart actions"],
          responsiveNotes: "Structured clinical card with Auto Layout chips.",
          tags: ["healthcare", "patient", "medical", "ehr", "clinical"],
          keywords: ["patient profile", "medical record", "hospital ui"],
          related: ["vital-signs-panel", "appointment-calendar", "medical-history-timeline"]
        },
        {
          id: "appointment-calendar",
          name: "Appointment calendar",
          category: "forms",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 460,
          description: "Clinic visit scheduler showing practitioner availability, visit type pill, and confirmed slots.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Day Schedule", "Week View"],
          defaultVariant: "Day Schedule",
          interactiveFeatures: ["Pick clinic appointment slot"],
          responsiveNotes: "Date header + Fill appointment rows.",
          tags: ["healthcare", "appointment", "calendar", "booking", "clinic"],
          keywords: ["doctor visit", "medical schedule", "patient booking"],
          related: ["appointment-booking", "doctor-profile-card", "patient-summary-card"]
        },
        {
          id: "prescription-card",
          name: "Prescription card",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 400,
          description: "Medication Rx card showing dosage instructions, refills remaining, pharmacy status, and Request Refill CTA.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Active Rx", "Refill Due"],
          defaultVariant: "Active Rx",
          interactiveFeatures: ["Request prescription refill"],
          responsiveNotes: "Dosage badge + Fill action row.",
          tags: ["healthcare", "prescription", "rx", "medication", "pharmacy"],
          keywords: ["medicine card", "dosage tracker", "refill button"],
          related: ["patient-summary-card", "doctor-profile-card", "lab-result-card"]
        },
        {
          id: "medical-history-timeline",
          name: "Medical history timeline",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 440,
          description: "Chronological EHR timeline logging consultations, immunizations, procedures, and lab visits.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Chronological", "Filtered"],
          defaultVariant: "Chronological",
          interactiveFeatures: ["Toggle clinical visit entries"],
          responsiveNotes: "Vertical Auto Layout timeline nodes.",
          tags: ["healthcare", "timeline", "history", "medical", "ehr"],
          keywords: ["patient visits", "health history", "clinical timeline"],
          related: ["patient-summary-card", "timeline", "lab-result-card"]
        },
        {
          id: "health-metric-card",
          name: "Health metric card",
          category: "data",
          source: "figcomponents",
          level: "primitive",
          description: "Single biometric KPI card for Heart Rate (BPM), SpO2, or Glucose with target range indicator.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Heart Rate", "Sleep / Steps"],
          defaultVariant: "Heart Rate",
          interactiveFeatures: ["Cycle metric window"],
          responsiveNotes: "Compact telemetry KPI card.",
          tags: ["healthcare", "health", "metrics", "kpi", "fitness", "bpm"],
          keywords: ["heart rate card", "biometric tile", "wellness kpi"],
          related: ["vital-signs-panel", "stat-card", "lab-result-card"]
        },
        {
          id: "doctor-profile-card",
          name: "Doctor profile card",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 400,
          description: "Practitioner directory card with specialty badge, ratings, hospital affiliation, and Book Visit CTA.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Grid Card", "Horizontal"],
          defaultVariant: "Grid Card",
          interactiveFeatures: ["Click Book Appointment"],
          responsiveNotes: "Avatar header + Fill specialty metadata.",
          tags: ["healthcare", "doctor", "physician", "profile", "clinic"],
          keywords: ["practitioner card", "book doctor", "specialist"],
          related: ["appointment-calendar", "patient-summary-card", "profile-card"]
        },
        {
          id: "lab-result-card",
          name: "Lab result card",
          category: "data",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 440,
          description: "Diagnostic blood/panel test readout showing measured value, reference interval bar, and Normal/Flag badge.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Normal Range", "Flagged High"],
          defaultVariant: "Normal Range",
          interactiveFeatures: ["Expand diagnostic reference range"],
          responsiveNotes: "Range meter + numeric readout.",
          tags: ["healthcare", "lab", "results", "diagnostics", "medical"],
          keywords: ["blood test", "reference range", "test report"],
          related: ["vital-signs-panel", "medical-history-timeline", "prescription-card"]
        },
        {
          id: "vital-signs-panel",
          name: "Vital signs panel",
          category: "data",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 520,
          description: "Multi-vital clinical dashboard grid tracking BP, Heart Rate, Temp, and SpO2 in real time.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["4-Vital Grid", "Triage Compact"],
          defaultVariant: "4-Vital Grid",
          interactiveFeatures: ["Refresh live vital readings"],
          responsiveNotes: "2x2 metric tile grid.",
          tags: ["healthcare", "vitals", "bp", "spo2", "monitoring"],
          keywords: ["blood pressure", "patient monitor", "clinical telemetry"],
          related: ["health-metric-card", "patient-summary-card", "lab-result-card"]
        },
        // Banking & Fintech (8)
        {
          id: "bank-account-card",
          name: "Bank account card",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 380,
          description: "Checking/Vault balance card with masked routing/account digits, currency pill, and quick Transfer CTA.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Checking Balance", "Virtual Card"],
          defaultVariant: "Checking Balance",
          interactiveFeatures: ["Toggle masked account digits & balance visibility"],
          responsiveNotes: "Full-width mobile or dashboard fintech card.",
          tags: ["banking", "fintech", "account", "balance", "wallet"],
          keywords: ["checking balance", "neobank card", "debit card"],
          related: ["bank-transfer-form", "payment-activity-feed", "savings-goal-card"]
        },
        {
          id: "credit-score-meter",
          name: "Credit score meter",
          category: "data",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 380,
          description: "FICO/Vantage score gauge card with band segments (Poor to Excellent), numeric score, and +12 pt delta.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Excellent (792)", "Good (715)"],
          defaultVariant: "Excellent (792)",
          interactiveFeatures: ["Inspect credit utilization factors"],
          responsiveNotes: "Segmented arc/bar gauge filling container.",
          tags: ["banking", "fintech", "credit-score", "gauge", "fico"],
          keywords: ["credit rating", "score meter", "financial health"],
          related: ["gauge-chart", "bank-account-card", "financial-statement"]
        },
        {
          id: "bank-transfer-form",
          name: "Bank transfer form",
          category: "forms",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 400,
          description: "Peer-to-peer / wire transfer panel picking source account, recipient, currency amount, and instant ETA.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Instant Transfer", "International Wire"],
          defaultVariant: "Instant Transfer",
          interactiveFeatures: ["Enter amount & execute simulated transfer"],
          responsiveNotes: "Vertical Fill form fields and numeric display.",
          tags: ["banking", "fintech", "transfer", "send-money", "payments"],
          keywords: ["wire transfer", "p2p pay", "send money form"],
          related: ["bank-account-card", "qr-payment-card", "payment-activity-feed"]
        },
        {
          id: "savings-goal-card",
          name: "Savings goal card",
          category: "feedback",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 380,
          description: "Target savings pot tracking saved vs goal amount with progress bar, APY badge, and Auto-Save button.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Goal Progress", "Completed"],
          defaultVariant: "Goal Progress",
          interactiveFeatures: ["Simulate top-up deposit"],
          responsiveNotes: "Progress track fills card width.",
          tags: ["banking", "fintech", "savings", "goal", "progress"],
          keywords: ["savings pot", "emergency fund", "vault progress"],
          related: ["budget-category-card", "bank-account-card", "progress"]
        },
        {
          id: "budget-category-card",
          name: "Budget category card",
          category: "data",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 400,
          description: "Monthly category spending tracker comparing budgeted allowance vs spent amount across Housing, Food, Travel.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Multi-Category", "Single Alert"],
          defaultVariant: "Multi-Category",
          interactiveFeatures: ["Switch monthly budget category breakdown"],
          responsiveNotes: "Stacked progress rows.",
          tags: ["banking", "fintech", "budget", "spending", "expenses"],
          keywords: ["expense limit", "monthly budget", "spending cap"],
          related: ["savings-goal-card", "trip-expense-card", "payment-activity-feed"]
        },
        {
          id: "investment-portfolio",
          name: "Investment portfolio",
          category: "data",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 480,
          description: "Brokerage portfolio summary with total equity, intraday +/- gain badge, sparkline, and holdings list.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Holdings List", "Allocation Bar"],
          defaultVariant: "Holdings List",
          interactiveFeatures: ["Switch 1D / 1W / 1M / 1Y return timeframe"],
          responsiveNotes: "Watchlist rows Fill horizontally.",
          tags: ["banking", "fintech", "investing", "stocks", "portfolio", "crypto"],
          keywords: ["stock tracker", "wealth balance", "brokerage holdings"],
          related: ["candlestick-chart", "area-chart-card", "financial-statement"]
        },
        {
          id: "payment-activity-feed",
          name: "Payment activity feed",
          category: "data",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 440,
          description: "Chronological ledger feed grouped by day showing merchant icons, category tags, and +/- amounts.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Ledger Feed", "Compact"],
          defaultVariant: "Ledger Feed",
          interactiveFeatures: ["Filter Inflow / Outflow / Pending"],
          responsiveNotes: "List rows Fill width cleanly.",
          tags: ["banking", "fintech", "transactions", "activity", "feed"],
          keywords: ["transaction history", "recent payments", "card charges"],
          related: ["transaction-row", "bank-account-card", "financial-statement"]
        },
        {
          id: "financial-statement",
          name: "Financial statement",
          category: "data",
          source: "figcomponents",
          level: "template",
          defaultWidth: 560,
          description: "Monthly account statement summary with opening/closing balances, totals, and Download PDF button.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Monthly Statement", "Tax Summary"],
          defaultVariant: "Monthly Statement",
          interactiveFeatures: ["Switch billing period statement"],
          responsiveNotes: "Structured statement summary table.",
          tags: ["banking", "fintech", "statement", "invoice", "accounting", "pdf"],
          keywords: ["bank statement", "monthly summary", "balance sheet"],
          related: ["invoice-summary-card", "bank-account-card", "payment-activity-feed"]
        },
        // Travel & Hospitality (8)
        {
          id: "flight-booking-card",
          name: "Flight booking card",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 480,
          description: "Airline fare comparison card showing SFO \u2192 NRT route timeline, nonstop duration, airline tag, and Select CTA.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Nonstop Fare", "1-Stop Option"],
          defaultVariant: "Nonstop Fare",
          interactiveFeatures: ["Select cabin class & fare"],
          responsiveNotes: "Route path stretches between airport codes.",
          tags: ["travel", "flight", "airline", "booking", "hospitality"],
          keywords: ["airfare card", "flight search result", "airline ticket"],
          related: ["boarding-pass", "travel-itinerary", "hotel-booking-card"]
        },
        {
          id: "hotel-booking-card",
          name: "Hotel booking card",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 420,
          description: "Hospitality listing card displaying hotel photo block, star rating, nightly rate, amenities, and Reserve CTA.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Listing Card", "Featured Stay"],
          defaultVariant: "Listing Card",
          interactiveFeatures: ["Save stay to wishlist or pick room"],
          responsiveNotes: "Media frame + Fill details block.",
          tags: ["travel", "hotel", "hospitality", "booking", "stays"],
          keywords: ["airbnb card", "resort stay", "accommodation"],
          related: ["hotel-room-selector", "booking-confirmation", "travel-destination-card"]
        },
        {
          id: "travel-itinerary",
          name: "Travel itinerary",
          category: "layout",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 480,
          description: "Day-by-day trip schedule uniting flights, hotel check-in, dinner reservations, and confirmation codes.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["3-Day Trip", "Compact Day"],
          defaultVariant: "3-Day Trip",
          interactiveFeatures: ["Switch Day 1 / Day 2 / Day 3 stops"],
          responsiveNotes: "Day timeline vertical stack.",
          tags: ["travel", "itinerary", "schedule", "trip", "planner"],
          keywords: ["trip schedule", "vacation planner", "flight timeline"],
          related: ["flight-booking-card", "hotel-booking-card", "timeline"]
        },
        {
          id: "boarding-pass",
          name: "Boarding pass",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 380,
          description: "Digital wallet airline pass with terminal, gate, seat 14A, boarding group, and barcode strip.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Wallet Pass", "QR Check-in"],
          defaultVariant: "Wallet Pass",
          interactiveFeatures: ["Flip gate details / wallet barcode"],
          responsiveNotes: "Pass container with 3-column gate/seat/zone strip.",
          tags: ["travel", "boarding-pass", "ticket", "flight", "qr"],
          keywords: ["airport pass", "apple wallet ticket", "flight ticket"],
          related: ["flight-booking-card", "qr-code-card", "booking-confirmation"]
        },
        {
          id: "hotel-room-selector",
          name: "Hotel room selector",
          category: "forms",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 480,
          description: "Room tier selector comparing King Suite vs Deluxe Twin with refundable option and nightly rate.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Suite Options", "Perks Included"],
          defaultVariant: "Suite Options",
          interactiveFeatures: ["Select room tier & breakfast add-on"],
          responsiveNotes: "Selectable radio option cards.",
          tags: ["travel", "hotel", "room", "selector", "booking"],
          keywords: ["select room", "hotel suite", "rate plan"],
          related: ["hotel-booking-card", "booking-confirmation", "pricing"]
        },
        {
          id: "trip-expense-card",
          name: "Trip expense card",
          category: "data",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 380,
          description: "Travel spend split summary showing total trip cost, currency conversion, and SplitWise balances.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Split Group", "Currency Breakdown"],
          defaultVariant: "Split Group",
          interactiveFeatures: ["Toggle local vs USD currency"],
          responsiveNotes: "Stacked category breakdown.",
          tags: ["travel", "expenses", "budget", "split", "receipt"],
          keywords: ["travel budget", "split expense", "trip receipt"],
          related: ["budget-category-card", "travel-itinerary", "order-summary"]
        },
        {
          id: "travel-destination-card",
          name: "Travel destination card",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 360,
          description: "Editorial city/destination discovery card with seasonal price badge, weather tag, and Explore link.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["City Highlight", "Weekend Deal"],
          defaultVariant: "City Highlight",
          interactiveFeatures: ["Bookmark destination"],
          responsiveNotes: "Responsive aspect card with bottom caption bar.",
          tags: ["travel", "destination", "explore", "city", "tourism"],
          keywords: ["city guide", "vacation spot", "explore card"],
          related: ["hotel-booking-card", "flight-booking-card", "property-listing-card"]
        },
        {
          id: "booking-confirmation",
          name: "Booking confirmation",
          category: "feedback",
          source: "figcomponents",
          level: "template",
          defaultWidth: 440,
          description: "Verified reservation receipt card showing PNR reference code, check-in dates, and Add to Calendar CTA.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Confirmed", "Receipt Email"],
          defaultVariant: "Confirmed",
          interactiveFeatures: ["Copy confirmation code"],
          responsiveNotes: "Receipt summary with key-value grid.",
          tags: ["travel", "confirmation", "receipt", "booking", "success"],
          keywords: ["reservation confirmed", "pnr card", "order confirmed"],
          related: ["boarding-pass", "hotel-room-selector", "order-summary"]
        },
        // Education & E-learning (8)
        {
          id: "course-card",
          name: "Course card",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 380,
          description: "E-learning course tile with thumbnail cover, level badge, duration, instructor avatar, and Enroll CTA.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Catalog Card", "Enrolled Progress"],
          defaultVariant: "Catalog Card",
          interactiveFeatures: ["Toggle bookmark / enroll"],
          responsiveNotes: "Flexible thumbnail + metadata card.",
          tags: ["education", "elearning", "course", "lms", "card"],
          keywords: ["online class", "udemy card", "course tile"],
          related: ["course-progress", "lesson-sidebar", "video-lesson-player"]
        },
        {
          id: "course-progress",
          name: "Course progress",
          category: "feedback",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 440,
          description: "Student learning dashboard strip tracking completed modules, XP streak, and Resume Lesson CTA.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Module Progress", "Weekly Goal"],
          defaultVariant: "Module Progress",
          interactiveFeatures: ["Mark next lesson complete"],
          responsiveNotes: "Horizontal progress bar + milestone chips.",
          tags: ["education", "progress", "course", "learning", "streak"],
          keywords: ["completion bar", "module tracker", "study progress"],
          related: ["course-card", "streak-tracker", "certificate-card"]
        },
        {
          id: "lesson-sidebar",
          name: "Lesson sidebar",
          category: "navigation",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 360,
          description: "Expandable curriculum outline grouping video lessons, readings, and quizzes with checkmarks.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Expanded Modules", "Compact"],
          defaultVariant: "Expanded Modules",
          interactiveFeatures: ["Switch active curriculum lesson"],
          responsiveNotes: "Accordion module tree filling sidebar width.",
          tags: ["education", "lessons", "curriculum", "sidebar", "navigation"],
          keywords: ["course syllabus", "chapter list", "lms navigation"],
          related: ["video-lesson-player", "course-progress", "accordion"]
        },
        {
          id: "video-lesson-player",
          name: "Video lesson player",
          category: "templates",
          source: "figcomponents",
          level: "template",
          defaultWidth: 640,
          description: "Course player stage with video viewport, chapter markers, 1.5x speed control, transcript toggle, and Complete button.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["With Transcript", "Cinema Stage"],
          defaultVariant: "With Transcript",
          interactiveFeatures: ["Play/pause lesson & jump chapters"],
          responsiveNotes: "16:9 media area + Auto Layout transport bar.",
          tags: ["education", "video", "player", "lesson", "elearning"],
          keywords: ["course video", "lecture player", "chapter scrubber"],
          related: ["lesson-sidebar", "quiz-question-card", "video-player-controls"]
        },
        {
          id: "quiz-question-card",
          name: "Quiz question card",
          category: "forms",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 480,
          description: "Multiple-choice assessment card showing question counter, selectable option rows, explanation, and Check Answer CTA.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Multiple Choice", "Correct Feedback"],
          defaultVariant: "Multiple Choice",
          interactiveFeatures: ["Select choice & verify correct answer"],
          responsiveNotes: "Stacked radio choice boxes.",
          tags: ["education", "quiz", "assessment", "question", "test"],
          keywords: ["exam question", "mcq card", "practice test"],
          related: ["exam-timer", "questionnaire", "course-progress"]
        },
        {
          id: "exam-timer",
          name: "Exam timer",
          category: "feedback",
          source: "figcomponents",
          level: "primitive",
          description: "Proctored quiz countdown widget displaying remaining mm:ss time, warning threshold pill, and Pause/Submit.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["45:00 Normal", "02:00 Warning"],
          defaultVariant: "45:00 Normal",
          interactiveFeatures: ["Start/pause timer countdown"],
          responsiveNotes: "Compact inline header pill or timer card.",
          tags: ["education", "exam", "timer", "countdown", "quiz"],
          keywords: ["test clock", "quiz countdown", "time remaining"],
          related: ["quiz-question-card", "maintenance-countdown", "status-button"]
        },
        {
          id: "certificate-card",
          name: "Certificate card",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 520,
          description: "Verified completion credential featuring double-framed seal badge, recipient name, credential ID, and Share CTA.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Verified Seal", "LinkedIn Export"],
          defaultVariant: "Verified Seal",
          interactiveFeatures: ["Copy credential verification ID"],
          responsiveNotes: "Framed diploma card scaling proportionally.",
          tags: ["education", "certificate", "credential", "diploma", "badge"],
          keywords: ["completion award", "verified diploma", "badge credential"],
          related: ["course-progress", "achievement-popup", "student-grade-table"]
        },
        {
          id: "student-grade-table",
          name: "Student grade table",
          category: "data",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 560,
          description: "Academic gradebook table showing assignment weights, numeric score, letter grade pills, and GPA summary.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Semester Table", "Compact"],
          defaultVariant: "Semester Table",
          interactiveFeatures: ["Sort by score or weight"],
          responsiveNotes: "Responsive table rows filling panel.",
          tags: ["education", "grades", "table", "student", "gpa", "academic"],
          keywords: ["gradebook", "scores table", "report card"],
          related: ["table", "course-progress", "certificate-card"]
        },
        // Real Estate (8)
        {
          id: "property-listing-card",
          name: "Property listing card",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 380,
          description: "Home/apartment card displaying asking price, beds/baths/sqft specs, neighborhood tag, and Save favorite icon.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["For Sale", "For Rent"],
          defaultVariant: "For Sale",
          interactiveFeatures: ["Save property & toggle tour request"],
          responsiveNotes: "Card fills container cleanly at 360px\u2013460px.",
          tags: ["real-estate", "property", "house", "listing", "zillow"],
          keywords: ["home listing", "apartment card", "mls card"],
          related: ["property-details", "property-gallery", "mortgage-calculator"]
        },
        {
          id: "property-gallery",
          name: "Property gallery",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 560,
          description: "Editorial real-estate photo collage showing main exterior shot plus 4 interior room tiles and All Photos pill.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["5-Photo Collage", "Grid + Video Tour"],
          defaultVariant: "5-Photo Collage",
          interactiveFeatures: ["Cycle room photos"],
          responsiveNotes: "Asymmetric 2-column gallery layout.",
          tags: ["real-estate", "property", "gallery", "photos", "house"],
          keywords: ["interior photos", "home tour gallery", "collage"],
          related: ["property-listing-card", "property-details", "lightbox"]
        },
        {
          id: "property-details",
          name: "Property details",
          category: "templates",
          source: "figcomponents",
          level: "template",
          defaultWidth: 640,
          description: "Full property overview panel uniting price header, key specs strip, open-house dates, and Schedule Tour CTA.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Full Overview", "Mobile Sheet"],
          defaultVariant: "Full Overview",
          interactiveFeatures: ["Schedule in-person or virtual tour"],
          responsiveNotes: "Responsive 2-column info + sidebar layout.",
          tags: ["real-estate", "property", "details", "house", "overview"],
          keywords: ["home details", "listing page", "open house"],
          related: ["property-gallery", "property-amenities", "agent-contact-card"]
        },
        {
          id: "mortgage-calculator",
          name: "Mortgage calculator",
          category: "forms",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 440,
          description: "Interactive home loan estimator with price, down payment %, interest rate APR, term, and monthly breakdown.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Monthly Breakdown", "Amortization"],
          defaultVariant: "Monthly Breakdown",
          interactiveFeatures: ["Adjust down payment & rate to compute monthly cost"],
          responsiveNotes: "Auto Layout stacked sliders + segmented breakdown bar.",
          tags: ["real-estate", "mortgage", "calculator", "loan", "finance"],
          keywords: ["home loan", "apr calculator", "monthly payment"],
          related: ["pricing-calculator", "property-details", "slider"]
        },
        {
          id: "property-comparison",
          name: "Property comparison",
          category: "data",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 560,
          description: "Side-by-side home comparison table lining up price/sqft, HOA fee, school rating, and transit walk score.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["3-Property Grid", "Compact Diff"],
          defaultVariant: "3-Property Grid",
          interactiveFeatures: ["Highlight best value per metric"],
          responsiveNotes: "Multi-column spec comparison matrix.",
          tags: ["real-estate", "property", "comparison", "table", "homes"],
          keywords: ["compare houses", "hoa table", "home specs"],
          related: ["product-comparison", "property-listing-card", "table"]
        },
        {
          id: "agent-contact-card",
          name: "Agent contact card",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 380,
          description: "Real-estate broker profile card with license ID, brokerage badge, fast-response pill, and Request Tour CTA.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Tour Request", "Contact Only"],
          defaultVariant: "Tour Request",
          interactiveFeatures: ["Send tour inquiry"],
          responsiveNotes: "Avatar header + Fill inquiry button stack.",
          tags: ["real-estate", "agent", "realtor", "broker", "contact"],
          keywords: ["listing agent", "realtor card", "tour booking"],
          related: ["doctor-profile-card", "contact-info-card", "property-details"]
        },
        {
          id: "property-map-card",
          name: "Property map card",
          category: "layout",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 480,
          description: "Neighborhood map preview plotting home price pins, school zones, and transit pins beside a selected mini-card.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Split Map", "Pin Overlay"],
          defaultVariant: "Split Map",
          interactiveFeatures: ["Click map price pins to inspect listing"],
          responsiveNotes: "Map container with price marker chips.",
          tags: ["real-estate", "map", "property", "pins", "neighborhood"],
          keywords: ["house map", "price pins", "location search"],
          related: ["map-card", "store-locator", "property-listing-card"]
        },
        {
          id: "property-amenities",
          name: "Property amenities",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 460,
          description: "Categorized feature grid highlighting EV Charger, Central AC, Pool, Hardwood Floors, and Fiber Ready tags.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Icon Tag Grid", "2-Col Checklist"],
          defaultVariant: "Icon Tag Grid",
          interactiveFeatures: ["Toggle show all amenities"],
          responsiveNotes: "Wrap grid of uniform amenity chips.",
          tags: ["real-estate", "amenities", "features", "tags", "checklist"],
          keywords: ["home features", "appliances grid", "parking ev"],
          related: ["property-details", "hotel-room-selector", "badge"]
        }
      ];
    }
  });

  // src/catalog/families/interactions-niche-styles.ts
  var INTERACTIONS_NICHE_STYLES_FAMILY;
  var init_interactions_niche_styles = __esm({
    "src/catalog/families/interactions-niche-styles.ts"() {
      "use strict";
      INTERACTIONS_NICHE_STYLES_FAMILY = [
        // 4. Advanced Interaction Components (18)
        {
          id: "sortable-list",
          name: "Draggable list",
          category: "data",
          source: "shadcn",
          level: "composition",
          defaultWidth: 420,
          description: "Reorderable item list with 6-dot drag handles, active elevation slot, and keyboard move controls.",
          referenceUrl: "https://ui.shadcn.com/",
          variants: ["Task Priority", "Field Order"],
          defaultVariant: "Task Priority",
          interactiveFeatures: ["Move rows up/down to test reorder state"],
          responsiveNotes: "Full-width draggable rows inside Auto Layout list.",
          tags: ["interactive", "drag", "drop", "sortable", "reorder", "list"],
          keywords: ["drag and drop list", "reorderable", "dnd"],
          related: ["sortable-kanban", "nested-sortable-tree", "multi-select-list"]
        },
        {
          id: "sortable-kanban",
          name: "Drag-and-drop kanban",
          category: "layout",
          source: "figcomponents",
          level: "template",
          defaultWidth: 680,
          description: "3-column Kanban board (Backlog, In Progress, Review) with drag handles, priority tags, and drop zone.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["3 Columns", "Active Drag"],
          defaultVariant: "3 Columns",
          interactiveFeatures: ["Move task cards across Kanban columns"],
          responsiveNotes: "Horizontally structured Fill columns.",
          tags: ["interactive", "kanban", "drag", "drop", "board", "project"],
          keywords: ["scrum board", "trello columns", "linear board"],
          related: ["kanban-card", "sortable-list", "task-list"]
        },
        {
          id: "nested-sortable-tree",
          name: "Nested drag-and-drop tree",
          category: "navigation",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 400,
          description: "Hierarchical folder/layer outline tree supporting expand/collapse chevrons and nested indentation.",
          referenceUrl: "https://ui.shadcn.com/",
          variants: ["Figma Layers", "Docs Outline"],
          defaultVariant: "Figma Layers",
          interactiveFeatures: ["Expand/collapse nested branches"],
          responsiveNotes: "Vertical Auto Layout rows with stepped left padding.",
          tags: ["interactive", "tree", "nested", "layers", "drag", "hierarchy"],
          keywords: ["folder tree", "layer panel", "hierarchical list"],
          related: ["layers-panel", "tree-view", "sortable-list"]
        },
        {
          id: "split-panel",
          name: "Resizable split panel",
          category: "layout",
          source: "shadcn",
          level: "composition",
          defaultWidth: 560,
          description: "Two-pane resizable container with center drag divider grip and live percentage allocation bar.",
          referenceUrl: "https://ui.shadcn.com/docs/components/resizable",
          variants: ["Horizontal 40/60", "Vertical Split"],
          defaultVariant: "Horizontal 40/60",
          interactiveFeatures: ["Adjust split divider ratio 25%\u201375%"],
          responsiveNotes: "Both panes Fill space around fixed 8px handle.",
          tags: ["interactive", "split", "resizable", "panel", "layout", "ide"],
          keywords: ["split view", "pane divider", "resizable panels"],
          related: ["resizable", "desktop-window", "floating-window"]
        },
        {
          id: "multi-step-wizard",
          name: "Multi-step wizard",
          category: "forms",
          source: "shadcn",
          level: "template",
          defaultWidth: 520,
          description: "Guided 3-step setup flow with step indicator header, form body, Back/Skip, and Next Step actions.",
          referenceUrl: "https://ui.shadcn.com/",
          variants: ["Step 1: Details", "Step 2: Billing"],
          defaultVariant: "Step 1: Details",
          interactiveFeatures: ["Navigate Back / Next across wizard steps"],
          responsiveNotes: "Header stepper + Fill form + Footer action bar.",
          tags: ["interactive", "wizard", "stepper", "multi-step", "form", "onboarding"],
          keywords: ["guided flow", "step form", "checkout steps"],
          related: ["step-progress-tracker", "stepper", "onboarding-slider"]
        },
        {
          id: "command-palette-advanced",
          name: "Interactive command palette",
          category: "overlays",
          source: "shadcn",
          level: "composition",
          defaultWidth: 520,
          description: "Nested Cmd+K launcher with scoped filter chips, shortcut hints, and split quick-action footer.",
          referenceUrl: "https://ui.shadcn.com/docs/components/command",
          variants: ["Scoped Search", "Nested Submenu"],
          defaultVariant: "Scoped Search",
          interactiveFeatures: ["Filter commands & execute action"],
          responsiveNotes: "Dialog frame with scrollable command sections.",
          tags: ["interactive", "command", "cmdk", "palette", "search", "shortcuts"],
          keywords: ["raycast palette", "linear cmd+k", "quick switcher"],
          related: ["spotlight-preview", "command", "keyboard-shortcut-overlay"]
        },
        {
          id: "spotlight-preview",
          name: "Spotlight search with previews",
          category: "overlays",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 560,
          description: "macOS Spotlight-style dual-pane search showing matching results left and live metadata preview right.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Split Results + Preview", "Compact"],
          defaultVariant: "Split Results + Preview",
          interactiveFeatures: ["Click left result to switch right preview pane"],
          responsiveNotes: "Two balanced panes inside 560px dialog.",
          tags: ["interactive", "spotlight", "search", "preview", "macos"],
          keywords: ["raycast search", "split search", "quick look"],
          related: ["command-palette-advanced", "search-bar", "desktop-window"]
        },
        {
          id: "infinite-feed",
          name: "Infinite scrolling feed",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 460,
          description: "Activity feed stack ending in an auto-load sentinel row with skeleton pulse and Load More button.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["With Skeleton Sentinel", "Compact Stream"],
          defaultVariant: "With Skeleton Sentinel",
          interactiveFeatures: ["Append batch of simulated feed items"],
          responsiveNotes: "Feed cards Fill vertical container.",
          tags: ["interactive", "feed", "infinite-scroll", "stream", "loading"],
          keywords: ["social feed", "activity stream", "load more"],
          related: ["pull-refresh", "activity-feed", "skeleton"]
        },
        {
          id: "swipeable-carousel",
          name: "Swipeable carousel",
          category: "display",
          source: "shadcn",
          level: "composition",
          defaultWidth: 480,
          description: "Touch/drag card carousel with peak-next peek edge, dot indicators, and prev/next circular triggers.",
          referenceUrl: "https://ui.shadcn.com/docs/components/carousel",
          variants: ["Cards", "Media Slides"],
          defaultVariant: "Cards",
          interactiveFeatures: ["Advance slides prev/next and select dot"],
          responsiveNotes: "Clipped viewport row + centered indicator bar.",
          tags: ["interactive", "carousel", "slider", "swipe", "gallery"],
          keywords: ["image slider", "horizontal scroll", "embla"],
          related: ["swipe-card-stack", "carousel", "onboarding-slider"]
        },
        {
          id: "multi-select-list",
          name: "Multi-select list",
          category: "forms",
          source: "shadcn",
          level: "composition",
          defaultWidth: 400,
          description: "Selectable item checklist supporting Select All, shift-range badges, and sticky bulk count.",
          referenceUrl: "https://ui.shadcn.com/",
          variants: ["With Select All", "Chips Summary"],
          defaultVariant: "With Select All",
          interactiveFeatures: ["Check individual rows or toggle Select All"],
          responsiveNotes: "Vertical checkbox rows.",
          tags: ["interactive", "multi-select", "list", "checkbox", "bulk"],
          keywords: ["bulk checklist", "multi picker", "select rows"],
          related: ["sortable-list", "bulk-action-bar", "multi-select-combobox"]
        },
        {
          id: "comparison-slider",
          name: "Interactive comparison slider",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 480,
          description: "Before/After split media frame with vertical handle knob comparing Light/Original vs After states.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["50/50 Split", "After Highlight"],
          defaultVariant: "50/50 Split",
          interactiveFeatures: ["Slide comparison split percentage 10%\u201390%"],
          responsiveNotes: "Split overlay proportions resize smoothly.",
          tags: ["interactive", "comparison", "before-after", "slider", "image"],
          keywords: ["image compare", "diff slider", "before and after"],
          related: ["component-comparison", "image-crop-editor", "slider"]
        },
        {
          id: "radial-menu",
          name: "Radial action menu",
          category: "navigation",
          source: "figcomponents",
          level: "primitive",
          defaultWidth: 360,
          description: "Circular quick-action ring displaying center trigger and 6 surrounding quick action nodes.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Expanded Ring", "Quick Dial"],
          defaultVariant: "Expanded Ring",
          interactiveFeatures: ["Pick radial slice action"],
          responsiveNotes: "Centered geometric ring container.",
          tags: ["interactive", "radial", "menu", "pie-menu", "quick-action"],
          keywords: ["circular menu", "pie trigger", "wheel menu"],
          related: ["floating-dock", "selection-toolbar", "long-press-menu"]
        },
        {
          id: "long-press-menu",
          name: "Long-press context menu",
          category: "overlays",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 360,
          description: "iOS/mobile haptic preview card paired with an elevated floating action list (Copy, Pin, Delete).",
          referenceUrl: "https://developer.apple.com/design/human-interface-guidelines/context-menus",
          variants: ["Highlighted Card + Menu", "Action Sheet"],
          defaultVariant: "Highlighted Card + Menu",
          interactiveFeatures: ["Trigger haptic menu action"],
          responsiveNotes: "Focused preview + elevated floating popover.",
          tags: ["interactive", "long-press", "context-menu", "ios", "mobile"],
          keywords: ["haptic menu", "peek and pop", "hold menu"],
          related: ["context-menu", "selection-toolbar", "snap-bottom-sheet"]
        },
        {
          id: "selection-toolbar",
          name: "Floating selection toolbar",
          category: "actions",
          source: "figcomponents",
          level: "primitive",
          description: "Canvas/text-editor contextual floating pill offering Bold, Highlight, Comment, Link, and AI Rewrite.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Text Format", "Canvas Objects"],
          defaultVariant: "Text Format",
          interactiveFeatures: ["Toggle active text format tools"],
          responsiveNotes: "Horizontal Hugging pill bar with subtle elevation.",
          tags: ["interactive", "toolbar", "floating", "selection", "editor"],
          keywords: ["notion toolbar", "bubble menu", "inline formatting"],
          related: ["editor-toolbar", "floating-dock", "rich-text-editor"]
        },
        {
          id: "undo-history",
          name: "Undo history timeline",
          category: "navigation",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 380,
          description: "Time-travel edit stack displaying recent mutations, active cursor state, and Undo/Redo step buttons.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Action Stack", "Snapshot List"],
          defaultVariant: "Action Stack",
          interactiveFeatures: ["Step backward and forward through undo states"],
          responsiveNotes: "Scrollable history list with highlighted current row.",
          tags: ["interactive", "undo", "redo", "history", "timeline"],
          keywords: ["edit history", "time travel", "revert stack"],
          related: ["version-history-panel", "timeline", "diff-viewer"]
        },
        {
          id: "image-hotspots",
          name: "Interactive image hotspot",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 480,
          description: "Product/UI image frame containing numbered annotation pins with an expanded callout popover card.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Product Callout", "UI Walkthrough"],
          defaultVariant: "Product Callout",
          interactiveFeatures: ["Click pins #1, #2, #3 to switch callout details"],
          responsiveNotes: "Media frame + anchored tooltip card.",
          tags: ["interactive", "hotspot", "pins", "annotation", "product"],
          keywords: ["shoppable pins", "feature callout", "image markers"],
          related: ["popover", "map-location-picker", "product-gallery"]
        },
        {
          id: "step-progress-tracker",
          name: "Multi-step progress tracker",
          category: "navigation",
          source: "figcomponents",
          level: "primitive",
          defaultWidth: 520,
          description: "Linear horizontal workflow bar showing Completed \u2713, Active \u25CF, and Upcoming steps with connectors.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Horizontal 4-Step", "Vertical Rail"],
          defaultVariant: "Horizontal 4-Step",
          interactiveFeatures: ["Jump between workflow steps"],
          responsiveNotes: "Connector lines stretch dynamically.",
          tags: ["interactive", "stepper", "progress", "steps", "wizard"],
          keywords: ["step bar", "order progress", "workflow rail"],
          related: ["multi-step-wizard", "stepper", "onboarding-slider"]
        },
        {
          id: "floating-window",
          name: "Resizable floating window",
          category: "overlays",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 440,
          description: "Draggable PiP/inspector window panel with window controls, pin toggle, and corner resize grip.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Inspector Frame", "PiP Utility"],
          defaultVariant: "Inspector Frame",
          interactiveFeatures: ["Minimize / pin / expand floating window"],
          responsiveNotes: "Window chrome header + Fill scrollable slot.",
          tags: ["interactive", "floating", "window", "draggable", "panel", "modal"],
          keywords: ["pip window", "floating box", "mini window"],
          related: ["desktop-window", "split-panel", "browser-mockup"]
        },
        // 5. Unique & Niche UI Components (20)
        {
          id: "browser-mockup",
          name: "Browser window mockup",
          category: "layout",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 640,
          description: "Clean Chrome/Arc/Safari browser chrome with traffic-light dots, HTTPS address bar, tabs, and viewport.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Safari / Minimal", "Chrome Tabs"],
          defaultVariant: "Safari / Minimal",
          interactiveFeatures: ["Switch tabs & edit preview URL"],
          responsiveNotes: "URL bar fills width between navigation arrows.",
          tags: ["mockup", "browser", "window", "chrome", "safari", "frame"],
          keywords: ["web mockup", "browser chrome", "url bar frame"],
          related: ["desktop-window", "website-preview", "device-frame"]
        },
        {
          id: "desktop-window",
          name: "Desktop window mockup",
          category: "layout",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 640,
          description: "Native macOS/Windows desktop app shell with unified toolbar, left sidebar, and split content canvas.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["macOS Shell", "Windows Fluent"],
          defaultVariant: "macOS Shell",
          interactiveFeatures: ["Toggle sidebar collapse"],
          responsiveNotes: "Flexible desktop application frame.",
          tags: ["mockup", "desktop", "macos", "windows", "app-shell"],
          keywords: ["os window", "electron frame", "native app shell"],
          related: ["browser-mockup", "split-panel", "floating-window"]
        },
        {
          id: "terminal-prompt",
          name: "Terminal command prompt",
          category: "display",
          source: "chanhdai",
          level: "composition",
          defaultWidth: 520,
          description: "Dark shell window showing git/CLI command prompt, syntax output lines, exit status, and Copy button.",
          referenceUrl: "https://chanhdai.com/components",
          variants: ["macOS Terminal", "Split Output"],
          defaultVariant: "macOS Terminal",
          interactiveFeatures: ["Run sample CLI command in live preview"],
          responsiveNotes: "Monospace command lines Fill terminal frame.",
          tags: ["niche", "terminal", "cli", "shell", "bash", "code"],
          keywords: ["command line", "console output", "zsh prompt"],
          related: ["code-block", "snippet-inline", "style-retro-terminal-ui"]
        },
        {
          id: "device-frame",
          name: "Device frame preview",
          category: "layout",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 400,
          description: "Responsive iPhone/Tablet bezel wrapper housing live screen header, Dynamic Island notch, and home bar.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Mobile Phone", "Tablet Pro"],
          defaultVariant: "Mobile Phone",
          interactiveFeatures: ["Switch Phone vs Tablet device frame"],
          responsiveNotes: "Proportional bezel + safe-area screen slot.",
          tags: ["mockup", "device", "iphone", "tablet", "bezel", "mobile"],
          keywords: ["phone mockup", "mobile frame", "viewport frame"],
          related: ["browser-mockup", "breakpoint-preview", "dynamic-island"]
        },
        {
          id: "website-preview",
          name: "Website preview card",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 400,
          description: "OpenGraph / Linktree / Vercel-style URL preview card with site favicon, title, excerpt, and preview banner.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["OG Rich Card", "Deployment Preview"],
          defaultVariant: "OG Rich Card",
          interactiveFeatures: ["Copy URL & inspect deployment status"],
          responsiveNotes: "Thumbnail + Fill link metadata.",
          tags: ["niche", "preview", "opengraph", "link", "website", "card"],
          keywords: ["url card", "social unfurl", "vercel deployment card"],
          related: ["browser-mockup", "copy-link-bar", "social-proof-bar"]
        },
        {
          id: "qr-share-panel",
          name: "QR sharing panel",
          category: "overlays",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 380,
          description: "Share modal pairing a crisp QR matrix, direct copy URL field, and social export buttons.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["QR + Link", "Team Invite"],
          defaultVariant: "QR + Link",
          interactiveFeatures: ["Copy invite link & toggle expiry"],
          responsiveNotes: "Compact share dialog layout.",
          tags: ["niche", "qr", "share", "invite", "copy-link"],
          keywords: ["share qr modal", "copy invite", "export link"],
          related: ["qr-code-card", "qr-payment-card", "share-menu"]
        },
        {
          id: "keyboard-shortcut-overlay",
          name: "Keyboard shortcut overlay",
          category: "overlays",
          source: "shadcn",
          level: "composition",
          defaultWidth: 520,
          description: "Categorized shortcut cheatsheet dialog pairing action labels with crisp Kbd keycap combos.",
          referenceUrl: "https://ui.shadcn.com/",
          variants: ["Two-Column Cheat Sheet", "Compact"],
          defaultVariant: "Two-Column Cheat Sheet",
          interactiveFeatures: ["Filter shortcuts by category"],
          responsiveNotes: "Two aligned shortcut columns.",
          tags: ["niche", "keyboard", "shortcuts", "kbd", "cheatsheet", "help"],
          keywords: ["hotkeys dialog", "cmd shortcuts", "key bindings"],
          related: ["kbd", "command-palette-advanced", "dialog"]
        },
        {
          id: "changelog-timeline",
          name: "Changelog timeline",
          category: "display",
          source: "framer",
          level: "composition",
          defaultWidth: 560,
          description: "Product release timeline pairing sticky date/version tags on the left with feature notes on the right.",
          referenceUrl: "https://www.framer.com/marketplace/templates",
          variants: ["Release Feed", "With Screenshot"],
          defaultVariant: "Release Feed",
          interactiveFeatures: ["Filter New / Improved / Fixed entries"],
          responsiveNotes: "Responsive timeline column split.",
          tags: ["niche", "changelog", "releases", "updates", "timeline"],
          keywords: ["whats new", "release notes", "product updates"],
          related: ["design-system-changelog", "version-history-panel", "framer-changelog"]
        },
        {
          id: "version-history-panel",
          name: "Version history panel",
          category: "navigation",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 360,
          description: "Figma/Notion-style document revision sidebar with named checkpoints, author avatars, and Restore CTA.",
          referenceUrl: "https://www.figma.com/",
          variants: ["Checkpoints", "Auto-Saves"],
          defaultVariant: "Checkpoints",
          interactiveFeatures: ["Select revision checkpoint & preview restore"],
          responsiveNotes: "Sidebar list rows Fill width.",
          tags: ["niche", "version", "history", "checkpoints", "restore", "figma"],
          keywords: ["file revisions", "restore version", "snapshots"],
          related: ["undo-history", "changelog-timeline", "activity-feed"]
        },
        {
          id: "feedback-widget",
          name: "User feedback widget",
          category: "forms",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 360,
          description: "Compact popover collecting emoji sentiment rating, quick comment box, and Send Feedback submit CTA.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Emoji Sentiment", "Bug / Idea Tabs"],
          defaultVariant: "Emoji Sentiment",
          interactiveFeatures: ["Select sentiment face & submit note"],
          responsiveNotes: "Popover card sizing for bottom-right or inline placement.",
          tags: ["niche", "feedback", "sentiment", "nps", "support", "widget"],
          keywords: ["rate app", "bug report box", "customer feedback"],
          related: ["feedback-nps-scale", "rating", "popover"]
        },
        {
          id: "cookie-preferences",
          name: "Cookie preferences center",
          category: "overlays",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 460,
          description: "GDPR/CCPA consent dialog listing Necessary, Analytics, and Marketing category switches with Save CTA.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Detailed Matrix", "Floating Banner"],
          defaultVariant: "Detailed Matrix",
          interactiveFeatures: ["Toggle consent categories & Accept All"],
          responsiveNotes: "Accessible stacked category rows.",
          tags: ["niche", "cookie", "privacy", "gdpr", "consent", "banner"],
          keywords: ["gdpr popup", "privacy settings", "cookie banner"],
          related: ["consent-manager", "privacy-controls", "cookie-banner"]
        },
        {
          id: "maintenance-countdown",
          name: "Maintenance countdown",
          category: "templates",
          source: "figcomponents",
          level: "template",
          defaultWidth: 520,
          description: "Scheduled downtime status card showing live DD:HH:MM:SS timer blocks, status link, and notify form.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Scheduled Downtime", "Launch Countdown"],
          defaultVariant: "Scheduled Downtime",
          interactiveFeatures: ["Subscribe for uptime notification"],
          responsiveNotes: "Centered timer block row + action strip.",
          tags: ["niche", "maintenance", "countdown", "status", "timer", "launch"],
          keywords: ["coming soon timer", "downtime page", "status clock"],
          related: ["exam-timer", "status-button", "error-404"]
        },
        {
          id: "referral-card",
          name: "Referral program card",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 420,
          description: "Give $20 / Get $20 growth card featuring copyable invite URL, invite counter, and reward tier progress.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Give & Get", "Ambassador Tier"],
          defaultVariant: "Give & Get",
          interactiveFeatures: ["Copy personal referral link"],
          responsiveNotes: "Input copy group + reward stats.",
          tags: ["niche", "referral", "growth", "invite", "rewards"],
          keywords: ["invite friends", "affiliate card", "promo link"],
          related: ["loyalty-points", "qr-share-panel", "copy-button"]
        },
        {
          id: "loyalty-points",
          name: "Loyalty points card",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 380,
          description: "Tiered membership rewards card displaying current points balance, Gold tier progress bar, and Redeem button.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Gold Tier", "Reward Vouchers"],
          defaultVariant: "Gold Tier",
          interactiveFeatures: ["Preview point redemption reward"],
          responsiveNotes: "Tier header + Fill reward progress meter.",
          tags: ["niche", "loyalty", "points", "rewards", "membership", "tier"],
          keywords: ["rewards card", "vip points", "membership tier"],
          related: ["referral-card", "streak-tracker", "savings-goal-card"]
        },
        {
          id: "achievement-popup",
          name: "Achievement unlock popup",
          category: "feedback",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 380,
          description: "Gamified toast/modal celebration highlighting unlocked trophy badge, +250 XP chip, and Share CTA.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Trophy Toast", "Level Up Modal"],
          defaultVariant: "Trophy Toast",
          interactiveFeatures: ["Claim XP reward"],
          responsiveNotes: "Compact celebration banner or dialog.",
          tags: ["niche", "achievement", "gamification", "badge", "xp", "popup"],
          keywords: ["unlocked badge", "level up card", "trophy alert"],
          related: ["streak-tracker", "gamification-leaderboard", "certificate-card"]
        },
        {
          id: "gamification-leaderboard",
          name: "Gamification leaderboard",
          category: "data",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 440,
          description: "Top contributors / players ranking card highlighting #1\u2013#3 podium medals, streaks, and XP scores.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Weekly Sprint", "All-Time Podium"],
          defaultVariant: "Weekly Sprint",
          interactiveFeatures: ["Switch Weekly vs All-Time standings"],
          responsiveNotes: "Ranked Auto Layout rows.",
          tags: ["niche", "leaderboard", "ranking", "gamification", "xp"],
          keywords: ["top users", "rankings list", "score board"],
          related: ["streak-tracker", "achievement-popup", "user-directory"]
        },
        {
          id: "streak-tracker",
          name: "Streak tracker",
          category: "feedback",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 380,
          description: "Duolingo-style 7-day flame streak card showing active Mon\u2013Sun checkmarks and Streak Freeze status.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["7-Day Flame", "Monthly Calendar"],
          defaultVariant: "7-Day Flame",
          interactiveFeatures: ["Complete today\u2019s streak check-in"],
          responsiveNotes: "7-column equal day pill grid.",
          tags: ["niche", "streak", "gamification", "habit", "daily"],
          keywords: ["daily streak", "habit tracker", "duolingo streak"],
          related: ["achievement-popup", "course-progress", "loyalty-points"]
        },
        {
          id: "map-legend",
          name: "Interactive map legend",
          category: "display",
          source: "figcomponents",
          level: "primitive",
          description: "Floating map key panel pairing color swatches/pin icons with layer visibility checkboxes.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Layer Toggles", "Density Scale"],
          defaultVariant: "Layer Toggles",
          interactiveFeatures: ["Toggle map overlay layers on/off"],
          responsiveNotes: "Compact floating legend card.",
          tags: ["niche", "map", "legend", "layers", "geo"],
          keywords: ["map key", "overlay toggles", "choropleth key"],
          related: ["map-card", "property-map-card", "chart-legend"]
        },
        {
          id: "pricing-calculator",
          name: "Comparison pricing calculator",
          category: "forms",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 480,
          description: "Interactive seat + usage slider pricing estimator computing live monthly/annual SaaS total.",
          referenceUrl: "https://ui.shadcn.com/",
          variants: ["Seats Slider", "Usage Tiers"],
          defaultVariant: "Seats Slider",
          interactiveFeatures: ["Adjust team seats and toggle Monthly/Annual discount"],
          responsiveNotes: "Controls left/top + computed summary block.",
          tags: ["niche", "pricing", "calculator", "saas", "estimator", "seats"],
          keywords: ["price estimator", "seat slider", "billing calculator"],
          related: ["pricing", "mortgage-calculator", "billing-usage-meter"]
        },
        {
          id: "qr-payment-card",
          name: "QR payment card",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 360,
          description: "Point-of-sale / merchant scan-to-pay card showing merchant badge, invoice total, QR matrix, and Done CTA.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Scan to Pay", "Merchant Split"],
          defaultVariant: "Scan to Pay",
          interactiveFeatures: ["Simulate instant scan-to-pay confirmation"],
          responsiveNotes: "Centered merchant header + crisp QR matrix.",
          tags: ["niche", "qr", "payment", "checkout", "pos", "fintech"],
          keywords: ["pay by qr", "scan to pay", "upi qr card"],
          related: ["qr-code-card", "qr-scanner", "bank-transfer-form"]
        },
        // 6. Visual Aesthetic Style Variations (20)
        {
          id: "style-minimal-kit",
          name: "Minimal Style Set",
          category: "actions",
          source: "core",
          level: "composition",
          defaultWidth: 400,
          description: "Ultra-clean hairline Minimal button, input, and card set with generous whitespace and subtle contrast.",
          referenceUrl: "https://ui.shadcn.com/",
          variants: ["Button + Card", "Actions Only"],
          defaultVariant: "Button + Card",
          interactiveFeatures: ["Switch visual styles across components"],
          responsiveNotes: "Responsive Auto Layout stack in Minimal tokens.",
          tags: ["style", "minimal", "minimalist", "clean", "buttons", "card"],
          keywords: ["minimal button", "clean ui", "minimalist card"],
          related: ["button", "style-swiss-poster", "style-monochrome-grid"]
        },
        {
          id: "style-neumorphism-kit",
          name: "Neumorphism UI Set",
          category: "actions",
          source: "core",
          level: "composition",
          defaultWidth: 400,
          description: "Soft extruded Neumorphic buttons, toggle pill, and media card with dual light/dark relief borders.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Soft UI Controls", "Media Pill"],
          defaultVariant: "Soft UI Controls",
          interactiveFeatures: ["Test soft extruded buttons and toggles"],
          responsiveNotes: "Soft tinted surfaces with Auto Layout controls.",
          tags: ["style", "neumorphism", "neumorphic", "soft-ui", "buttons"],
          keywords: ["soft shadow ui", "extruded button", "neumorphic card"],
          related: ["style-claymorphism-card", "style-skeuomorphic-ctrl", "button"]
        },
        {
          id: "style-glassmorphism-card",
          name: "Glassmorphism Card & CTA",
          category: "display",
          source: "core",
          level: "composition",
          defaultWidth: 400,
          description: "Translucent frosted Glassmorphic card with luminous top specular stroke, glass pill CTA, and backdrop accent.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Frosted Glass", "Dark Smoked"],
          defaultVariant: "Frosted Glass",
          interactiveFeatures: ["Preview translucent glass fills & hover CTA"],
          responsiveNotes: "Translucent glass fill with Auto Layout hierarchy.",
          tags: ["style", "glassmorphism", "glass", "frosted", "translucent", "card"],
          keywords: ["liquid glass", "frosted card", "glass button"],
          related: ["glass-button", "style-aurora-glass", "style-fluent-acrylic"]
        },
        {
          id: "style-brutalist-panel",
          name: "Brutalist UI Panel",
          category: "actions",
          source: "core",
          level: "composition",
          defaultWidth: 400,
          description: "Raw zero-radius Brutalist layout with heavy 2px black borders, monospace uppercase tags, and high-contrast CTA.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Raw Grid", "Poster Card"],
          defaultVariant: "Raw Grid",
          interactiveFeatures: ["Inspect stark 0px-radius grid blocks"],
          responsiveNotes: "Sharp 0px corners and thick border frames.",
          tags: ["style", "brutalist", "raw", "sharp", "monospace"],
          keywords: ["brutalism ui", "hard border card", "raw typography"],
          related: ["style-neobrutalist-card", "style-swiss-poster", "style-monochrome-grid"]
        },
        {
          id: "style-neobrutalist-card",
          name: "Neobrutalism Card & Buttons",
          category: "actions",
          source: "core",
          level: "composition",
          defaultWidth: 400,
          description: "Bold acid-yellow & electric-blue Neobrutalist card with crisp 2px ink borders and solid offset shadow.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Gumroad Acid", "Coral Punch"],
          defaultVariant: "Gumroad Acid",
          interactiveFeatures: ["Click offset-shadow Neobrutalist CTA"],
          responsiveNotes: "Thick ink borders with punchy Auto Layout chips.",
          tags: ["style", "neobrutalism", "gumroad", "bold", "cartoon", "buttons"],
          keywords: ["neo brutalist", "hard shadow button", "pop ui"],
          related: ["cartoon-button", "style-brutalist-panel", "style-claymorphism-card"]
        },
        {
          id: "style-retro-pixel-ui",
          name: "Retro / Pixel UI Kit",
          category: "actions",
          source: "core",
          level: "composition",
          defaultWidth: 400,
          description: "8-bit RPG/arcade UI dialog box with stepped pixel borders, HP/XP meter bars, and Start/Select CTAs.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["8-Bit Arcade", "GameBoy Mono"],
          defaultVariant: "8-Bit Arcade",
          interactiveFeatures: ["Trigger 8-bit Start / Item action"],
          responsiveNotes: "Sharp pixel corners & stepped XP bar.",
          tags: ["style", "retro", "pixel", "8bit", "arcade", "game"],
          keywords: ["pixel art ui", "8 bit button", "rpg dialog box"],
          related: ["style-retro-terminal-ui", "achievement-popup", "style-y2k-chrome"]
        },
        {
          id: "style-claymorphism-card",
          name: "Claymorphism 3D Card",
          category: "display",
          source: "core",
          level: "composition",
          defaultWidth: 400,
          description: "Puffy 32px-rounded Claymorphic pastel card with soft inner puff border and playful chunky pill buttons.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Pastel Mint", "Peach Cream"],
          defaultVariant: "Pastel Mint",
          interactiveFeatures: ["Click puffy claymorphic pill CTA"],
          responsiveNotes: "Soft pastel fills + large rounded corners.",
          tags: ["style", "claymorphism", "clay", "3d", "pastel", "playful"],
          keywords: ["puffy card", "clay button", "rounded 3d ui"],
          related: ["style-neumorphism-kit", "style-neobrutalist-card", "cartoon-button"]
        },
        {
          id: "style-swiss-poster",
          name: "Swiss / International Grid",
          category: "layout",
          source: "core",
          level: "composition",
          defaultWidth: 480,
          description: "Asymmetric International Typographic Style layout with signal-red accent block, strict rules, and bold hierarchy.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Red Grid", "B&W Bauhaus"],
          defaultVariant: "Red Grid",
          interactiveFeatures: ["Inspect strict modular grid rows"],
          responsiveNotes: "Divided Auto Layout rules and structured columns.",
          tags: ["style", "swiss", "international", "typography", "grid", "bauhaus"],
          keywords: ["swiss design", "grid poster", "helvetica layout"],
          related: ["style-editorial-card", "style-brutalist-panel", "style-minimal-kit"]
        },
        {
          id: "style-editorial-card",
          name: "Editorial Magazine Card",
          category: "display",
          source: "core",
          level: "composition",
          defaultWidth: 440,
          description: "Warm parchment Editorial feature card with hairline rules, byline metadata, pull-quote, and Read Essay link.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Print Feature", "Issue Index"],
          defaultVariant: "Print Feature",
          interactiveFeatures: ["Bookmark & expand editorial summary"],
          responsiveNotes: "Columnar editorial rhythm inside Fill container.",
          tags: ["style", "editorial", "magazine", "article", "publishing"],
          keywords: ["newspaper card", "editorial layout", "feature story"],
          related: ["blog-card", "style-swiss-poster", "style-minimal-kit"]
        },
        {
          id: "style-material-surface",
          name: "Material Design 3 Set",
          category: "actions",
          source: "core",
          level: "composition",
          defaultWidth: 400,
          description: "Material You M3 tonal surface card, pill FAB, filled/tonal buttons, and segmented filter chips.",
          referenceUrl: "https://m3.material.io/",
          variants: ["Tonal Violet", "Emerald You"],
          defaultVariant: "Tonal Violet",
          interactiveFeatures: ["Toggle Material chips and tonal FAB"],
          responsiveNotes: "M3 pill radii & tonal surface layers.",
          tags: ["style", "material", "material3", "android", "google", "m3"],
          keywords: ["material design", "m3 button", "tonal card"],
          related: ["style-android-material3", "style-fluent-acrylic", "button"]
        },
        {
          id: "style-fluent-acrylic",
          name: "Fluent Design Acrylic",
          category: "actions",
          source: "core",
          level: "composition",
          defaultWidth: 420,
          description: "Microsoft Fluent 2 surface featuring Azure focus accent, subtle mica tint, and Windows command buttons.",
          referenceUrl: "https://fluent2.microsoft.design/",
          variants: ["Mica Light", "Acrylic Dark"],
          defaultVariant: "Mica Light",
          interactiveFeatures: ["Click Fluent primary/subtle controls"],
          responsiveNotes: "4px\u20138px subtle Windows Fluent geometry.",
          tags: ["style", "fluent", "microsoft", "windows", "mica", "acrylic"],
          keywords: ["fluent ui", "windows 11 ui", "acrylic panel"],
          related: ["desktop-window", "style-glassmorphism-card", "style-material-surface"]
        },
        {
          id: "style-ios-sheet",
          name: "iOS Native Sheet & Grouped List",
          category: "navigation",
          source: "core",
          level: "composition",
          defaultWidth: 375,
          description: "Apple HIG grouped inset list card, SF-style blue tint triggers, chevron rows, and iOS pill toggles.",
          referenceUrl: "https://developer.apple.com/design/human-interface-guidelines/",
          variants: ["Inset Grouped", "Action Sheet"],
          defaultVariant: "Inset Grouped",
          interactiveFeatures: ["Toggle iOS grouped settings switches"],
          responsiveNotes: "Inset grouped mobile rows with hairline dividers.",
          tags: ["style", "ios", "apple", "hig", "native", "mobile"],
          keywords: ["iphone ui", "ios settings row", "cupertino card"],
          related: ["style-android-material3", "snap-bottom-sheet", "mobile-notification"]
        },
        {
          id: "style-android-material3",
          name: "Android Native Material 3",
          category: "navigation",
          source: "core",
          level: "composition",
          defaultWidth: 375,
          description: "Android 15/M3 screen block featuring rounded navigation bar pills, large top app bar, and tonal FAB.",
          referenceUrl: "https://m3.material.io/",
          variants: ["Nav Bar + Card", "Expressive Sheet"],
          defaultVariant: "Nav Bar + Card",
          interactiveFeatures: ["Switch active bottom bar pill destination"],
          responsiveNotes: "Bottom M3 pill indicator bar filling 375px width.",
          tags: ["style", "android", "native", "material3", "mobile"],
          keywords: ["android navbar", "material card", "pixel ui"],
          related: ["style-ios-sheet", "style-material-surface", "snap-bottom-sheet"]
        },
        {
          id: "style-skeuomorphic-ctrl",
          name: "Skeuomorphism Hardware Controls",
          category: "actions",
          source: "core",
          level: "composition",
          defaultWidth: 400,
          description: "Tactile hardware control deck with brushed metallic bezel, LED status indicator, and recessed switch housing.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Audio Hardware", "Recessed Switch"],
          defaultVariant: "Audio Hardware",
          interactiveFeatures: ["Flip hardware power switch & LED"],
          responsiveNotes: "Beveled control surface frame.",
          tags: ["style", "skeuomorphism", "hardware", "tactile", "knob", "bevel"],
          keywords: ["skeuomorphic button", "tactile switch", "hardware synth"],
          related: ["style-neumorphism-kit", "audio-equalizer", "style-y2k-chrome"]
        },
        {
          id: "style-y2k-chrome",
          name: "Y2K Chrome & Candy Gloss",
          category: "display",
          source: "core",
          level: "composition",
          defaultWidth: 400,
          description: "Early-2000s metallic silver Y2K player/badge card with iridescent aqua/magenta highlights and oval pill buttons.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Chrome Aqua", "Bubblegum Gloss"],
          defaultVariant: "Chrome Aqua",
          interactiveFeatures: ["Click glossy oval pill CTA"],
          responsiveNotes: "Oval pills and metallic border rings.",
          tags: ["style", "y2k", "chrome", "metallic", "retro", "2000s"],
          keywords: ["y2k aesthetic", "frutiger aero", "glossy button"],
          related: ["style-aurora-glass", "style-cyberpunk-hud", "style-retro-pixel-ui"]
        },
        {
          id: "style-cyberpunk-hud",
          name: "Cyberpunk Neon HUD",
          category: "display",
          source: "core",
          level: "composition",
          defaultWidth: 440,
          description: "High-contrast sci-fi dark HUD card with cyan/magenta neon borders, telemetry readout, and sharp chamfered badge.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Cyan / Magenta", "Acid Amber"],
          defaultVariant: "Cyan / Magenta",
          interactiveFeatures: ["Toggle HUD override mode"],
          responsiveNotes: "Dark grid HUD with crisp neon strokes.",
          tags: ["style", "cyberpunk", "neon", "hud", "scifi", "futuristic"],
          keywords: ["neon interface", "hud panel", "sci fi card"],
          related: ["style-retro-terminal-ui", "style-y2k-chrome", "vital-signs-panel"]
        },
        {
          id: "style-retro-terminal-ui",
          name: "Retro CRT Terminal",
          category: "display",
          source: "core",
          level: "composition",
          defaultWidth: 480,
          description: "Phosphor green/amber CRT monospace frame with ASCII status borders, [OK] tags, and command cursor prompt.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Phosphor Green", "Amber CRT"],
          defaultVariant: "Phosphor Green",
          interactiveFeatures: ["Run ASCII system diagnostic check"],
          responsiveNotes: "Monospace grid box inside zero-radius CRT container.",
          tags: ["style", "retro-terminal", "crt", "ascii", "monospace", "terminal"],
          keywords: ["green screen", "dos ui", "bbs interface"],
          related: ["terminal-prompt", "style-retro-pixel-ui", "style-cyberpunk-hud"]
        },
        {
          id: "style-aurora-glass",
          name: "Aurora Gradient Surface",
          category: "display",
          source: "core",
          level: "composition",
          defaultWidth: 440,
          description: "Vibrant multi-stop Aurora mesh hero/feature card blending violet, cyan, and indigo glows over crisp type.",
          referenceUrl: "https://www.framer.com/marketplace/templates",
          variants: ["Violet Aurora", "Sunset Mesh"],
          defaultVariant: "Violet Aurora",
          interactiveFeatures: ["Cycle aurora gradient preset"],
          responsiveNotes: "Layered translucent pills over gradient surface.",
          tags: ["style", "aurora", "gradient", "mesh", "luminous", "hero"],
          keywords: ["mesh gradient", "aurora card", "gradient hero"],
          related: ["gradient-button", "style-glassmorphism-card", "gradient-editor"]
        },
        {
          id: "style-bento-showcase",
          name: "Bento Layout System",
          category: "layout",
          source: "core",
          level: "composition",
          defaultWidth: 560,
          description: "Modular Apple/SaaS Bento multi-tile feature cluster mixing tall stat card, wide preview, and square metric.",
          referenceUrl: "https://www.framer.com/marketplace/templates",
          variants: ["4-Tile Bento", "Metric Showcase"],
          defaultVariant: "4-Tile Bento",
          interactiveFeatures: ["Highlight active bento cell"],
          responsiveNotes: "Auto Layout horizontal + vertical nested grid.",
          tags: ["style", "bento", "grid", "modular", "saas", "showcase"],
          keywords: ["apple bento grid", "feature mosaic", "bento cards"],
          related: ["framer-bento-portfolio", "dashboard-widget-grid", "style-minimal-kit"]
        },
        {
          id: "style-monochrome-grid",
          name: "Monochrome High-Contrast",
          category: "display",
          source: "core",
          level: "composition",
          defaultWidth: 440,
          description: "Strict zero-color black/white/gray editorial card relying purely on weight, scale, borders, and negative space.",
          referenceUrl: "https://ui.shadcn.com/",
          variants: ["Pure Black/White", "Inverted Ink"],
          defaultVariant: "Pure Black/White",
          interactiveFeatures: ["Invert monochrome light/dark card"],
          responsiveNotes: "Pure grayscale tokens filling container.",
          tags: ["style", "monochrome", "grayscale", "black-white", "minimal"],
          keywords: ["bw design", "high contrast monochrome", "achromatic ui"],
          related: ["style-minimal-kit", "style-brutalist-panel", "style-swiss-poster"]
        }
      ];
    }
  });

  // src/catalog/families/website-social-media.ts
  var WEBSITE_SOCIAL_MEDIA_FAMILY;
  var init_website_social_media = __esm({
    "src/catalog/families/website-social-media.ts"() {
      "use strict";
      WEBSITE_SOCIAL_MEDIA_FAMILY = [
        // 1. Advanced Website Components (20)
        {
          id: "announcement-strip",
          name: "Announcement top strip",
          category: "navigation",
          source: "framer",
          level: "primitive",
          defaultWidth: 680,
          description: "Full-width promotional header strip with version badge, concise headline, and CTA link.",
          referenceUrl: "https://www.framer.com/marketplace/templates",
          variants: ["New Launch", "Sale Banner"],
          defaultVariant: "New Launch",
          interactiveFeatures: ["Dismiss or open release notes"],
          responsiveNotes: "Flexes cleanly across Mobile 375 and Desktop 1280.",
          tags: ["website", "announcement", "top-bar", "strip", "banner"],
          keywords: ["promo strip", "hello bar", "site announcement"],
          related: ["announcement-banner", "split-hero", "navbar-section"]
        },
        {
          id: "split-hero",
          name: "Split hero with image",
          category: "templates",
          source: "framer",
          level: "template",
          defaultWidth: 720,
          description: "Two-column landing hero pairing bold value proposition + dual CTAs with right-side media card.",
          referenceUrl: "https://www.framer.com/marketplace/templates",
          variants: ["SaaS Split", "App Showcase"],
          defaultVariant: "SaaS Split",
          interactiveFeatures: ["Switch primary CTA states"],
          responsiveNotes: "Equal Fill columns with Auto Layout copy and media slot.",
          tags: ["website", "hero", "split", "landing", "saas"],
          keywords: ["hero section", "landing banner", "above the fold"],
          related: ["video-hero", "hero-section", "app-showcase"]
        },
        {
          id: "video-hero",
          name: "Hero with video background",
          category: "templates",
          source: "framer",
          level: "template",
          defaultWidth: 720,
          description: "Full-bleed dark media hero frame with centered overlay headline, play reel trigger, and demo CTA.",
          referenceUrl: "https://www.framer.com/marketplace/templates",
          variants: ["Dark Overlay", "Compact Reel"],
          defaultVariant: "Dark Overlay",
          interactiveFeatures: ["Toggle showreel play overlay"],
          responsiveNotes: "Centered copy stack inside 16:9 hero stage.",
          tags: ["website", "hero", "video", "showreel", "landing"],
          keywords: ["video background hero", "product film hero"],
          related: ["split-hero", "screenshot-showcase", "app-showcase"]
        },
        {
          id: "logo-marquee",
          name: "Logo ticker marquee",
          category: "display",
          source: "framer",
          level: "composition",
          defaultWidth: 680,
          description: "Continuous horizontal customer logo strip displaying monochrome wordmark tiles.",
          referenceUrl: "https://www.framer.com/marketplace/templates",
          variants: ["6 Logos", "Minimal Strip"],
          defaultVariant: "6 Logos",
          interactiveFeatures: ["Inspect partner badges"],
          responsiveNotes: "Wrapping horizontal Fill row.",
          tags: ["website", "logos", "marquee", "ticker", "social-proof"],
          keywords: ["trusted by marquee", "brand strip", "customer logos"],
          related: ["brand-ticker", "client-logo-section", "partner-showcase"]
        },
        {
          id: "brand-ticker",
          name: "Infinite brand ticker",
          category: "display",
          source: "framer",
          level: "composition",
          defaultWidth: 680,
          description: "Double-pill scrolling partner ribbon displaying integrated tools and ecosystem badges.",
          referenceUrl: "https://www.framer.com/marketplace/templates",
          variants: ["Dual Pill", "Dark Contrast"],
          defaultVariant: "Dual Pill",
          interactiveFeatures: ["Toggle pause/play marquee"],
          responsiveNotes: "Wrap pill container across widths.",
          tags: ["website", "ticker", "brands", "marquee", "integrations"],
          keywords: ["integration ticker", "scrolling logos"],
          related: ["logo-marquee", "partner-showcase", "logo-cloud"]
        },
        {
          id: "feature-slider",
          name: "Feature comparison slider",
          category: "display",
          source: "framer",
          level: "composition",
          defaultWidth: 640,
          description: "Split Before/After product workflow comparison block highlighting time and speed gains.",
          referenceUrl: "https://www.framer.com/marketplace/templates",
          variants: ["Old vs New", "Design vs Code"],
          defaultVariant: "Old vs New",
          interactiveFeatures: ["Slide workflow comparison handle"],
          responsiveNotes: "Balanced two-column Auto Layout.",
          tags: ["website", "feature", "comparison", "slider", "before-after"],
          keywords: ["feature split", "compare workflow", "before after section"],
          related: ["before-after-section", "comparison-slider", "alternating-features"]
        },
        {
          id: "alternating-features",
          name: "Alternating feature showcase",
          category: "templates",
          source: "framer",
          level: "template",
          defaultWidth: 720,
          description: "Zig-zag editorial feature section alternating copy + UI preview left/right across milestones.",
          referenceUrl: "https://www.framer.com/marketplace/templates",
          variants: ["Zig-Zag 2 Row", "With Badges"],
          defaultVariant: "Zig-Zag 2 Row",
          interactiveFeatures: ["Highlight feature rows"],
          responsiveNotes: "Paired equal-width Auto Layout rows.",
          tags: ["website", "features", "alternating", "zigzag", "landing"],
          keywords: ["feature rows", "product highlights"],
          related: ["sticky-feature-section", "feature-bento", "split-hero"]
        },
        {
          id: "sticky-feature-section",
          name: "Sticky feature section",
          category: "templates",
          source: "framer",
          level: "template",
          defaultWidth: 720,
          description: "Two-column sticky walkthrough pairing numbered chapters on the left with a live stage card on the right.",
          referenceUrl: "https://www.framer.com/marketplace/templates",
          variants: ["3 Chapters", "Dark Stage"],
          defaultVariant: "3 Chapters",
          interactiveFeatures: ["Switch chapter step 1\u20133"],
          responsiveNotes: "Left step rail + right Fill stage frame.",
          tags: ["website", "sticky", "features", "scroll", "landing"],
          keywords: ["sticky scroll section", "step feature"],
          related: ["alternating-features", "feature-bento", "app-showcase"]
        },
        {
          id: "feature-bento",
          name: "Bento feature showcase",
          category: "layout",
          source: "framer",
          level: "template",
          defaultWidth: 720,
          description: "Modular 3-tile + wide-row marketing bento grid highlighting speed, AI, and security metrics.",
          referenceUrl: "https://www.framer.com/marketplace/templates",
          variants: ["4-Cell Bento", "SaaS Features"],
          defaultVariant: "4-Cell Bento",
          interactiveFeatures: ["Select bento feature tiles"],
          responsiveNotes: "Auto Layout Flex-grow bento grid.",
          tags: ["website", "bento", "features", "grid", "saas"],
          keywords: ["feature grid", "bento showcase"],
          related: ["style-bento-showcase", "framer-bento-portfolio", "counter-section"]
        },
        {
          id: "screenshot-showcase",
          name: "Screenshot showcase",
          category: "display",
          source: "framer",
          level: "template",
          defaultWidth: 720,
          description: "Framed high-contrast product UI window showcase with caption pills and Live Demo button.",
          referenceUrl: "https://www.framer.com/marketplace/templates",
          variants: ["Browser Framed", "Floating Shadow"],
          defaultVariant: "Browser Framed",
          interactiveFeatures: ["Switch view tab inside UI frame"],
          responsiveNotes: "Centered showcase viewport.",
          tags: ["website", "screenshot", "ui", "showcase", "product"],
          keywords: ["product shot", "app preview section"],
          related: ["app-showcase", "browser-gallery", "device-showcase"]
        },
        {
          id: "app-showcase",
          name: "App interface showcase",
          category: "templates",
          source: "framer",
          level: "template",
          defaultWidth: 720,
          description: "Tabbed interactive product tour displaying Workspace, Analytics, and Automations frames.",
          referenceUrl: "https://www.framer.com/marketplace/templates",
          variants: ["Tabbed Tour", "Dark Frame"],
          defaultVariant: "Tabbed Tour",
          interactiveFeatures: ["Switch app feature preview tab"],
          responsiveNotes: "Tab bar + full-width preview stage.",
          tags: ["website", "app", "showcase", "product-tour", "tabs"],
          keywords: ["interactive showcase", "ui walkthrough"],
          related: ["screenshot-showcase", "device-showcase", "split-hero"]
        },
        {
          id: "browser-gallery",
          name: "Browser mockup gallery",
          category: "display",
          source: "framer",
          level: "template",
          defaultWidth: 720,
          description: "Multi-screen web template showcase displaying two side-by-side browser chrome frames.",
          referenceUrl: "https://www.framer.com/marketplace/templates",
          variants: ["Side-by-Side", "Stacked Trio"],
          defaultVariant: "Side-by-Side",
          interactiveFeatures: ["Select active site mockup"],
          responsiveNotes: "Paired browser containers fill width.",
          tags: ["website", "browser", "gallery", "mockups", "templates"],
          keywords: ["template showcase", "multi site gallery"],
          related: ["browser-mockup", "device-showcase", "screenshot-showcase"]
        },
        {
          id: "device-showcase",
          name: "Device mockup showcase",
          category: "display",
          source: "framer",
          level: "template",
          defaultWidth: 720,
          description: "Desktop + overlapping mobile phone showcase stage demonstrating responsive cross-device UI.",
          referenceUrl: "https://www.framer.com/marketplace/templates",
          variants: ["Web + Mobile", "iOS Trio"],
          defaultVariant: "Web + Mobile",
          interactiveFeatures: ["Toggle Desktop / Mobile focus"],
          responsiveNotes: "Responsive multi-frame container.",
          tags: ["website", "device", "mockup", "responsive", "showcase"],
          keywords: ["iphone macbook mockup", "responsive showcase"],
          related: ["device-frame", "breakpoint-preview", "browser-gallery"]
        },
        {
          id: "before-after-section",
          name: "Before/after section",
          category: "display",
          source: "framer",
          level: "composition",
          defaultWidth: 680,
          description: 'Editorial "Without Component shelf vs With Component shelf" two-column problem/solution block.',
          referenceUrl: "https://www.framer.com/marketplace/templates",
          variants: ["Problem / Solution", "Visual Metric"],
          defaultVariant: "Problem / Solution",
          interactiveFeatures: ["Toggle comparison emphasis"],
          responsiveNotes: "Two balanced comparison cards.",
          tags: ["website", "before-after", "comparison", "landing"],
          keywords: ["old way new way", "problem solution"],
          related: ["feature-slider", "comparison-slider", "component-comparison"]
        },
        {
          id: "client-logo-section",
          name: "Client logo showcase",
          category: "display",
          source: "framer",
          level: "composition",
          defaultWidth: 680,
          description: "Grid of enterprise client tiles with short adoption caption and Read Case Study link.",
          referenceUrl: "https://www.framer.com/marketplace/templates",
          variants: ["Grid 4-Col", "With Quotes"],
          defaultVariant: "Grid 4-Col",
          interactiveFeatures: ["Open client highlight"],
          responsiveNotes: "Uniform client logo cells.",
          tags: ["website", "clients", "logos", "enterprise", "trust"],
          keywords: ["customer wall", "trusted companies"],
          related: ["logo-marquee", "partner-showcase", "testimonial"]
        },
        {
          id: "counter-section",
          name: "Statistics counter section",
          category: "data",
          source: "framer",
          level: "composition",
          defaultWidth: 680,
          description: "High-impact 3/4-column KPI proof band (50M+ Requests, 99.99% Uptime, 4.9\u2605 Rating).",
          referenceUrl: "https://www.framer.com/marketplace/templates",
          variants: ["3-Col Metrics", "4-Col Compact"],
          defaultVariant: "3-Col Metrics",
          interactiveFeatures: ["Inspect metric breakdown"],
          responsiveNotes: "Equal Fill columns.",
          tags: ["website", "stats", "counter", "metrics", "proof"],
          keywords: ["big numbers", "kpi band", "proof counters"],
          related: ["stat-card", "sparkline-kpi-row", "feature-bento"]
        },
        {
          id: "company-timeline",
          name: "Timeline history section",
          category: "display",
          source: "framer",
          level: "composition",
          defaultWidth: 640,
          description: "About-page milestone timeline tracing Founding, Seed Round, v2 Launch, and Global Scale.",
          referenceUrl: "https://www.framer.com/marketplace/templates",
          variants: ["Milestones", "Vertical Rail"],
          defaultVariant: "Milestones",
          interactiveFeatures: ["Click milestone years"],
          responsiveNotes: "Sequential timeline blocks filling width.",
          tags: ["website", "timeline", "history", "company", "about"],
          keywords: ["company story", "milestones section"],
          related: ["timeline", "changelog-timeline", "roadmap-diagram"]
        },
        {
          id: "team-carousel",
          name: "Team member carousel",
          category: "display",
          source: "framer",
          level: "composition",
          defaultWidth: 680,
          description: "Leadership & engineering team cards showing circular avatar placeholders, roles, and social handles.",
          referenceUrl: "https://www.framer.com/marketplace/templates",
          variants: ["3 Cards", "Minimal Grid"],
          defaultVariant: "3 Cards",
          interactiveFeatures: ["Cycle team member highlights"],
          responsiveNotes: "Evenly spaced 3-column Auto Layout row.",
          tags: ["website", "team", "people", "carousel", "about"],
          keywords: ["meet the team", "founders cards"],
          related: ["profile-card", "user-directory", "testimonial"]
        },
        {
          id: "partner-showcase",
          name: "Partner showcase",
          category: "display",
          source: "framer",
          level: "composition",
          defaultWidth: 680,
          description: "Integration & channel partner grid displaying Certified Partner pills, categories, and Connect links.",
          referenceUrl: "https://www.framer.com/marketplace/templates",
          variants: ["Partner Grid", "Featured Tiers"],
          defaultVariant: "Partner Grid",
          interactiveFeatures: ["Filter technology vs agency partners"],
          responsiveNotes: "Multi-card Auto Layout row.",
          tags: ["website", "partners", "ecosystem", "integrations"],
          keywords: ["partner directory", "integrations grid"],
          related: ["client-logo-section", "brand-ticker", "logo-marquee"]
        },
        {
          id: "faq-accordion-section",
          name: "FAQ accordion section",
          category: "layout",
          source: "shadcn",
          level: "template",
          defaultWidth: 640,
          description: "Complete website FAQ section combining left intro column + expandable Q&A accordion items.",
          referenceUrl: "https://ui.shadcn.com/docs/components/accordion",
          variants: ["Split FAQ", "Centered List"],
          defaultVariant: "Split FAQ",
          supportsStateToggle: true,
          interactiveFeatures: ["Expand/collapse FAQ questions"],
          responsiveNotes: "Responsive accordion items fill container.",
          tags: ["website", "faq", "accordion", "questions", "landing"],
          keywords: ["frequently asked", "help accordion"],
          related: ["accordion", "pricing", "support-ticket"]
        },
        // 2. Social Media Components (20)
        {
          id: "social-post",
          name: "Social post card",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 440,
          description: "Feed post card with author handle, verified check, post body, media block, and like/reply counts.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["With Media", "Text Thread"],
          defaultVariant: "With Media",
          interactiveFeatures: ["Like, repost, and bookmark post"],
          responsiveNotes: "Card body and engagement footer Fill container.",
          tags: ["social", "post", "feed", "tweet", "community"],
          keywords: ["twitter post", "x card", "instagram card"],
          related: ["post-engagement", "repost-card", "social-comment-input"]
        },
        {
          id: "social-image-grid",
          name: "Image post grid",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 440,
          description: "3-column Instagram/portfolio profile photo grid with multi-carousel & video overlay badges.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["3x2 Feed Grid", "Featured Span"],
          defaultVariant: "3x2 Feed Grid",
          interactiveFeatures: ["Select post tile"],
          responsiveNotes: "Symmetric 3-column Auto Layout rows.",
          tags: ["social", "instagram", "grid", "photos", "profile"],
          keywords: ["photo grid", "profile gallery", "ig feed"],
          related: ["reel-card", "saved-collections", "social-profile-stats"]
        },
        {
          id: "reel-card",
          name: "Video reel card",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 340,
          description: "Vertical short-form video reel container with audio track ticker, side action stack, and creator pill.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Vertical 9:16", "Compact Thumbnail"],
          defaultVariant: "Vertical 9:16",
          interactiveFeatures: ["Mute/unmute & like reel"],
          responsiveNotes: "Vertical aspect card sizing.",
          tags: ["social", "reel", "video", "shorts", "tiktok"],
          keywords: ["instagram reel", "short video card", "tiktok ui"],
          related: ["social-image-grid", "story-viewer", "live-stream-badge"]
        },
        {
          id: "story-list",
          name: "Story circle list",
          category: "navigation",
          source: "figcomponents",
          level: "primitive",
          defaultWidth: 440,
          description: "Horizontal scrollable story avatar strip featuring gradient unseen rings, Your Story +, and handles.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Unseen Rings", "Close Friends"],
          defaultVariant: "Unseen Rings",
          interactiveFeatures: ["Tap story avatar to mark viewed"],
          responsiveNotes: "Horizontal wrap/scroll avatar strip.",
          tags: ["social", "stories", "avatars", "instagram", "ring"],
          keywords: ["story avatars", "ig story bar"],
          related: ["story-viewer", "story-progress", "avatar"]
        },
        {
          id: "story-viewer",
          name: "Story viewer",
          category: "overlays",
          source: "figcomponents",
          level: "template",
          defaultWidth: 375,
          description: "Full mobile story viewer stage with top segment bars, creator header, media slot, and reply bar.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Active Frame", "With Poll"],
          defaultVariant: "Active Frame",
          interactiveFeatures: ["Step next/prev story segment"],
          responsiveNotes: "9:16 mobile stage filling viewer.",
          tags: ["social", "story", "viewer", "mobile", "fullscreen"],
          keywords: ["instagram story", "story player"],
          related: ["story-progress", "story-list", "story-editor-toolbar"]
        },
        {
          id: "story-progress",
          name: "Story progress bars",
          category: "feedback",
          source: "figcomponents",
          level: "primitive",
          defaultWidth: 360,
          description: "Segmented horizontal story progress indicator showing completed, active, and queued segments.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["4 Segments", "6 Segments"],
          defaultVariant: "4 Segments",
          interactiveFeatures: ["Advance active story segment"],
          responsiveNotes: "Equal Fill bar segments.",
          tags: ["social", "story", "progress", "segments", "bars"],
          keywords: ["story timer bar", "segmented progress"],
          related: ["story-viewer", "story-list", "step-progress-tracker"]
        },
        {
          id: "story-editor-toolbar",
          name: "Story creation toolbar",
          category: "actions",
          source: "figcomponents",
          level: "primitive",
          description: "Vertical or top creator tool pill housing Aa Text, Sticker, Draw, Music, and Sparkle Effect triggers.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Top Bar", "Floating Stack"],
          defaultVariant: "Top Bar",
          interactiveFeatures: ["Select active story editing tool"],
          responsiveNotes: "Pill bar hugging tool chips.",
          tags: ["social", "story", "editor", "toolbar", "creator"],
          keywords: ["creator tools", "reel editor bar"],
          related: ["story-viewer", "selection-toolbar", "editor-toolbar"]
        },
        {
          id: "social-profile-stats",
          name: "Social profile statistics",
          category: "data",
          source: "figcomponents",
          level: "primitive",
          defaultWidth: 400,
          description: "Inline Posts / Followers / Following counter strip with bold counts and muted labels.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["3 Metrics", "Creator Pro"],
          defaultVariant: "3 Metrics",
          interactiveFeatures: ["Click Followers / Following lists"],
          responsiveNotes: "Equal Fill columns.",
          tags: ["social", "profile", "stats", "followers", "counts"],
          keywords: ["follower count", "profile metrics"],
          related: ["public-profile-header", "follow-button", "social-analytics-card"]
        },
        {
          id: "follow-button",
          name: "Follow / following button",
          category: "actions",
          source: "figcomponents",
          level: "primitive",
          isAtom: true,
          description: "Stateful Follow pill button toggling cleanly between Follow (+), Following, and Follow Back.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Follow", "Following", "Follow Back"],
          defaultVariant: "Follow",
          interactiveFeatures: ["Toggle Follow / Following state"],
          responsiveNotes: "Hugs label with smooth border transition.",
          tags: ["social", "follow", "button", "subscribe"],
          keywords: ["follow user", "following pill"],
          related: ["suggested-users", "creator-subscription", "button"]
        },
        {
          id: "suggested-users",
          name: "Suggested users list",
          category: "navigation",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 380,
          description: '"Who to follow" recommendation card listing mutual connection hints, avatars, and Follow buttons.',
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Who to Follow", "Mutual Friends"],
          defaultVariant: "Who to Follow",
          interactiveFeatures: ["Toggle Follow on suggested accounts"],
          responsiveNotes: "Avatar + copy fills space beside Follow pill.",
          tags: ["social", "suggested", "users", "follow", "recommendations"],
          keywords: ["who to follow", "people you may know"],
          related: ["follow-button", "user-directory", "online-users"]
        },
        {
          id: "hashtag-card",
          name: "Hashtag card",
          category: "display",
          source: "figcomponents",
          level: "primitive",
          defaultWidth: 360,
          description: "Topic discovery pill card displaying #DesignSystems, post volume, +Growth chip, and Follow button.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Topic Metric", "Inline Tag"],
          defaultVariant: "Topic Metric",
          interactiveFeatures: ["Follow hashtag topic"],
          responsiveNotes: "Card rows fill width cleanly.",
          tags: ["social", "hashtag", "tag", "topic", "discover"],
          keywords: ["tag card", "explore hashtag"],
          related: ["trending-topics", "follow-button", "badge"]
        },
        {
          id: "trending-topics",
          name: "Trending topics list",
          category: "data",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 380,
          description: "Ranked X/LinkedIn-style Trending Now card showing topic rank, category label, and post volume.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Top 4 Trends", "With sparkline"],
          defaultVariant: "Top 4 Trends",
          interactiveFeatures: ["Filter For You / Tech / Design trends"],
          responsiveNotes: "Ranked Auto Layout rows.",
          tags: ["social", "trending", "topics", "news", "feed"],
          keywords: ["whats happening", "trending list"],
          related: ["hashtag-card", "social-post", "suggested-users"]
        },
        {
          id: "social-comment-input",
          name: "Comment input with media",
          category: "forms",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 440,
          description: "Inline social reply composer with user avatar, input box, GIF/Image/Emoji triggers, and Reply button.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Composer Bar", "With Image Pill"],
          defaultVariant: "Composer Bar",
          interactiveFeatures: ["Type reply and append comment"],
          responsiveNotes: "Input grows between avatar and Reply CTA.",
          tags: ["social", "comment", "input", "reply", "media"],
          keywords: ["post reply", "comment composer"],
          related: ["social-post", "message-reply", "chat-attachment"]
        },
        {
          id: "post-engagement",
          name: "Social post engagement bar",
          category: "actions",
          source: "figcomponents",
          level: "primitive",
          defaultWidth: 400,
          description: "Interactive bottom bar tracking Replies (42), Reposts (128), Likes (1.4k), and Bookmarks.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Standard 4-Action", "Liked State"],
          defaultVariant: "Standard 4-Action",
          interactiveFeatures: ["Toggle Like, Repost, and Bookmark counts"],
          responsiveNotes: "Space-Between Fill action cluster.",
          tags: ["social", "engagement", "likes", "repost", "actions"],
          keywords: ["like bar", "tweet actions", "share count"],
          related: ["social-post", "repost-card", "message-reactions"]
        },
        {
          id: "repost-card",
          name: "Repost card",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 440,
          description: "Quote-repost card nesting a bordered inner original post under commentary and repost attribution.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Quote Repost", "Echoed"],
          defaultVariant: "Quote Repost",
          interactiveFeatures: ["Expand quoted original thread"],
          responsiveNotes: "Nested bordered frame uses Fill width.",
          tags: ["social", "repost", "quote", "retweet", "thread"],
          keywords: ["quote tweet", "shared post"],
          related: ["social-post", "post-engagement", "message-reply"]
        },
        {
          id: "saved-collections",
          name: "Social bookmark collection",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 400,
          description: "Pinterest/Instagram Saved moodboard folder card featuring 2x2 collage tiles, count badge, and lock icon.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Moodboard Grid", "Private Board"],
          defaultVariant: "Moodboard Grid",
          interactiveFeatures: ["Open or create bookmark folder"],
          responsiveNotes: "Collage tiles fill card width evenly.",
          tags: ["social", "bookmarks", "saved", "collections", "pinterest"],
          keywords: ["saved posts", "moodboard folder"],
          related: ["social-image-grid", "wishlist-card", "gallery-section"]
        },
        {
          id: "creator-subscription",
          name: "Creator subscription card",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 380,
          description: "Patreon/Substack membership tier card detailing subscriber perks, monthly rate, and Join Tier CTA.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["VIP Tier", "Annual Save"],
          defaultVariant: "VIP Tier",
          interactiveFeatures: ["Toggle Monthly vs Annual creator pledge"],
          responsiveNotes: "Perks checklist + Fill Subscribe button.",
          tags: ["social", "creator", "subscription", "membership", "patreon"],
          keywords: ["join membership", "fan tier card"],
          related: ["follow-button", "pricing", "subscription-product"]
        },
        {
          id: "live-stream-badge",
          name: "Live streaming badge",
          category: "feedback",
          source: "figcomponents",
          level: "primitive",
          isAtom: true,
          description: "High-contrast red LIVE indicator pill paired with current viewer count badge.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["LIVE + Viewers", "Dot Only"],
          defaultVariant: "LIVE + Viewers",
          interactiveFeatures: ["Toggle Live / Offline state"],
          responsiveNotes: "Hugs indicator and viewer count.",
          tags: ["social", "live", "streaming", "badge", "video"],
          keywords: ["on air badge", "twitch live"],
          related: ["livestream-viewers", "reel-card", "badge"]
        },
        {
          id: "livestream-viewers",
          name: "Live stream viewer bar",
          category: "overlays",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 420,
          description: "Overlay header pairing host avatar, LIVE pill, viewer count chip, and top gift supporter badges.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Top Bar", "With Chat Feed"],
          defaultVariant: "Top Bar",
          interactiveFeatures: ["Simulate viewer join & heart burst"],
          responsiveNotes: "Host cluster left, viewer chips right.",
          tags: ["social", "livestream", "viewers", "chat", "broadcast"],
          keywords: ["twitch bar", "ig live bar"],
          related: ["live-stream-badge", "reel-card", "online-users"]
        },
        {
          id: "social-analytics-card",
          name: "Social sharing statistics",
          category: "data",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 460,
          description: "Creator post performance summary reporting Impressions, Engagement %, Link Clicks, and Shares.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Post Insights", "Weekly Reach"],
          defaultVariant: "Post Insights",
          interactiveFeatures: ["Switch 7D vs 30D reach window"],
          responsiveNotes: "4-metric wrap/row layout.",
          tags: ["social", "analytics", "insights", "impressions", "creator"],
          keywords: ["post reach", "engagement metrics"],
          related: ["social-profile-stats", "stat-card", "bar-chart-vertical"]
        },
        // 3. Music & Entertainment Components (18 new + audio-waveform & audio-equalizer already exist)
        {
          id: "album-cover-card",
          name: "Album cover card",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 320,
          description: "Spotify-style square album tile with artwork container, Explicit pill, artist subtitle, and hover Play button.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Album Card", "EP Release"],
          defaultVariant: "Album Card",
          interactiveFeatures: ["Play/pause album preview"],
          responsiveNotes: "1:1 cover placeholder + compact copy.",
          tags: ["music", "album", "cover", "spotify", "audio"],
          keywords: ["release card", "song cover"],
          related: ["playlist-grid", "album-tracklist", "now-playing-screen"]
        },
        {
          id: "playlist-grid",
          name: "Playlist cover grid",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 480,
          description: "2x2 curated playlist showcase displaying mix covers, track counts, and genre chips.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["4-Mix Grid", "Compact Tiles"],
          defaultVariant: "4-Mix Grid",
          interactiveFeatures: ["Select playlist mix"],
          responsiveNotes: "Even 2-column Auto Layout rows.",
          tags: ["music", "playlist", "grid", "spotify", "mixes"],
          keywords: ["curated playlists", "mix covers"],
          related: ["album-cover-card", "playlist-header", "recently-played"]
        },
        {
          id: "music-track-row",
          name: "Music track row",
          category: "display",
          source: "figcomponents",
          level: "primitive",
          defaultWidth: 440,
          description: "Queue/album track item with track index #, mini art, title + artist, Heart toggle, and 3:42 length.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Default Row", "Playing Active"],
          defaultVariant: "Default Row",
          interactiveFeatures: ["Toggle Play active row & Like heart"],
          responsiveNotes: "Track metadata expands between index and duration.",
          tags: ["music", "track", "song", "row", "playlist"],
          keywords: ["song item", "audio track row"],
          related: ["album-tracklist", "music-queue", "mini-music-player"]
        },
        {
          id: "playlist-header",
          name: "Playlist detail header",
          category: "templates",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 640,
          description: "Collection banner pairing large cover art, Playlist badge, collaborator avatars, duration, and Play CTA.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Album Header", "Collaborative Playlist"],
          defaultVariant: "Album Header",
          interactiveFeatures: ["Play / Shuffle / Download playlist"],
          responsiveNotes: "Cover art left + Fill title & controls right.",
          tags: ["music", "playlist", "header", "banner", "spotify"],
          keywords: ["album header", "collection banner"],
          related: ["album-tracklist", "artist-header", "playlist-grid"]
        },
        {
          id: "now-playing-screen",
          name: "Now playing screen",
          category: "templates",
          source: "figcomponents",
          level: "template",
          defaultWidth: 375,
          description: "Mobile full-screen music player with album artwork, scrub bar, transport controls, and Lyrics/Queue buttons.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Mobile Stage", "Lyrics Dock"],
          defaultVariant: "Mobile Stage",
          interactiveFeatures: ["Play/pause, scrub position, shuffle & repeat"],
          responsiveNotes: "Centered mobile vertical stack.",
          tags: ["music", "player", "now-playing", "mobile", "audio"],
          keywords: ["full screen player", "spotify player"],
          related: ["mini-music-player", "lyrics-viewer", "music-queue"]
        },
        {
          id: "mini-music-player",
          name: "Mini music player",
          category: "navigation",
          source: "figcomponents",
          level: "primitive",
          defaultWidth: 420,
          description: "Sticky bottom docked playback bar showing mini cover, track title, thin progress line, and Play/Next.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Bottom Bar", "Floating Pill"],
          defaultVariant: "Bottom Bar",
          interactiveFeatures: ["Play/pause & skip track"],
          responsiveNotes: "Dock fills mobile or sidebar width cleanly.",
          tags: ["music", "mini-player", "bar", "audio", "dock"],
          keywords: ["sticky player", "audio bar"],
          related: ["now-playing-screen", "voice-message", "music-queue"]
        },
        {
          id: "lyrics-viewer",
          name: "Lyrics synchronized view",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 400,
          description: "Time-synced karaoke lyrics card highlighting the active lyric line over upcoming dimmed lines.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Synced Scroll", "Gradient Accent"],
          defaultVariant: "Synced Scroll",
          interactiveFeatures: ["Jump to clicked lyric timestamp"],
          responsiveNotes: "High-contrast stacked lyric lines.",
          tags: ["music", "lyrics", "karaoke", "synced", "audio"],
          keywords: ["synced lyrics", "song words"],
          related: ["now-playing-screen", "audio-waveform", "podcast-episode"]
        },
        {
          id: "music-queue",
          name: "Queue drawer",
          category: "overlays",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 380,
          description: "Up Next playback drawer listing Now Playing track separated from draggable upcoming queue tracks.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Up Next Drawer", "Clearable Queue"],
          defaultVariant: "Up Next Drawer",
          interactiveFeatures: ["Clear queue or jump to queued track"],
          responsiveNotes: "Scrollable track queue rows.",
          tags: ["music", "queue", "up-next", "playlist", "drawer"],
          keywords: ["playback queue", "next songs"],
          related: ["music-track-row", "now-playing-screen", "sortable-list"]
        },
        {
          id: "artist-header",
          name: "Artist profile header",
          category: "templates",
          source: "figcomponents",
          level: "template",
          defaultWidth: 640,
          description: "Verified Artist hero banner showing monthly listeners, Play Top Tracks CTA, and Follow pill.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Verified Artist", "Touring Badge"],
          defaultVariant: "Verified Artist",
          interactiveFeatures: ["Follow artist & start radio"],
          responsiveNotes: "Hero banner scales responsively.",
          tags: ["music", "artist", "profile", "header", "verified"],
          keywords: ["musician banner", "monthly listeners"],
          related: ["artist-discography", "playlist-header", "public-profile-header"]
        },
        {
          id: "artist-discography",
          name: "Artist discography",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 560,
          description: "Filterable artist catalog grouping Albums, Singles & EPs with release years and play triggers.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Albums + Singles", "Compact List"],
          defaultVariant: "Albums + Singles",
          interactiveFeatures: ["Filter Albums vs Singles"],
          responsiveNotes: "Filter pills + equal release cards.",
          tags: ["music", "discography", "albums", "artist", "catalog"],
          keywords: ["artist releases", "albums list"],
          related: ["artist-header", "album-cover-card", "album-tracklist"]
        },
        {
          id: "album-tracklist",
          name: "Album tracklist",
          category: "data",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 520,
          description: "Numbered album song list with play counts, favorite stars, explicit badges, and track durations.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["With Plays", "Clean Minimal"],
          defaultVariant: "With Plays",
          interactiveFeatures: ["Select active track row"],
          responsiveNotes: "Track rows fill container width.",
          tags: ["music", "tracklist", "album", "songs", "table"],
          keywords: ["song list", "lp tracks"],
          related: ["music-track-row", "playlist-header", "album-cover-card"]
        },
        {
          id: "podcast-episode",
          name: "Podcast episode card",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 460,
          description: "Podcast episode entry with artwork thumbnail, release date, duration pill, Play/Download, and show notes.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["With Summary", "In Progress (18m left)"],
          defaultVariant: "With Summary",
          interactiveFeatures: ["Play episode or toggle save queue"],
          responsiveNotes: "Artwork left + Fill episode copy right.",
          tags: ["music", "podcast", "episode", "audio", "show"],
          keywords: ["podcast card", "episode item"],
          related: ["podcast-header", "playback-speed-selector", "audio-waveform"]
        },
        {
          id: "podcast-header",
          name: "Podcast show header",
          category: "templates",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 600,
          description: "Show overview hero featuring podcast cover, host attribution, category tags, star rating, and Follow button.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Show Hero", "Compact Card"],
          defaultVariant: "Show Hero",
          interactiveFeatures: ["Subscribe / rate show"],
          responsiveNotes: "Cover + description fill width cleanly.",
          tags: ["music", "podcast", "show", "header", "audio"],
          keywords: ["podcast profile", "show overview"],
          related: ["podcast-episode", "playlist-header", "follow-button"]
        },
        {
          id: "music-mood-selector",
          name: "Music mood selector",
          category: "navigation",
          source: "figcomponents",
          level: "primitive",
          description: "Color-coded listening vibe pill strip (Focus, Workout, Late Night, Ambient, Synthwave).",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Pill Chips", "Mood Grid"],
          defaultVariant: "Pill Chips",
          interactiveFeatures: ["Pick active genre/mood filter"],
          responsiveNotes: "Wrapping horizontal pill strip.",
          tags: ["music", "mood", "genre", "filter", "chips"],
          keywords: ["genre chips", "radio station filter"],
          related: ["playlist-grid", "recently-played", "toggle-group"]
        },
        {
          id: "audio-quality-selector",
          name: "Audio quality selector",
          category: "forms",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 380,
          description: "Hi-Fi streaming quality picker comparing Standard, High (320kbps), and Lossless FLAC 24-bit.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Lossless Hi-Fi", "Cellular Saver"],
          defaultVariant: "Lossless Hi-Fi",
          interactiveFeatures: ["Switch audio bitrate tier"],
          responsiveNotes: "Selectable radio cards.",
          tags: ["music", "audio", "quality", "lossless", "settings"],
          keywords: ["bitrate settings", "hifi flac"],
          related: ["audio-equalizer", "playback-speed-selector", "settings"]
        },
        {
          id: "playback-speed-selector",
          name: "Playback speed selector",
          category: "actions",
          source: "figcomponents",
          level: "primitive",
          description: "Segmented podcast/video speed control cycling cleanly from 0.75x through 1x, 1.25x, 1.5x, and 2x.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Segmented Pills", "Trim Silence On"],
          defaultVariant: "Segmented Pills",
          interactiveFeatures: ["Select playback speed multiplier"],
          responsiveNotes: "Inline segmented button bar.",
          tags: ["music", "podcast", "speed", "playback", "controls"],
          keywords: ["1.5x speed", "audio rate control"],
          related: ["podcast-episode", "sleep-timer", "video-lesson-player"]
        },
        {
          id: "sleep-timer",
          name: "Music sleep timer",
          category: "overlays",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 360,
          description: "Auto-fade sleep timer selector offering 15 min, 30 min, 1 hr, and End of Track options.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Preset Sheet", "Active Countdown"],
          defaultVariant: "Preset Sheet",
          interactiveFeatures: ["Select stop-audio timeout duration"],
          responsiveNotes: "Compact bottom sheet / card list.",
          tags: ["music", "sleep-timer", "timer", "audio", "bedtime"],
          keywords: ["auto stop audio", "podcast sleep"],
          related: ["playback-speed-selector", "mini-music-player", "snap-bottom-sheet"]
        },
        {
          id: "recently-played",
          name: "Recently played carousel",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 520,
          description: "Horizontal jump-back-in history strip displaying recent albums, podcasts, and Mixes with play icons.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Tile Strip", "Compact Shelf"],
          defaultVariant: "Tile Strip",
          interactiveFeatures: ["Resume recent track or show"],
          responsiveNotes: "Horizontal tile row filling container.",
          tags: ["music", "recent", "history", "carousel", "spotify"],
          keywords: ["jump back in", "listening history"],
          related: ["playlist-grid", "album-cover-card", "recently-viewed"]
        }
      ];
    }
  });

  // src/catalog/families/devtools-business.ts
  var DEVTOOLS_BUSINESS_FAMILY;
  var init_devtools_business = __esm({
    "src/catalog/families/devtools-business.ts"() {
      "use strict";
      DEVTOOLS_BUSINESS_FAMILY = [
        // 4. Developer Tools & GitHub-Style Components (25)
        {
          id: "repository-header",
          name: "Repository header",
          category: "navigation",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 680,
          description: "GitHub-style repo chrome with org/repo breadcrumb, Public badge, Star/Fork/Watch counters, and Code tabs.",
          referenceUrl: "https://github.com/",
          variants: ["Full Repo Bar", "Public Open Source"],
          defaultVariant: "Full Repo Bar",
          interactiveFeatures: ["Star repo & switch Code / Issues / PRs tabs"],
          responsiveNotes: "Actions float right beside breadcrumb title.",
          tags: ["devtools", "github", "repository", "header", "git"],
          keywords: ["github header", "repo topbar", "star button"],
          related: ["repository-stats", "git-branch-selector", "repository-file-tree"]
        },
        {
          id: "repository-stats",
          name: "Repository statistics",
          category: "data",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 400,
          description: "GitHub sidebar Insights block showing language breakdown bar (TypeScript 88%, CSS 12%), Stars, and MIT License.",
          referenceUrl: "https://github.com/",
          variants: ["Languages + Counts", "Compact About"],
          defaultVariant: "Languages + Counts",
          interactiveFeatures: ["Inspect language share bar"],
          responsiveNotes: "Segmented progress bar + stats stack.",
          tags: ["devtools", "github", "stats", "languages", "metrics"],
          keywords: ["repo insights", "language breakdown bar"],
          related: ["repository-header", "github-stars", "contributor-grid"]
        },
        {
          id: "git-branch-selector",
          name: "Branch selector",
          category: "navigation",
          source: "figcomponents",
          level: "primitive",
          defaultWidth: 360,
          description: "Searchable Git ref switcher toggling Branches vs Tags with Default badge on main and copy SHA action.",
          referenceUrl: "https://github.com/",
          variants: ["Branch Dropdown", "Trigger Pill"],
          defaultVariant: "Branch Dropdown",
          interactiveFeatures: ["Switch main / feat/v2 / release branch"],
          responsiveNotes: "Popover selector card.",
          tags: ["devtools", "git", "branch", "selector", "github"],
          keywords: ["switch branch", "git tags popover"],
          related: ["repository-header", "commit-history-item", "environment-selector"]
        },
        {
          id: "commit-history-item",
          name: "Commit history item",
          category: "display",
          source: "figcomponents",
          level: "primitive",
          defaultWidth: 520,
          description: "Single Git commit row displaying message, Verified GPG badge, short SHA pill a4f9c21, author, and copy icon.",
          referenceUrl: "https://github.com/",
          variants: ["Verified Commit", "Compact SHA"],
          defaultVariant: "Verified Commit",
          interactiveFeatures: ["Copy commit SHA hash"],
          responsiveNotes: "Message fills space left of SHA badge.",
          tags: ["devtools", "git", "commit", "sha", "history"],
          keywords: ["git log row", "commit item"],
          related: ["git-commit-graph", "pull-request-card", "repository-header"]
        },
        {
          id: "git-commit-graph",
          name: "Commit graph",
          category: "data",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 560,
          description: "Visual multi-branch Git DAG showing main and feature branch lanes, merge commits, and PR tags.",
          referenceUrl: "https://github.com/",
          variants: ["2-Branch Merge", "Release Flow"],
          defaultVariant: "2-Branch Merge",
          interactiveFeatures: ["Inspect branch lane nodes"],
          responsiveNotes: "Graph nodes + commit details aligned evenly.",
          tags: ["devtools", "git", "graph", "branches", "merge"],
          keywords: ["branch diagram", "git visualization"],
          related: ["commit-history-item", "git-branch-selector", "pull-request-card"]
        },
        {
          id: "pull-request-card",
          name: "Pull request card",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 520,
          description: "GitHub PR summary card showing Open/Merged pill, #142 title, CI checks passed \u2713, +184/\u221232 diff, and reviewers.",
          referenceUrl: "https://github.com/",
          variants: ["Open PR", "Merged"],
          defaultVariant: "Open PR",
          interactiveFeatures: ["Approve / view checks status"],
          responsiveNotes: "Diff counts and checks status fill row cleanly.",
          tags: ["devtools", "github", "pr", "pull-request", "merge"],
          keywords: ["pr item", "merge request card"],
          related: ["pull-request-review", "code-review-comment", "build-pipeline"]
        },
        {
          id: "pull-request-review",
          name: "Pull request review",
          category: "forms",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 480,
          description: "Submit Review popover offering review comment box and Comment / Approve / Request Changes radio decisions.",
          referenceUrl: "https://github.com/",
          variants: ["Approve Ready", "Changes Requested"],
          defaultVariant: "Approve Ready",
          interactiveFeatures: ["Select approval state & submit review"],
          responsiveNotes: "Textarea + radio group + Submit button.",
          tags: ["devtools", "github", "review", "pr", "approval"],
          keywords: ["approve pr", "code review box"],
          related: ["pull-request-card", "code-review-comment", "approval-workflow"]
        },
        {
          id: "code-review-comment",
          name: "Code review comment",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 520,
          description: "Inline diff thread attaching an editable Suggested Change block (`+3/-1`) with Apply Suggestion CTA.",
          referenceUrl: "https://github.com/",
          variants: ["With Suggestion", "Resolved Thread"],
          defaultVariant: "With Suggestion",
          interactiveFeatures: ["Commit suggestion or resolve conversation"],
          responsiveNotes: "Line snippet + reply actions expand cleanly.",
          tags: ["devtools", "github", "code-review", "comment", "diff"],
          keywords: ["inline pr comment", "suggested change"],
          related: ["pull-request-review", "diff-editor", "comment-thread"]
        },
        {
          id: "issue-detail-panel",
          name: "Issue detail panel",
          category: "templates",
          source: "figcomponents",
          level: "template",
          defaultWidth: 640,
          description: "Linear/GitHub issue view combining markdown description left with Status, Priority, Assignee, and Labels sidebar.",
          referenceUrl: "https://github.com/",
          variants: ["Two-Column Issue", "Compact Card"],
          defaultVariant: "Two-Column Issue",
          interactiveFeatures: ["Change issue status & assignee"],
          responsiveNotes: "Issue body + metadata rail fill container.",
          tags: ["devtools", "github", "issue", "linear", "bug"],
          keywords: ["bug report view", "ticket panel"],
          related: ["issue-label-selector", "pull-request-card", "support-ticket"]
        },
        {
          id: "issue-label-selector",
          name: "Issue label selector",
          category: "forms",
          source: "figcomponents",
          level: "primitive",
          defaultWidth: 360,
          description: "Color-coded tag picker toggling bug, enhancement, good first issue, and priority labels with descriptions.",
          referenceUrl: "https://github.com/",
          variants: ["Checkable List", "Chips"],
          defaultVariant: "Checkable List",
          interactiveFeatures: ["Toggle multiple color-coded labels"],
          responsiveNotes: "Filter box + scrollable colored pill rows.",
          tags: ["devtools", "labels", "tags", "github", "issue"],
          keywords: ["label picker", "issue tags"],
          related: ["issue-detail-panel", "multi-select-list", "badge"]
        },
        {
          id: "contributor-grid",
          name: "Contributor avatar grid",
          category: "display",
          source: "figcomponents",
          level: "primitive",
          defaultWidth: 380,
          description: "Open-source Contributors badge matrix showing contributor count, wrapping avatar tiles, and +48 overflow.",
          referenceUrl: "https://github.com/",
          variants: ["Avatar Grid", "Top Maintainers"],
          defaultVariant: "Avatar Grid",
          interactiveFeatures: ["Inspect contributor commit count"],
          responsiveNotes: "Horizontal wrap avatar row.",
          tags: ["devtools", "contributors", "github", "avatars", "team"],
          keywords: ["repo contributors", "open source team"],
          related: ["repository-stats", "avatar", "team-carousel"]
        },
        {
          id: "repository-file-tree",
          name: "Repository file browser",
          category: "navigation",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 560,
          description: "Code file directory table showing src/, package.json, README.md paired with last commit message and timestamps.",
          referenceUrl: "https://github.com/",
          variants: ["Directory Table", "Split Sidebar"],
          defaultVariant: "Directory Table",
          interactiveFeatures: ["Navigate folder hierarchy"],
          responsiveNotes: "3-column file name / commit / age grid.",
          tags: ["devtools", "files", "repository", "tree", "github"],
          keywords: ["code browser", "directory table"],
          related: ["tree-view", "repository-header", "commit-history-item"]
        },
        {
          id: "package-version-selector",
          name: "Package version selector",
          category: "forms",
          source: "figcomponents",
          level: "primitive",
          defaultWidth: 380,
          description: "npm/PyPI version picker listing Latest v2.4.0, Canary, and LTS tags with weekly downloads metadata.",
          referenceUrl: "https://www.npmjs.com/",
          variants: ["npm Tags", "Semver List"],
          defaultVariant: "npm Tags",
          interactiveFeatures: ["Switch package release channel"],
          responsiveNotes: "Version rows fill width cleanly.",
          tags: ["devtools", "npm", "package", "version", "semver"],
          keywords: ["version picker", "npm install tag"],
          related: ["git-branch-selector", "select", "design-system-changelog"]
        },
        {
          id: "api-request-builder",
          name: "API request builder",
          category: "templates",
          source: "figcomponents",
          level: "template",
          defaultWidth: 640,
          description: "Postman/Insomnia-style HTTP composer featuring GET/POST selector, endpoint URL bar, Params/Headers tabs, and Send.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["POST JSON", "GET Query"],
          defaultVariant: "POST JSON",
          interactiveFeatures: ["Switch HTTP method & send simulated request"],
          responsiveNotes: "URL input expands between method & Send CTA.",
          tags: ["devtools", "api", "http", "rest", "postman"],
          keywords: ["rest client", "api tester", "endpoint builder"],
          related: ["api-response-viewer", "http-status-badge", "split-code-editor"]
        },
        {
          id: "api-response-viewer",
          name: "API response viewer",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 560,
          description: "JSON payload inspector showing 200 OK status badge, 42ms latency, 1.4 KB size, and syntax-formatted body.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["200 OK JSON", "Error 401"],
          defaultVariant: "200 OK JSON",
          interactiveFeatures: ["Copy formatted JSON response"],
          responsiveNotes: "Header telemetry strip + scrollable code block.",
          tags: ["devtools", "api", "json", "response", "viewer"],
          keywords: ["json inspector", "http response"],
          related: ["api-request-builder", "http-status-badge", "code-block"]
        },
        {
          id: "http-status-badge",
          name: "HTTP status badge",
          category: "feedback",
          source: "figcomponents",
          level: "primitive",
          isAtom: true,
          description: "Color-coded HTTP status pill collection covering 200 OK, 201 Created, 404 Not Found, and 500 Server Error.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["200 OK", "404 Error", "All Codes"],
          defaultVariant: "200 OK",
          interactiveFeatures: ["Cycle HTTP response code status"],
          responsiveNotes: "Hugs code and description cleanly.",
          tags: ["devtools", "http", "status", "badge", "api"],
          keywords: ["status code pill", "200 ok badge"],
          related: ["api-response-viewer", "api-request-builder", "badge"]
        },
        {
          id: "environment-selector",
          name: "Environment selector",
          category: "navigation",
          source: "figcomponents",
          level: "primitive",
          defaultWidth: 360,
          description: "Production / Staging / Preview environment switcher showing live green pulse dot and branch mapping.",
          referenceUrl: "https://vercel.com/",
          variants: ["Production", "Staging / Preview"],
          defaultVariant: "Production",
          interactiveFeatures: ["Switch active deployment environment"],
          responsiveNotes: "Compact trigger + list items.",
          tags: ["devtools", "environment", "prod", "staging", "deploy"],
          keywords: ["env switcher", "deployment env"],
          related: ["deployment-card", "git-branch-selector", "select"]
        },
        {
          id: "deployment-card",
          name: "Deployment activity card",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 480,
          description: "Vercel/Render deployment row showing Ready status pill, domain preview link, commit SHA, and duration (38s).",
          referenceUrl: "https://vercel.com/",
          variants: ["Ready (38s)", "Building"],
          defaultVariant: "Ready (38s)",
          interactiveFeatures: ["Inspect build logs or promote to prod"],
          responsiveNotes: "Deployment telemetry columns Fill width.",
          tags: ["devtools", "deployment", "vercel", "ci-cd", "hosting"],
          keywords: ["deploy status card", "preview deployment"],
          related: ["build-pipeline", "environment-selector", "website-preview"]
        },
        {
          id: "build-pipeline",
          name: "Build pipeline visualization",
          category: "data",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 640,
          description: "Horizontal CI stage pipeline connecting Install \u2192 Lint & Typecheck \u2192 Unit Tests \u2192 Deploy with timings.",
          referenceUrl: "https://github.com/features/actions",
          variants: ["All Passed", "Test Running"],
          defaultVariant: "All Passed",
          interactiveFeatures: ["Inspect stage duration & logs"],
          responsiveNotes: "Equal Fill stage cards connected horizontally.",
          tags: ["devtools", "ci-cd", "pipeline", "build", "github-actions"],
          keywords: ["actions pipeline", "ci workflow"],
          related: ["workflow-steps", "deployment-card", "step-progress-tracker"]
        },
        {
          id: "workflow-steps",
          name: "CI/CD workflow steps",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 480,
          description: "Expandable GitHub Actions job step log list showing green checkmarks, step timings, and terminal output.",
          referenceUrl: "https://github.com/features/actions",
          variants: ["Job Log", "Failed Step"],
          defaultVariant: "Job Log",
          supportsStateToggle: true,
          interactiveFeatures: ["Expand/collapse step terminal logs"],
          responsiveNotes: "Accordion step rows filling width.",
          tags: ["devtools", "ci-cd", "steps", "logs", "actions"],
          keywords: ["job logs", "build steps"],
          related: ["build-pipeline", "terminal-prompt", "accordion"]
        },
        {
          id: "server-resource-monitor",
          name: "Server resource monitor",
          category: "data",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 520,
          description: "Live infrastructure telemetry card tracking CPU %, Memory GB, Disk I/O, and Network throughput bars.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["4 Metrics Grid", "Alert State"],
          defaultVariant: "4 Metrics Grid",
          interactiveFeatures: ["Simulate server load spike"],
          responsiveNotes: "2x2 metric meter grid.",
          tags: ["devtools", "server", "cpu", "memory", "monitoring"],
          keywords: ["telemetry monitor", "vps stats", "system health"],
          related: ["deployment-card", "vital-signs-panel", "stat-card"]
        },
        {
          id: "database-erd",
          name: "Database relationship diagram",
          category: "data",
          source: "figcomponents",
          level: "template",
          defaultWidth: 640,
          description: "Interactive-style ERD linking Users, Workspaces, and Components tables with PK/FK types and 1:N lines.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["3-Table Schema", "Detailed Types"],
          defaultVariant: "3-Table Schema",
          interactiveFeatures: ["Highlight foreign key relationships"],
          responsiveNotes: "Schema entity boxes arranged horizontally.",
          tags: ["devtools", "database", "erd", "schema", "sql"],
          keywords: ["entity diagram", "postgres tables", "db schema"],
          related: ["database-schema", "entity-relationship", "sql-result-grid"]
        },
        {
          id: "sql-result-grid",
          name: "SQL query result grid",
          category: "data",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 600,
          description: "Supabase/DataGrip query panel combining SQL query bar with monospace tabular rows and Export CSV trigger.",
          referenceUrl: "https://supabase.com/",
          variants: ["Query + Table", "Dense Grid"],
          defaultVariant: "Query + Table",
          interactiveFeatures: ["Run sample SELECT query"],
          responsiveNotes: "Monospace grid fills panel width.",
          tags: ["devtools", "sql", "database", "table", "query"],
          keywords: ["query editor", "sql results", "postgres grid"],
          related: ["database-erd", "spreadsheet", "table"]
        },
        {
          id: "extension-marketplace-card",
          name: "Extension marketplace card",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 380,
          description: "VS Code / Figma plugin store card showing icon square, verified publisher, install count, star rating, and Install CTA.",
          referenceUrl: "https://marketplace.visualstudio.com/",
          variants: ["Install Card", "Installed Active"],
          defaultVariant: "Install Card",
          interactiveFeatures: ["Install / Uninstall plugin state"],
          responsiveNotes: "Icon left + metadata & Install CTA right.",
          tags: ["devtools", "extension", "plugin", "vscode", "marketplace"],
          keywords: ["vscode extension", "figma plugin card"],
          related: ["integration-tile", "app-update-prompt", "repository-header"]
        },
        {
          id: "terminal-tabs",
          name: "Terminal tabs",
          category: "navigation",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 560,
          description: "Multi-session IDE shell switcher toggling zsh, node dev, and test watcher panes with + New Shell CTA.",
          referenceUrl: "https://code.visualstudio.com/",
          variants: ["3 Sessions", "Split Terminal"],
          defaultVariant: "3 Sessions",
          interactiveFeatures: ["Switch active terminal session tab"],
          responsiveNotes: "Tab bar + dark monospace output panel.",
          tags: ["devtools", "terminal", "tabs", "ide", "shell"],
          keywords: ["vscode terminal", "multi tab console"],
          related: ["terminal-prompt", "terminal-window", "tabs"]
        },
        // 7. More Professional Business Components (20)
        {
          id: "invoice-line-items",
          name: "Invoice line items",
          category: "data",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 560,
          description: "Editable B2B billing table detailing itemized SKUs, qty, unit price, tax, and computed Total Due.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["3 Line Items", "With Tax"],
          defaultVariant: "3 Line Items",
          interactiveFeatures: ["Add/edit invoice line items"],
          responsiveNotes: "Aligned currency columns fill width.",
          tags: ["business", "invoice", "billing", "line-items", "table"],
          keywords: ["bill table", "b2b invoice rows"],
          related: ["invoice-payment-status", "financial-statement", "order-summary"]
        },
        {
          id: "invoice-payment-status",
          name: "Invoice payment status",
          category: "feedback",
          source: "figcomponents",
          level: "primitive",
          description: "Invoice lifecycle status card indicating Paid / Overdue / Pending Wire with due date and Pay CTA.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Paid \u2713", "Overdue Alert"],
          defaultVariant: "Paid \u2713",
          interactiveFeatures: ["Toggle Paid / Overdue status"],
          responsiveNotes: "Status header + Pay/Receipt row.",
          tags: ["business", "invoice", "payment", "status", "billing"],
          keywords: ["bill status", "payment due card"],
          related: ["invoice-line-items", "expense-receipt", "payment-activity-feed"]
        },
        {
          id: "expense-receipt",
          name: "Expense receipt card",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 380,
          description: "Corporate expense card with merchant receipt badge, category tag, tax amount, and Approve Reimbursement CTA.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Approved", "Pending Review"],
          defaultVariant: "Approved",
          interactiveFeatures: ["Approve or flag expense item"],
          responsiveNotes: "Compact receipt card structure.",
          tags: ["business", "expense", "receipt", "finance", "hr"],
          keywords: ["reimbursement card", "expensify card"],
          related: ["trip-expense-card", "approval-workflow", "invoice-payment-status"]
        },
        {
          id: "employee-profile",
          name: "Employee profile card",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 400,
          description: "HRIS teammate card displaying department pill, manager reporting line, timezone, and direct Slack/email actions.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["HR Card", "Compact Badge"],
          defaultVariant: "HR Card",
          interactiveFeatures: ["Message teammate or view org tree"],
          responsiveNotes: "Avatar header + structured HR fields.",
          tags: ["business", "hr", "employee", "profile", "team"],
          keywords: ["staff profile", "hris card"],
          related: ["employee-directory-row", "organization-chart", "profile-card"]
        },
        {
          id: "employee-directory-row",
          name: "Employee directory row",
          category: "data",
          source: "figcomponents",
          level: "primitive",
          defaultWidth: 560,
          description: "People directory table row mapping avatar + name, title, Engineering/Design pill, location, and Active badge.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Directory Row", "With Role Select"],
          defaultVariant: "Directory Row",
          interactiveFeatures: ["Edit role or message employee"],
          responsiveNotes: "Even horizontal columns.",
          tags: ["business", "employee", "directory", "hr", "row"],
          keywords: ["staff list row", "org directory"],
          related: ["employee-profile", "user-directory", "attendance-tracker"]
        },
        {
          id: "payroll-summary",
          name: "Payroll summary",
          category: "data",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 520,
          description: "HR payroll run summary highlighting Gross Pay, Employer Taxes, Contractor Total, and Submit Payroll CTA.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Biweekly Run", "Approved"],
          defaultVariant: "Biweekly Run",
          interactiveFeatures: ["Inspect tax withholdings & approve"],
          responsiveNotes: "3 KPI tiles + total summary strip.",
          tags: ["business", "payroll", "hr", "finance", "salary"],
          keywords: ["gusto card", "pay run summary"],
          related: ["timesheet-grid", "employee-profile", "financial-statement"]
        },
        {
          id: "timesheet-grid",
          name: "Timesheet grid",
          category: "data",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 580,
          description: "Weekly Mon\u2013Sun project hours matrix tracking billable client hours and weekly 40.0h total.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Weekly Mon-Fri", "Billable View"],
          defaultVariant: "Weekly Mon-Fri",
          interactiveFeatures: ["Update daily billable hours"],
          responsiveNotes: "Tabular weekly matrix.",
          tags: ["business", "timesheet", "hours", "hr", "billing"],
          keywords: ["time tracking grid", "weekly hours"],
          related: ["payroll-summary", "attendance-tracker", "table"]
        },
        {
          id: "attendance-tracker",
          name: "Attendance tracker",
          category: "data",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 460,
          description: "Daily office/remote check-in status board summarizing Present, Remote, and Out-of-Office team counts.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Daily Status", "Monthly Dots"],
          defaultVariant: "Daily Status",
          interactiveFeatures: ["Log Today Remote / In-Office status"],
          responsiveNotes: "KPI summary + teammate status rows.",
          tags: ["business", "attendance", "hr", "remote", "office"],
          keywords: ["check in tracker", "whos in"],
          related: ["leave-request", "timesheet-grid", "employee-directory-row"]
        },
        {
          id: "leave-request",
          name: "Leave request card",
          category: "forms",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 420,
          description: "PTO/Vacation approval card showing requested dates, remaining PTO balance (14d), and Approve / Decline.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Manager Review", "Submit Request"],
          defaultVariant: "Manager Review",
          interactiveFeatures: ["Approve or decline PTO request"],
          responsiveNotes: "Date range strip + 2-button decision footer.",
          tags: ["business", "pto", "leave", "hr", "approval"],
          keywords: ["vacation request", "time off card"],
          related: ["approval-workflow", "attendance-tracker", "employee-profile"]
        },
        {
          id: "meeting-minutes",
          name: "Meeting minutes",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 520,
          description: "Structured meeting notes summary listing attendees, key decisions, and checkable AI action items.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Decisions + Actions", "With Transcript"],
          defaultVariant: "Decisions + Actions",
          interactiveFeatures: ["Check off follow-up action items"],
          responsiveNotes: "Decisions block + action checklist.",
          tags: ["business", "meeting", "notes", "minutes", "actions"],
          keywords: ["meeting summary", "action items card"],
          related: ["meeting-agenda", "task-list", "approval-workflow"]
        },
        {
          id: "meeting-agenda",
          name: "Meeting agenda",
          category: "layout",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 460,
          description: "Time-boxed calendar agenda detailing talking points, 10m/15m allocations, and topic owners.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Sprint Sync", "Client Call"],
          defaultVariant: "Sprint Sync",
          interactiveFeatures: ["Mark agenda item discussed"],
          responsiveNotes: "Structured topic rows filling width.",
          tags: ["business", "meeting", "agenda", "schedule", "calendar"],
          keywords: ["call agenda", "meeting outline"],
          related: ["meeting-minutes", "appointment-calendar", "task-list"]
        },
        {
          id: "sales-pipeline",
          name: "Sales pipeline board",
          category: "layout",
          source: "figcomponents",
          level: "template",
          defaultWidth: 680,
          description: "CRM deal stage columns (Qualified, Proposal, Negotiation, Closed Won) summing weighted pipeline MRR.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["4 Stages", "With Totals"],
          defaultVariant: "4 Stages",
          interactiveFeatures: ["Advance deal across CRM stages"],
          responsiveNotes: "4 equal Fill deal stage columns.",
          tags: ["business", "crm", "sales", "pipeline", "deals"],
          keywords: ["hubspot board", "deal pipeline"],
          related: ["crm-contact-card", "lead-score-card", "sortable-kanban"]
        },
        {
          id: "crm-contact-card",
          name: "CRM contact card",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 400,
          description: "Account executive contact sidebar showing Company badge, Deal Value ($48k), Last Touch, and Log Call CTA.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Deal Owner", "Minimal"],
          defaultVariant: "Deal Owner",
          interactiveFeatures: ["Log call or schedule follow-up"],
          responsiveNotes: "Header + key-value metadata + action strip.",
          tags: ["business", "crm", "contact", "sales", "lead"],
          keywords: ["salesforce contact", "customer record"],
          related: ["sales-pipeline", "lead-score-card", "contact-info-card"]
        },
        {
          id: "lead-score-card",
          name: "Lead scoring card",
          category: "data",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 380,
          description: "Marketing/MQL readiness indicator showing 92/100 score badge, signal triggers (Pricing Visit, SSO), and Route CTA.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Hot Lead (92)", "Warm (64)"],
          defaultVariant: "Hot Lead (92)",
          interactiveFeatures: ["Inspect intent signals"],
          responsiveNotes: "Progress score + intent signal tags.",
          tags: ["business", "crm", "lead-score", "marketing", "mql"],
          keywords: ["intent score", "prospect rating"],
          related: ["crm-contact-card", "sales-pipeline", "credit-score-meter"]
        },
        {
          id: "support-ticket",
          name: "Customer support ticket",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 480,
          description: "Helpdesk ticket card displaying #TKT-4920, High Priority pill, customer org, SLA timer, and Assign CTA.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Urgent SLA", "Open Queue"],
          defaultVariant: "Urgent SLA",
          interactiveFeatures: ["Change ticket priority & assignee"],
          responsiveNotes: "Priority chips + Fill subject line.",
          tags: ["business", "support", "ticket", "helpdesk", "zendesk"],
          keywords: ["customer ticket", "helpdesk item"],
          related: ["support-conversation", "sla-indicator", "issue-detail-panel"]
        },
        {
          id: "support-conversation",
          name: "Support conversation panel",
          category: "templates",
          source: "figcomponents",
          level: "template",
          defaultWidth: 560,
          description: "Intercom/Zendesk agent reply thread pairing customer messages with internal yellow whisper note & Send Reply.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Public Reply", "Internal Note"],
          defaultVariant: "Public Reply",
          interactiveFeatures: ["Switch Reply vs Internal Note mode"],
          responsiveNotes: "Message stack + composer footer.",
          tags: ["business", "support", "chat", "helpdesk", "intercom"],
          keywords: ["agent inbox", "customer support chat"],
          related: ["support-ticket", "message-thread", "sla-indicator"]
        },
        {
          id: "sla-indicator",
          name: "SLA status indicator",
          category: "feedback",
          source: "figcomponents",
          level: "primitive",
          description: "First-response & resolution SLA countdown badge tracking 12m remaining vs 99.4% target compliance.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Healthy (14m)", "At Risk (2m)"],
          defaultVariant: "Healthy (14m)",
          interactiveFeatures: ["Toggle SLA breach warning preview"],
          responsiveNotes: "Compact bar or inline status pill.",
          tags: ["business", "sla", "support", "timer", "status"],
          keywords: ["response timer", "support compliance"],
          related: ["support-ticket", "exam-timer", "status-button"]
        },
        {
          id: "subscription-management",
          name: "Subscription management",
          category: "templates",
          source: "shadcn",
          level: "template",
          defaultWidth: 560,
          description: "Customer billing portal panel displaying Pro Plan tier, next renewal date, card on file, and Cancel/Upgrade.",
          referenceUrl: "https://ui.shadcn.com/",
          variants: ["Active Pro", "Past Due"],
          defaultVariant: "Active Pro",
          interactiveFeatures: ["Switch billing cycle or manage seats"],
          responsiveNotes: "Plan card + seat usage meter + action footer.",
          tags: ["business", "subscription", "billing", "saas", "stripe"],
          keywords: ["manage plan", "billing portal"],
          related: ["pricing-calculator", "billing-usage-meter", "invoice-line-items"]
        },
        {
          id: "contract-card",
          name: "Contract detail card",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 440,
          description: "Enterprise MSA/SLA agreement summary highlighting ACV ($36,000/yr), Signatories 2/2, and Download PDF.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Signed Active", "Awaiting Signature"],
          defaultVariant: "Signed Active",
          interactiveFeatures: ["Inspect signer status & renewal date"],
          responsiveNotes: "Structured legal metadata card.",
          tags: ["business", "contract", "legal", "agreement", "docusign"],
          keywords: ["msa card", "enterprise agreement"],
          related: ["approval-workflow", "invoice-payment-status", "signature-pad"]
        },
        {
          id: "approval-workflow",
          name: "Approval workflow card",
          category: "feedback",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 460,
          description: "Multi-approver sign-off chain tracking Legal \u2713, Finance \u25CF Pending, and VP Sign-off with Approve trigger.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["2-of-3 Approved", "Rejected Note"],
          defaultVariant: "2-of-3 Approved",
          interactiveFeatures: ["Approve current review stage"],
          responsiveNotes: "Signer step rows + action bar.",
          tags: ["business", "approval", "workflow", "signoff", "finance"],
          keywords: ["sign off chain", "multi step approval"],
          related: ["contract-card", "leave-request", "expense-receipt"]
        }
      ];
    }
  });

  // src/catalog/families/assets-diagrams-elements.ts
  var ASSETS_DIAGRAMS_ELEMENTS_FAMILY;
  var init_assets_diagrams_elements = __esm({
    "src/catalog/families/assets-diagrams-elements.ts"() {
      "use strict";
      ASSETS_DIAGRAMS_ELEMENTS_FAMILY = [
        // 5. Illustrations & Decorative Design Assets (20)
        {
          id: "abstract-blobs",
          name: "Abstract blob shapes",
          category: "display",
          source: "figcomponents",
          level: "primitive",
          defaultWidth: 400,
          description: "Layered organic gradient blob shapes built from editable rounded vector ellipses and frames.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Pastel Trio", "Dark Neon"],
          defaultVariant: "Pastel Trio",
          interactiveFeatures: ["Switch color harmony palette"],
          responsiveNotes: "Scalable vector shapes inside auto container.",
          tags: ["illustration", "blob", "shapes", "abstract", "asset"],
          keywords: ["organic blobs", "background shapes"],
          related: ["blob-gradient-card", "gradient-orbs", "gradient-mesh"]
        },
        {
          id: "geometric-shapes",
          name: "Geometric shape collection",
          category: "display",
          source: "figcomponents",
          level: "primitive",
          defaultWidth: 420,
          description: "Crisp vector geometry pack mixing Bauhaus circles, pills, squares, and split blocks for brand systems.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Bauhaus Color", "Mono Grid"],
          defaultVariant: "Bauhaus Color",
          interactiveFeatures: ["Inspect individual editable shape nodes"],
          responsiveNotes: "Modular shapes wrap inside Auto Layout frame.",
          tags: ["illustration", "geometric", "shapes", "bauhaus", "asset"],
          keywords: ["vector shapes", "bauhaus graphics"],
          related: ["geometric-frames", "gradient-shapes", "abstract-blobs"]
        },
        {
          id: "gradient-mesh",
          name: "Gradient mesh background",
          category: "layout",
          source: "framer",
          level: "primitive",
          defaultWidth: 520,
          description: "Layered radial glow mesh surface blending multi-hue ambient light stops for hero sections.",
          referenceUrl: "https://www.framer.com/marketplace/templates",
          variants: ["Aurora Indigo", "Warm Sunset"],
          defaultVariant: "Aurora Indigo",
          interactiveFeatures: ["Cycle ambient glow theme"],
          responsiveNotes: "Container scales cleanly to hero or card sizes.",
          tags: ["illustration", "gradient", "mesh", "background", "aurora"],
          keywords: ["mesh backdrop", "hero gradient"],
          related: ["style-aurora-glass", "blob-gradient-card", "gradient-orbs"]
        },
        {
          id: "decorative-stars",
          name: "Decorative star collection",
          category: "display",
          source: "figcomponents",
          level: "primitive",
          defaultWidth: 360,
          description: "Editable sparkle, 4-point star, burst, and constellation emblems for AI and hero highlights.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["AI Sparkles", "Gold Cluster"],
          defaultVariant: "AI Sparkles",
          interactiveFeatures: ["Click individual sparkle vectors"],
          responsiveNotes: "Uniform star tile grid.",
          tags: ["illustration", "stars", "sparkles", "ai", "decorative"],
          keywords: ["4 point star", "sparkle vector", "twinkle"],
          related: ["starburst-stickers", "decorative-corners", "gradient-shapes"]
        },
        {
          id: "wave-divider",
          name: "Wavy divider",
          category: "layout",
          source: "figcomponents",
          level: "primitive",
          defaultWidth: 640,
          description: "Stepped rhythm section divider transition uniting complementary brand bands seamlessly.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Layered Wave", "Single Accent"],
          defaultVariant: "Layered Wave",
          interactiveFeatures: ["Flip divider contrast polarity"],
          responsiveNotes: "Full-width section separator.",
          tags: ["illustration", "divider", "wave", "section", "separator"],
          keywords: ["svg wave", "section separator"],
          related: ["curved-divider", "organic-divider", "separator"]
        },
        {
          id: "curved-divider",
          name: "Curved section divider",
          category: "layout",
          source: "figcomponents",
          level: "primitive",
          defaultWidth: 640,
          description: "Smooth arch section transition strip separating hero headers from content sections.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Concave Arch", "Convex Dome"],
          defaultVariant: "Concave Arch",
          interactiveFeatures: ["Invert curve orientation"],
          responsiveNotes: "Stretches full container width.",
          tags: ["illustration", "divider", "curve", "arch", "section"],
          keywords: ["arch divider", "curved separator"],
          related: ["wave-divider", "organic-divider", "hero-section"]
        },
        {
          id: "organic-divider",
          name: "Organic section divider",
          category: "layout",
          source: "figcomponents",
          level: "primitive",
          defaultWidth: 640,
          description: "Asymmetric stepped organic transition divider for playful landing and editorial sites.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Double Flow", "Pastel Band"],
          defaultVariant: "Double Flow",
          interactiveFeatures: ["Switch layer accent color"],
          responsiveNotes: "Stretches across page container.",
          tags: ["illustration", "divider", "organic", "flow", "section"],
          keywords: ["layered transition", "fluid divider"],
          related: ["wave-divider", "curved-divider", "abstract-blobs"]
        },
        {
          id: "dot-pattern",
          name: "Dotted background pattern",
          category: "layout",
          source: "figcomponents",
          level: "primitive",
          defaultWidth: 440,
          description: "Uniform radial dot matrix canvas pattern built from real repeatable Figma ellipse rows.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Subtle Matrix", "High Contrast"],
          defaultVariant: "Subtle Matrix",
          interactiveFeatures: ["Toggle dot density preset"],
          responsiveNotes: "Uniform Auto Layout matrix.",
          tags: ["pattern", "dots", "background", "matrix", "canvas"],
          keywords: ["polka grid", "dot background"],
          related: ["grid-pattern", "halftone-pattern", "seamless-patterns"]
        },
        {
          id: "grid-pattern",
          name: "Grid background pattern",
          category: "layout",
          source: "figcomponents",
          level: "primitive",
          defaultWidth: 440,
          description: "Crisp SaaS hairline blueprint grid pattern with highlighted intersection tiles.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Blueprint Grid", "Highlighted Cells"],
          defaultVariant: "Blueprint Grid",
          interactiveFeatures: ["Toggle highlighted grid tiles"],
          responsiveNotes: "Responsive Auto Layout tile cells.",
          tags: ["pattern", "grid", "background", "blueprint", "saas"],
          keywords: ["square grid", "linear background"],
          related: ["dot-pattern", "abstract-patterns", "seamless-patterns"]
        },
        {
          id: "noise-background",
          name: "Noise texture background",
          category: "layout",
          source: "figcomponents",
          level: "primitive",
          defaultWidth: 440,
          description: "Micro-stippled grain surface layer adding tactile analog texture behind cards and hero copy.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Fine Grain", "Warm Paper"],
          defaultVariant: "Fine Grain",
          interactiveFeatures: ["Toggle grain density"],
          responsiveNotes: "Textured surface frame.",
          tags: ["pattern", "noise", "grain", "texture", "background"],
          keywords: ["film grain", "paper surface"],
          related: ["halftone-pattern", "style-editorial-card", "gradient-mesh"]
        },
        {
          id: "halftone-pattern",
          name: "Halftone texture",
          category: "layout",
          source: "figcomponents",
          level: "primitive",
          defaultWidth: 440,
          description: "Graduated pop-art dot scale array transitioning smoothly from bold foreground circles to fine micro dots.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Mono Print", "Pop Cyan"],
          defaultVariant: "Mono Print",
          interactiveFeatures: ["Invert halftone scale gradient"],
          responsiveNotes: "Graduated ellipse rows.",
          tags: ["pattern", "halftone", "pop-art", "dots", "texture"],
          keywords: ["comic dots", "print halftone"],
          related: ["dot-pattern", "style-neobrutalist-card", "abstract-patterns"]
        },
        {
          id: "isometric-illustration",
          name: "Isometric illustration",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 440,
          description: "Layered 3D-stack architectural diagram card illustrating cloud infrastructure blocks & data layers.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Cloud Stack", "UI Layers"],
          defaultVariant: "Cloud Stack",
          interactiveFeatures: ["Inspect isometric stack layers"],
          responsiveNotes: "Stacked layered plates centered inside frame.",
          tags: ["illustration", "isometric", "3d", "layers", "cloud"],
          keywords: ["3d stack", "isometric blocks"],
          related: ["floating-3d-objects", "system-architecture", "orbit-illustration"]
        },
        {
          id: "floating-3d-objects",
          name: "Floating 3D objects",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 440,
          description: "Playful glossy 3D pill, sphere, cube badge, and torus token cluster for hero spotlights.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Pastel Studio", "Cyber Glow"],
          defaultVariant: "Pastel Studio",
          interactiveFeatures: ["Switch floating object colorway"],
          responsiveNotes: "Clustered shape showcase.",
          tags: ["illustration", "3d", "objects", "hero", "floating"],
          keywords: ["3d primitives", "floating shapes"],
          related: ["isometric-illustration", "style-claymorphism-card", "gradient-orbs"]
        },
        {
          id: "orbit-illustration",
          name: "Abstract orbit illustration",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 440,
          description: "Concentric integration orbital rings placing tool icon nodes around a central workspace emblem.",
          referenceUrl: "https://ui.shadcn.com/",
          variants: ["3 Rings", "Dark Galaxy"],
          defaultVariant: "3 Rings",
          interactiveFeatures: ["Highlight satellite app nodes"],
          responsiveNotes: "Centered concentric ring stack.",
          tags: ["illustration", "orbit", "rings", "integrations", "ecosystem"],
          keywords: ["solar diagram", "concentric integrations"],
          related: ["network-graph", "brand-ticker", "circular-process"]
        },
        {
          id: "gradient-orbs",
          name: "Gradient orb collection",
          category: "display",
          source: "figcomponents",
          level: "primitive",
          defaultWidth: 420,
          description: "Luminous 4-orb glowing sphere palette for AI assistants, voice modes, and ambient headers.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["AI Siri Spheres", "Indigo Dawn"],
          defaultVariant: "AI Siri Spheres",
          interactiveFeatures: ["Select active AI orb state"],
          responsiveNotes: "Evenly spaced sphere grid.",
          tags: ["illustration", "orbs", "gradient", "ai", "spheres"],
          keywords: ["ai orb", "glowing circle"],
          related: ["abstract-blobs", "gradient-mesh", "gradient-shapes"]
        },
        {
          id: "line-art-illustration",
          name: "Decorative line art",
          category: "display",
          source: "figcomponents",
          level: "primitive",
          defaultWidth: 420,
          description: "Minimal monoline editorial spot illustration block combining crisp borders and geometric anchors.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Monoline Ink", "Blueprint Blue"],
          defaultVariant: "Monoline Ink",
          interactiveFeatures: ["Toggle line stroke contrast"],
          responsiveNotes: "Structured monoline container.",
          tags: ["illustration", "line-art", "monoline", "minimal", "editorial"],
          keywords: ["spot illustration", "minimal wireframe art"],
          related: ["style-editorial-card", "geometric-frames", "decorative-corners"]
        },
        {
          id: "typography-artwork",
          name: "Abstract typography composition",
          category: "display",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 520,
          description: "Swiss kinetic poster block pairing oversized display type, pill tags, and stark baseline rules.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Swiss Display", "Editorial Serif"],
          defaultVariant: "Swiss Display",
          interactiveFeatures: ["Switch display contrast lockup"],
          responsiveNotes: "Scalable display type specimen.",
          tags: ["illustration", "typography", "poster", "artwork", "display"],
          keywords: ["kinetic type", "poster type block"],
          related: ["style-swiss-poster", "type-scale-preview", "style-editorial-card"]
        },
        {
          id: "blob-gradient-card",
          name: "Blob gradient card background",
          category: "layout",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 440,
          description: "Ambient card wrapper framing headlines over soft corner gradient blobs with glass foreground badges.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Lavender Mist", "Emerald Glow"],
          defaultVariant: "Lavender Mist",
          interactiveFeatures: ["Cycle ambient glow hue"],
          responsiveNotes: "Fills card container cleanly.",
          tags: ["illustration", "blob", "card", "gradient", "background"],
          keywords: ["aurora card bg", "ambient glass card"],
          related: ["abstract-blobs", "style-glassmorphism-card", "style-aurora-glass"]
        },
        {
          id: "geometric-frames",
          name: "Geometric frame collection",
          category: "layout",
          source: "figcomponents",
          level: "primitive",
          defaultWidth: 440,
          description: "Arch, scalloped pill, chamfered badge, and rounded-hex image/avatar framing containers.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Arch + Pill + Stamp", "Dark Outline"],
          defaultVariant: "Arch + Pill + Stamp",
          interactiveFeatures: ["Pick crop container geometry"],
          responsiveNotes: "Horizontal wrap container.",
          tags: ["illustration", "frames", "shapes", "masks", "elements"],
          keywords: ["image masks", "arch frame", "photo frames"],
          related: ["geometric-shapes", "decorative-corners", "corner-ornaments"]
        },
        {
          id: "arrow-collection",
          name: "Decorative arrow collection",
          category: "display",
          source: "figcomponents",
          level: "primitive",
          defaultWidth: 420,
          description: "Pointer pack combining straight, elbow, bidirectional, and badge CTA arrows for annotations.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["UI Pointers", "Bold Brutalist"],
          defaultVariant: "UI Pointers",
          interactiveFeatures: ["Pick arrow orientation"],
          responsiveNotes: "Wrap grid of reusable pointer items.",
          tags: ["illustration", "arrows", "pointers", "elements", "icons"],
          keywords: ["pointer pack", "callout arrows"],
          related: ["arrow-curves", "arrow-handdrawn", "annotation-arrows"]
        },
        // 6. Diagrams & Flowcharts (20)
        {
          id: "flowchart",
          name: "Basic flowchart",
          category: "data",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 640,
          description: "Editable process flow uniting Start pill \u2192 Action Step \u2192 Branch Decision \u2192 Completion state.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Horizontal Flow", "Vertical Steps"],
          defaultVariant: "Horizontal Flow",
          interactiveFeatures: ["Highlight active flowchart stage"],
          responsiveNotes: "Connected Auto Layout stage nodes.",
          tags: ["diagram", "flowchart", "process", "workflow", "nodes"],
          keywords: ["flow diagram", "step chart"],
          related: ["decision-tree", "process-workflow", "user-flow-diagram"]
        },
        {
          id: "decision-tree",
          name: "Decision tree",
          category: "data",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 600,
          description: "Binary conditional tree splitting root criteria into Yes \u2713 and No \u2715 outcome branches cleanly.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Yes / No Split", "Multi-Branch"],
          defaultVariant: "Yes / No Split",
          interactiveFeatures: ["Trace Yes or No branch path"],
          responsiveNotes: "Balanced dual-column leaf branches.",
          tags: ["diagram", "decision-tree", "branch", "logic", "flowchart"],
          keywords: ["conditional tree", "if else diagram"],
          related: ["flowchart", "user-flow-diagram", "hierarchy-diagram"]
        },
        {
          id: "user-journey-map",
          name: "User journey map",
          category: "templates",
          source: "figcomponents",
          level: "template",
          defaultWidth: 720,
          description: "UX research grid mapping Discovery \u2192 Onboarding \u2192 Activation \u2192 Retention against Touchpoints & Emotions.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["4-Stage UX", "With Pain Points"],
          defaultVariant: "4-Stage UX",
          interactiveFeatures: ["Inspect touchpoints & sentiment row"],
          responsiveNotes: "4-column UX matrix fills container.",
          tags: ["diagram", "ux", "journey-map", "research", "stages"],
          keywords: ["customer journey", "ux flow table"],
          related: ["user-flow-diagram", "swimlane-diagram", "funnel-diagram"]
        },
        {
          id: "user-flow-diagram",
          name: "User flow diagram",
          category: "data",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 640,
          description: "App navigation flow connecting Landing Screen \u2192 Sign Up Modal \u2192 Dashboard State with transition labels.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Auth Flow", "Checkout Flow"],
          defaultVariant: "Auth Flow",
          interactiveFeatures: ["Click screen nodes in user flow"],
          responsiveNotes: "Horizontal wireframe flow cards.",
          tags: ["diagram", "user-flow", "ux", "screens", "navigation"],
          keywords: ["screen flow", "wireflow"],
          related: ["user-journey-map", "flowchart", "sankey-chart"]
        },
        {
          id: "system-architecture",
          name: "System architecture diagram",
          category: "data",
          source: "figcomponents",
          level: "template",
          defaultWidth: 680,
          description: "Cloud engineering blueprint connecting CDN Edge \u2192 API Gateway \u2192 App Workers \u2192 Postgres + Redis.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Full Stack Cloud", "Serverless"],
          defaultVariant: "Full Stack Cloud",
          interactiveFeatures: ["Highlight request path through tiers"],
          responsiveNotes: "Layered architecture tiers filling width.",
          tags: ["diagram", "architecture", "system-design", "cloud", "infra"],
          keywords: ["tech stack diagram", "infra blueprint"],
          related: ["microservices-diagram", "database-schema", "isometric-illustration"]
        },
        {
          id: "microservices-diagram",
          name: "Microservices architecture",
          category: "data",
          source: "figcomponents",
          level: "template",
          defaultWidth: 680,
          description: "Distributed event-bus topology linking Auth, Billing, Notifications, and Search services via Kafka.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Event Bus", "Mesh Topology"],
          defaultVariant: "Event Bus",
          interactiveFeatures: ["Inspect service boundary ports"],
          responsiveNotes: "Service grid around central event bus.",
          tags: ["diagram", "microservices", "architecture", "backend", "events"],
          keywords: ["distributed architecture", "service map"],
          related: ["system-architecture", "network-graph", "sequence-diagram"]
        },
        {
          id: "database-schema",
          name: "Database schema diagram",
          category: "data",
          source: "figcomponents",
          level: "template",
          defaultWidth: 640,
          description: "Multi-table schema spec detailing column names, SQL data types, NOT NULL constraints, and indexes.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Postgres Schema", "SaaS Core"],
          defaultVariant: "Postgres Schema",
          interactiveFeatures: ["Inspect table indexes & keys"],
          responsiveNotes: "Side-by-side schema blocks.",
          tags: ["diagram", "database", "schema", "tables", "postgres"],
          keywords: ["sql diagram", "table relations"],
          related: ["database-erd", "entity-relationship", "sql-result-grid"]
        },
        {
          id: "uml-class-diagram",
          name: "UML class diagram",
          category: "data",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 600,
          description: "Object-oriented UML cards showing Class Header, `+fields: Type`, and `method(): Return` compartments.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["3 Classes", "Inheritance"],
          defaultVariant: "3 Classes",
          interactiveFeatures: ["Inspect class methods & inheritance"],
          responsiveNotes: "Compartmentalized bordered UML frames.",
          tags: ["diagram", "uml", "class", "oop", "software"],
          keywords: ["class chart", "software diagram"],
          related: ["entity-relationship", "database-schema", "flowchart"]
        },
        {
          id: "sequence-diagram",
          name: "Sequence diagram",
          category: "data",
          source: "figcomponents",
          level: "template",
          defaultWidth: 640,
          description: "Time-ordered Client \u2194 Auth Server \u2194 Database interaction lifelines showing OAuth token exchange arrows.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["OAuth Flow", "Webhook Sync"],
          defaultVariant: "OAuth Flow",
          interactiveFeatures: ["Step through request/response messages"],
          responsiveNotes: "Actor header row + chronological message rows.",
          tags: ["diagram", "sequence", "uml", "api", "lifeline"],
          keywords: ["oauth sequence", "request timeline"],
          related: ["system-architecture", "microservices-diagram", "api-request-builder"]
        },
        {
          id: "entity-relationship",
          name: "Entity relationship diagram",
          category: "data",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 640,
          description: "ER cardinality chart mapping 1:1, 1:N, and M:N entity blocks with primary and foreign keys.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["1:N Crow Foot", "E-Commerce Schema"],
          defaultVariant: "1:N Crow Foot",
          interactiveFeatures: ["Inspect relation cardinality"],
          responsiveNotes: "Entity columns distributed cleanly.",
          tags: ["diagram", "erd", "entity", "relationship", "data"],
          keywords: ["er diagram", "data modeling"],
          related: ["database-erd", "database-schema", "uml-class-diagram"]
        },
        {
          id: "mind-map",
          name: "Mind map",
          category: "data",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 640,
          description: "Radial brainstorming map connecting a central Product Vision node outward to color-coded branch pills.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Product Strategy", "Minimal Tree"],
          defaultVariant: "Product Strategy",
          interactiveFeatures: ["Expand or highlight idea branches"],
          responsiveNotes: "Balanced left/center/right concept groups.",
          tags: ["diagram", "mindmap", "brainstorm", "nodes", "ideas"],
          keywords: ["brainstorming diagram", "concept map"],
          related: ["organization-chart", "hierarchy-diagram", "network-graph"]
        },
        {
          id: "organization-chart",
          name: "Organization chart",
          category: "data",
          source: "figcomponents",
          level: "template",
          defaultWidth: 640,
          description: "Company reporting tree pairing CEO node at top with VP Engineering, VP Design, and team leads below.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Executive + Leads", "Department Split"],
          defaultVariant: "Executive + Leads",
          interactiveFeatures: ["Expand team direct reports"],
          responsiveNotes: "Multi-tier centered org hierarchy.",
          tags: ["diagram", "org-chart", "hierarchy", "hr", "company"],
          keywords: ["reporting tree", "company hierarchy"],
          related: ["hierarchy-diagram", "employee-profile", "mind-map"]
        },
        {
          id: "hierarchy-diagram",
          name: "Hierarchy diagram",
          category: "data",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 600,
          description: "Strict 3-tier taxonomic tree diagram organizing Tokens \u2192 Primitives \u2192 Templates.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["3-Level Tree", "Compact"],
          defaultVariant: "3-Level Tree",
          interactiveFeatures: ["Select tier nodes"],
          responsiveNotes: "Stepped horizontal tier rows.",
          tags: ["diagram", "hierarchy", "tree", "taxonomy", "levels"],
          keywords: ["tier tree", "taxonomy diagram"],
          related: ["organization-chart", "decision-tree", "nested-sortable-tree"]
        },
        {
          id: "process-workflow",
          name: "Process workflow",
          category: "data",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 640,
          description: "Automations/Zapier-style Trigger \u2192 Filter \u2192 Enrich \u2192 Slack Notify workflow builder node chain.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Automation Chain", "With Status Dots"],
          defaultVariant: "Automation Chain",
          interactiveFeatures: ["Test simulated workflow execution"],
          responsiveNotes: "Connected automation action cards.",
          tags: ["diagram", "workflow", "automation", "zapier", "nodes"],
          keywords: ["n8n workflow", "trigger action flow"],
          related: ["build-pipeline", "flowchart", "swimlane-diagram"]
        },
        {
          id: "swimlane-diagram",
          name: "Swimlane diagram",
          category: "data",
          source: "figcomponents",
          level: "template",
          defaultWidth: 680,
          description: "Cross-functional horizontal lanes separating Customer, Sales Ops, and Finance handoffs.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["3 Departments", "Compact"],
          defaultVariant: "3 Departments",
          interactiveFeatures: ["Inspect cross-lane handoff step"],
          responsiveNotes: "Horizontal department bands with step chips.",
          tags: ["diagram", "swimlane", "process", "departments", "ops"],
          keywords: ["cross functional flow", "bpmn diagram"],
          related: ["user-journey-map", "process-workflow", "resource-scheduler"]
        },
        {
          id: "venn-diagram",
          name: "Venn diagram",
          category: "data",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 480,
          description: "Overlapping semi-transparent circular set comparison highlighting intersection Sweet Spot label.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["3-Circle Overlap", "2-Set Classic"],
          defaultVariant: "3-Circle Overlap",
          interactiveFeatures: ["Highlight overlapping intersection zone"],
          responsiveNotes: "Balanced geometric circle lockup + key.",
          tags: ["diagram", "venn", "sets", "overlap", "comparison"],
          keywords: ["overlapping circles", "product sweet spot"],
          related: ["pyramid-diagram", "circular-process", "comparison-slider"]
        },
        {
          id: "pyramid-diagram",
          name: "Pyramid diagram",
          category: "data",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 480,
          description: "Centered 4-tier hierarchy stack narrowing upward from Foundations through Vision.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["4 Tiers", "Design Pyramid"],
          defaultVariant: "4 Tiers",
          interactiveFeatures: ["Inspect tier description"],
          responsiveNotes: "Centered stepped width bars.",
          tags: ["diagram", "pyramid", "tiers", "hierarchy", "strategy"],
          keywords: ["maslow pyramid", "priority tiers"],
          related: ["funnel-diagram", "hierarchy-diagram", "venn-diagram"]
        },
        {
          id: "circular-process",
          name: "Circular process diagram",
          category: "data",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 520,
          description: "Continuous flywheel cycle linking Research \u2192 Design \u2192 Build \u2192 Measure around a core outcome ring.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["4-Stage Flywheel", "Minimal"],
          defaultVariant: "4-Stage Flywheel",
          interactiveFeatures: ["Advance active flywheel quadrant"],
          responsiveNotes: "Quadrant cycle cards framing core pill.",
          tags: ["diagram", "circular", "flywheel", "cycle", "loop"],
          keywords: ["growth loop", "iterative cycle"],
          related: ["orbit-illustration", "process-workflow", "venn-diagram"]
        },
        {
          id: "roadmap-diagram",
          name: "Roadmap diagram",
          category: "data",
          source: "figcomponents",
          level: "template",
          defaultWidth: 680,
          description: "Quarterly Now / Next / Later product horizon grid displaying shipped, active, and planned milestone bars.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Q1\u2013Q4 Tracks", "Now / Next / Later"],
          defaultVariant: "Q1\u2013Q4 Tracks",
          interactiveFeatures: ["Filter Shipped vs Planned items"],
          responsiveNotes: "Quarter columns with proportional track pills.",
          tags: ["diagram", "roadmap", "quarters", "product", "timeline"],
          keywords: ["product roadmap", "now next later"],
          related: ["gantt-chart", "company-timeline", "feature-request-card"]
        },
        {
          id: "funnel-diagram",
          name: "Funnel process diagram",
          category: "data",
          source: "figcomponents",
          level: "composition",
          defaultWidth: 520,
          description: "Marketing/AARRR funnel diagram connecting Top-of-Funnel, Activation, Revenue, and Referral stages.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["AARRR Funnel", "Compact"],
          defaultVariant: "AARRR Funnel",
          interactiveFeatures: ["Inspect conversion drop-off between steps"],
          responsiveNotes: "Tapering centered funnel stage bars.",
          tags: ["diagram", "funnel", "marketing", "conversion", "stages"],
          keywords: ["sales funnel diagram", "aarrr stages"],
          related: ["funnel-chart", "pyramid-diagram", "user-journey-map"]
        },
        // 8. Individual Reusable Design Elements (15 unique IDs; geometric-frames defined in section 5 above)
        {
          id: "arrow-curves",
          name: "Curved pointer arrows",
          category: "display",
          source: "figcomponents",
          level: "primitive",
          isAtom: true,
          defaultWidth: 360,
          description: "Smooth curved & corner callout arrow chips ready to label screenshots and hero callouts.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["4 Directions", "Dashed Accent"],
          defaultVariant: "4 Directions",
          interactiveFeatures: ["Cycle arrow orientation"],
          responsiveNotes: "Compact wrapping arrow element tray.",
          tags: ["element", "arrows", "curved", "callout", "asset"],
          keywords: ["curved arrow", "ui callout"],
          related: ["arrow-handdrawn", "annotation-arrows", "arrow-collection"]
        },
        {
          id: "arrow-handdrawn",
          name: "Hand-drawn arrows",
          category: "display",
          source: "figcomponents",
          level: "primitive",
          isAtom: true,
          defaultWidth: 360,
          description: "Sketchy Notion/Excalidraw-style hand-drawn directional arrows for informal UI annotations.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Ink Dark", "Marker Accent"],
          defaultVariant: "Ink Dark",
          interactiveFeatures: ["Toggle ink vs accent color"],
          responsiveNotes: "Modular element chips.",
          tags: ["element", "arrows", "handdrawn", "sketch", "doodle"],
          keywords: ["sketch arrow", "doodle pointer"],
          related: ["doodle-arrows", "arrow-curves", "scribble-underlines"]
        },
        {
          id: "connector-lines",
          name: "Diagram connector lines",
          category: "layout",
          source: "figcomponents",
          level: "primitive",
          defaultWidth: 400,
          description: "Straight, elbow-stepped, and dotted connector paths with terminal dot and arrow caps.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Solid + Dashed", "With Labels"],
          defaultVariant: "Solid + Dashed",
          interactiveFeatures: ["Switch line connector style"],
          responsiveNotes: "Horizontal connector tracks.",
          tags: ["element", "connectors", "lines", "diagram", "flow"],
          keywords: ["flow connectors", "diagram links"],
          related: ["flowchart", "annotation-arrows", "separator"]
        },
        {
          id: "annotation-arrows",
          name: "Annotation callout arrows",
          category: "display",
          source: "figcomponents",
          level: "primitive",
          defaultWidth: 400,
          description: "Spec-sheet anatomy callouts pairing redline pin dots, connector bars, and monospace token tags.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Design Redlines", "Feature Pointer"],
          defaultVariant: "Design Redlines",
          interactiveFeatures: ["Toggle spec redline tag"],
          responsiveNotes: "Inline pin + line + badge callouts.",
          tags: ["element", "annotation", "redline", "spec", "arrows"],
          keywords: ["spec callout", "anatomy pointer"],
          related: ["design-doc-card", "connector-lines", "image-hotspots"]
        },
        {
          id: "ribbon-badges",
          name: "Promotional ribbon badges",
          category: "feedback",
          source: "figcomponents",
          level: "primitive",
          isAtom: true,
          defaultWidth: 360,
          description: 'Corner & banner promotional ribbons ("MOST POPULAR", "NEW 2026", "BETA") for pricing cards.',
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Most Popular", "Corner Banner"],
          defaultVariant: "Most Popular",
          interactiveFeatures: ["Switch ribbon label copy"],
          responsiveNotes: "Pill & ribbon strips.",
          tags: ["element", "ribbon", "badge", "promo", "sticker"],
          keywords: ["popular ribbon", "corner banner"],
          related: ["starburst-stickers", "sale-stickers", "pricing"]
        },
        {
          id: "starburst-stickers",
          name: "Starburst promo stickers",
          category: "display",
          source: "figcomponents",
          level: "primitive",
          isAtom: true,
          defaultWidth: 360,
          description: 'Multi-layered geometric starburst seals ("FREE", "20% OFF", "PRO") for vibrant landing accents.',
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Neobrutal Pop", "Gold Seal"],
          defaultVariant: "Neobrutal Pop",
          interactiveFeatures: ["Cycle sticker badge copy"],
          responsiveNotes: "Sticker cluster wraps cleanly.",
          tags: ["element", "sticker", "starburst", "seal", "promo"],
          keywords: ["pop sticker", "promo seal"],
          related: ["sale-stickers", "ribbon-badges", "decorative-stars"]
        },
        {
          id: "sale-stickers",
          name: "Sale & discount stickers",
          category: "display",
          source: "figcomponents",
          level: "primitive",
          isAtom: true,
          defaultWidth: 360,
          description: "High-contrast retail discount tags (-30%, BOGO, Flash Deal, Limited) built from editable Figma pills.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["E-Commerce Tags", "Minimal Monochrome"],
          defaultVariant: "E-Commerce Tags",
          interactiveFeatures: ["Cycle retail promo tags"],
          responsiveNotes: "Even sticker pill collection.",
          tags: ["element", "sale", "discount", "sticker", "ecommerce"],
          keywords: ["percent off badge", "promo sticker"],
          related: ["starburst-stickers", "ribbon-badges", "product-details"]
        },
        {
          id: "handdrawn-circles",
          name: "Hand-drawn highlight circles",
          category: "display",
          source: "figcomponents",
          level: "primitive",
          isAtom: true,
          defaultWidth: 360,
          description: "Circled-word marker ring highlights for emphasizing hero pricing tiers and key headlines.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Marker Loop", "Double Stroke"],
          defaultVariant: "Marker Loop",
          interactiveFeatures: ["Toggle highlight accent color"],
          responsiveNotes: "Elliptical highlight rings framing text.",
          tags: ["element", "doodle", "circle", "highlight", "sketch"],
          keywords: ["circle highlight", "marker ring"],
          related: ["scribble-underlines", "doodle-arrows", "arrow-handdrawn"]
        },
        {
          id: "scribble-underlines",
          name: "Scribble text underlines",
          category: "display",
          source: "figcomponents",
          level: "primitive",
          isAtom: true,
          defaultWidth: 360,
          description: "Expressive accent underline bars and swooshes anchored under bold display headlines.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Double Marker", "Highlighter"],
          defaultVariant: "Double Marker",
          interactiveFeatures: ["Switch highlighter color"],
          responsiveNotes: "Headline + underline bar Auto Layout stack.",
          tags: ["element", "underline", "scribble", "doodle", "headline"],
          keywords: ["text swoosh", "marker underline"],
          related: ["handdrawn-circles", "doodle-arrows", "typography-artwork"]
        },
        {
          id: "doodle-arrows",
          name: "Sketch doodle arrows",
          category: "display",
          source: "figcomponents",
          level: "primitive",
          isAtom: true,
          defaultWidth: 360,
          description: 'Playful sketch annotations pairing tiny callout notes ("Start here!") with angled pointer badges.',
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Note Callouts", "Minimal Ink"],
          defaultVariant: "Note Callouts",
          interactiveFeatures: ["Preview callout note label"],
          responsiveNotes: "Wrapping doodle callout chips.",
          tags: ["element", "doodle", "arrows", "annotation", "sketch"],
          keywords: ["try it free arrow", "note pointer"],
          related: ["arrow-handdrawn", "handdrawn-circles", "scribble-underlines"]
        },
        {
          id: "abstract-patterns",
          name: "Abstract geometric patterns",
          category: "layout",
          source: "figcomponents",
          level: "primitive",
          defaultWidth: 440,
          description: "Repeating crosshatch, chevron stripe, and Bauhaus checkered surface pattern swatches.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Stripes + Check", "Neutral Tone"],
          defaultVariant: "Stripes + Check",
          interactiveFeatures: ["Toggle tile pattern rhythm"],
          responsiveNotes: "Uniform repeating tile swatch grid.",
          tags: ["element", "pattern", "stripes", "abstract", "texture"],
          keywords: ["striped swatch", "bauhaus pattern"],
          related: ["seamless-patterns", "dot-pattern", "grid-pattern"]
        },
        {
          id: "seamless-patterns",
          name: "Seamless tile patterns",
          category: "layout",
          source: "figcomponents",
          level: "primitive",
          defaultWidth: 440,
          description: "Edge-to-edge repeatable geometric tile swatches designed for brand backdrops and packaging.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Tile Matrix", "Muted Accent"],
          defaultVariant: "Tile Matrix",
          interactiveFeatures: ["Switch tile scale density"],
          responsiveNotes: "4x4 seamless Auto Layout grid.",
          tags: ["element", "seamless", "pattern", "tile", "wallpaper"],
          keywords: ["repeatable background", "tile texture"],
          related: ["abstract-patterns", "grid-pattern", "dot-pattern"]
        },
        {
          id: "decorative-corners",
          name: "Decorative corner brackets",
          category: "layout",
          source: "figcomponents",
          level: "primitive",
          defaultWidth: 400,
          description: "Technical crosshair & L-bracket viewfinder corner marks framing spotlight cards and avatars.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Tech Crosshair", "HUD Brackets"],
          defaultVariant: "Tech Crosshair",
          interactiveFeatures: ["Toggle bracket corner weight"],
          responsiveNotes: "Corner bracket anchors around Fill content box.",
          tags: ["element", "corners", "brackets", "hud", "frame"],
          keywords: ["viewfinder corners", "crosshair frame"],
          related: ["corner-ornaments", "geometric-frames", "qr-scanner"]
        },
        {
          id: "corner-ornaments",
          name: "Corner ornament accents",
          category: "layout",
          source: "figcomponents",
          level: "primitive",
          defaultWidth: 400,
          description: "Editorial & certificate framed corner flourishes for diplomas, invitations, and luxury cards.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Editorial Frame", "Certificate Trim"],
          defaultVariant: "Editorial Frame",
          interactiveFeatures: ["Toggle double-border ornament"],
          responsiveNotes: "Symmetrical framed container.",
          tags: ["element", "ornaments", "corners", "certificate", "editorial"],
          keywords: ["diploma frame", "decorative trim"],
          related: ["decorative-corners", "certificate-card", "style-editorial-card"]
        },
        {
          id: "gradient-shapes",
          name: "Gradient shape primitives",
          category: "display",
          source: "figcomponents",
          level: "primitive",
          defaultWidth: 400,
          description: "Editable jewel-tone squircles, pills, spheres, and prism badges for modern SaaS hero badges.",
          referenceUrl: "https://www.figcomponents.com/components/free",
          variants: ["Aurora Jewel", "Mono Chrome"],
          defaultVariant: "Aurora Jewel",
          interactiveFeatures: ["Cycle gradient swatch set"],
          responsiveNotes: "Evenly distributed shape container.",
          tags: ["element", "gradient", "shapes", "blobs", "orbs"],
          keywords: ["colorful shapes", "hero accents"],
          related: ["gradient-orbs", "geometric-shapes", "abstract-blobs"]
        }
      ];
    }
  });

  // src/catalog/unsupported.ts
  var init_unsupported = __esm({
    "src/catalog/unsupported.ts"() {
      "use strict";
    }
  });

  // src/catalog/types.ts
  var init_types = __esm({
    "src/catalog/types.ts"() {
      "use strict";
    }
  });

  // src/catalog/search.ts
  var SYNONYM_GROUPS, TOKEN_SYNONYMS;
  var init_search = __esm({
    "src/catalog/search.ts"() {
      "use strict";
      SYNONYM_GROUPS = [
        ["login", "signin", "sign-in", "auth", "authentication", "oauth", "social", "passkey", "2fa", "two-factor", "password"],
        ["upload", "dropzone", "file", "attachment", "attachments", "queue", "multi-file", "picker"],
        ["profile", "avatar", "user", "account", "presence", "directory", "member", "bio"],
        ["payment", "pay", "checkout", "card", "credit", "stripe", "billing", "invoice", "wallet", "subscription", "order", "cart"],
        ["navbar", "header", "topbar", "appbar", "navigation", "menu", "sidebar", "drawer", "dock"],
        ["chat", "message", "messages", "messaging", "dm", "thread", "bubble", "conversation", "typing", "voice", "call"],
        ["table", "grid", "spreadsheet", "excel", "sheets", "pivot", "rows", "columns", "filter"],
        ["chart", "graph", "plot", "bar", "area", "line", "donut", "radar", "scatter", "bubble", "heatmap", "treemap", "waterfall", "funnel", "gauge", "candlestick", "sankey", "histogram", "sparkline"],
        ["map", "maps", "location", "address", "geo", "route", "directions", "store", "delivery", "tracking", "pin", "marker"],
        ["calendar", "schedule", "scheduler", "appointment", "booking", "event", "events", "gantt", "timeline", "date", "time"],
        ["editor", "wysiwyg", "richtext", "markdown", "code", "layers", "gradient", "crop", "canvas", "font", "diff"],
        ["review", "rating", "stars", "feedback", "nps", "poll", "testimonial"],
        ["notification", "notifications", "alert", "toast", "banner", "badge", "bell", "push"],
        ["audio", "music", "waveform", "podcast", "player", "equalizer", "lyrics", "playlist"],
        ["mobile", "ios", "android", "dynamic-island", "live-activity", "widget", "biometric", "faceid", "keypad", "pin", "bottom-sheet", "bluetooth", "battery", "qr"],
        ["design-system", "tokens", "palette", "typography", "type-scale", "spacing", "shadow", "radius", "contrast", "wcag", "breakpoint", "variant-matrix", "documentation"],
        ["healthcare", "medical", "patient", "doctor", "prescription", "vital", "lab", "clinic", "health"],
        ["banking", "fintech", "bank", "credit-score", "transfer", "savings", "budget", "investment", "portfolio", "statement", "finance"],
        ["travel", "flight", "hotel", "boarding-pass", "itinerary", "trip", "hospitality", "booking", "destination"],
        ["education", "learning", "course", "lesson", "quiz", "exam", "certificate", "student", "grade", "lms"],
        ["real-estate", "property", "mortgage", "realtor", "house", "apartment", "amenities", "listing"],
        ["interactive", "drag", "drop", "sortable", "kanban", "split-panel", "wizard", "spotlight", "radial", "undo", "hotspot", "carousel", "comparison"],
        ["mockup", "browser", "desktop", "terminal", "cli", "shell", "device", "cookie", "gdpr", "referral", "loyalty", "achievement", "leaderboard", "streak"],
        ["style", "theme", "preset", "aesthetic", "variation", "variants"],
        ["minimal", "minimalist", "clean"],
        ["neumorphism", "neumorphic", "soft-ui"],
        ["glassmorphism", "glass", "frosted"],
        ["brutalist", "neobrutalism"],
        ["pixel", "8bit", "retro"],
        ["claymorphism", "clay"],
        ["swiss", "bauhaus", "editorial"],
        ["material", "fluent", "acrylic", "skeuomorphism"],
        ["cyberpunk", "y2k", "aurora", "bento", "monochrome"],
        ["website", "hero", "marquee", "ticker", "showcase", "bento", "faq", "landing", "announcement"],
        ["social", "post", "reel", "story", "stories", "followers", "follow", "trending", "hashtag", "livestream", "creator"],
        ["music", "album", "playlist", "track", "lyrics", "podcast", "artist", "queue", "bitrate", "sleep-timer", "spotify"],
        ["devtools", "github", "git", "branch", "commit", "pr", "pull-request", "issue", "ci-cd", "pipeline", "api", "http", "sql", "erd", "deployment"],
        ["illustration", "blob", "blobs", "geometric", "gradient", "mesh", "orb", "orbs", "star", "wave", "pattern", "halftone", "isometric", "3d"],
        ["diagram", "flowchart", "decision-tree", "uml", "sequence", "architecture", "microservices", "mindmap", "org-chart", "swimlane", "venn", "pyramid", "roadmap"],
        ["business", "invoice", "payroll", "timesheet", "attendance", "leave", "meeting", "crm", "sales", "pipeline", "support", "sla", "contract", "approval"],
        ["element", "arrow", "arrows", "connector", "ribbon", "sticker", "stickers", "doodle", "scribble", "ornament", "corner", "frame"]
      ];
      TOKEN_SYNONYMS = /* @__PURE__ */ new Map();
      for (const group of SYNONYM_GROUPS) {
        for (const word of group) {
          TOKEN_SYNONYMS.set(word, group);
        }
      }
    }
  });

  // src/catalog/index.ts
  function getEntryById(id) {
    return CATALOG_MAP.get(id);
  }
  var SOURCES, CATALOG, CATALOG_MAP;
  var init_catalog = __esm({
    "src/catalog/index.ts"() {
      "use strict";
      init_existing();
      init_shadcn();
      init_chanhdai();
      init_design_kits();
      init_framer();
      init_dev_code();
      init_actions_buttons();
      init_forms_pickers();
      init_navigation_chrome();
      init_overlays_feedback();
      init_data_dashboards();
      init_ai_media_blocks();
      init_auth_identity();
      init_ecommerce();
      init_chat_messaging();
      init_file_management();
      init_tables_data();
      init_editors_creative();
      init_calendar_maps();
      init_dashboard_charts_more();
      init_mobile_design_system();
      init_industry_verticals();
      init_interactions_niche_styles();
      init_website_social_media();
      init_devtools_business();
      init_assets_diagrams_elements();
      init_unsupported();
      init_types();
      init_search();
      SOURCES = {
        core: {
          id: "core",
          label: "Original",
          url: "https://ui.shadcn.com/",
          license: "MIT",
          attribution: "Local editable Figma recreations"
        },
        shadcn: {
          id: "shadcn",
          label: "shadcn/ui",
          url: "https://ui.shadcn.com/",
          license: "MIT License (\xA9 shadcn)",
          attribution: "Editable Figma design recreations inspired by ui.shadcn.com"
        },
        chanhdai: {
          id: "chanhdai",
          label: "Chanh Dai",
          url: "https://chanhdai.com/components",
          license: "MIT License (\xA9 Ch\xE1nh \u0110\u1EA1i)",
          attribution: "Editable Figma design recreations inspired by chanhdai.com/components (personal branding omitted per license policy)"
        },
        figcomponents: {
          id: "figcomponents",
          label: "Figcomponents",
          url: "https://www.figcomponents.com/components/free",
          license: "CC BY 4.0 (\xA9 Figcomponents)",
          attribution: "Editable Figma design recreations inspired by figcomponents.com/components/free"
        },
        figmapaste: {
          id: "figmapaste",
          label: "Figmapaste",
          url: "https://figmapaste.com/",
          license: "Free Community UI Resource",
          attribution: "Editable Figma design recreations inspired by figmapaste.com"
        },
        tilebit: {
          id: "tilebit",
          label: "Tilebit",
          url: "https://www.tilebit.io/figma-components",
          license: "Free Figma UI Components",
          attribution: "Editable Figma design recreations inspired by tilebit.io/figma-components"
        },
        framer: {
          id: "framer",
          label: "Framer Free",
          url: "https://www.framer.com/marketplace/templates",
          license: "Free Marketplace Templates / UI Recreations",
          attribution: "Editable Figma website & UI recreations inspired by free Framer Marketplace templates"
        }
      };
      CATALOG = [
        ...EXISTING_23,
        ...SHADCN_IMPORTED,
        ...CHANDAI_IMPORTED,
        ...DESIGN_KITS_IMPORTED,
        ...FRAMER_IMPORTED,
        ...DEV_CODE_PACK,
        ...ACTIONS_BUTTONS_PACK,
        ...FORMS_PICKERS_PACK,
        ...NAVIGATION_CHROME_PACK,
        ...OVERLAYS_FEEDBACK_PACK,
        ...DATA_DASHBOARDS_PACK,
        ...AI_MEDIA_BLOCKS_PACK,
        ...AUTH_IDENTITY_FAMILY,
        ...ECOMMERCE_FAMILY,
        ...CHAT_MESSAGING_FAMILY,
        ...FILE_MANAGEMENT_FAMILY,
        ...TABLES_DATA_FAMILY,
        ...EDITORS_CREATIVE_FAMILY,
        ...CALENDAR_MAPS_FAMILY,
        ...DASHBOARD_CHARTS_MORE_FAMILY,
        ...MOBILE_DESIGN_SYSTEM_FAMILY,
        ...INDUSTRY_VERTICALS_FAMILY,
        ...INTERACTIONS_NICHE_STYLES_FAMILY,
        ...WEBSITE_SOCIAL_MEDIA_FAMILY,
        ...DEVTOOLS_BUSINESS_FAMILY,
        ...ASSETS_DIAGRAMS_ELEMENTS_FAMILY
      ];
      CATALOG_MAP = new Map(
        CATALOG.map((entry) => [entry.id, entry])
      );
    }
  });

  // src/plugin/figma-helpers.ts
  function resolveStyleForItem(itemId, requested) {
    if (requested && requested !== "default") return requested;
    return STYLE_MAP[itemId] || "default";
  }
  function getTokens(theme, stylePreset = "default") {
    const dark = theme === "Dark";
    const base = {
      dark,
      fg: dark ? "#fafafa" : "#09090b",
      bg: dark ? "#09090b" : "#ffffff",
      bgOpacity: 1,
      muted: dark ? "#a1a1aa" : "#71717a",
      surface: dark ? "#27272a" : "#f4f4f5",
      surfaceHover: dark ? "#18181b" : "#fafafa",
      border: dark ? "#3f3f46" : "#e4e4e7",
      inverse: dark ? "#09090b" : "#fafafa",
      destructive: dark ? "#ef4444" : "#dc2626",
      destructiveFg: "#fafafa",
      success: dark ? "#22c55e" : "#16a34a",
      successBg: dark ? "#14532d" : "#dcfce7",
      blue: dark ? "#38bdf8" : "#0284c7",
      blueBg: dark ? "#0c4a6e" : "#e0f2fe",
      radiusSm: 6,
      radiusCard: 12,
      strokeWeight: 1,
      stylePreset
    };
    switch (stylePreset) {
      case "minimal":
        return { ...base, surface: dark ? "#141416" : "#fafafa", border: dark ? "#26262a" : "#ececee", radiusSm: 4, radiusCard: 6 };
      case "neumorphism":
        return { ...base, bg: dark ? "#1e2028" : "#e8ecf2", surface: dark ? "#262933" : "#dfe4ec", border: dark ? "#323643" : "#cfd6e2", radiusSm: 14, radiusCard: 20 };
      case "glassmorphism":
        return { ...base, bg: dark ? "#181822" : "#f8fafc", bgOpacity: 0.78, surface: dark ? "#27273a" : "#e2e8f0", border: dark ? "#52527a" : "#cbd5e1", radiusSm: 12, radiusCard: 18 };
      case "brutalist":
        return { ...base, bg: dark ? "#000000" : "#ffffff", fg: dark ? "#ffffff" : "#000000", border: dark ? "#ffffff" : "#000000", radiusSm: 0, radiusCard: 0, strokeWeight: 2 };
      case "neobrutalism":
        return { ...base, bg: dark ? "#1c1917" : "#fef08a", surface: dark ? "#292524" : "#ffffff", border: "#09090b", fg: dark ? "#fef08a" : "#09090b", inverse: "#fef08a", radiusSm: 4, radiusCard: 6, strokeWeight: 2 };
      case "pixel":
        return { ...base, bg: dark ? "#0f172a" : "#ecfccb", surface: dark ? "#1e293b" : "#d9f99d", border: dark ? "#4ade80" : "#14532d", blue: "#22c55e", radiusSm: 0, radiusCard: 0, strokeWeight: 2 };
      case "claymorphism":
        return { ...base, bg: dark ? "#2e2640" : "#eef2ff", surface: dark ? "#3b3252" : "#ffffff", border: dark ? "#5b4f78" : "#c7d2fe", radiusSm: 18, radiusCard: 26, strokeWeight: 2 };
      case "swiss":
        return { ...base, bg: dark ? "#111111" : "#fafaf9", border: "#dc2626", blue: "#dc2626", radiusSm: 0, radiusCard: 0, strokeWeight: 1.5 };
      case "editorial":
        return { ...base, bg: dark ? "#1c1917" : "#fcfaf5", surface: dark ? "#292524" : "#f5f0e6", border: dark ? "#44403c" : "#d6d3c9", radiusSm: 2, radiusCard: 4 };
      case "material":
        return { ...base, bg: dark ? "#141218" : "#fef7ff", surface: dark ? "#2b2930" : "#ece6f0", border: dark ? "#49454f" : "#cac4d0", blue: "#6750a4", radiusSm: 99, radiusCard: 16 };
      case "fluent":
        return { ...base, bg: dark ? "#202020" : "#f3f3f3", surface: dark ? "#2b2b2b" : "#ffffff", border: dark ? "#3d3d3d" : "#e0e0e0", blue: "#0078d4", radiusSm: 4, radiusCard: 8 };
      case "ios":
        return { ...base, bg: dark ? "#000000" : "#f2f2f7", surface: dark ? "#1c1c1e" : "#ffffff", border: dark ? "#38383a" : "#d1d1d6", blue: "#007aff", radiusSm: 10, radiusCard: 14 };
      case "android":
        return { ...base, bg: dark ? "#121316" : "#f8f9fa", surface: dark ? "#1e2025" : "#e9eef6", border: dark ? "#44474e" : "#c4c7c5", blue: "#0b57d0", radiusSm: 99, radiusCard: 20 };
      case "skeuomorphism":
        return { ...base, bg: dark ? "#1f2329" : "#e5e7eb", surface: dark ? "#2c313a" : "#f9fafb", border: dark ? "#4b5563" : "#9ca3af", radiusSm: 8, radiusCard: 12, strokeWeight: 1.5 };
      case "y2k":
        return { ...base, bg: dark ? "#121a2f" : "#e0f2fe", surface: dark ? "#1e2b4d" : "#f0f9ff", border: "#38bdf8", blue: "#ec4899", radiusSm: 99, radiusCard: 20, strokeWeight: 1.5 };
      case "cyberpunk":
        return { ...base, dark: true, bg: "#090a14", fg: "#22d3ee", muted: "#a5f3fc", surface: "#14162b", surfaceHover: "#1d203e", border: "#f43f5e", inverse: "#090a14", blue: "#f43f5e", radiusSm: 2, radiusCard: 4, strokeWeight: 1.5 };
      case "retro-terminal":
        return { ...base, dark: true, bg: "#031206", fg: "#22c55e", muted: "#4ade80", surface: "#07220d", surfaceHover: "#0c3314", border: "#16a34a", inverse: "#031206", blue: "#22c55e", radiusSm: 0, radiusCard: 0, strokeWeight: 1.5 };
      case "aurora":
        return { ...base, bg: dark ? "#0f1024" : "#f5f3ff", surface: dark ? "#1e1b4b" : "#ede9fe", border: dark ? "#6366f1" : "#c4b5fd", blue: "#7c3aed", radiusSm: 12, radiusCard: 18 };
      case "bento":
        return { ...base, bg: dark ? "#0a0a0c" : "#f4f4f6", surface: dark ? "#18181c" : "#ffffff", border: dark ? "#27272e" : "#e4e4e7", radiusSm: 10, radiusCard: 20 };
      case "monochrome":
        return { ...base, bg: dark ? "#000000" : "#ffffff", fg: dark ? "#ffffff" : "#000000", muted: dark ? "#a3a3a3" : "#525252", surface: dark ? "#171717" : "#f5f5f5", border: dark ? "#404040" : "#d4d4d4", blue: dark ? "#ffffff" : "#000000", blueBg: dark ? "#262626" : "#e5e5e5", success: dark ? "#e5e5e5" : "#171717", radiusSm: 4, radiusCard: 8 };
      default:
        return base;
    }
  }
  function paint(hex, opacity = 1) {
    const clean = hex.startsWith("#") ? hex.slice(1) : hex;
    return {
      type: "SOLID",
      color: {
        r: parseInt(clean.slice(0, 2), 16) / 255,
        g: parseInt(clean.slice(2, 4), 16) / 255,
        b: parseInt(clean.slice(4, 6), 16) / 255
      },
      opacity
    };
  }
  function outline(node, color, weight = 1) {
    node.strokes = [paint(color)];
    node.strokeWeight = weight;
  }
  function box(parent, nameOrOpts, maybeOpts) {
    const opts = typeof nameOrOpts === "string" ? { name: nameOrOpts, ...maybeOpts || {} } : nameOrOpts;
    const f = figma.createFrame();
    parent.appendChild(f);
    f.name = opts.name;
    const mode = opts.mode || "VERTICAL";
    f.layoutMode = mode;
    const pad = opts.padding ?? 0;
    if (typeof pad === "number") {
      f.paddingTop = pad;
      f.paddingBottom = pad;
      f.paddingLeft = pad;
      f.paddingRight = pad;
    } else if (pad.length === 2) {
      f.paddingTop = pad[0];
      f.paddingBottom = pad[0];
      f.paddingLeft = pad[1];
      f.paddingRight = pad[1];
    } else {
      f.paddingTop = pad[0];
      f.paddingRight = pad[1];
      f.paddingBottom = pad[2];
      f.paddingLeft = pad[3];
    }
    f.itemSpacing = opts.gap ?? 12;
    f.fills = opts.fill ? [paint(opts.fill, opts.fillOpacity ?? 1)] : [];
    if (opts.stroke) outline(f, opts.stroke);
    f.cornerRadius = opts.radius ?? 0;
    f.clipsContent = opts.clips ?? false;
    if (mode === "VERTICAL") {
      f.primaryAxisSizingMode = opts.h ? "FIXED" : "AUTO";
      f.counterAxisSizingMode = opts.hugWidth ? "AUTO" : "FIXED";
      f.primaryAxisAlignItems = opts.align || "MIN";
      f.counterAxisAlignItems = opts.counterAlign || "MIN";
    } else {
      f.primaryAxisSizingMode = opts.hugWidth ? "AUTO" : "FIXED";
      f.counterAxisSizingMode = opts.h ? "FIXED" : "AUTO";
      f.primaryAxisAlignItems = opts.align || "MIN";
      f.counterAxisAlignItems = opts.counterAlign || "CENTER";
      if (opts.wrap) {
        f.layoutWrap = "WRAP";
        f.counterAxisSpacing = opts.gap ?? 8;
      }
    }
    f.resize(Math.max(1, opts.w ?? 200), Math.max(1, opts.h ?? 1));
    if (opts.fillWidth && parent.layoutMode !== "NONE") {
      f.layoutSizingHorizontal = "FILL";
    } else if (opts.hugWidth && parent.layoutMode !== "NONE") {
      f.layoutSizingHorizontal = "HUG";
    }
    if (opts.h !== void 0) {
      f.layoutSizingVertical = "FIXED";
    } else if (parent.layoutMode !== "NONE") {
      f.layoutSizingVertical = "HUG";
    }
    return f;
  }
  function text(parent, opts) {
    const t = figma.createText();
    parent.appendChild(t);
    t.fontName = { family: "Inter", style: opts.weight || "Regular" };
    t.fontSize = opts.size ?? 14;
    t.lineHeight = { unit: "PERCENT", value: opts.lineHeightPct ?? 145 };
    t.fills = [paint(opts.color)];
    t.characters = opts.value;
    t.name = opts.value.slice(0, 45) || "Text";
    if (opts.align) t.textAlignHorizontal = opts.align;
    if (opts.fillWidth && parent.layoutMode !== "NONE") {
      t.resize(Math.max(1, opts.width ?? 100), 1);
      t.textAutoResize = "HEIGHT";
      t.layoutSizingHorizontal = "FILL";
    } else if (opts.width !== void 0) {
      t.resize(Math.max(1, opts.width), 1);
      t.textAutoResize = "HEIGHT";
    } else {
      t.textAutoResize = "WIDTH_AND_HEIGHT";
    }
    return t;
  }
  function line(parent, color, width = 200, vertical = false) {
    const r = figma.createRectangle();
    parent.appendChild(r);
    r.name = vertical ? "Vertical divider" : "Divider";
    r.fills = [paint(color)];
    if (vertical) {
      r.resize(1, Math.max(1, width));
    } else {
      r.resize(Math.max(1, width), 1);
      if (parent.layoutMode !== "NONE") {
        r.layoutSizingHorizontal = "FILL";
      }
    }
    return r;
  }
  function buttonNode(parent, tokens, title, opts = {}) {
    const style = opts.style || "primary";
    const fillBg = style === "primary" ? tokens.fg : style === "destructive" ? tokens.destructive : style === "secondary" ? tokens.surface : style === "outline" ? tokens.bg : void 0;
    const textColor = style === "primary" ? tokens.inverse : style === "destructive" ? tokens.destructiveFg : tokens.fg;
    const padV = opts.size === "sm" ? 6 : opts.size === "lg" ? 12 : 9;
    const padH = opts.size === "sm" ? 12 : opts.size === "lg" ? 20 : 16;
    const f = box(parent, {
      name: `Button / ${title}`,
      mode: "HORIZONTAL",
      w: opts.w ?? 160,
      fillWidth: opts.fillWidth,
      hugWidth: opts.hugWidth,
      padding: [padV, padH],
      gap: 8,
      fill: fillBg,
      stroke: style === "outline" ? tokens.border : void 0,
      radius: tokens.radiusSm ?? 6,
      align: "CENTER",
      counterAlign: "CENTER"
    });
    text(f, {
      value: title,
      size: opts.size === "sm" ? 12 : 14,
      color: textColor,
      weight: "Medium",
      align: "CENTER",
      fillWidth: Boolean(opts.fillWidth && !opts.hugWidth)
    });
    return f;
  }
  function fieldNode(parent, tokens, title, value, opts = {}) {
    const group = box(parent, {
      name: `Field / ${title}`,
      mode: "VERTICAL",
      w: opts.w ?? 300,
      fillWidth: true,
      gap: 6
    });
    text(group, {
      value: title,
      size: 13,
      color: opts.error ? tokens.destructive : tokens.fg,
      weight: "Medium",
      fillWidth: true
    });
    const inputBox = box(group, {
      name: `${title} input`,
      mode: "VERTICAL",
      w: opts.w ?? 300,
      fillWidth: true,
      padding: [10, 12],
      gap: 8,
      fill: opts.disabled ? tokens.surface : tokens.bg,
      stroke: opts.error ? tokens.destructive : tokens.border,
      radius: 6
    });
    text(inputBox, {
      value,
      size: 14,
      color: tokens.muted,
      weight: "Regular",
      fillWidth: true
    });
    if (opts.multi) {
      const spacer = box(inputBox, {
        name: "Writing space",
        mode: "VERTICAL",
        w: 100,
        h: 48,
        fillWidth: true,
        gap: 0
      });
      spacer.resize(100, 48);
    }
    if (opts.error || opts.helper) {
      text(group, {
        value: opts.error || opts.helper || "",
        size: 12,
        color: opts.error ? tokens.destructive : tokens.muted,
        weight: "Regular",
        fillWidth: true
      });
    }
    return group;
  }
  function headingNode(parent, tokens, title, subtitle, size = 22) {
    const wrap = box(parent, {
      name: "Header",
      mode: "VERTICAL",
      fillWidth: true,
      gap: 4
    });
    text(wrap, { value: title, size, color: tokens.fg, weight: "Semi Bold", fillWidth: true });
    if (subtitle) {
      text(wrap, { value: subtitle, size: 14, color: tokens.muted, weight: "Regular", fillWidth: true });
    }
  }
  function toggleRow(parent, tokens, title, enabled = true, subtitle) {
    const row = box(parent, {
      name: `Switch / ${title}`,
      mode: "HORIZONTAL",
      fillWidth: true,
      gap: 12,
      align: "SPACE_BETWEEN",
      counterAlign: "CENTER"
    });
    const copy = box(row, {
      name: "Label",
      mode: "VERTICAL",
      fillWidth: true,
      gap: 2
    });
    text(copy, { value: title, size: 14, color: tokens.fg, weight: "Medium", fillWidth: true });
    if (subtitle) {
      text(copy, { value: subtitle, size: 12, color: tokens.muted, weight: "Regular", fillWidth: true });
    }
    const track = box(row, {
      name: `Track / ${enabled ? "On" : "Off"}`,
      mode: "HORIZONTAL",
      w: 40,
      h: 24,
      padding: 3,
      gap: 0,
      fill: enabled ? tokens.fg : tokens.border,
      radius: 99,
      align: enabled ? "MAX" : "MIN",
      counterAlign: "CENTER"
    });
    const knob = figma.createEllipse();
    track.appendChild(knob);
    knob.name = "Thumb";
    knob.resize(18, 18);
    knob.fills = [paint(enabled ? tokens.inverse : tokens.bg)];
    return row;
  }
  function checkRow(parent, tokens, title, opts = {}) {
    const checked = opts.checked ?? true;
    const radio = opts.radio ?? false;
    const row = box(parent, {
      name: title,
      mode: "HORIZONTAL",
      fillWidth: true,
      gap: 10,
      counterAlign: opts.subtitle ? "MIN" : "CENTER"
    });
    const mark = box(row, {
      name: radio ? checked ? "Radio / Selected" : "Radio / Unselected" : checked ? "Checkbox / Checked" : "Checkbox / Unchecked",
      mode: "HORIZONTAL",
      w: 18,
      h: 18,
      gap: 0,
      fill: checked ? tokens.fg : tokens.bg,
      stroke: checked ? void 0 : tokens.border,
      radius: radio ? 99 : 4,
      align: "CENTER",
      counterAlign: "CENTER"
    });
    if (checked) {
      if (radio) {
        const dot = figma.createEllipse();
        mark.appendChild(dot);
        dot.name = "Dot";
        dot.resize(8, 8);
        dot.fills = [paint(tokens.inverse)];
      } else {
        text(mark, { value: "\u2713", size: 11, color: tokens.inverse, weight: "Semi Bold" });
      }
    }
    const copy = box(row, {
      name: "Copy",
      mode: "VERTICAL",
      fillWidth: true,
      gap: 2
    });
    text(copy, { value: title, size: 14, color: tokens.fg, weight: opts.subtitle ? "Medium" : "Regular", fillWidth: true });
    if (opts.subtitle) {
      text(copy, { value: opts.subtitle, size: 12, color: tokens.muted, weight: "Regular", fillWidth: true });
    }
    return row;
  }
  function badgeNode(parent, tokens, label, variant = "Default") {
    const fill = variant === "Default" ? tokens.fg : variant === "Destructive" ? tokens.destructive : variant === "Secondary" ? tokens.surface : tokens.bg;
    const fg = variant === "Default" ? tokens.inverse : variant === "Destructive" ? tokens.destructiveFg : tokens.fg;
    const b = box(parent, {
      name: `Badge / ${label}`,
      mode: "HORIZONTAL",
      hugWidth: true,
      padding: [4, 10],
      gap: 4,
      fill,
      stroke: variant === "Outline" ? tokens.border : void 0,
      radius: 99,
      align: "CENTER",
      counterAlign: "CENTER"
    });
    text(b, { value: label, size: 12, color: fg, weight: "Medium" });
    return b;
  }
  function tableNode(parent, tokens, rows) {
    const data = rows || [
      ["Invoice", "Status", "Amount"],
      ["INV-001", "Paid", "$250.00"],
      ["INV-002", "Pending", "$150.00"],
      ["INV-003", "Paid", "$350.00"]
    ];
    const tbl = box(parent, {
      name: "Table",
      mode: "VERTICAL",
      fillWidth: true,
      gap: 0,
      stroke: tokens.border,
      radius: 8,
      clips: true
    });
    data.forEach((values, i) => {
      const row = box(tbl, {
        name: i === 0 ? "Header row" : `Row ${i}`,
        mode: "HORIZONTAL",
        fillWidth: true,
        padding: [10, 12],
        gap: 8,
        fill: i === 0 ? tokens.surface : tokens.bg,
        counterAlign: "CENTER"
      });
      values.forEach((v, cIdx) => {
        text(row, {
          value: v,
          size: 12,
          color: i === 0 ? tokens.muted : tokens.fg,
          weight: i === 0 ? "Medium" : "Regular",
          fillWidth: true,
          align: cIdx === values.length - 1 ? "RIGHT" : "LEFT"
        });
      });
      if (i < data.length - 1) line(tbl, tokens.border);
    });
  }
  var STYLE_MAP;
  var init_figma_helpers = __esm({
    "src/plugin/figma-helpers.ts"() {
      "use strict";
      STYLE_MAP = {
        "style-minimal-kit": "minimal",
        "style-neumorphism-kit": "neumorphism",
        "style-glassmorphism-card": "glassmorphism",
        "style-brutalist-panel": "brutalist",
        "style-neobrutalist-card": "neobrutalism",
        "style-retro-pixel-ui": "pixel",
        "style-claymorphism-card": "claymorphism",
        "style-swiss-poster": "swiss",
        "style-editorial-card": "editorial",
        "style-material-surface": "material",
        "style-fluent-acrylic": "fluent",
        "style-ios-sheet": "ios",
        "style-android-material3": "android",
        "style-skeuomorphic-ctrl": "skeuomorphism",
        "style-y2k-chrome": "y2k",
        "style-cyberpunk-hud": "cyberpunk",
        "style-retro-terminal-ui": "retro-terminal",
        "style-aurora-glass": "aurora",
        "style-bento-showcase": "bento",
        "style-monochrome-grid": "monochrome"
      };
    }
  });

  // src/plugin/builders/chanhdai.ts
  function buildChanhDai(root, p, t) {
    const label = p.label;
    const v = p.variant;
    switch (p.item) {
      case "bookshelf": {
        outline(root, t.border);
        headingNode(root, t, label || "Bookshelf", "Curated design & engineering reading list.", 18);
        const shelf = box(root, "Shelf row", {
          mode: "HORIZONTAL",
          fillWidth: true,
          gap: 8,
          counterAlign: "MAX",
          wrap: true
        });
        const books = [
          { title: "The Design of Everyday Things", author: "Don Norman", spine: "#18181b", accent: "#fafafa" },
          { title: "Refactoring UI", author: "Adam Wathan", spine: "#0f172a", accent: "#38bdf8" },
          { title: "Grid Systems", author: "Josef M\xFCller-Brockmann", spine: "#b91c1c", accent: "#fef2f2" },
          { title: "Making Software", author: "Dan Hollick", spine: "#065f46", accent: "#ecfdf5" },
          { title: "Thinking with Type", author: "Ellen Lupton", spine: "#374151", accent: "#f9fafb" }
        ];
        books.forEach((b, idx) => {
          if (idx === 0 && v !== "Spines Row") {
            const cover = box(shelf, `Open cover / ${b.title}`, {
              mode: "VERTICAL",
              w: 112,
              h: 152,
              padding: 12,
              gap: 6,
              fill: b.spine,
              radius: 6,
              align: "SPACE_BETWEEN"
            });
            text(cover, { value: b.title, size: 12, color: b.accent, weight: "Semi Bold", fillWidth: true });
            text(cover, { value: b.author, size: 10, color: b.accent, fillWidth: true });
          } else {
            const spine = box(shelf, `Spine / ${b.title}`, {
              mode: "VERTICAL",
              w: 32,
              h: 138,
              padding: [10, 4],
              fill: b.spine,
              radius: 4,
              align: "CENTER",
              counterAlign: "CENTER"
            });
            text(spine, { value: b.title.slice(0, 12), size: 9, color: b.accent, weight: "Medium", align: "CENTER" });
          }
        });
        if (v !== "Spines Row") {
          const meta = box(root, "Active book metadata", {
            mode: "HORIZONTAL",
            fillWidth: true,
            padding: 12,
            gap: 10,
            fill: t.surface,
            radius: 8,
            align: "SPACE_BETWEEN",
            counterAlign: "CENTER"
          });
          const info = box(meta, "Copy", { mode: "VERTICAL", fillWidth: true, gap: 2 });
          text(info, { value: "The Design of Everyday Things", size: 13, color: t.fg, weight: "Semi Bold", fillWidth: true });
          text(info, { value: "Don Norman \xB7 Revised Edition", size: 12, color: t.muted, fillWidth: true });
          badgeNode(meta, t, "Reading", "Outline");
        }
        return true;
      }
      case "apple-carousel": {
        const isDark = v !== "Light Feature";
        const cardFill = isDark ? "#18181b" : "#f4f4f5";
        const cardText = isDark ? "#fafafa" : "#09090b";
        const cardMuted = isDark ? "#a1a1aa" : "#52525b";
        const card = box(root, "Featured card", {
          mode: "VERTICAL",
          fillWidth: true,
          padding: 22,
          gap: 10,
          fill: cardFill,
          radius: 20
        });
        text(card, { value: "PERFORMANCE", size: 11, color: cardMuted, weight: "Semi Bold", fillWidth: true });
        text(card, { value: label || "Blazing fast components built for modern teams.", size: 20, color: cardText, weight: "Semi Bold", fillWidth: true });
        const previewBox = box(card, "Visual stage", { mode: "VERTICAL", fillWidth: true, h: 88, fill: isDark ? "#27272a" : "#e4e4e7", radius: 12, align: "CENTER", counterAlign: "CENTER" });
        text(previewBox, { value: "\u2726  Apple-style showcase slot", size: 12, color: cardMuted });
        const ctrl = box(root, "Carousel controls", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
        const dots = box(ctrl, "Dots", { mode: "HORIZONTAL", hugWidth: true, gap: 6 });
        [true, false, false].forEach((act) => {
          const d = figma.createRectangle();
          dots.appendChild(d);
          d.name = act ? "Active dot" : "Dot";
          d.resize(act ? 20 : 6, 6);
          d.cornerRadius = 99;
          d.fills = [paint(act ? t.fg : t.border)];
        });
        const arrows = box(ctrl, "Arrows", { mode: "HORIZONTAL", hugWidth: true, gap: 6 });
        buttonNode(arrows, t, "\u2039", { style: "outline", hugWidth: true, size: "sm" });
        buttonNode(arrows, t, "\u203A", { style: "outline", hugWidth: true, size: "sm" });
        return true;
      }
      case "code-block-command": {
        const card = box(root, "Command block", { mode: "VERTICAL", fillWidth: true, gap: 0, fill: t.surface, stroke: t.border, radius: 8, clips: true });
        const hdr = box(card, "Managers", { mode: "HORIZONTAL", fillWidth: true, padding: [8, 12], fill: t.bg, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
        const tabs = box(hdr, "Tabs", { mode: "HORIZONTAL", hugWidth: true, gap: 6 });
        ["pnpm", "npm", "yarn", "bun"].forEach((pm) => {
          const active = (v || "pnpm") === pm;
          const pill = box(tabs, pm, { mode: "HORIZONTAL", hugWidth: true, padding: [3, 8], fill: active ? t.surface : void 0, radius: 5 });
          text(pill, { value: pm, size: 12, color: active ? t.fg : t.muted, weight: active ? "Medium" : "Regular" });
        });
        badgeNode(hdr, t, "Copy", "Outline");
        line(card, t.border);
        const cmd = box(card, "Command line", { mode: "HORIZONTAL", fillWidth: true, padding: 12 });
        const prefix = v === "npm" ? "npx" : v === "bun" ? "bunx --bun" : "pnpm dlx";
        text(cmd, { value: label || `${prefix} shadcn@latest add @ncdai/bookshelf`, size: 12, color: t.fg, weight: "Medium", fillWidth: true });
        return true;
      }
      case "copy-button": {
        const row = box(root, "Copy button row", { mode: "HORIZONTAL", fillWidth: true });
        buttonNode(row, t, label || "\u29C9  Copy snippet", { style: v === "Ghost" ? "ghost" : "outline", hugWidth: true });
        return true;
      }
      case "consent-manager": {
        outline(root, t.border);
        headingNode(root, t, label || "Cookie preferences", "Manage your privacy and analytics settings.", 18);
        if (v !== "Minimal Banner") {
          toggleRow(root, t, "Essential cookies", true, "Required for core site navigation.");
          line(root, t.border);
          toggleRow(root, t, "Analytics", true, "Anonymous usage insights.");
          line(root, t.border);
          toggleRow(root, t, "Marketing", false, "Personalized announcements.");
        }
        const actions = box(root, "Consent actions", { mode: "HORIZONTAL", fillWidth: true, gap: 8 });
        buttonNode(actions, t, "Reject optional", { style: "outline", fillWidth: true });
        buttonNode(actions, t, "Accept all", { style: "primary", fillWidth: true });
        return true;
      }
      case "github-contributions": {
        outline(root, t.border);
        const hdr = box(root, "Header", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
        text(hdr, { value: label || "1,248 contributions in the last year", size: 13, color: t.fg, weight: "Semi Bold", fillWidth: true });
        badgeNode(hdr, t, "Less \u25A0\u25A0\u25A0\u25A0 More", "Secondary");
        const weeks = v === "24-Week Wide" ? 20 : 14;
        const grid = box(root, "Contribution grid", { mode: "HORIZONTAL", fillWidth: true, gap: 3 });
        const shades = t.dark ? ["#18181b", "#14532d", "#15803d", "#22c55e", "#4ade80"] : ["#f4f4f5", "#bbf7d0", "#86efac", "#22c55e", "#15803d"];
        for (let w = 0; w < weeks; w++) {
          const col = box(grid, `Week ${w + 1}`, { mode: "VERTICAL", fillWidth: true, gap: 3 });
          for (let d = 0; d < 7; d++) {
            const cell = figma.createRectangle();
            col.appendChild(cell);
            cell.name = `Day ${d}`;
            cell.resize(12, 12);
            cell.layoutSizingHorizontal = "FILL";
            cell.cornerRadius = 2;
            const level = (w * 3 + d * 5) % 5;
            cell.fills = [paint(shades[level])];
          }
        }
        return true;
      }
      case "github-stars": {
        const row = box(root, "Stars row", { mode: "HORIZONTAL", fillWidth: true });
        const pill = box(row, "GitHub stars", { mode: "HORIZONTAL", hugWidth: true, padding: [7, 12], gap: 8, fill: t.bg, stroke: t.border, radius: 99 });
        text(pill, { value: "\u2605", size: 13, color: t.fg });
        text(pill, { value: label || (v === "With Repo Name" ? "ui / components" : "Star"), size: 13, color: t.fg, weight: "Medium" });
        line(pill, t.border, 16, true);
        text(pill, { value: "4.2k", size: 12, color: t.muted, weight: "Semi Bold" });
        return true;
      }
      case "ipod-classic": {
        const bodyFill = v === "Graphite" ? "#27272a" : "#e4e4e7";
        const bodyText = v === "Graphite" ? "#fafafa" : "#18181b";
        const device = box(root, "iPod Classic", {
          mode: "VERTICAL",
          w: 220,
          padding: 16,
          gap: 18,
          fill: bodyFill,
          stroke: t.border,
          radius: 20,
          counterAlign: "CENTER"
        });
        const screen = box(device, "Screen", { mode: "VERTICAL", fillWidth: true, padding: 10, gap: 6, fill: "#0f172a", radius: 8 });
        text(screen, { value: "Now Playing", size: 10, color: "#94a3b8", weight: "Semi Bold", fillWidth: true });
        text(screen, { value: label || "Midnight City", size: 13, color: "#f8fafc", weight: "Semi Bold", fillWidth: true });
        text(screen, { value: "M83 \xB7 Hurry Up, We\u2019re Dreaming", size: 10, color: "#94a3b8", fillWidth: true });
        const wheel = box(device, "Click wheel", { mode: "VERTICAL", w: 128, h: 128, fill: v === "Graphite" ? "#18181b" : "#ffffff", stroke: t.border, radius: 99, align: "CENTER", counterAlign: "CENTER" });
        const center = box(wheel, "Center button", { mode: "HORIZONTAL", w: 44, h: 44, fill: bodyFill, radius: 99, align: "CENTER", counterAlign: "CENTER" });
        text(center, { value: "\u25B6\u275A\u275A", size: 10, color: bodyText });
        return true;
      }
      case "payment-card": {
        const obsidian = v !== "Minimal Light";
        const cBg = obsidian ? "#09090b" : "#fafafa";
        const cFg = obsidian ? "#fafafa" : "#09090b";
        const cMuted = obsidian ? "#a1a1aa" : "#71717a";
        const card = box(root, "Payment card", {
          mode: "VERTICAL",
          fillWidth: true,
          padding: 20,
          gap: 24,
          fill: cBg,
          stroke: t.border,
          radius: 14
        });
        const top = box(card, "Top", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
        const chip = figma.createRectangle();
        top.appendChild(chip);
        chip.name = "EMV Chip";
        chip.resize(34, 24);
        chip.cornerRadius = 5;
        chip.fills = [paint("#d4d4d8")];
        text(top, { value: "VISA", size: 15, color: cFg, weight: "Semi Bold" });
        text(card, { value: "\u2022\u2022\u2022\u2022  \u2022\u2022\u2022\u2022  \u2022\u2022\u2022\u2022  4242", size: 18, color: cFg, weight: "Medium", fillWidth: true });
        const bot = box(card, "Holder row", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN" });
        text(bot, { value: label || "ALEX MORGAN", size: 12, color: cMuted, weight: "Medium" });
        text(bot, { value: "12/29", size: 12, color: cMuted, weight: "Medium" });
        return true;
      }
      case "pull-quote": {
        const row = box(root, "Pull quote", {
          mode: "HORIZONTAL",
          fillWidth: true,
          padding: [8, 12],
          gap: 14,
          align: v === "Centered" ? "CENTER" : "MIN"
        });
        if (v !== "Centered") {
          const bar = figma.createRectangle();
          row.appendChild(bar);
          bar.name = "Accent line";
          bar.resize(3, 64);
          bar.cornerRadius = 99;
          bar.fills = [paint(t.fg)];
        }
        const copy = box(row, "Quote copy", { mode: "VERTICAL", fillWidth: true, gap: 6 });
        text(copy, {
          value: label || "\u201CSimplicity is about subtracting the obvious and adding the meaningful.\u201D",
          size: 16,
          color: t.fg,
          weight: "Medium",
          align: v === "Centered" ? "CENTER" : "LEFT",
          fillWidth: true
        });
        text(copy, {
          value: "\u2014 John Maeda, The Laws of Simplicity",
          size: 12,
          color: t.muted,
          align: v === "Centered" ? "CENTER" : "LEFT",
          fillWidth: true
        });
        return true;
      }
      case "slide-to-unlock": {
        const unlocked = v === "Unlocked";
        const track = box(root, "Slide track", {
          mode: "HORIZONTAL",
          fillWidth: true,
          padding: 4,
          gap: 12,
          fill: unlocked ? t.successBg : t.surface,
          stroke: unlocked ? t.success : t.border,
          radius: 99,
          align: unlocked ? "MAX" : "MIN",
          counterAlign: "CENTER"
        });
        if (unlocked) {
          text(track, { value: label || "Unlocked \u2713", size: 13, color: t.success, weight: "Semi Bold", align: "CENTER", fillWidth: true });
        }
        const knob = box(track, "Knob", { mode: "HORIZONTAL", w: 38, h: 38, fill: t.bg, stroke: t.border, radius: 99, align: "CENTER", counterAlign: "CENTER" });
        text(knob, { value: unlocked ? "\u2713" : "\u2192", size: 15, color: unlocked ? t.success : t.fg, weight: "Semi Bold" });
        if (!unlocked) {
          text(track, { value: label || "Slide to unlock", size: 13, color: t.muted, weight: "Medium", align: "CENTER", fillWidth: true });
        }
        return true;
      }
      case "status-button": {
        const stateText = v === "Loading" ? "\u25CC  Deploying\u2026" : v === "Error" ? "\u2715  Deploy failed" : v === "Idle" ? "Deploy changes" : "\u2713  Deployed";
        const style = v === "Error" ? "destructive" : v === "Idle" ? "primary" : "outline";
        buttonNode(root, t, label || stateText, { style, fillWidth: true });
        return true;
      }
      case "testimonial": {
        outline(root, t.border);
        const hdr = box(root, "Author", { mode: "HORIZONTAL", fillWidth: true, gap: 10, counterAlign: "CENTER" });
        const av = box(hdr, "Avatar", { mode: "HORIZONTAL", w: 38, h: 38, fill: t.surface, radius: 99, align: "CENTER", counterAlign: "CENTER" });
        text(av, { value: "SL", size: 12, color: t.fg, weight: "Semi Bold" });
        const meta = box(hdr, "Meta", { mode: "VERTICAL", fillWidth: true, gap: 2 });
        text(meta, { value: "Samira Lin  \u2713", size: 13, color: t.fg, weight: "Semi Bold", fillWidth: true });
        text(meta, { value: "@samiralin \xB7 Staff Designer", size: 12, color: t.muted, fillWidth: true });
        text(root, {
          value: label || "\u201CHaving editable Figma components synced with our UI tokens saved our design team hours every week.\u201D",
          size: 14,
          color: t.fg,
          fillWidth: true
        });
        return true;
      }
      case "testimonials-marquee": {
        const mode = v === "Stacked" ? "VERTICAL" : "HORIZONTAL";
        const wrap = box(root, "Marquee strip", { mode, fillWidth: true, gap: 10 });
        [
          ["Samira L.", "\u201CClean Auto Layout out of the box.\u201D"],
          ["Devon K.", "\u201CSeamless light and dark tokens.\u201D"]
        ].forEach(([author, quote]) => {
          const card = box(wrap, author, { mode: "VERTICAL", fillWidth: true, padding: 14, gap: 6, fill: t.bg, stroke: t.border, radius: 10 });
          text(card, { value: quote, size: 13, color: t.fg, fillWidth: true });
          text(card, { value: author, size: 11, color: t.muted, weight: "Medium", fillWidth: true });
        });
        return true;
      }
      case "theme-switcher": {
        const active = v || "System";
        const row = box(root, "Theme switcher", { mode: "HORIZONTAL", hugWidth: true, padding: 4, gap: 4, fill: t.surface, stroke: t.border, radius: 99 });
        [
          ["System", "\u25D0"],
          ["Light", "\u2600"],
          ["Dark", "\u263E"]
        ].forEach(([modeName, icon]) => {
          const pill = box(row, modeName, { mode: "HORIZONTAL", hugWidth: true, padding: [5, 10], gap: 5, fill: active === modeName ? t.bg : void 0, radius: 99 });
          text(pill, { value: `${icon} ${modeName}`, size: 12, color: active === modeName ? t.fg : t.muted, weight: active === modeName ? "Medium" : "Regular" });
        });
        return true;
      }
      case "work-experience": {
        outline(root, t.border);
        const hdr = box(root, "Role header", { mode: "HORIZONTAL", fillWidth: true, gap: 10, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
        const titleCol = box(hdr, "Role", { mode: "VERTICAL", fillWidth: true, gap: 2 });
        text(titleCol, { value: label || "Senior Design Engineer", size: 15, color: t.fg, weight: "Semi Bold", fillWidth: true });
        text(titleCol, { value: "Studio Craft \xB7 Full-time", size: 13, color: t.muted, fillWidth: true });
        badgeNode(hdr, t, "2024 \u2013 Present", "Secondary");
        if (v !== "Summary") {
          text(root, { value: "\u2022 Architected a 90-component design system in Figma and React.", size: 13, color: t.fg, fillWidth: true });
          text(root, { value: "\u2022 Improved component resize fidelity with strict Auto Layout tokens.", size: 13, color: t.fg, fillWidth: true });
          const tags = box(root, "Stack tags", { mode: "HORIZONTAL", fillWidth: true, gap: 6, wrap: true });
          ["TypeScript", "Figma API", "React", "Tailwind"].forEach((s) => badgeNode(tags, t, s, "Outline"));
        }
        return true;
      }
      case "share-menu": {
        buttonNode(root, t, label || "\u2197  Share component", { style: "outline", hugWidth: true });
        if (v !== "Button Only") {
          const menu = box(root, "Share popover", { mode: "VERTICAL", fillWidth: true, padding: 6, gap: 2, fill: t.bg, stroke: t.border, radius: 8 });
          ["Copy link", "Share on X", "Share on LinkedIn", "Send via email"].forEach((act) => {
            const r = box(menu, act, { mode: "HORIZONTAL", fillWidth: true, padding: [7, 10] });
            text(r, { value: act, size: 13, color: t.fg, fillWidth: true });
          });
        }
        return true;
      }
      case "toc-minimap": {
        outline(root, t.border);
        text(root, { value: label || "On this page", size: 12, color: t.fg, weight: "Semi Bold", fillWidth: true });
        ["Overview", "Installation", "Responsive tokens", "Examples", "API reference"].forEach((sec, i) => {
          const row = box(root, sec, { mode: "HORIZONTAL", fillWidth: true, padding: [3, 0, 3, i === 2 ? 8 : 0], gap: 8, counterAlign: "CENTER" });
          const indicator = figma.createRectangle();
          row.appendChild(indicator);
          indicator.name = "Indicator";
          indicator.resize(i === 1 ? 14 : 8, 2);
          indicator.fills = [paint(i === 1 ? t.fg : t.border)];
          if (v !== "Minimap Bars") {
            text(row, { value: sec, size: 12, color: i === 1 ? t.fg : t.muted, weight: i === 1 ? "Medium" : "Regular", fillWidth: true });
          }
        });
        return true;
      }
      case "swipe-actions": {
        const row = box(root, "Swipe actions row", {
          mode: "HORIZONTAL",
          fillWidth: true,
          padding: [10, 12],
          gap: 10,
          fill: t.bg,
          stroke: t.border,
          radius: 12,
          align: "SPACE_BETWEEN",
          counterAlign: "CENTER"
        });
        const content = box(row, "Item copy", { mode: "VERTICAL", fillWidth: true, gap: 2 });
        text(content, { value: label || "Design review meeting", size: 13, color: t.fg, weight: "Medium", fillWidth: true });
        text(content, { value: "Tomorrow at 10:00 AM", size: 11, color: t.muted, fillWidth: true });
        if (v !== "Closed") {
          const actions = box(row, "Action pills", { mode: "HORIZONTAL", hugWidth: true, gap: 6, counterAlign: "CENTER" });
          const editPill = box(actions, "Edit", {
            mode: "HORIZONTAL",
            hugWidth: true,
            padding: [6, 10],
            fill: t.surface,
            radius: 8,
            align: "CENTER",
            counterAlign: "CENTER"
          });
          text(editPill, { value: "\u270E Edit", size: 11, color: t.fg, weight: "Medium" });
          const delPill = box(actions, "Delete", {
            mode: "HORIZONTAL",
            hugWidth: true,
            padding: [6, 10],
            fill: t.dark ? "#450a0a" : "#fee2e2",
            radius: 8,
            align: "CENTER",
            counterAlign: "CENTER"
          });
          text(delPill, { value: "\u2715 Delete", size: 11, color: t.destructive, weight: "Medium" });
        }
        return true;
      }
      case "react-wheel-picker": {
        outline(root, t.border);
        const opts = v === "Time / Unit" ? ["08:30 AM", "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM"] : ["React", "Vue", "Next.js", "Svelte", "Astro"];
        opts.forEach((opt, idx) => {
          const active = idx === 2;
          const row = box(root, opt, { mode: "HORIZONTAL", fillWidth: true, padding: [8, 12], fill: active ? t.surface : void 0, radius: 6, align: "CENTER" });
          text(row, { value: active && label ? label : opt, size: active ? 15 : 13, color: active ? t.fg : t.muted, weight: active ? "Semi Bold" : "Regular", align: "CENTER", fillWidth: true });
        });
        return true;
      }
      case "lightbox": {
        outline(root, t.border);
        const hdr = box(root, "Topbar", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
        text(hdr, { value: label || "Preview \xB7 1 / 4", size: 12, color: t.muted, weight: "Medium", fillWidth: true });
        text(hdr, { value: "\u2715", size: 13, color: t.muted });
        const stage = box(root, "Image stage", { mode: "VERTICAL", fillWidth: true, h: 150, fill: t.surface, radius: 8, align: "CENTER", counterAlign: "CENTER" });
        text(stage, { value: "\u25EB  High-resolution media slot", size: 13, color: t.muted });
        const foot = box(root, "Caption", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
        text(foot, { value: "Component architecture preview", size: 12, color: t.fg, fillWidth: true });
        buttonNode(foot, t, "Next \u203A", { style: "outline", hugWidth: true, size: "sm" });
        return true;
      }
      case "line-nav": {
        const bar = box(root, "Line nav", { mode: "HORIZONTAL", fillWidth: true, gap: 18, wrap: true });
        const items = v === "5 Items" ? ["Overview", "Components", "Blocks", "Themes", "Docs"] : ["Overview", "Components", "Blocks", "Docs"];
        items.forEach((item, idx) => {
          const col = box(bar, item, { mode: "VERTICAL", hugWidth: true, padding: [4, 0], gap: 6 });
          text(col, { value: item, size: 13, color: idx === 1 ? t.fg : t.muted, weight: idx === 1 ? "Semi Bold" : "Medium" });
          if (idx === 1) line(col, t.fg, 60);
        });
        line(root, t.border);
        return true;
      }
      case "glow-card-grid": {
        const cards = [
          ["Responsive", "Fill & Hug Auto Layout out of the box."],
          ["Themeable", "Switch Light and Dark palettes in one click."],
          ["Modular", "Designed to scale beyond 300 components."],
          ["Editable", "Pure local Figma frames, never flat images."]
        ];
        if (v === "Single Column") {
          cards.forEach(([title, desc]) => {
            const c = box(root, title, { mode: "VERTICAL", fillWidth: true, padding: 14, gap: 4, fill: t.bg, stroke: t.border, radius: 10 });
            text(c, { value: title, size: 14, color: t.fg, weight: "Semi Bold", fillWidth: true });
            text(c, { value: desc, size: 12, color: t.muted, fillWidth: true });
          });
        } else {
          for (let i = 0; i < cards.length; i += 2) {
            const row = box(root, `Row ${i / 2 + 1}`, { mode: "HORIZONTAL", fillWidth: true, gap: 10 });
            cards.slice(i, i + 2).forEach(([title, desc], j) => {
              const c = box(row, title, { mode: "VERTICAL", fillWidth: true, padding: 14, gap: 4, fill: t.bg, stroke: i === 0 && j === 0 ? t.fg : t.border, radius: 10 });
              text(c, { value: title, size: 14, color: t.fg, weight: "Semi Bold", fillWidth: true });
              text(c, { value: desc, size: 12, color: t.muted, fillWidth: true });
            });
          }
        }
        return true;
      }
      case "timescale": {
        outline(root, t.border);
        text(root, { value: label || (v === "Hours" ? "14:00 UTC" : "2026"), size: 16, color: t.fg, weight: "Semi Bold", align: "CENTER", fillWidth: true });
        const ruler = box(root, "Ruler ticks", { mode: "HORIZONTAL", fillWidth: true, gap: 6, align: "SPACE_BETWEEN", counterAlign: "MAX" });
        const ticks = v === "Hours" ? ["10:00", "12:00", "14:00", "16:00", "18:00"] : ["2022", "2023", "2024", "2025", "2026"];
        ticks.forEach((tk, idx) => {
          const col = box(ruler, tk, { mode: "VERTICAL", fillWidth: true, gap: 4, counterAlign: "CENTER" });
          const bar = figma.createRectangle();
          col.appendChild(bar);
          bar.name = "Tick";
          bar.resize(idx === 2 ? 3 : 1, idx === 2 ? 22 : 12);
          bar.fills = [paint(idx === 2 ? t.fg : t.border)];
          text(col, { value: tk, size: 10, color: idx === 2 ? t.fg : t.muted, weight: idx === 2 ? "Semi Bold" : "Regular", align: "CENTER", fillWidth: true });
        });
        return true;
      }
      case "carbon-ads": {
        const card = box(root, "Sponsored card", { mode: "HORIZONTAL", fillWidth: true, padding: 12, gap: 12, fill: t.surfaceHover, stroke: t.border, radius: 8, counterAlign: "CENTER" });
        const thumb = box(card, "Thumb", { mode: "HORIZONTAL", w: 68, h: 52, fill: t.surface, stroke: t.border, radius: 6, align: "CENTER", counterAlign: "CENTER" });
        text(thumb, { value: "AD", size: 11, color: t.muted, weight: "Semi Bold" });
        const copy = box(card, "Copy", { mode: "VERTICAL", fillWidth: true, gap: 3 });
        text(copy, { value: label || "Build faster with modern component primitives.", size: 12, color: t.fg, weight: "Medium", fillWidth: true });
        text(copy, { value: "Sponsored placement", size: 10, color: t.muted, fillWidth: true });
        return true;
      }
      default:
        return false;
    }
  }
  var init_chanhdai2 = __esm({
    "src/plugin/builders/chanhdai.ts"() {
      "use strict";
      init_figma_helpers();
    }
  });

  // src/plugin/builders/creative-devtools-assets.ts
  function cardShell(root, t, name, pad = 18, gap = 12) {
    return box(root, name, {
      mode: "VERTICAL",
      fillWidth: true,
      padding: pad,
      gap,
      fill: t.bg,
      stroke: t.border,
      radius: t.radiusCard ?? 12
    });
  }
  function statCell(parent, t, k, v, sub) {
    const c = box(parent, `Stat / ${k}`, {
      mode: "VERTICAL",
      fillWidth: true,
      padding: 12,
      gap: 3,
      fill: t.surface,
      stroke: t.border,
      radius: t.radiusSm ?? 8
    });
    text(c, { value: k, size: 11, color: t.muted, weight: "Medium", fillWidth: true });
    text(c, { value: v, size: 18, color: t.fg, weight: "Semi Bold", fillWidth: true });
    if (sub) text(c, { value: sub, size: 11, color: t.success, weight: "Medium", fillWidth: true });
    return c;
  }
  function nodePill(parent, t, labelTxt, fillCol, textCol) {
    const p = box(parent, labelTxt, {
      mode: "HORIZONTAL",
      hugWidth: true,
      padding: [8, 12],
      gap: 6,
      fill: fillCol || t.surface,
      stroke: t.border,
      radius: 8,
      align: "CENTER",
      counterAlign: "CENTER"
    });
    text(p, { value: labelTxt, size: 12, color: textCol || t.fg, weight: "Semi Bold" });
    return p;
  }
  function buildCreativeDevtoolsAssets(root, p, t) {
    const id = p.item;
    const entry = getEntryById(id);
    if (!entry) return false;
    const label = p.label;
    const v = p.variant;
    if (id === "announcement-strip") {
      const strip = box(root, "Announcement Strip", {
        mode: "HORIZONTAL",
        fillWidth: true,
        padding: [10, 18],
        gap: 12,
        fill: t.fg,
        radius: t.radiusSm ?? 8,
        align: "SPACE_BETWEEN",
        counterAlign: "CENTER"
      });
      const left = box(strip, "Copy", { mode: "HORIZONTAL", fillWidth: true, gap: 10, counterAlign: "CENTER" });
      badgeNode(left, { ...t, fg: t.blue, inverse: "#ffffff" }, v || "New");
      text(left, { value: label || "Component shelf v3.0 \u2014 790+ editable Auto Layout assets now live", size: 13, color: t.inverse, weight: "Medium", fillWidth: true });
      text(strip, { value: "Explore \u2192", size: 12, color: t.inverse, weight: "Semi Bold" });
      return true;
    }
    if (id === "split-hero" || id === "video-hero" || id === "alternating-features" || id === "sticky-feature-section" || id === "screenshot-showcase" || id === "app-showcase" || id === "browser-gallery" || id === "device-showcase" || id === "before-after-section" || id === "faq-accordion-section") {
      const darkHero = id === "video-hero";
      const bgCol = darkHero ? "#09090b" : t.bg;
      const fgCol = darkHero ? "#fafafa" : t.fg;
      const mutCol = darkHero ? "#a1a1aa" : t.muted;
      const sec = box(root, entry.name, {
        mode: "VERTICAL",
        fillWidth: true,
        padding: 24,
        gap: 18,
        fill: bgCol,
        stroke: t.border,
        radius: t.radiusCard ?? 12
      });
      const top = box(sec, "Hero Header", { mode: "VERTICAL", fillWidth: true, gap: 8 });
      badgeNode(top, t, v || entry.name, darkHero ? "Secondary" : "Outline");
      text(top, { value: label || entry.name, size: 22, color: fgCol, weight: "Semi Bold", fillWidth: true });
      text(top, { value: entry.description, size: 13, color: mutCol, fillWidth: true });
      if (id === "faq-accordion-section") {
        ;
        [
          ["Are these real editable Figma components?", "Yes \u2014 every component uses nested Auto Layout frames, strokes, and editable text nodes."],
          ["Do they support Light and Dark themes?", "All 790+ components adapt to Light, Dark, and 21 visual aesthetic presets."]
        ].forEach(([q, a], idx) => {
          const qa = box(sec, q, { mode: "VERTICAL", fillWidth: true, padding: 12, gap: 4, fill: t.surface, stroke: t.border, radius: 8 });
          text(qa, { value: `${idx === 0 && p.state !== "Collapsed" ? "\u25BE" : "\u25B8"}  ${q}`, size: 13, color: t.fg, weight: "Semi Bold", fillWidth: true });
          if (idx === 0 && p.state !== "Collapsed") text(qa, { value: a, size: 12, color: t.muted, fillWidth: true });
        });
        return true;
      }
      const row = box(sec, "Showcase Stage", { mode: "HORIZONTAL", fillWidth: true, gap: 12 });
      const left = box(row, "Panel Left", {
        mode: "VERTICAL",
        fillWidth: true,
        padding: 16,
        gap: 8,
        fill: darkHero ? "#18181b" : t.surface,
        stroke: darkHero ? "#27272a" : t.border,
        radius: 10
      });
      text(left, { value: id === "before-after-section" ? "\u2715 Before: Manual Frames" : "Workspace View", size: 14, color: fgCol, weight: "Semi Bold", fillWidth: true });
      text(left, { value: "Auto Layout Fill & Hug sizing across responsive breakpoints.", size: 12, color: mutCol, fillWidth: true });
      const right = box(row, "Panel Right", {
        mode: "VERTICAL",
        fillWidth: true,
        padding: 16,
        gap: 8,
        fill: darkHero ? "#18181b" : t.blueBg,
        stroke: darkHero ? "#27272a" : t.blue,
        radius: 10
      });
      text(right, { value: id === "before-after-section" ? "\u2713 After: 1-Click Shelf" : "Live Preview Stage", size: 14, color: fgCol, weight: "Semi Bold", fillWidth: true });
      text(right, { value: "Synced with tokens, variants, and custom widths.", size: 12, color: darkHero ? "#a1a1aa" : t.blue, fillWidth: true });
      const ctas = box(sec, "Actions", { mode: "HORIZONTAL", hugWidth: true, gap: 8 });
      buttonNode(ctas, t, "Get Started", { style: "primary", hugWidth: true });
      buttonNode(ctas, t, "Watch Demo", { style: "outline", hugWidth: true });
      return true;
    }
    if (id === "logo-marquee" || id === "brand-ticker" || id === "feature-slider" || id === "feature-bento" || id === "client-logo-section" || id === "counter-section" || id === "company-timeline" || id === "team-carousel" || id === "partner-showcase") {
      const card = cardShell(root, t, entry.name, 20, 14);
      headingNode(card, t, label || entry.name, entry.description.split(".")[0], 17);
      if (id === "logo-marquee" || id === "brand-ticker" || id === "client-logo-section" || id === "partner-showcase") {
        const strip = box(card, "Logo Grid", { mode: "HORIZONTAL", fillWidth: true, gap: 10, wrap: true });
        ["Acme Cloud", "Northstar", "Vortex AI", "LinearLabs", "RayStudio"].forEach((brand) => {
          nodePill(strip, t, `\u2756  ${brand}`, t.surface, t.fg);
        });
        return true;
      }
      const cols = box(card, "Columns", { mode: "HORIZONTAL", fillWidth: true, gap: 10 });
      if (id === "team-carousel") {
        ;
        ["Maya Chen \xB7 Design Lead", "Liam Park \xB7 Staff Eng", "Nora Diaz \xB7 PM"].forEach((member) => statCell(cols, t, "Team", member.split(" \xB7 ")[0], member.split(" \xB7 ")[1]));
      } else if (id === "company-timeline") {
        ;
        ["2023", "2024", "2025", "2026"].forEach((yr, idx) => statCell(cols, t, yr, ["Founded", "Seed", "v2.0", "Global"][idx], "Milestone \u2713"));
      } else {
        statCell(cols, t, "Metric 01", "99.98%", "Production SLA");
        statCell(cols, t, "Metric 02", "790+", "Editable Assets");
        statCell(cols, t, "Metric 03", "4.9 \u2605", "Designer Rating");
      }
      return true;
    }
    if (id === "social-post" || id === "social-image-grid" || id === "reel-card" || id === "story-list" || id === "story-viewer" || id === "story-progress" || id === "story-editor-toolbar" || id === "social-profile-stats" || id === "follow-button" || id === "suggested-users" || id === "hashtag-card" || id === "trending-topics" || id === "social-comment-input" || id === "post-engagement" || id === "repost-card" || id === "saved-collections" || id === "creator-subscription" || id === "live-stream-badge" || id === "livestream-viewers" || id === "social-analytics-card") {
      if (id === "follow-button" || id === "live-stream-badge") {
        const labelBtn = id === "live-stream-badge" ? label || "\u25CF LIVE \xB7 2.4k watching" : label || (v || "Follow +");
        buttonNode(root, t, labelBtn, { style: id === "live-stream-badge" ? "destructive" : v === "Following" ? "outline" : "primary", hugWidth: true });
        return true;
      }
      if (id === "story-progress") {
        const bar = box(root, "Story Segments", { mode: "HORIZONTAL", fillWidth: true, gap: 6, padding: 8, fill: "#18181b", radius: 99 });
        [100, 100, 48, 0].forEach((pct) => {
          const seg = box(bar, "Segment", { mode: "HORIZONTAL", fillWidth: true, h: 4, fill: pct > 0 ? "#ffffff" : "#52525b", fillOpacity: pct === 0 ? 0.5 : 1, radius: 99 });
        });
        return true;
      }
      if (id === "story-list") {
        const row = cardShell(root, t, "Stories", 14, 10);
        const strip = box(row, "Circles", { mode: "HORIZONTAL", fillWidth: true, gap: 12, wrap: true });
        ["You +", "Maya", "Alex", "Studio", "Figma"].forEach((who, idx) => {
          const col = box(strip, who, { mode: "VERTICAL", hugWidth: true, gap: 4, counterAlign: "CENTER" });
          const ring = box(col, "Avatar Ring", { mode: "HORIZONTAL", w: 46, h: 46, fill: t.surface, stroke: idx < 3 ? t.blue : t.border, radius: 99, align: "CENTER", counterAlign: "CENTER" });
          ring.strokeWeight = 2;
          text(ring, { value: who[0], size: 15, color: t.fg, weight: "Semi Bold" });
          text(col, { value: who, size: 11, color: t.muted });
        });
        return true;
      }
      const card = cardShell(root, t, entry.name, 16, 12);
      const hdr = box(card, "Social Header", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
      text(hdr, { value: label || `@designstudio \xB7 ${entry.name}`, size: 14, color: t.fg, weight: "Semi Bold", fillWidth: true });
      badgeNode(hdr, t, v || "Verified", "Secondary");
      if (id === "social-image-grid" || id === "saved-collections") {
        const grid = box(card, "Media Tiles", { mode: "HORIZONTAL", fillWidth: true, gap: 6, wrap: true });
        [1, 2, 3].forEach((n) => {
          const tile = box(grid, `Tile ${n}`, { mode: "VERTICAL", fillWidth: true, h: 72, fill: t.surface, stroke: t.border, radius: 8, align: "CENTER", counterAlign: "CENTER" });
          text(tile, { value: `Shot ${n}`, size: 11, color: t.muted, weight: "Medium" });
        });
      } else if (id === "social-profile-stats" || id === "social-analytics-card") {
        const cols = box(card, "Metrics", { mode: "HORIZONTAL", fillWidth: true, gap: 8 });
        statCell(cols, t, "Posts", "248");
        statCell(cols, t, "Followers", "42.8k");
        statCell(cols, t, "Engagement", "6.4%");
      } else if (id === "trending-topics" || id === "suggested-users") {
        tableNode(card, t, [
          ["Topic / Account", "Category", "Volume"],
          ["#DesignSystems", "Design", "24.2k posts"],
          ["@figma_plugins", "Tools", "18.9k posts"]
        ]);
      } else {
        text(card, { value: entry.description, size: 13, color: t.fg, fillWidth: true });
        const bar = box(card, "Engagement Row", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
        text(bar, { value: "\u2661 1.4k   \u{1F4AC} 84   \u21BB 312", size: 12, color: t.muted, weight: "Medium" });
        buttonNode(bar, t, id === "creator-subscription" ? "Subscribe ($9/mo)" : "Reply", { style: "outline", size: "sm", hugWidth: true });
      }
      return true;
    }
    if (id === "album-cover-card" || id === "playlist-grid" || id === "music-track-row" || id === "playlist-header" || id === "now-playing-screen" || id === "mini-music-player" || id === "lyrics-viewer" || id === "music-queue" || id === "artist-header" || id === "artist-discography" || id === "album-tracklist" || id === "podcast-episode" || id === "podcast-header" || id === "music-mood-selector" || id === "audio-quality-selector" || id === "playback-speed-selector" || id === "sleep-timer" || id === "recently-played") {
      const card = cardShell(root, t, entry.name, 16, 12);
      if (id === "music-mood-selector" || id === "playback-speed-selector") {
        headingNode(card, t, label || entry.name, entry.description.split(".")[0], 15);
        const row = box(card, "Selector Pills", { mode: "HORIZONTAL", fillWidth: true, gap: 6, wrap: true });
        const pills = id === "playback-speed-selector" ? ["0.75x", "1.0x", "1.25x", "1.5x", "2.0x"] : ["Focus", "Chill", "Workout", "Synthwave", "Ambient"];
        pills.forEach((lblStr, idx) => buttonNode(row, t, lblStr, { style: idx === 1 ? "primary" : "outline", size: "sm", hugWidth: true }));
        return true;
      }
      const hdr = box(card, "Audio Header", { mode: "HORIZONTAL", fillWidth: true, gap: 12, counterAlign: "CENTER" });
      const art = box(hdr, "Cover Art", { mode: "HORIZONTAL", w: 54, h: 54, fill: t.blue, radius: 10, align: "CENTER", counterAlign: "CENTER" });
      text(art, { value: "\u266B", size: 22, color: "#ffffff", weight: "Semi Bold" });
      const meta = box(hdr, "Track Meta", { mode: "VERTICAL", fillWidth: true, gap: 2 });
      text(meta, { value: label || entry.name, size: 15, color: t.fg, weight: "Semi Bold", fillWidth: true });
      text(meta, { value: id.includes("podcast") ? "Design Systems FM \xB7 Episode 48 \xB7 38 min" : "Midnight Synthesis \xB7 Studio Sessions \xB7 03:42", size: 12, color: t.muted, fillWidth: true });
      buttonNode(hdr, t, "\u25B6", { style: "primary", hugWidth: true, size: "sm" });
      if (id === "album-tracklist" || id === "music-queue" || id === "playlist-grid") {
        tableNode(card, t, [
          ["#", "Title", "Time"],
          ["01", "Auto Layout Overture", "03:24"],
          ["02", "Midnight Grid", "04:12"],
          ["03", "Neon Tokens", "02:58"]
        ]);
      } else if (id === "lyrics-viewer") {
        text(card, { value: "Designing components at 2AM\nEvery frame snapping right in place", size: 15, color: t.fg, weight: "Semi Bold", fillWidth: true });
        text(card, { value: "Responsive widths from mobile out to desktop scale\u2026", size: 13, color: t.muted, fillWidth: true });
      } else {
        const bar = box(card, "Progress Scrubber", { mode: "HORIZONTAL", fillWidth: true, h: 6, fill: t.surface, radius: 99 });
        const fill = figma.createRectangle();
        bar.appendChild(fill);
        fill.name = "Played";
        fill.resize(160, 6);
        fill.cornerRadius = 99;
        fill.fills = [paint(t.blue)];
      }
      return true;
    }
    if (id === "repository-header" || id === "repository-stats" || id === "git-branch-selector" || id === "commit-history-item" || id === "git-commit-graph" || id === "pull-request-card" || id === "pull-request-review" || id === "code-review-comment" || id === "issue-detail-panel" || id === "issue-label-selector" || id === "contributor-grid" || id === "repository-file-tree" || id === "package-version-selector" || id === "api-request-builder" || id === "api-response-viewer" || id === "http-status-badge" || id === "environment-selector" || id === "deployment-card" || id === "build-pipeline" || id === "workflow-steps" || id === "server-resource-monitor" || id === "database-erd" || id === "sql-result-grid" || id === "extension-marketplace-card" || id === "terminal-tabs") {
      if (id === "http-status-badge") {
        const row = box(root, "HTTP Codes", { mode: "HORIZONTAL", hugWidth: true, gap: 8, wrap: true });
        badgeNode(row, t, "200 OK", "Default");
        badgeNode(row, t, "404 Not Found", "Outline");
        badgeNode(row, t, "500 Error", "Destructive");
        return true;
      }
      const card = cardShell(root, t, entry.name, 16, 12);
      const hdr = box(card, "Header", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
      text(hdr, { value: label || entry.name, size: 15, color: t.fg, weight: "Semi Bold", fillWidth: true });
      badgeNode(hdr, t, id.includes("pull-request") ? "Open #142" : id.includes("api") ? "POST 200 OK" : v || "main", "Secondary");
      if (id === "sql-result-grid" || id === "repository-file-tree" || id === "database-erd") {
        tableNode(card, t, [
          [id === "database-erd" ? "Column" : "Path / Query", "Type / Status", "Meta"],
          [id === "database-erd" ? "id (PK)" : "src/components/", "uuid \xB7 indexed", "2m ago"],
          [id === "database-erd" ? "workspace_id (FK)" : "package.json", "text \xB7 not null", "Verified"]
        ]);
      } else if (id === "build-pipeline" || id === "git-commit-graph") {
        const chain = box(card, "Pipeline Stages", { mode: "HORIZONTAL", fillWidth: true, gap: 8, wrap: true });
        ["Install \u2713", "Typecheck \u2713", "Build \u2713", "Deploy \u2713"].forEach((st) => nodePill(chain, t, st, t.successBg, t.success));
      } else if (id === "server-resource-monitor" || id === "repository-stats") {
        const grid = box(card, "Telemetry", { mode: "HORIZONTAL", fillWidth: true, gap: 8 });
        statCell(grid, t, id === "repository-stats" ? "Stars" : "CPU Load", id === "repository-stats" ? "14.2k" : "28%", "Healthy");
        statCell(grid, t, id === "repository-stats" ? "TypeScript" : "Memory", id === "repository-stats" ? "88.4%" : "4.2 GB", "Optimal");
      } else if (id === "api-request-builder") {
        fieldNode(card, t, "Endpoint URL", "https://api.component-shelf.dev/v1/tokens");
        buttonNode(card, t, "Send Request", { style: "primary", fillWidth: true });
      } else {
        text(card, { value: entry.description, size: 12, color: t.muted, fillWidth: true });
        const foot = box(card, "Action Row", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
        badgeNode(foot, t, id === "commit-history-item" ? "a4f9c21" : "Checks Passed \u2713", "Outline");
        buttonNode(foot, t, id === "pull-request-review" ? "Approve PR" : "Inspect", { style: "primary", size: "sm", hugWidth: true });
      }
      return true;
    }
    if (id === "flowchart" || id === "decision-tree" || id === "user-journey-map" || id === "user-flow-diagram" || id === "system-architecture" || id === "microservices-diagram" || id === "database-schema" || id === "uml-class-diagram" || id === "sequence-diagram" || id === "entity-relationship" || id === "mind-map" || id === "organization-chart" || id === "hierarchy-diagram" || id === "process-workflow" || id === "swimlane-diagram" || id === "venn-diagram" || id === "pyramid-diagram" || id === "circular-process" || id === "roadmap-diagram" || id === "funnel-diagram") {
      const card = cardShell(root, t, entry.name, 18, 14);
      headingNode(card, t, label || entry.name, entry.description.split(".")[0], 16);
      if (id === "pyramid-diagram" || id === "funnel-diagram") {
        const stages2 = id === "pyramid-diagram" ? ["Vision (L4)", "Architecture (L3)", "Patterns (L2)", "Tokens & Primitives (L1)"] : ["100% Impressions", "62% Sign Ups", "34% Activated", "14% Paid Customers"];
        const stack = box(card, "Tier Stack", { mode: "VERTICAL", fillWidth: true, gap: 6, counterAlign: "CENTER" });
        stages2.forEach((st, idx) => {
          const w = id === "pyramid-diagram" ? 140 + idx * 65 : 340 - idx * 60;
          const bar = box(stack, st, { mode: "HORIZONTAL", w, padding: [8, 12], fill: idx === 0 ? t.fg : idx === 1 ? t.blue : t.surface, stroke: t.border, radius: 8, align: "CENTER", counterAlign: "CENTER" });
          text(bar, { value: st, size: 12, color: idx === 0 ? t.inverse : idx === 1 ? "#ffffff" : t.fg, weight: "Semi Bold" });
        });
        return true;
      }
      if (id === "venn-diagram") {
        const stage = box(card, "Venn Sets", { mode: "HORIZONTAL", fillWidth: true, padding: 14, gap: 8, fill: t.surfaceHover, stroke: t.border, radius: 10, align: "CENTER", counterAlign: "CENTER" });
        nodePill(stage, t, "User Desirability", t.blueBg, t.blue);
        badgeNode(stage, t, "\u2726 Sweet Spot", "Default");
        nodePill(stage, t, "Tech Viability", t.successBg, t.success);
        return true;
      }
      const row = box(card, "Diagram Nodes", { mode: "HORIZONTAL", fillWidth: true, gap: 8, align: "CENTER", counterAlign: "CENTER", wrap: true });
      const stages = id === "system-architecture" ? ["CDN Edge", "\u2192", "API Gateway", "\u2192", "Postgres"] : id === "sequence-diagram" ? ["Client", "\u21C4", "Auth Server", "\u21C4", "Token DB"] : ["Start Trigger", "\u2192", "Decision Check", "\u2192", "Outcome \u2713"];
      stages.forEach((lblStr, idx) => {
        if (lblStr === "\u2192" || lblStr === "\u21C4") {
          text(row, { value: lblStr, size: 16, color: t.muted, weight: "Semi Bold" });
        } else {
          nodePill(row, t, lblStr, idx === 0 ? t.blueBg : idx === stages.length - 1 ? t.successBg : t.surface, idx === 0 ? t.blue : idx === stages.length - 1 ? t.success : t.fg);
        }
      });
      return true;
    }
    if (id === "invoice-line-items" || id === "invoice-payment-status" || id === "expense-receipt" || id === "employee-profile" || id === "employee-directory-row" || id === "payroll-summary" || id === "timesheet-grid" || id === "attendance-tracker" || id === "leave-request" || id === "meeting-minutes" || id === "meeting-agenda" || id === "sales-pipeline" || id === "crm-contact-card" || id === "lead-score-card" || id === "support-ticket" || id === "support-conversation" || id === "sla-indicator" || id === "subscription-management" || id === "contract-card" || id === "approval-workflow") {
      const card = cardShell(root, t, entry.name, 16, 12);
      const hdr = box(card, "Header", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
      text(hdr, { value: label || entry.name, size: 15, color: t.fg, weight: "Semi Bold", fillWidth: true });
      badgeNode(hdr, t, id === "sla-indicator" ? "14m Remaining" : v || "Active", id === "sla-indicator" && v?.includes("Risk") ? "Destructive" : "Secondary");
      if (id === "invoice-line-items" || id === "timesheet-grid" || id === "employee-directory-row") {
        tableNode(card, t, [
          ["Item / Teammate", "Detail", "Amount / Total"],
          [id === "employee-directory-row" ? "Maya Chen" : id === "timesheet-grid" ? "Component Library" : "Enterprise Seat (10x)", id === "employee-directory-row" ? "Staff Designer" : "32.0 hrs", id === "timesheet-grid" ? "$4,800" : "$1,200"],
          [id === "employee-directory-row" ? "Liam Park" : id === "timesheet-grid" ? "Design Tokens Sync" : "Priority SLA", id === "employee-directory-row" ? "Frontend Lead" : "8.0 hrs", id === "timesheet-grid" ? "$1,200" : "$300"]
        ]);
      } else if (id === "sales-pipeline" || id === "payroll-summary") {
        const cols = box(card, "Business Columns", { mode: "HORIZONTAL", fillWidth: true, gap: 8 });
        statCell(cols, t, id === "payroll-summary" ? "Gross Pay" : "Qualified", id === "payroll-summary" ? "$84,200" : "$48k", "On Schedule");
        statCell(cols, t, id === "payroll-summary" ? "Net Payout" : "Closed Won", id === "payroll-summary" ? "$62,490" : "$112k", "+18% MoM");
      } else if (id === "meeting-minutes" || id === "approval-workflow") {
        checkRow(card, t, id === "approval-workflow" ? "Legal Review \xB7 Approved \u2713" : "Finalized Q3 Auto Layout library targets", { checked: true });
        checkRow(card, t, id === "approval-workflow" ? "Finance Sign-off \xB7 Pending Review" : "Publish updated 790+ Figma components", { checked: false });
      } else {
        text(card, { value: entry.description, size: 12, color: t.muted, fillWidth: true });
        const row = box(card, "Actions", { mode: "HORIZONTAL", fillWidth: true, gap: 8 });
        buttonNode(row, t, id === "leave-request" ? "Approve PTO" : "Primary Action", { style: "primary", fillWidth: true });
        buttonNode(row, t, "Details", { style: "outline", hugWidth: true });
      }
      return true;
    }
    const assetCard = box(root, entry.name, {
      mode: "VERTICAL",
      fillWidth: true,
      padding: 16,
      gap: 12,
      fill: t.bg,
      stroke: t.border,
      radius: t.radiusCard ?? 12
    });
    const topBar = box(assetCard, "Asset Header", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
    text(topBar, { value: label || entry.name, size: 14, color: t.fg, weight: "Semi Bold", fillWidth: true });
    badgeNode(topBar, t, v || "Editable Vector", "Outline");
    if (id === "wave-divider" || id === "curved-divider" || id === "organic-divider") {
      const band1 = box(assetCard, "Wave Band Top", { mode: "HORIZONTAL", fillWidth: true, h: 24, fill: t.blue, fillOpacity: 0.85, radius: 99 });
      box(assetCard, "Wave Band Bottom", { mode: "HORIZONTAL", fillWidth: true, h: 16, fill: t.surface, radius: 99 });
      void band1;
      return true;
    }
    if (id === "dot-pattern" || id === "grid-pattern" || id === "halftone-pattern" || id === "abstract-patterns" || id === "seamless-patterns" || id === "noise-background") {
      const matrix = box(assetCard, "Pattern Matrix", { mode: "VERTICAL", fillWidth: true, padding: 14, gap: 8, fill: t.surface, stroke: t.border, radius: 10, counterAlign: "CENTER" });
      for (let r = 0; r < 3; r++) {
        const row = box(matrix, `Row ${r}`, { mode: "HORIZONTAL", hugWidth: true, gap: 10, counterAlign: "CENTER" });
        for (let c = 0; c < 8; c++) {
          const dot = id === "grid-pattern" || id === "abstract-patterns" ? figma.createRectangle() : figma.createEllipse();
          row.appendChild(dot);
          dot.name = `Tile ${r}-${c}`;
          const sz = id === "halftone-pattern" ? Math.max(4, 14 - r * 4) : 12;
          dot.resize(sz, sz);
          if ("cornerRadius" in dot && id !== "grid-pattern") dot.cornerRadius = 3;
          dot.fills = [paint((r + c) % 2 === 0 ? t.blue : t.fg)];
        }
      }
      return true;
    }
    if (id === "ribbon-badges" || id === "starburst-stickers" || id === "sale-stickers" || id === "arrow-curves" || id === "arrow-handdrawn" || id === "doodle-arrows" || id === "arrow-collection" || id === "annotation-arrows" || id === "connector-lines") {
      const tray = box(assetCard, "Element Tray", { mode: "HORIZONTAL", fillWidth: true, gap: 8, wrap: true });
      const items = id.includes("sticker") || id === "ribbon-badges" ? ["\u2726 MOST POPULAR", "\u26A1 25% OFF", "\u2605 NEW 2026", "LIMITED EDITION"] : ["\u2197 Curve Up", "\u21B3 Branch Flow", "\u27F6 Connector", "\u21BA Return Loop"];
      items.forEach((chip, idx) => {
        nodePill(tray, t, chip, idx === 0 ? t.fg : idx === 1 ? t.blueBg : t.surface, idx === 0 ? t.inverse : idx === 1 ? t.blue : t.fg);
      });
      return true;
    }
    const canvas = box(assetCard, "Vector Composition", {
      mode: "HORIZONTAL",
      fillWidth: true,
      padding: 16,
      gap: 12,
      fill: id === "gradient-mesh" || id === "blob-gradient-card" ? t.blueBg : t.surface,
      stroke: t.border,
      radius: 12,
      align: "CENTER",
      counterAlign: "CENTER"
    });
    [
      { sz: 44, col: t.blue, rad: 99 },
      { sz: 54, col: t.fg, rad: id.includes("geometric") || id.includes("corner") ? 8 : 99 },
      { sz: 38, col: t.success, rad: 14 }
    ].forEach((s, idx) => {
      const shape = s.rad === 99 ? figma.createEllipse() : figma.createRectangle();
      canvas.appendChild(shape);
      shape.name = `Shape ${idx + 1}`;
      shape.resize(s.sz, s.sz);
      if ("cornerRadius" in shape && s.rad !== 99) shape.cornerRadius = s.rad;
      shape.fills = [paint(s.col)];
    });
    return true;
  }
  var init_creative_devtools_assets = __esm({
    "src/plugin/builders/creative-devtools-assets.ts"() {
      "use strict";
      init_catalog();
      init_figma_helpers();
    }
  });

  // src/plugin/builders/design-kits.ts
  function buildDesignKits(root, p, t) {
    const label = p.label;
    const v = p.variant;
    switch (p.item) {
      case "search-bar": {
        const bar = box(root, "Search bar", {
          mode: "HORIZONTAL",
          fillWidth: true,
          padding: [8, 12],
          gap: 8,
          fill: t.bg,
          stroke: t.border,
          radius: 8,
          counterAlign: "CENTER"
        });
        text(bar, { value: "\u2315", size: 14, color: t.muted });
        text(bar, { value: label || "Search components, templates, tokens\u2026", size: 13, color: t.muted, fillWidth: true });
        badgeNode(bar, t, v === "With Filter Pill" ? "Filter \u2304" : "\u2318K", "Secondary");
        return true;
      }
      case "stepper": {
        const steps = v === "3 Steps" ? ["Details", "Layout", "Publish"] : ["Source", "Customize", "Preview", "Insert"];
        const row = box(root, "Stepper", { mode: "HORIZONTAL", fillWidth: true, gap: 8, counterAlign: "CENTER" });
        steps.forEach((s, idx) => {
          const done = idx < 2;
          const active = idx === 2;
          const item = box(row, s, { mode: "HORIZONTAL", hugWidth: true, gap: 6, counterAlign: "CENTER" });
          const circle = box(item, `Step ${idx + 1}`, {
            mode: "HORIZONTAL",
            w: 24,
            h: 24,
            fill: done || active ? t.fg : t.surface,
            stroke: done || active ? void 0 : t.border,
            radius: 99,
            align: "CENTER",
            counterAlign: "CENTER"
          });
          text(circle, { value: done ? "\u2713" : String(idx + 1), size: 11, color: done || active ? t.inverse : t.muted, weight: "Semi Bold" });
          text(item, { value: idx === 0 && label ? label : s, size: 12, color: active || done ? t.fg : t.muted, weight: active ? "Semi Bold" : "Medium" });
          if (idx < steps.length - 1) line(row, done ? t.fg : t.border);
        });
        return true;
      }
      case "tag-input": {
        text(root, { value: label || "Tags", size: 13, color: t.fg, weight: "Medium", fillWidth: true });
        const wrap = box(root, "Tag input field", {
          mode: "HORIZONTAL",
          fillWidth: true,
          padding: 8,
          gap: 6,
          fill: t.bg,
          stroke: t.border,
          radius: 8,
          wrap: true,
          counterAlign: "CENTER"
        });
        if (v !== "Empty") {
          ;
          ["Auto Layout \u2715", "shadcn/ui \u2715", "Responsive \u2715"].forEach((tg) => badgeNode(wrap, t, tg, "Secondary"));
        }
        text(wrap, { value: "Add tag\u2026", size: 13, color: t.muted });
        return true;
      }
      case "stat-card": {
        outline(root, t.border);
        const hdr = box(root, "KPI header", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
        text(hdr, { value: label || "Monthly recurring revenue", size: 13, color: t.muted, weight: "Medium", fillWidth: true });
        badgeNode(hdr, t, v === "Negative Trend" ? "\u2193 -2.4%" : "\u2191 +18.2%", "Secondary");
        text(root, { value: "$84,920", size: 28, color: t.fg, weight: "Semi Bold", fillWidth: true });
        const spark = box(root, "Sparkline", { mode: "HORIZONTAL", fillWidth: true, h: 36, gap: 4, counterAlign: "MAX" });
        [14, 20, 16, 26, 22, 32, 28, 36].forEach((hVal) => {
          const bar = figma.createRectangle();
          spark.appendChild(bar);
          bar.name = "Bar";
          bar.resize(16, v === "Negative Trend" ? 40 - hVal : hVal);
          bar.layoutSizingHorizontal = "FILL";
          bar.cornerRadius = 3;
          bar.fills = [paint(v === "Negative Trend" ? t.destructive : t.fg)];
        });
        return true;
      }
      case "rating": {
        const row = box(root, "Rating row", { mode: "HORIZONTAL", fillWidth: true, gap: 6, counterAlign: "CENTER" });
        const stars = box(row, "Stars", { mode: "HORIZONTAL", hugWidth: true, gap: 3 });
        [true, true, true, true, false].forEach((filled, idx) => {
          text(stars, { value: filled ? "\u2605" : "\u2606", size: 18, color: filled ? t.fg : t.muted });
          if (idx === 4 && v === "Compact Badge") {
            text(row, { value: label || "4.8 (128)", size: 12, color: t.muted, weight: "Medium" });
          }
        });
        if (v !== "Compact Badge") {
          text(row, { value: label || "4.8 out of 5 \xB7 128 reviews", size: 13, color: t.muted, fillWidth: true });
        }
        return true;
      }
      case "bottom-nav": {
        const nav = box(root, "Bottom nav bar", {
          mode: "HORIZONTAL",
          fillWidth: true,
          padding: [10, 8],
          gap: 4,
          fill: t.bg,
          stroke: t.border,
          radius: 14
        });
        const items = v === "5 Tabs" ? [
          ["\u2302", "Home"],
          ["\u2315", "Explore"],
          ["+", "Create"],
          ["\u{1F514}", "Alerts"],
          ["\u263A", "Profile"]
        ] : [
          ["\u2302", "Home"],
          ["\u2315", "Search"],
          ["\u25EB", "Shelf"],
          ["\u263A", "Profile"]
        ];
        items.forEach(([ic, title], i) => {
          const tab = box(nav, title, { mode: "VERTICAL", fillWidth: true, gap: 2, align: "CENTER", counterAlign: "CENTER" });
          text(tab, { value: ic, size: 16, color: i === 0 ? t.fg : t.muted, align: "CENTER" });
          text(tab, { value: i === 0 && label ? label : title, size: 11, color: i === 0 ? t.fg : t.muted, weight: i === 0 ? "Semi Bold" : "Regular", align: "CENTER", fillWidth: true });
        });
        return true;
      }
      case "mobile-header": {
        const hdr = box(root, "Mobile header", {
          mode: "HORIZONTAL",
          fillWidth: true,
          padding: [10, 12],
          gap: 8,
          fill: t.bg,
          stroke: t.border,
          radius: 10,
          align: "SPACE_BETWEEN",
          counterAlign: "CENTER"
        });
        text(hdr, { value: "\u2039 Back", size: 13, color: t.fg, weight: "Medium" });
        text(hdr, { value: label || "Components", size: 15, color: t.fg, weight: "Semi Bold", align: "CENTER", fillWidth: true });
        text(hdr, { value: "\u22EF", size: 16, color: t.fg });
        return true;
      }
      case "product-card": {
        outline(root, t.border);
        const media = box(root, "Product image", {
          mode: "VERTICAL",
          fillWidth: true,
          h: 140,
          padding: 12,
          fill: t.surface,
          radius: 8,
          align: "SPACE_BETWEEN"
        });
        if (v !== "Minimal") badgeNode(media, t, "-20% OFF", "Default");
        text(media, { value: "\u25EB  Product visual slot", size: 12, color: t.muted, align: "CENTER", fillWidth: true });
        text(root, { value: label || "Studio Mechanical Keyboard", size: 15, color: t.fg, weight: "Semi Bold", fillWidth: true });
        const priceRow = box(root, "Price & rating", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
        text(priceRow, { value: "$149.00", size: 16, color: t.fg, weight: "Semi Bold" });
        text(priceRow, { value: "\u2605 4.9 (84)", size: 12, color: t.muted });
        buttonNode(root, t, "Add to cart", { style: "primary", fillWidth: true });
        return true;
      }
      case "cart-drawer": {
        outline(root, t.border);
        headingNode(root, t, label || "Shopping cart", "2 items ready for checkout", 18);
        [
          ["Mechanical Keyboard", "$149.00", "1"],
          ["Desk Mat \u2014 Charcoal", "$38.00", "2"]
        ].forEach(([name, price, qty]) => {
          const row = box(root, name, { mode: "HORIZONTAL", fillWidth: true, padding: 10, gap: 10, fill: t.surfaceHover, stroke: t.border, radius: 8, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
          const copy = box(row, "Copy", { mode: "VERTICAL", fillWidth: true, gap: 2 });
          text(copy, { value: name, size: 13, color: t.fg, weight: "Medium", fillWidth: true });
          text(copy, { value: price, size: 12, color: t.muted, fillWidth: true });
          badgeNode(row, t, `\u2212  ${qty}  +`, "Outline");
        });
        if (v === "With Promo Code") fieldNode(root, t, "Promo code", "DESIGN20");
        line(root, t.border);
        const total = box(root, "Subtotal", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN" });
        text(total, { value: "Subtotal", size: 14, color: t.muted, weight: "Medium" });
        text(total, { value: "$225.00", size: 16, color: t.fg, weight: "Semi Bold" });
        buttonNode(root, t, "Proceed to checkout", { style: "primary", fillWidth: true });
        return true;
      }
      case "blog-card": {
        outline(root, t.border);
        const media = box(root, "Cover image", { mode: "VERTICAL", fillWidth: true, h: 120, fill: t.surface, radius: 8, align: "CENTER", counterAlign: "CENTER" });
        text(media, { value: "\u25EB  Article cover image", size: 12, color: t.muted });
        badgeNode(root, t, "Design Systems", "Secondary");
        text(root, { value: label || "Scaling Auto Layout libraries to 300+ components", size: 16, color: t.fg, weight: "Semi Bold", fillWidth: true });
        text(root, { value: "Practical patterns for Hug, Fill, and Tokenized variants in Figma.", size: 13, color: t.muted, fillWidth: true });
        const author = box(root, "Author", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN" });
        text(author, { value: "Alex Morgan \xB7 5 min read", size: 12, color: t.muted, fillWidth: true });
        text(author, { value: "Read \u2192", size: 12, color: t.fg, weight: "Medium" });
        return true;
      }
      case "timeline": {
        outline(root, t.border);
        text(root, { value: label || "Recent activity", size: 16, color: t.fg, weight: "Semi Bold", fillWidth: true });
        const events = [
          ["Published v2.4 component tokens", "2m ago"],
          ["Imported 23 Tilebit & Figcomponents blocks", "18m ago"],
          ["Updated Apple Accordion Auto Layout", "1h ago"]
        ];
        events.forEach(([title, when], idx) => {
          const row = box(root, title, { mode: "HORIZONTAL", fillWidth: true, gap: 10, counterAlign: "CENTER" });
          const dot = figma.createEllipse();
          row.appendChild(dot);
          dot.name = "Marker";
          dot.resize(8, 8);
          dot.fills = [paint(idx === 0 ? t.fg : t.muted)];
          text(row, { value: title, size: 13, color: t.fg, weight: idx === 0 ? "Medium" : "Regular", fillWidth: true });
          if (v !== "Compact") text(row, { value: when, size: 11, color: t.muted });
        });
        return true;
      }
      case "service-cards": {
        const cols = box(root, "Services grid", { mode: v === "Stacked" ? "VERTICAL" : "HORIZONTAL", fillWidth: true, gap: 10 });
        [
          ["\u2726", "UI Systems", "Tokenized components for web and mobile."],
          ["\u26A1", "Prototyping", "Interactive flows ready for user testing."],
          ["\u2756", "Figma Kits", "Clean Auto Layout libraries at any scale."]
        ].forEach(([ic, title, desc]) => {
          const c = box(cols, title, { mode: "VERTICAL", fillWidth: true, padding: 14, gap: 6, fill: t.bg, stroke: t.border, radius: 10 });
          text(c, { value: ic, size: 16, color: t.fg });
          text(c, { value: title, size: 14, color: t.fg, weight: "Semi Bold", fillWidth: true });
          text(c, { value: desc, size: 12, color: t.muted, fillWidth: true });
        });
        return true;
      }
      case "newsletter-box": {
        outline(root, t.border);
        headingNode(root, t, label || "Stay in the loop", "Get weekly component drops and design system tips.", 18);
        const row = box(root, "Subscribe row", { mode: v === "Centered Card" ? "VERTICAL" : "HORIZONTAL", fillWidth: true, gap: 8 });
        const inp = box(row, "Email input", { mode: "HORIZONTAL", fillWidth: true, padding: [9, 12], fill: t.bg, stroke: t.border, radius: 6 });
        text(inp, { value: "you@company.com", size: 13, color: t.muted, fillWidth: true });
        buttonNode(row, t, "Subscribe", { style: "primary", fillWidth: v === "Centered Card", hugWidth: v !== "Centered Card" });
        return true;
      }
      case "announcement-banner": {
        const darkBar = v !== "Subtle Surface";
        const bar = box(root, "Announcement banner", {
          mode: "HORIZONTAL",
          fillWidth: true,
          padding: [10, 14],
          gap: 10,
          fill: darkBar ? t.fg : t.surface,
          stroke: darkBar ? void 0 : t.border,
          radius: 8,
          align: "SPACE_BETWEEN",
          counterAlign: "CENTER"
        });
        text(bar, {
          value: label || "\u2726  Component shelf v2.0 is live with 120+ Figma components  \u2192",
          size: 12,
          color: darkBar ? t.inverse : t.fg,
          weight: "Medium",
          fillWidth: true
        });
        text(bar, { value: "\u2715", size: 12, color: darkBar ? t.inverse : t.muted });
        return true;
      }
      case "navbar-section": {
        const nav = box(root, "Website navbar", {
          mode: "HORIZONTAL",
          fillWidth: true,
          padding: [10, 14],
          gap: 12,
          fill: t.bg,
          stroke: t.border,
          radius: 10,
          align: "SPACE_BETWEEN",
          counterAlign: "CENTER",
          wrap: true
        });
        text(nav, { value: label || "\u2756 Studio", size: 15, color: t.fg, weight: "Semi Bold" });
        const links = box(nav, "Links", { mode: "HORIZONTAL", hugWidth: true, gap: 14 });
        ["Features", "Components", "Pricing", "Docs"].forEach((l) => text(links, { value: l, size: 12, color: t.muted, weight: "Medium" }));
        const ctas = box(nav, "CTAs", { mode: "HORIZONTAL", hugWidth: true, gap: 6 });
        if (v === "With Search") badgeNode(ctas, t, "Search \u2318K", "Outline");
        buttonNode(ctas, t, "Get started", { style: "primary", hugWidth: true, size: "sm" });
        return true;
      }
      case "hero-section": {
        outline(root, t.border);
        const centered = v !== "Split Media";
        if (centered) {
          const stack = box(root, "Hero centered", { mode: "VERTICAL", fillWidth: true, gap: 12, counterAlign: "CENTER" });
          badgeNode(stack, t, "New release \xB7 120+ components", "Secondary");
          text(stack, { value: label || "Ship cohesive Figma interfaces twice as fast", size: 26, color: t.fg, weight: "Semi Bold", align: "CENTER", fillWidth: true });
          text(stack, { value: "Editable Auto Layout components inspired by shadcn/ui, Chanh Dai, Figcomponents, Figmapaste, and Tilebit.", size: 14, color: t.muted, align: "CENTER", fillWidth: true });
          const ctas = box(stack, "CTAs", { mode: "HORIZONTAL", hugWidth: true, gap: 8 });
          buttonNode(ctas, t, "Browse library", { style: "primary", hugWidth: true });
          buttonNode(ctas, t, "View docs", { style: "outline", hugWidth: true });
        } else {
          const split = box(root, "Hero split", { mode: "HORIZONTAL", fillWidth: true, gap: 16, counterAlign: "CENTER" });
          const left = box(split, "Copy", { mode: "VERTICAL", fillWidth: true, gap: 10 });
          badgeNode(left, t, "Design System", "Secondary");
          text(left, { value: label || "Build better UI in Figma", size: 22, color: t.fg, weight: "Semi Bold", fillWidth: true });
          text(left, { value: "Responsive frames, light/dark tokens, and variants.", size: 13, color: t.muted, fillWidth: true });
          buttonNode(left, t, "Get started", { style: "primary", hugWidth: true });
          const media = box(split, "Hero visual", { mode: "VERTICAL", fillWidth: true, h: 150, fill: t.surface, stroke: t.border, radius: 10, align: "CENTER", counterAlign: "CENTER" });
          text(media, { value: "\u25EB  Product preview", size: 12, color: t.muted });
        }
        return true;
      }
      case "cta-section": {
        const darkCard = v !== "Light Bordered";
        const card = box(root, "CTA banner", {
          mode: "VERTICAL",
          fillWidth: true,
          padding: 24,
          gap: 12,
          fill: darkCard ? t.fg : t.surface,
          stroke: darkCard ? void 0 : t.border,
          radius: 12,
          counterAlign: "CENTER"
        });
        text(card, { value: label || "Ready to upgrade your Figma workflow?", size: 20, color: darkCard ? t.inverse : t.fg, weight: "Semi Bold", align: "CENTER", fillWidth: true });
        text(card, { value: "Insert responsive components directly into your active page.", size: 13, color: t.muted, align: "CENTER", fillWidth: true });
        const row = box(card, "CTA buttons", { mode: "HORIZONTAL", hugWidth: true, gap: 8 });
        const pBtn = box(row, "Start free", { mode: "HORIZONTAL", hugWidth: true, padding: [9, 16], fill: darkCard ? t.inverse : t.fg, radius: 6 });
        text(pBtn, { value: "Start free", size: 13, color: darkCard ? t.fg : t.inverse, weight: "Medium" });
        return true;
      }
      case "logo-cloud": {
        text(root, { value: label || "Trusted by product teams worldwide", size: 12, color: t.muted, weight: "Medium", align: "CENTER", fillWidth: true });
        const row = box(root, "Logo strip", { mode: "HORIZONTAL", fillWidth: true, gap: 8, align: "CENTER", wrap: true });
        ["Acme", "Vercel", "Linear", "Raycast", "Stripe"].forEach((brand) => {
          const pill = box(row, brand, { mode: "HORIZONTAL", hugWidth: true, padding: [8, 14], fill: t.surface, stroke: t.border, radius: 6 });
          text(pill, { value: brand, size: 13, color: t.muted, weight: "Semi Bold" });
        });
        return true;
      }
      case "pricing-grid": {
        const row = box(root, "Pricing tiers", { mode: "HORIZONTAL", fillWidth: true, gap: 10 });
        [
          { name: "Starter", price: "$0", desc: "Personal projects", hl: false },
          { name: label || "Pro", price: v === "Monthly / Annual" ? "$24" : "$29", desc: "Growing teams", hl: true },
          { name: "Enterprise", price: "Custom", desc: "Org-wide systems", hl: false }
        ].forEach((tier) => {
          const card = box(row, tier.name, {
            mode: "VERTICAL",
            fillWidth: true,
            padding: 14,
            gap: 8,
            fill: t.bg,
            stroke: tier.hl ? t.fg : t.border,
            radius: 10
          });
          text(card, { value: tier.name, size: 14, color: t.fg, weight: "Semi Bold", fillWidth: true });
          text(card, { value: tier.price, size: 22, color: t.fg, weight: "Semi Bold", fillWidth: true });
          text(card, { value: tier.desc, size: 11, color: t.muted, fillWidth: true });
          buttonNode(card, t, "Choose", { style: tier.hl ? "primary" : "outline", fillWidth: true, size: "sm" });
        });
        return true;
      }
      case "team-section": {
        headingNode(root, t, label || "Meet the team", "Designers and engineers behind the system.", 18);
        const grid = box(root, "Team grid", { mode: v === "List" ? "VERTICAL" : "HORIZONTAL", fillWidth: true, gap: 10 });
        [
          ["AM", "Alex Morgan", "Design Lead"],
          ["SL", "Samira Lin", "UI Engineer"],
          ["DK", "Devon Kim", "Systems"]
        ].forEach(([init, name, role]) => {
          const card = box(grid, name, { mode: "VERTICAL", fillWidth: true, padding: 12, gap: 6, fill: t.bg, stroke: t.border, radius: 8, counterAlign: "CENTER" });
          const av = box(card, "Avatar", { mode: "HORIZONTAL", w: 40, h: 40, fill: t.surface, radius: 99, align: "CENTER", counterAlign: "CENTER" });
          text(av, { value: init, size: 12, color: t.fg, weight: "Semi Bold" });
          text(card, { value: name, size: 13, color: t.fg, weight: "Semi Bold", align: "CENTER", fillWidth: true });
          text(card, { value: role, size: 11, color: t.muted, align: "CENTER", fillWidth: true });
        });
        return true;
      }
      case "contact-section": {
        outline(root, t.border);
        headingNode(root, t, label || "Contact us", "Have a question? Send us a message.", 18);
        fieldNode(root, t, "Name", "Jordan Doe");
        fieldNode(root, t, "Email", "jordan@company.com");
        fieldNode(root, t, "Message", "Tell us about your project\u2026", { multi: true });
        buttonNode(root, t, "Send message", { style: "primary", fillWidth: true });
        return true;
      }
      case "gallery-section": {
        const top = box(root, "Featured image", { mode: "VERTICAL", fillWidth: true, h: 120, fill: t.surface, stroke: t.border, radius: 10, align: "CENTER", counterAlign: "CENTER" });
        text(top, { value: label || "\u25EB  Featured showcase (16:9)", size: 12, color: t.muted });
        const row = box(root, "Secondary row", { mode: "HORIZONTAL", fillWidth: true, gap: 10 });
        ["Tile 01", "Tile 02", ...v === "3-Column Grid" ? ["Tile 03"] : []].forEach((tl) => {
          const c = box(row, tl, { mode: "VERTICAL", fillWidth: true, h: 76, fill: t.surface, stroke: t.border, radius: 8, align: "CENTER", counterAlign: "CENTER" });
          text(c, { value: tl, size: 11, color: t.muted });
        });
        return true;
      }
      case "footer-section": {
        outline(root, t.border);
        const cols = box(root, "Footer columns", { mode: "HORIZONTAL", fillWidth: true, gap: 12 });
        [
          ["Product", "Components\nTemplates\nChangelog"],
          ["Company", "About\nBlog\nCareers"],
          ["Legal", "Privacy\nTerms\nLicense"]
        ].forEach(([hd, links]) => {
          const col = box(cols, hd, { mode: "VERTICAL", fillWidth: true, gap: 6 });
          text(col, { value: hd, size: 12, color: t.fg, weight: "Semi Bold", fillWidth: true });
          text(col, { value: links, size: 12, color: t.muted, fillWidth: true });
        });
        line(root, t.border);
        text(root, { value: label || "\xA9 2026 Component shelf. All rights reserved.", size: 11, color: t.muted, fillWidth: true });
        return true;
      }
      default:
        return false;
    }
  }
  var init_design_kits2 = __esm({
    "src/plugin/builders/design-kits.ts"() {
      "use strict";
      init_figma_helpers();
    }
  });

  // src/plugin/builders/existing.ts
  function accordionGroup(root, t, expanded, apple, label, variant) {
    const titles = apple ? ["Display", "Performance", "Battery life"] : ["Is it accessible?", "Can I customize it?", "Is it reusable?"];
    const answers = apple ? [
      "Brighter, with deeper blacks. A vivid display that makes every detail feel remarkably real.",
      "Power for your biggest ideas, with a fast and efficient experience.",
      "Designed to keep going, wherever the day takes you."
    ] : [
      "Designed with clear labels and generous spacing. Add prototype interactions to demonstrate keyboard and pointer behavior.",
      "Yes. Every text, color, border, and layout remains editable and responsive in Figma.",
      "Yes. This is a local Figma component. Resize it freely or create instances."
    ];
    const allCollapsed = variant === "All Collapsed" || !expanded;
    titles.forEach((title, i) => {
      const open = !allCollapsed && i === 0;
      if (apple) {
        const f = box(root, `${open ? "Expanded" : "Collapsed"} / ${title}`, {
          mode: "VERTICAL",
          fillWidth: open || variant !== "Compact Pills",
          hugWidth: !open && variant === "Compact Pills",
          padding: open ? 20 : [14, 20],
          gap: 10,
          fill: t.surface,
          radius: 28
        });
        const row = box(f, "Trigger", {
          mode: "HORIZONTAL",
          fillWidth: open || variant !== "Compact Pills",
          hugWidth: !open && variant === "Compact Pills",
          gap: 12,
          counterAlign: "CENTER"
        });
        text(row, { value: open ? "\u2212" : "\u2295", size: 18, color: t.fg, weight: "Regular" });
        text(row, {
          value: i === 0 && label ? label : title,
          size: 16,
          color: t.fg,
          weight: "Medium",
          fillWidth: open || variant !== "Compact Pills"
        });
        if (open) {
          text(f, { value: answers[i], size: 14, color: t.muted, weight: "Regular", fillWidth: true });
        }
      } else {
        const f = box(root, `${open ? "Expanded" : "Collapsed"} / ${title}`, {
          mode: "VERTICAL",
          fillWidth: true,
          padding: [12, 4],
          gap: 10
        });
        const row = box(f, "Trigger", {
          mode: "HORIZONTAL",
          fillWidth: true,
          gap: 12,
          align: "SPACE_BETWEEN",
          counterAlign: "CENTER"
        });
        text(row, {
          value: i === 0 && label ? label : title,
          size: 14,
          color: t.fg,
          weight: "Medium",
          fillWidth: true
        });
        text(row, { value: open ? "\u2212" : "+", size: 16, color: t.muted, weight: "Regular" });
        if (open) {
          text(f, { value: answers[i], size: 14, color: t.muted, weight: "Regular", fillWidth: true });
        }
        line(f, t.border);
      }
    });
  }
  function buildExisting23(root, p, t) {
    const label = p.label;
    const variant = p.variant;
    switch (p.item) {
      case "button": {
        if (variant === "Primary + Secondary") {
          const row = box(root, "Button pair", { mode: "HORIZONTAL", hugWidth: true, gap: 8, counterAlign: "CENTER" });
          buttonNode(row, t, label || "Continue", { style: "primary", hugWidth: true });
          buttonNode(row, t, "Secondary", { style: "outline", hugWidth: true });
        } else {
          const styleMap = {
            Default: "primary",
            Secondary: "secondary",
            Outline: "outline",
            Destructive: "destructive",
            Ghost: "ghost"
          };
          buttonNode(root, t, label || (variant === "Default" ? "Button" : variant), {
            style: styleMap[variant] || "primary",
            hugWidth: true
          });
        }
        return true;
      }
      case "badge": {
        const v = ["Default", "Secondary", "Outline", "Destructive"].includes(variant) ? variant : "Default";
        badgeNode(root, t, label || "Badge", v);
        return true;
      }
      case "input": {
        fieldNode(root, t, label || "Email", "you@example.com", {
          helper: variant === "With Helper" ? "We will never share your email." : void 0,
          error: variant === "Error" ? "Please enter a valid email address." : void 0,
          disabled: variant === "Disabled"
        });
        return true;
      }
      case "textarea": {
        fieldNode(root, t, label || "Message", "Type your message here.", {
          multi: true,
          helper: variant === "With Counter" ? "0 / 280 characters" : void 0,
          error: variant === "Error" ? "Message must be at least 10 characters." : void 0
        });
        return true;
      }
      case "select": {
        const group = box(root, "Select field", { mode: "VERTICAL", fillWidth: true, gap: 6 });
        text(group, { value: label || "Framework", size: 13, color: t.fg, weight: "Medium", fillWidth: true });
        const trigger = box(group, "Select trigger", {
          mode: "HORIZONTAL",
          fillWidth: true,
          padding: [10, 12],
          gap: 8,
          fill: t.bg,
          stroke: t.border,
          radius: 6,
          align: "SPACE_BETWEEN",
          counterAlign: "CENTER"
        });
        text(trigger, {
          value: variant === "With Options Open" ? "Next.js" : "Select an option",
          size: 14,
          color: variant === "With Options Open" ? t.fg : t.muted,
          fillWidth: true
        });
        text(trigger, { value: "\u2304", size: 14, color: t.muted });
        if (variant === "With Options Open") {
          const list = box(group, "Options popover", {
            mode: "VERTICAL",
            fillWidth: true,
            padding: 4,
            gap: 2,
            fill: t.bg,
            stroke: t.border,
            radius: 8
          });
          ["Next.js", "Remix", "Astro", "SvelteKit"].forEach((opt, idx) => {
            const item = box(list, opt, {
              mode: "HORIZONTAL",
              fillWidth: true,
              padding: [8, 10],
              gap: 8,
              fill: idx === 0 ? t.surface : void 0,
              radius: 5,
              align: "SPACE_BETWEEN"
            });
            text(item, { value: opt, size: 13, color: t.fg, weight: idx === 0 ? "Medium" : "Regular", fillWidth: true });
            if (idx === 0) text(item, { value: "\u2713", size: 12, color: t.fg });
          });
        }
        return true;
      }
      case "checkbox": {
        checkRow(root, t, label || "Accept terms and conditions", {
          checked: variant !== "Unchecked",
          subtitle: variant === "With Description" ? "You agree to our Terms of Service and Privacy Policy." : void 0
        });
        return true;
      }
      case "switch": {
        if (variant === "Card Row") {
          const card = box(root, "Switch card", {
            mode: "VERTICAL",
            fillWidth: true,
            padding: 16,
            fill: t.bg,
            stroke: t.border,
            radius: 8
          });
          toggleRow(card, t, label || "Marketing emails", true, "Receive emails about new products and updates.");
        } else {
          toggleRow(root, t, label || "Airplane mode", variant !== "Off");
        }
        return true;
      }
      case "radio": {
        const options = [
          { name: label || "Default option", desc: "Balanced density for desktop & tablet." },
          { name: "Comfortable", desc: "Extra breathing room around controls." },
          { name: "Compact", desc: "Tighter spacing for data-heavy views." }
        ];
        options.forEach((opt, i) => {
          if (variant === "Card Options") {
            const card = box(root, opt.name, {
              mode: "VERTICAL",
              fillWidth: true,
              padding: 12,
              fill: i === 0 ? t.surface : t.bg,
              stroke: i === 0 ? t.fg : t.border,
              radius: 8
            });
            checkRow(card, t, opt.name, { checked: i === 0, radio: true, subtitle: opt.desc });
          } else {
            checkRow(root, t, opt.name, { checked: i === 0, radio: true });
          }
        });
        return true;
      }
      case "tabs": {
        const labels = variant === "3 Tabs" ? ["Account", "Password", "Billing"] : ["Account", "Password"];
        if (variant === "Underline") {
          const row = box(root, "Tab underline list", {
            mode: "HORIZONTAL",
            fillWidth: true,
            gap: 16
          });
          labels.forEach((s, i) => {
            const tab = box(row, s, {
              mode: "VERTICAL",
              hugWidth: true,
              padding: [6, 2],
              gap: 6
            });
            text(tab, { value: s, size: 14, color: i === 0 ? t.fg : t.muted, weight: "Medium" });
            if (i === 0) line(tab, t.fg, 40);
          });
          line(root, t.border);
        } else {
          const row = box(root, "Tab list", {
            mode: "HORIZONTAL",
            fillWidth: true,
            padding: 4,
            gap: 4,
            fill: t.surface,
            radius: 8
          });
          labels.forEach((s, i) => {
            const tab = box(row, s, {
              mode: "HORIZONTAL",
              fillWidth: true,
              padding: [7, 10],
              gap: 0,
              fill: i === 0 ? t.bg : void 0,
              radius: 6,
              align: "CENTER",
              counterAlign: "CENTER"
            });
            text(tab, {
              value: s,
              size: 13,
              color: i === 0 ? t.fg : t.muted,
              weight: "Medium",
              align: "CENTER",
              fillWidth: true
            });
          });
        }
        const panel = box(root, "Tab panel", { mode: "VERTICAL", fillWidth: true, gap: 4 });
        text(panel, { value: label || "Account settings", size: 16, color: t.fg, weight: "Semi Bold", fillWidth: true });
        text(panel, { value: "Make changes to your account here. Click save when done.", size: 13, color: t.muted, fillWidth: true });
        return true;
      }
      case "card": {
        outline(root, t.border);
        headingNode(root, t, label || "Create project", "Deploy your new project in one click.", 20);
        if (variant !== "Simple Surface") {
          fieldNode(root, t, "Name", "My project");
          fieldNode(root, t, "Framework", "Select a framework  \u2304");
        } else {
          text(root, {
            value: "Cards group related actions and content inside an editable Auto Layout surface.",
            size: 14,
            color: t.muted,
            fillWidth: true
          });
        }
        if (variant === "With Footer Split") {
          const footer = box(root, "Footer", {
            mode: "HORIZONTAL",
            fillWidth: true,
            gap: 8,
            align: "SPACE_BETWEEN"
          });
          buttonNode(footer, t, "Cancel", { style: "outline", hugWidth: true });
          buttonNode(footer, t, "Deploy", { style: "primary", hugWidth: true });
        } else {
          buttonNode(root, t, "Deploy", { style: "primary", fillWidth: true });
        }
        return true;
      }
      case "alert": {
        const isErr = variant === "Destructive";
        const isOk = variant === "Success";
        const borderCol = isErr ? t.destructive : isOk ? t.success : t.border;
        const titleCol = isErr ? t.destructive : isOk ? t.success : t.fg;
        const iconChar = isErr ? "\u26A0" : isOk ? "\u2713" : "\u24D8";
        const f = box(root, "Alert", {
          mode: "HORIZONTAL",
          fillWidth: true,
          padding: 16,
          gap: 12,
          fill: t.bg,
          stroke: borderCol,
          radius: 8,
          counterAlign: "MIN"
        });
        text(f, { value: iconChar, size: 15, color: titleCol, weight: "Semi Bold" });
        const content = box(f, "Content", { mode: "VERTICAL", fillWidth: true, gap: 4 });
        text(content, {
          value: label || (isErr ? "Error" : isOk ? "Success" : "Heads up!"),
          size: 14,
          color: titleCol,
          weight: "Medium",
          fillWidth: true
        });
        text(content, {
          value: isErr ? "Your session has expired. Please sign in again." : "You can add editable components to your design.",
          size: 13,
          color: t.muted,
          fillWidth: true
        });
        return true;
      }
      case "accordion":
      case "apple": {
        accordionGroup(root, t, p.state === "Expanded", p.item === "apple", label, variant);
        return true;
      }
      case "dialog": {
        outline(root, t.border);
        const head = box(root, "Dialog header", {
          mode: "HORIZONTAL",
          fillWidth: true,
          gap: 12,
          align: "SPACE_BETWEEN",
          counterAlign: "MIN"
        });
        const copy = box(head, "Title group", { mode: "VERTICAL", fillWidth: true, gap: 4 });
        text(copy, {
          value: label || (variant === "Confirmation" ? "Are you absolutely sure?" : "Edit profile"),
          size: 18,
          color: t.fg,
          weight: "Semi Bold",
          fillWidth: true
        });
        text(copy, {
          value: variant === "Confirmation" ? "This action cannot be undone. This will permanently update your workspace." : "Make changes to your profile here. Click save when done.",
          size: 13,
          color: t.muted,
          fillWidth: true
        });
        text(head, { value: "\u2715", size: 13, color: t.muted });
        if (variant !== "Confirmation") {
          fieldNode(root, t, "Name", "Alex Morgan");
          fieldNode(root, t, "Username", "@alex");
        }
        const actions = box(root, "Actions", { mode: "HORIZONTAL", fillWidth: true, gap: 8, align: "MAX" });
        buttonNode(actions, t, "Cancel", { style: "outline", hugWidth: true });
        buttonNode(actions, t, variant === "Confirmation" ? "Continue" : "Save changes", {
          style: "primary",
          hugWidth: true
        });
        return true;
      }
      case "dropdown": {
        const f = box(root, "Dropdown menu", {
          mode: "VERTICAL",
          fillWidth: true,
          padding: 6,
          gap: 2,
          fill: t.bg,
          stroke: t.border,
          radius: 8
        });
        const items = [
          { text: label || "My account", shortcut: "", header: true, sepAfter: true },
          { text: "Profile", shortcut: "\u21E7\u2318P" },
          { text: "Billing", shortcut: "\u2318B" },
          { text: "Settings", shortcut: "\u2318S", sepAfter: true },
          { text: "Log out", shortcut: "\u21E7\u2318Q" }
        ];
        items.forEach((it) => {
          const row = box(f, it.text, {
            mode: "HORIZONTAL",
            fillWidth: true,
            padding: [7, 10],
            gap: 8,
            radius: 5,
            align: "SPACE_BETWEEN",
            counterAlign: "CENTER"
          });
          text(row, {
            value: it.text,
            size: 13,
            color: it.header ? t.muted : t.fg,
            weight: it.header ? "Medium" : "Regular",
            fillWidth: true
          });
          if (variant === "With Shortcuts" && it.shortcut) {
            text(row, { value: it.shortcut, size: 11, color: t.muted });
          }
          if (it.sepAfter) line(f, t.border);
        });
        return true;
      }
      case "progress": {
        const pct = variant === "25%" ? 0.25 : variant === "100%" ? 1 : 0.64;
        const pctLabel = `${Math.round(pct * 100)}%`;
        const header = box(root, "Progress header", {
          mode: "HORIZONTAL",
          fillWidth: true,
          align: "SPACE_BETWEEN"
        });
        text(header, { value: label || "Upload progress", size: 14, color: t.fg, weight: "Medium", fillWidth: true });
        text(header, { value: pctLabel, size: 13, color: t.muted, weight: "Medium" });
        const track = box(root, "Track", {
          mode: "HORIZONTAL",
          fillWidth: true,
          h: 8,
          gap: 0,
          fill: t.surface,
          radius: 99,
          clips: true
        });
        const bar = figma.createRectangle();
        track.appendChild(bar);
        bar.name = "Indicator";
        bar.resize(Math.max(12, Math.round((p.width - 48) * pct)), 8);
        bar.cornerRadius = 99;
        bar.fills = [paint(t.fg)];
        if (pct === 1) bar.layoutSizingHorizontal = "FILL";
        return true;
      }
      case "avatar": {
        const initials = (label || "JD").slice(0, 2).toUpperCase();
        const makeAv = (parent, code) => {
          const av = box(parent, `Avatar / ${code}`, {
            mode: "HORIZONTAL",
            w: 44,
            h: 44,
            gap: 0,
            fill: t.surface,
            stroke: t.border,
            radius: 99,
            align: "CENTER",
            counterAlign: "CENTER"
          });
          text(av, { value: code, size: 14, color: t.fg, weight: "Medium" });
        };
        if (variant === "Avatar Group") {
          const row = box(root, "Avatar group", { mode: "HORIZONTAL", fillWidth: true, gap: 8 });
          [initials, "AK", "MR", "+4"].forEach((c) => makeAv(row, c));
        } else if (variant === "With Label") {
          const row = box(root, "Profile row", { mode: "HORIZONTAL", fillWidth: true, gap: 12, counterAlign: "CENTER" });
          makeAv(row, initials);
          const meta = box(row, "Details", { mode: "VERTICAL", fillWidth: true, gap: 2 });
          text(meta, { value: "Jordan Doe", size: 14, color: t.fg, weight: "Semi Bold", fillWidth: true });
          text(meta, { value: "@jordandoe", size: 12, color: t.muted, fillWidth: true });
        } else {
          makeAv(root, initials);
        }
        return true;
      }
      case "table": {
        tableNode(root, t);
        return true;
      }
      case "pagination": {
        const row = box(root, "Pagination", {
          mode: "HORIZONTAL",
          fillWidth: true,
          gap: 6,
          align: "CENTER",
          counterAlign: "CENTER",
          wrap: true
        });
        const pages = variant === "With Labels" ? ["\u2039 Prev", "1", "2", "3", "Next \u203A"] : ["\u2039", "1", "2", "3", "\u203A"];
        pages.forEach((v, i) => {
          buttonNode(row, t, v, {
            style: i === 2 ? "outline" : "ghost",
            hugWidth: true,
            size: "sm"
          });
        });
        return true;
      }
      case "login": {
        outline(root, t.border);
        headingNode(root, t, label || "Welcome back", "Enter your details to sign in.");
        if (variant !== "Minimal") {
          buttonNode(root, t, "Continue with Google", { style: "outline", fillWidth: true });
          text(root, {
            value: "OR CONTINUE WITH EMAIL",
            size: 11,
            color: t.muted,
            weight: "Medium",
            align: "CENTER",
            fillWidth: true
          });
        }
        fieldNode(root, t, "Email", "you@example.com");
        fieldNode(root, t, "Password", "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022");
        buttonNode(root, t, "Sign in", { style: "primary", fillWidth: true });
        text(root, {
          value: "Don\u2019t have an account? Sign up",
          size: 12,
          color: t.muted,
          align: "CENTER",
          fillWidth: true
        });
        return true;
      }
      case "pricing": {
        outline(root, variant === "Highlighted" ? t.fg : t.border);
        const top = box(root, "Tier header", {
          mode: "HORIZONTAL",
          fillWidth: true,
          align: "SPACE_BETWEEN",
          counterAlign: "CENTER"
        });
        text(top, { value: label || "Pro", size: 22, color: t.fg, weight: "Semi Bold", fillWidth: true });
        if (variant === "Highlighted") badgeNode(top, t, "Popular", "Default");
        text(root, { value: "For teams ready to do more.", size: 14, color: t.muted, fillWidth: true });
        text(root, { value: "$29 / month", size: 32, color: t.fg, weight: "Semi Bold", fillWidth: true });
        ["Unlimited projects", "Advanced analytics", "Priority support"].forEach(
          (v) => checkRow(root, t, v, { checked: true })
        );
        buttonNode(root, t, "Get started", { style: "primary", fillWidth: true });
        text(root, { value: "Billed monthly. Cancel anytime.", size: 12, color: t.muted, fillWidth: true });
        return true;
      }
      case "settings": {
        outline(root, t.border);
        headingNode(root, t, label || "Notifications", "Choose what you want to hear about.");
        toggleRow(
          root,
          t,
          "Product updates",
          true,
          variant === "Compact" ? void 0 : "New releases, templates, and improvements."
        );
        line(root, t.border);
        toggleRow(
          root,
          t,
          "Security alerts",
          true,
          variant === "Compact" ? void 0 : "Important account sign-in and key alerts."
        );
        line(root, t.border);
        toggleRow(
          root,
          t,
          "Marketing emails",
          false,
          variant === "Compact" ? void 0 : "Tips, case studies, and seasonal events."
        );
        buttonNode(root, t, "Save preferences", { style: "primary", fillWidth: true });
        return true;
      }
      case "dashboard": {
        headingNode(root, t, label || "Overview", "Your workspace at a glance.");
        const kpiRow = box(root, "KPI row", {
          mode: variant === "2-Column KPIs + Table" ? "HORIZONTAL" : "VERTICAL",
          fillWidth: true,
          gap: 12
        });
        const kpis = variant === "2-Column KPIs + Table" ? [
          { title: "Total revenue", val: "$45,231.89", delta: "+20.1% from last month" },
          { title: "Active users", val: "+2,350", delta: "+18.4% from last month" }
        ] : [{ title: "Total revenue", val: "$45,231.89", delta: "+20.1% from last month" }];
        kpis.forEach((k) => {
          const stat = box(kpiRow, k.title, {
            mode: "VERTICAL",
            fillWidth: true,
            padding: 18,
            gap: 6,
            fill: t.bg,
            stroke: t.border,
            radius: 8
          });
          text(stat, { value: k.title, size: 13, color: t.muted, weight: "Medium", fillWidth: true });
          text(stat, { value: k.val, size: 24, color: t.fg, weight: "Semi Bold", fillWidth: true });
          text(stat, { value: k.delta, size: 12, color: t.muted, fillWidth: true });
        });
        text(root, { value: "Recent invoices", size: 16, color: t.fg, weight: "Semi Bold", fillWidth: true });
        tableNode(root, t);
        return true;
      }
      default:
        return false;
    }
  }
  var init_existing2 = __esm({
    "src/plugin/builders/existing.ts"() {
      "use strict";
      init_figma_helpers();
    }
  });

  // src/plugin/builders/extended-families.ts
  function metricTile(parent, t, title, val, delta, accent) {
    const f = box(parent, `KPI / ${title}`, {
      mode: "VERTICAL",
      fillWidth: true,
      padding: 12,
      gap: 4,
      fill: t.bg,
      stroke: t.border,
      radius: t.radiusCard ?? 10
    });
    text(f, { value: title, size: 11, color: t.muted, weight: "Medium", fillWidth: true });
    text(f, { value: val, size: 18, color: t.fg, weight: "Semi Bold", fillWidth: true });
    text(f, { value: delta, size: 11, color: accent || t.success, weight: "Medium", fillWidth: true });
    return f;
  }
  function progressBar(parent, t, pct, accent) {
    const track = box(parent, "Progress Track", {
      mode: "HORIZONTAL",
      fillWidth: true,
      h: 7,
      fill: t.surface,
      radius: 99
    });
    const fillW = Math.max(18, Math.round(240 * pct / 100));
    const bar = figma.createRectangle();
    track.appendChild(bar);
    bar.name = "Fill";
    bar.resize(fillW, 7);
    bar.cornerRadius = 99;
    bar.fills = [paint(accent || t.fg)];
  }
  function qrMatrix(parent, t, sizePx = 128) {
    const frame = box(parent, "QR Matrix", {
      mode: "VERTICAL",
      w: sizePx,
      h: sizePx,
      padding: 10,
      gap: 4,
      fill: "#ffffff",
      stroke: t.border,
      radius: 10,
      align: "CENTER",
      counterAlign: "CENTER"
    });
    const pattern = [
      [1, 1, 1, 0, 1, 1, 1],
      [1, 0, 1, 1, 1, 0, 1],
      [1, 1, 1, 0, 1, 1, 1],
      [0, 1, 0, 1, 0, 1, 0],
      [1, 1, 1, 1, 0, 1, 1],
      [1, 0, 1, 0, 1, 0, 1],
      [1, 1, 1, 0, 1, 1, 1]
    ];
    const cell = Math.floor((sizePx - 20 - 24) / 7);
    for (let r = 0; r < pattern.length; r++) {
      const row = box(frame, `QR Row ${r}`, { mode: "HORIZONTAL", hugWidth: true, gap: 4 });
      for (let c = 0; c < pattern[r].length; c++) {
        const sq = figma.createRectangle();
        row.appendChild(sq);
        sq.name = `Module ${r}-${c}`;
        sq.resize(cell, cell);
        sq.cornerRadius = 2;
        sq.fills = [paint(pattern[r][c] ? "#09090b" : "#f4f4f5")];
      }
    }
    return frame;
  }
  function buildExtendedFamilies(root, p, t) {
    const id = p.item;
    const entry = getEntryById(id);
    if (!entry) return false;
    const label = p.label;
    const v = p.variant;
    if (id === "dynamic-island") {
      const darkIsland = box(root, "Dynamic Island", {
        mode: "HORIZONTAL",
        w: v === "Expanded" ? 320 : 190,
        padding: [10, 16],
        gap: 12,
        fill: "#09090b",
        radius: 99,
        align: "SPACE_BETWEEN",
        counterAlign: "CENTER"
      });
      const left = box(darkIsland, "Media", { mode: "HORIZONTAL", hugWidth: true, gap: 8, counterAlign: "CENTER" });
      const dot = figma.createEllipse();
      left.appendChild(dot);
      dot.name = "Cover";
      dot.resize(20, 20);
      dot.fills = [paint("#0d99ff")];
      text(left, { value: label || (v === "Expanded" ? "02:14  Design Sync" : "2:14"), size: 12, color: "#fafafa", weight: "Semi Bold" });
      badgeNode(darkIsland, { ...t, surface: "#27272a", fg: "#22c55e", border: "#27272a" }, v === "Minimal" ? "\u25CF" : "Live");
      return true;
    }
    if (id === "live-activity" || id === "lock-screen-widget" || id === "battery-widget") {
      outline(root, t.border);
      headingNode(root, t, label || entry.name, entry.description.split(".")[0], 15);
      if (id === "live-activity") {
        const row2 = box(root, "ETA Row", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
        text(row2, { value: v === "Sports Score" ? "LAL 108 \u2014 GSW 104" : "Courier \xB7 4 mins away", size: 13, color: t.fg, weight: "Semi Bold" });
        badgeNode(row2, t, v === "Sports Score" ? "Q4 \xB7 1:42" : "Arriving", "Secondary");
        progressBar(root, t, 76, t.success);
        return true;
      }
      if (id === "battery-widget") {
        const grid = box(root, "Devices", { mode: "HORIZONTAL", fillWidth: true, gap: 8 });
        [
          ["Phone", "86%"],
          ["Watch", "64%"],
          ["Buds", "92%"]
        ].forEach(([dev, pct]) => metricTile(grid, t, dev, pct, "Charging", t.success));
        return true;
      }
      const row = box(root, "Widgets", { mode: "HORIZONTAL", fillWidth: true, gap: 8 });
      metricTile(row, t, "Weather", "72\xB0F", "Sunny Clear", t.blue);
      metricTile(row, t, "Activity", "84%", "Move Ring", t.success);
      return true;
    }
    if (id === "app-icon-grid") {
      outline(root, t.border);
      headingNode(root, t, label || "Home Launcher", "4-column iOS/Android squircle grid", 14);
      const apps = ["Mail", "Notes", "Files", "Music", "Maps", "Camera", "Wallet", "Clock"];
      const colors = ["#0284c7", "#eab308", "#3b82f6", "#ec4899", "#16a34a", "#52525b", "#09090b", "#7c3aed"];
      const grid = box(root, "Icon Grid", { mode: "HORIZONTAL", fillWidth: true, gap: 12, wrap: true });
      apps.forEach((appName, idx) => {
        const tile = box(grid, `App / ${appName}`, { mode: "VERTICAL", hugWidth: true, gap: 4, counterAlign: "CENTER" });
        const ico = box(tile, "Squircle", {
          mode: "HORIZONTAL",
          w: 52,
          h: 52,
          fill: colors[idx],
          radius: 14,
          align: "CENTER",
          counterAlign: "CENTER"
        });
        text(ico, { value: appName.slice(0, 2).toUpperCase(), size: 15, color: "#ffffff", weight: "Semi Bold" });
        text(tile, { value: appName, size: 11, color: t.fg, weight: "Medium" });
      });
      return true;
    }
    if (id === "mobile-notification" || id === "network-status" || id === "pull-refresh" || id === "gesture-hint") {
      const pill = box(root, entry.name, {
        mode: "HORIZONTAL",
        fillWidth: true,
        padding: [10, 12],
        gap: 10,
        fill: id === "network-status" ? t.destructive : t.bg,
        stroke: id === "network-status" ? t.destructive : t.border,
        radius: 12,
        align: "SPACE_BETWEEN",
        counterAlign: "CENTER"
      });
      const left = box(pill, "Info", { mode: "VERTICAL", fillWidth: true, gap: 2 });
      text(left, {
        value: label || entry.name,
        size: 13,
        color: id === "network-status" ? t.destructiveFg : t.fg,
        weight: "Semi Bold",
        fillWidth: true
      });
      text(left, {
        value: id === "network-status" ? "Offline mode \xB7 Reconnecting to sync workspace" : id === "pull-refresh" ? "Refreshing latest feed updates\u2026" : id === "gesture-hint" ? "Swipe up or left to switch cards" : "Component shelf \xB7 v2.4 release ready to test",
        size: 11,
        color: id === "network-status" ? t.destructiveFg : t.muted,
        fillWidth: true
      });
      badgeNode(pill, t, id === "network-status" ? "Retry" : "Now");
      return true;
    }
    if (id === "permission-request" || id === "biometric-auth" || id === "device-pairing" || id === "app-update-prompt") {
      outline(root, t.border);
      const iconWell = box(root, "Icon Emblem", {
        mode: "HORIZONTAL",
        w: 52,
        h: 52,
        fill: t.blueBg,
        radius: 99,
        align: "CENTER",
        counterAlign: "CENTER"
      });
      text(iconWell, {
        value: id === "biometric-auth" ? "\u2318" : id === "device-pairing" ? "\u16D2" : id === "app-update-prompt" ? "\u2191" : "\u25CE",
        size: 20,
        color: t.blue,
        weight: "Semi Bold"
      });
      headingNode(root, t, label || entry.name, entry.description.split(".")[0], 17);
      if (id === "device-pairing") {
        const stats = box(root, "Hardware Info", { mode: "HORIZONTAL", fillWidth: true, gap: 8 });
        metricTile(stats, t, "Left Earbud", "94%", "Ready");
        metricTile(stats, t, "Case", "82%", "USB-C");
      }
      const acts = box(root, "Actions", { mode: "HORIZONTAL", fillWidth: true, gap: 8 });
      buttonNode(acts, t, id === "biometric-auth" ? "Unlock with Face ID" : id === "app-update-prompt" ? "Update Now" : id === "device-pairing" ? "Connect" : "Allow Access", { style: "primary", fillWidth: true });
      buttonNode(acts, t, "Later", { style: "outline", hugWidth: true });
      return true;
    }
    if (id === "pin-keypad") {
      outline(root, t.border);
      headingNode(root, t, label || "Enter Passcode", `${v || "4-Digit"} mobile security keypad`, 16);
      const dots = box(root, "PIN Dots", { mode: "HORIZONTAL", fillWidth: true, gap: 12, align: "CENTER" });
      const count = v === "6-Digit" ? 6 : 4;
      for (let i = 0; i < count; i++) {
        const d = figma.createEllipse();
        dots.appendChild(d);
        d.name = `Dot ${i + 1}`;
        d.resize(12, 12);
        d.fills = [paint(i < 2 ? t.fg : t.border)];
      }
      const grid = box(root, "Keypad Rows", { mode: "VERTICAL", fillWidth: true, gap: 8, counterAlign: "CENTER" });
      [
        ["1", "2", "3"],
        ["4", "5", "6"],
        ["7", "8", "9"],
        ["*", "0", "\u232B"]
      ].forEach((rowKeys, rIdx) => {
        const r = box(grid, `Row ${rIdx}`, { mode: "HORIZONTAL", hugWidth: true, gap: 12 });
        rowKeys.forEach((k) => {
          const keyBtn = box(r, `Key ${k}`, {
            mode: "HORIZONTAL",
            w: 58,
            h: 44,
            fill: t.surface,
            stroke: t.border,
            radius: 99,
            align: "CENTER",
            counterAlign: "CENTER"
          });
          text(keyBtn, { value: k, size: 16, color: t.fg, weight: "Semi Bold" });
        });
      });
      return true;
    }
    if (id === "swipe-card-stack" || id === "snap-bottom-sheet" || id === "onboarding-slider") {
      outline(root, t.border);
      if (id === "snap-bottom-sheet") {
        const handle = box(root, "Handle", { mode: "HORIZONTAL", fillWidth: true, align: "CENTER" });
        const bar = figma.createRectangle();
        handle.appendChild(bar);
        bar.name = "Grabber";
        bar.resize(40, 4);
        bar.cornerRadius = 99;
        bar.fills = [paint(t.border)];
      }
      const previewWell = box(root, "Stage Block", {
        mode: "VERTICAL",
        fillWidth: true,
        padding: 18,
        gap: 6,
        fill: t.surface,
        stroke: t.border,
        radius: 12
      });
      badgeNode(previewWell, t, v || entry.defaultVariant, "Outline");
      text(previewWell, { value: label || entry.name, size: 16, color: t.fg, weight: "Semi Bold", fillWidth: true });
      text(previewWell, { value: entry.description.split(".")[0], size: 12, color: t.muted, fillWidth: true });
      const row = box(root, "Footer Row", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN", counterAlign: "CENTER", gap: 8 });
      buttonNode(row, t, id === "swipe-card-stack" ? "Pass" : "Skip", { style: "outline", hugWidth: true });
      buttonNode(row, t, id === "swipe-card-stack" ? "Save Match" : "Continue", { style: "primary", fillWidth: true });
      return true;
    }
    if (id === "qr-scanner" || id === "qr-code-card" || id === "qr-share-panel" || id === "qr-payment-card") {
      outline(root, t.border);
      headingNode(root, t, label || entry.name, entry.description.split(".")[0], 16);
      const center = box(root, "QR Wrapper", { mode: "VERTICAL", fillWidth: true, gap: 10, counterAlign: "CENTER" });
      qrMatrix(center, t, 124);
      if (id === "qr-payment-card") {
        badgeNode(center, t, "Total Due: $48.00", "Secondary");
      }
      const acts = box(root, "QR Actions", { mode: "HORIZONTAL", fillWidth: true, gap: 8 });
      buttonNode(acts, t, id === "qr-scanner" ? "Flashlight On" : "Copy Link", { style: "outline", fillWidth: true });
      buttonNode(acts, t, id === "qr-payment-card" ? "Confirm Paid" : "Share QR", { style: "primary", fillWidth: true });
      return true;
    }
    if (id === "bluetooth-device-picker") {
      outline(root, t.border);
      headingNode(root, t, label || "Bluetooth Devices", "Nearby wireless peripherals", 16);
      toggleRow(root, t, "Studio Headphones Pro", true, "Connected \xB7 88% Battery");
      toggleRow(root, t, "Desk Mechanical Keyboard", false, "Paired \xB7 95% Battery");
      toggleRow(root, t, "Living Room Display", false, "Available nearby");
      return true;
    }
    if (id === "design-token-viewer" || id === "token-export-panel") {
      outline(root, t.border);
      headingNode(root, t, label || entry.name, entry.description.split(".")[0], 16);
      tableNode(root, t, [
        ["Token", "Light", "Dark"],
        ["--bg-primary", "#FFFFFF", "#09090B"],
        ["--fg-default", "#09090B", "#FAFAFA"],
        ["--radius-md", "8px", "8px"]
      ]);
      if (id === "token-export-panel") {
        const code = box(root, "Code Export", { mode: "VERTICAL", fillWidth: true, padding: 10, gap: 4, fill: t.surface, stroke: t.border, radius: 8 });
        text(code, { value: `:root { --radius: 0.5rem; --primary: ${t.fg}; }`, size: 11, color: t.fg, fillWidth: true });
        buttonNode(root, t, `Copy ${v || "CSS"}`, { style: "primary", fillWidth: true });
      }
      return true;
    }
    if (id === "color-token-palette" || id === "theme-token-editor" || id === "contrast-checker") {
      outline(root, t.border);
      headingNode(root, t, label || entry.name, entry.description.split(".")[0], 16);
      const swatches = box(root, "Swatch Strip", { mode: "HORIZONTAL", fillWidth: true, gap: 6 });
      ["#09090b", "#0284c7", "#16a34a", "#7c3aed", "#f59e0b", "#dc2626"].forEach((hex, idx) => {
        const sw = box(swatches, `Swatch ${idx + 1}`, { mode: "VERTICAL", fillWidth: true, h: 42, fill: hex, radius: 8, padding: 6, align: "MAX" });
        text(sw, { value: `${(idx + 1) * 100}`, size: 10, color: "#ffffff", weight: "Semi Bold" });
      });
      if (id === "contrast-checker") {
        const score = box(root, "WCAG Score", { mode: "HORIZONTAL", fillWidth: true, padding: 10, fill: t.successBg, radius: 8, align: "SPACE_BETWEEN" });
        text(score, { value: "Contrast Ratio 14.8 : 1", size: 13, color: t.success, weight: "Semi Bold" });
        badgeNode(score, t, "WCAG AAA", "Default");
      } else if (id === "theme-token-editor") {
        toggleRow(root, t, "Dark Surface Palette", t.dark, "Sync Figma local variables");
        buttonNode(root, t, "Apply Theme Tokens", { style: "primary", fillWidth: true });
      }
      return true;
    }
    if (id === "type-scale-preview" || id === "spacing-scale" || id === "shadow-token-gallery" || id === "radius-selector") {
      outline(root, t.border);
      headingNode(root, t, label || entry.name, entry.description.split(".")[0], 16);
      if (id === "type-scale-preview") {
        ;
        [
          ["H1 / Display", "30px Semi Bold", 22],
          ["H2 / Heading", "20px Semi Bold", 17],
          ["Body / Copy", "14px Regular", 14],
          ["Caption", "11px Medium", 11]
        ].forEach(([lblTxt, meta, sz]) => {
          const r = box(root, String(lblTxt), { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
          text(r, { value: String(lblTxt), size: Number(sz), color: t.fg, weight: "Semi Bold" });
          text(r, { value: String(meta), size: 11, color: t.muted });
        });
        return true;
      }
      if (id === "spacing-scale") {
        ;
        [4, 8, 16, 24, 32, 48].forEach((sp) => {
          const r = box(root, `${sp}px`, { mode: "HORIZONTAL", fillWidth: true, gap: 10, counterAlign: "CENTER" });
          text(r, { value: `${sp}px`, size: 11, color: t.muted, width: 38 });
          const bar = figma.createRectangle();
          r.appendChild(bar);
          bar.name = `Bar ${sp}`;
          bar.resize(sp * 3.5, 10);
          bar.cornerRadius = 4;
          bar.fills = [paint(t.blue)];
        });
        return true;
      }
      const row = box(root, "Specimens", { mode: "HORIZONTAL", fillWidth: true, gap: 8, wrap: true });
      [0, 6, 12, 24].forEach((rad) => {
        const tile = box(row, `Token ${rad}`, {
          mode: "VERTICAL",
          fillWidth: true,
          padding: 12,
          fill: t.surface,
          stroke: t.border,
          radius: id === "radius-selector" ? rad : 10,
          counterAlign: "CENTER"
        });
        text(tile, { value: id === "radius-selector" ? `${rad}px` : `elev-${rad || "xs"}`, size: 12, color: t.fg, weight: "Semi Bold" });
      });
      return true;
    }
    if (id === "variant-matrix" || id === "component-properties" || id === "design-doc-card" || id === "breakpoint-preview" || id === "component-comparison" || id === "design-system-changelog") {
      outline(root, t.border);
      headingNode(root, t, label || entry.name, entry.description.split(".")[0], 16);
      if (id === "variant-matrix") {
        const r1 = box(root, "Primary Row", { mode: "HORIZONTAL", fillWidth: true, gap: 8 });
        buttonNode(r1, t, "SM", { style: "primary", size: "sm", hugWidth: true });
        buttonNode(r1, t, "Default", { style: "primary", size: "md", hugWidth: true });
        buttonNode(r1, t, "Outline", { style: "outline", size: "md", hugWidth: true });
        return true;
      }
      if (id === "component-properties") {
        fieldNode(root, t, "Variant", "Primary");
        toggleRow(root, t, "Has Leading Icon", true, "Boolean property");
        toggleRow(root, t, "Disabled State", false, "Boolean property");
        return true;
      }
      if (id === "design-doc-card" || id === "component-comparison" || id === "breakpoint-preview") {
        const cols = box(root, "Split Columns", { mode: "HORIZONTAL", fillWidth: true, gap: 10 });
        metricTile(cols, t, id === "breakpoint-preview" ? "Mobile" : id === "component-comparison" ? "Version 1.0" : "Do \u2713", id === "breakpoint-preview" ? "375px" : "Primary CTA", "Auto Layout Hug", t.success);
        metricTile(cols, t, id === "breakpoint-preview" ? "Desktop" : id === "component-comparison" ? "Version 2.0" : "Don\u2019t \u2715", id === "breakpoint-preview" ? "1280px" : "High Contrast", "Fixed vs Responsive", t.blue);
        return true;
      }
      tableNode(root, t, [
        ["Version", "Type", "Summary"],
        ["v2.4.0", "Added", "New mobile & style tokens"],
        ["v2.3.1", "Fixed", "Responsive button wrapping"]
      ]);
      return true;
    }
    if (id === "patient-summary-card" || id === "appointment-calendar" || id === "prescription-card" || id === "medical-history-timeline" || id === "health-metric-card" || id === "doctor-profile-card" || id === "lab-result-card" || id === "vital-signs-panel") {
      outline(root, t.border);
      headingNode(root, t, label || entry.name, entry.description.split(".")[0], 16);
      if (id === "vital-signs-panel" || id === "health-metric-card") {
        const grid = box(root, "Vitals Grid", { mode: "HORIZONTAL", fillWidth: true, gap: 8 });
        metricTile(grid, t, "Heart Rate", "72 bpm", "Normal Range", t.success);
        metricTile(grid, t, "Blood Pressure", "118/76", "Optimal mmHg", t.success);
        if (id === "vital-signs-panel") metricTile(grid, t, "SpO2", "99%", "Room Air", t.blue);
        return true;
      }
      if (id === "lab-result-card" || id === "medical-history-timeline") {
        tableNode(root, t, [
          ["Marker", "Value", "Status"],
          ["Hemoglobin A1c", "5.3%", "Normal"],
          ["Vitamin D", "42 ng/mL", "Optimal"]
        ]);
        return true;
      }
      const metaRow = box(root, "Clinical Summary", { mode: "HORIZONTAL", fillWidth: true, padding: 10, fill: t.surface, radius: 8, align: "SPACE_BETWEEN" });
      text(metaRow, { value: id === "prescription-card" ? "Amoxicillin 500mg \xB7 2x Daily" : id === "doctor-profile-card" ? "Dr. Elena Lin \xB7 Cardiology (4.9\u2605)" : "Next Visit \xB7 Thu 10:30 AM", size: 12, color: t.fg, weight: "Semi Bold" });
      badgeNode(metaRow, t, id === "prescription-card" ? "2 Refills" : "Verified", "Secondary");
      buttonNode(root, t, id === "prescription-card" ? "Request Refill" : id === "appointment-calendar" ? "Confirm Slot" : "Open Chart", { style: "primary", fillWidth: true });
      return true;
    }
    if (id === "bank-account-card" || id === "credit-score-meter" || id === "bank-transfer-form" || id === "savings-goal-card" || id === "budget-category-card" || id === "investment-portfolio" || id === "payment-activity-feed" || id === "financial-statement") {
      outline(root, t.border);
      headingNode(root, t, label || entry.name, entry.description.split(".")[0], 16);
      if (id === "credit-score-meter" || id === "savings-goal-card" || id === "budget-category-card") {
        const kpi = box(root, "Score / Goal", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN" });
        text(kpi, { value: id === "credit-score-meter" ? "792 / 850" : id === "savings-goal-card" ? "$8,400 / $10,000" : "$1,240 / $1,800", size: 20, color: t.fg, weight: "Semi Bold" });
        badgeNode(kpi, t, id === "credit-score-meter" ? "Excellent +12" : "On Track", "Secondary");
        progressBar(root, t, id === "credit-score-meter" ? 88 : 74, t.success);
        return true;
      }
      if (id === "payment-activity-feed" || id === "financial-statement" || id === "investment-portfolio") {
        tableNode(root, t, [
          ["Item", "Category", "Amount"],
          [id === "investment-portfolio" ? "AAPL \xB7 12 sh" : "Stripe Payout", id === "investment-portfolio" ? "+2.4%" : "Income", "+$2,480.00"],
          [id === "investment-portfolio" ? "VOO \xB7 18 sh" : "Cloud Hosting", id === "investment-portfolio" ? "+1.1%" : "Infra", "-$149.00"]
        ]);
        return true;
      }
      if (id === "bank-transfer-form") {
        fieldNode(root, t, "Recipient", "@alex.morgan");
        fieldNode(root, t, "Amount (USD)", "$450.00");
        buttonNode(root, t, "Send Instant Transfer", { style: "primary", fillWidth: true });
        return true;
      }
      metricTile(root, t, "Checking \u2022\u2022\u2022\u2022 4829", "$24,890.50", "+$3,200 this month", t.success);
      buttonNode(root, t, "Transfer Funds", { style: "primary", fillWidth: true });
      return true;
    }
    if (id === "flight-booking-card" || id === "hotel-booking-card" || id === "travel-itinerary" || id === "boarding-pass" || id === "hotel-room-selector" || id === "trip-expense-card" || id === "travel-destination-card" || id === "booking-confirmation") {
      outline(root, t.border);
      headingNode(root, t, label || entry.name, entry.description.split(".")[0], 16);
      const strip = box(root, "Travel Strip", { mode: "HORIZONTAL", fillWidth: true, padding: 12, fill: t.surface, radius: 8, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
      text(strip, {
        value: id === "flight-booking-card" || id === "boarding-pass" ? "SFO  \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u25BA  NRT   (Nonstop 11h 15m)" : id === "trip-expense-card" ? "Total Trip Spend: $1,840" : "Tokyo Grand \xB7 Oct 14 \u2013 Oct 19 \xB7 4.9 \u2605",
        size: 13,
        color: t.fg,
        weight: "Semi Bold"
      });
      badgeNode(strip, t, id === "boarding-pass" ? "Gate B14" : id === "booking-confirmation" ? "PNR #8K92" : "$640", "Secondary");
      if (id === "boarding-pass") qrMatrix(root, t, 88);
      else buttonNode(root, t, id === "hotel-room-selector" ? "Select King Suite ($240/nt)" : "Manage Reservation", { style: "primary", fillWidth: true });
      return true;
    }
    if (id === "course-card" || id === "course-progress" || id === "lesson-sidebar" || id === "video-lesson-player" || id === "quiz-question-card" || id === "exam-timer" || id === "certificate-card" || id === "student-grade-table") {
      outline(root, t.border);
      headingNode(root, t, label || entry.name, entry.description.split(".")[0], 16);
      if (id === "student-grade-table") {
        tableNode(root, t, [
          ["Module", "Score", "Grade"],
          ["Design Tokens", "96 / 100", "A"],
          ["Auto Layout Pro", "92 / 100", "A-"]
        ]);
        return true;
      }
      if (id === "quiz-question-card") {
        checkRow(root, t, "Option A: Fixed container width", { checked: false, radio: true });
        checkRow(root, t, "Option B: Horizontal FILL + Vertical HUG", { checked: true, radio: true });
        buttonNode(root, t, "Check Answer", { style: "primary", fillWidth: true });
        return true;
      }
      if (id === "exam-timer") {
        const row = box(root, "Clock Pill", { mode: "HORIZONTAL", fillWidth: true, padding: 12, fill: t.surface, radius: 8, align: "SPACE_BETWEEN" });
        text(row, { value: "Time Remaining", size: 12, color: t.muted, weight: "Medium" });
        badgeNode(row, t, v?.includes("Warning") ? "01:58 Left" : "44:12 Left", v?.includes("Warning") ? "Destructive" : "Secondary");
        return true;
      }
      progressBar(root, t, 68, t.blue);
      buttonNode(root, t, id === "certificate-card" ? "Download Verified Credential" : "Continue Module 4", { style: "primary", fillWidth: true });
      return true;
    }
    if (id === "property-listing-card" || id === "property-gallery" || id === "property-details" || id === "mortgage-calculator" || id === "property-comparison" || id === "agent-contact-card" || id === "property-map-card" || id === "property-amenities") {
      outline(root, t.border);
      const banner = box(root, "Property Media", { mode: "VERTICAL", fillWidth: true, h: 72, padding: 12, fill: t.surface, radius: 8, align: "MAX" });
      badgeNode(banner, t, id === "mortgage-calculator" ? "Est. $4,280 / mo" : "$1,280,000 \xB7 3 Bd \xB7 2.5 Ba", "Secondary");
      headingNode(root, t, label || entry.name, entry.description.split(".")[0], 15);
      if (id === "property-comparison") {
        tableNode(root, t, [
          ["Listing", "SqFt", "Price"],
          ["742 Evergreen Ave", "2,140", "$1.28M"],
          ["88 Oak Terrace", "1,860", "$1.09M"]
        ]);
        return true;
      }
      if (id === "property-amenities") {
        const tagsRow = box(root, "Amenities", { mode: "HORIZONTAL", fillWidth: true, gap: 6, wrap: true });
        ["EV Charger", "Central AC", "Solar Roof", "Hardwood", "Fiber 2Gbps"].forEach((am) => badgeNode(tagsRow, t, am));
        return true;
      }
      buttonNode(root, t, id === "agent-contact-card" ? "Message Listing Agent" : "Schedule Private Tour", { style: "primary", fillWidth: true });
      return true;
    }
    if (id === "sortable-list" || id === "sortable-kanban" || id === "nested-sortable-tree" || id === "split-panel" || id === "multi-step-wizard" || id === "command-palette-advanced" || id === "spotlight-preview" || id === "infinite-feed" || id === "swipeable-carousel" || id === "multi-select-list" || id === "comparison-slider" || id === "radial-menu" || id === "long-press-menu" || id === "selection-toolbar" || id === "undo-history" || id === "image-hotspots" || id === "step-progress-tracker" || id === "floating-window") {
      outline(root, t.border);
      headingNode(root, t, label || entry.name, entry.description.split(".")[0], 15);
      if (id === "selection-toolbar" || id === "radial-menu" || id === "step-progress-tracker") {
        const bar = box(root, "Toolbar Strip", { mode: "HORIZONTAL", fillWidth: true, gap: 6, wrap: true });
        const btns = id === "selection-toolbar" ? ["Bold", "Italic", "Highlight", "Comment", "AI \u2728"] : id === "radial-menu" ? ["New", "Search", "Share", "Pin", "Export"] : ["1. Account \u2713", "2. Workspace \u25CF", "3. Invite"];
        btns.forEach((bTxt, idx) => buttonNode(bar, t, bTxt, { style: idx === 1 ? "primary" : "outline", size: "sm", hugWidth: true }));
        return true;
      }
      if (id === "sortable-kanban" || id === "split-panel" || id === "spotlight-preview") {
        const split = box(root, "Multi-Pane", { mode: "HORIZONTAL", fillWidth: true, gap: 8 });
        metricTile(split, t, id === "sortable-kanban" ? "To Do (4)" : "Sidebar / Input", id === "spotlight-preview" ? "\u2318 Button.tsx" : "Drag Slot 1", "Active pane");
        metricTile(split, t, id === "sortable-kanban" ? "In Review (2)" : "Preview Pane", id === "spotlight-preview" ? "Auto Layout Preview" : "Drop Zone 2", "Editable panel", t.blue);
        return true;
      }
      if (id === "multi-select-list" || id === "nested-sortable-tree" || id === "sortable-list" || id === "undo-history") {
        checkRow(root, t, id === "undo-history" ? "\u25CF Updated corner radius to 12px" : "\u22EE\u22EE  Hero Section Component", { checked: true });
        checkRow(root, t, id === "undo-history" ? "\u25CB Renamed Frame \u2192 Button / Primary" : "\u22EE\u22EE  Pricing Grid Container", { checked: id === "multi-select-list" });
        checkRow(root, t, id === "undo-history" ? "\u25CB Synced Light / Dark tokens" : "\u22EE\u22EE  Footer Navigation Links", { checked: false });
        return true;
      }
      buttonNode(root, t, id === "multi-step-wizard" ? "Continue to Step 2 \u2192" : "Trigger Interaction", { style: "primary", fillWidth: true });
      return true;
    }
    if (id === "browser-mockup" || id === "desktop-window" || id === "terminal-prompt" || id === "device-frame" || id === "website-preview" || id === "keyboard-shortcut-overlay" || id === "changelog-timeline" || id === "version-history-panel" || id === "feedback-widget" || id === "cookie-preferences" || id === "maintenance-countdown" || id === "referral-card" || id === "loyalty-points" || id === "achievement-popup" || id === "gamification-leaderboard" || id === "streak-tracker" || id === "map-legend" || id === "pricing-calculator") {
      outline(root, t.border);
      if (id === "browser-mockup" || id === "desktop-window" || id === "terminal-prompt") {
        const chrome = box(root, "Window Chrome", {
          mode: "HORIZONTAL",
          fillWidth: true,
          padding: [8, 12],
          gap: 8,
          fill: id === "terminal-prompt" ? "#18181b" : t.surface,
          stroke: t.border,
          radius: 8,
          align: "SPACE_BETWEEN",
          counterAlign: "CENTER"
        });
        const dots = box(chrome, "Traffic Lights", { mode: "HORIZONTAL", hugWidth: true, gap: 5 });
        ["#ef4444", "#f59e0b", "#22c55e"].forEach((c) => {
          const dot = figma.createEllipse();
          dots.appendChild(dot);
          dot.name = "Dot";
          dot.resize(9, 9);
          dot.fills = [paint(c)];
        });
        text(chrome, {
          value: label || (id === "terminal-prompt" ? "zsh \u2014 component-shelf" : "https://app.component-shelf.dev"),
          size: 11,
          color: id === "terminal-prompt" ? "#a1a1aa" : t.muted
        });
        const body = box(root, "Viewport Body", {
          mode: "VERTICAL",
          fillWidth: true,
          padding: 14,
          gap: 6,
          fill: id === "terminal-prompt" ? "#09090b" : t.bg,
          stroke: t.border,
          radius: 8
        });
        text(body, {
          value: id === "terminal-prompt" ? "$ npx component-shelf add auth-card\n\u2713 Inserted responsive Auto Layout nodes" : "Responsive workspace viewport \xB7 Ready to customize",
          size: 12,
          color: id === "terminal-prompt" ? "#22c55e" : t.fg,
          fillWidth: true
        });
        return true;
      }
      headingNode(root, t, label || entry.name, entry.description.split(".")[0], 16);
      if (id === "streak-tracker") {
        const days = box(root, "7-Day Streak", { mode: "HORIZONTAL", fillWidth: true, gap: 6 });
        ["M", "T", "W", "T", "F", "S", "S"].forEach((d, idx) => {
          const pill = box(days, d, {
            mode: "VERTICAL",
            fillWidth: true,
            padding: [6, 4],
            fill: idx < 5 ? t.fg : t.surface,
            radius: 8,
            counterAlign: "CENTER"
          });
          text(pill, { value: d, size: 11, color: idx < 5 ? t.inverse : t.muted, weight: "Semi Bold" });
        });
        return true;
      }
      if (id === "gamification-leaderboard" || id === "keyboard-shortcut-overlay" || id === "changelog-timeline") {
        tableNode(root, t, [
          ["Entry", "Detail", "Badge"],
          [id === "keyboard-shortcut-overlay" ? "Command Palette" : "#1  Alex Morgan", id === "keyboard-shortcut-overlay" ? "\u2318 + K" : "4,820 XP", "Top"],
          [id === "keyboard-shortcut-overlay" ? "Insert Variant" : "#2  Maya Chen", id === "keyboard-shortcut-overlay" ? "\u2318 + Enter" : "4,390 XP", "Active"]
        ]);
        return true;
      }
      if (id === "cookie-preferences") {
        toggleRow(root, t, "Essential Cookies", true, "Required for session state");
        toggleRow(root, t, "Product Analytics", false, "Anonymous UI telemetry");
        buttonNode(root, t, "Save Privacy Preferences", { style: "primary", fillWidth: true });
        return true;
      }
      metricTile(root, t, id === "pricing-calculator" ? "15 Team Seats (Annual)" : id === "maintenance-countdown" ? "ETA Back Online" : entry.name, id === "pricing-calculator" ? "$240 / mo" : id === "maintenance-countdown" ? "00:18:42" : "+250 XP Unlocked", "Live editable value", t.blue);
      buttonNode(root, t, id === "referral-card" ? "Copy Invite URL" : id === "feedback-widget" ? "Submit Feedback" : "Action CTA", { style: "primary", fillWidth: true });
      return true;
    }
    if (id.startsWith("style-")) {
      outline(root, t.border);
      badgeNode(root, t, v || entry.name, "Outline");
      headingNode(root, t, label || entry.name, entry.description.split(".")[0], 16);
      const sample = box(root, "Style Sample Box", {
        mode: "VERTICAL",
        fillWidth: true,
        padding: 14,
        gap: 10,
        fill: t.surface,
        stroke: t.border,
        radius: t.radiusCard ?? 10
      });
      text(sample, { value: `${entry.name} \xB7 Editable Layers`, size: 13, color: t.fg, weight: "Semi Bold", fillWidth: true });
      const btnRow = box(sample, "Style Controls", { mode: "HORIZONTAL", fillWidth: true, gap: 8 });
      buttonNode(btnRow, t, "Primary Action", { style: "primary", fillWidth: true });
      buttonNode(btnRow, t, "Secondary", { style: "outline", hugWidth: true });
      return true;
    }
    return false;
  }
  var init_extended_families = __esm({
    "src/plugin/builders/extended-families.ts"() {
      "use strict";
      init_catalog();
      init_figma_helpers();
    }
  });

  // src/plugin/builders/families.ts
  function buildFamilyComponent(root, p, t) {
    const entry = getEntryById(p.item);
    if (!entry) return false;
    const label = p.label;
    const v = p.variant;
    if (p.item === "social-auth-card" || p.item === "passkey-auth" || p.item === "email-verification" || p.item === "password-reset") {
      outline(root, t.border);
      headingNode(root, t, label || entry.name, entry.description.split(".")[0], 18);
      if (p.item === "social-auth-card") {
        buttonNode(root, t, "Continue with Google", { style: "outline", fillWidth: true });
        buttonNode(root, t, "Continue with GitHub", { style: "outline", fillWidth: true });
        buttonNode(root, t, "Continue with Apple", { style: "outline", fillWidth: true });
        if (v !== "Buttons Only") {
          line(root, t.border);
          fieldNode(root, t, "Email", "alex@company.com");
          buttonNode(root, t, "Continue with email", { style: "primary", fillWidth: true });
        }
      } else if (p.item === "passkey-auth") {
        const boxIc = box(root, "Passkey badge", { mode: "VERTICAL", fillWidth: true, padding: 18, gap: 6, fill: t.surface, radius: 10, counterAlign: "CENTER" });
        text(boxIc, { value: "\u2318  Touch ID / Passkey Ready", size: 14, color: t.fg, weight: "Semi Bold", align: "CENTER", fillWidth: true });
        buttonNode(root, t, "Sign in with Passkey", { style: "primary", fillWidth: true });
      } else if (p.item === "email-verification") {
        const pill = box(root, "Target email", { mode: "HORIZONTAL", fillWidth: true, padding: 10, fill: t.surface, radius: 8, align: "CENTER" });
        text(pill, { value: "Sent to alex@company.com", size: 13, color: t.fg, weight: "Medium", align: "CENTER", fillWidth: true });
        buttonNode(root, t, "Open email app", { style: "primary", fillWidth: true });
        buttonNode(root, t, "Resend verification link", { style: "outline", fillWidth: true });
      } else {
        fieldNode(root, t, v === "Set New Password" ? "New password" : "Account email", v === "Set New Password" ? "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022" : "alex@company.com");
        buttonNode(root, t, v === "Set New Password" ? "Update password" : "Send reset link", { style: "primary", fillWidth: true });
      }
      return true;
    }
    if (p.item === "two-factor-auth") {
      outline(root, t.border);
      headingNode(root, t, label || "Two-factor authentication", "Enter the 6-digit code from your authenticator app.", 17);
      const row = box(root, "2FA slots", { mode: "HORIZONTAL", fillWidth: true, gap: 6, align: "CENTER" });
      ["4", "9", "1", "7", "2", "8"].forEach((d) => {
        const c = box(row, "Digit", { mode: "HORIZONTAL", w: 38, h: 42, fill: t.bg, stroke: t.border, radius: 6, align: "CENTER", counterAlign: "CENTER" });
        text(c, { value: d, size: 16, color: t.fg, weight: "Semi Bold" });
      });
      buttonNode(root, t, "Verify code", { style: "primary", fillWidth: true });
      return true;
    }
    if (p.item === "password-strength") {
      fieldNode(root, t, label || "Create password", "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022");
      const bars = box(root, "Strength bars", { mode: "HORIZONTAL", fillWidth: true, gap: 6 });
      const strong = v !== "Weak (1/4)";
      [0, 1, 2, 3].forEach((i) => {
        const b = figma.createRectangle();
        bars.appendChild(b);
        b.name = `Bar ${i + 1}`;
        b.resize(40, 5);
        b.layoutSizingHorizontal = "FILL";
        b.cornerRadius = 99;
        b.fills = [paint(strong ? t.success : i === 0 ? t.destructive : t.surface)];
      });
      text(root, { value: strong ? "Strong password \xB7 12+ chars & symbol" : "Weak \xB7 Add numbers & symbols", size: 12, color: strong ? t.success : t.destructive, weight: "Medium", fillWidth: true });
      return true;
    }
    if (p.item === "user-presence") {
      const col = v === "Busy" ? t.destructive : v === "Away" ? "#f59e0b" : t.success;
      const row = box(root, "Presence", { mode: "HORIZONTAL", hugWidth: true, padding: [6, 10], gap: 8, fill: t.bg, stroke: t.border, radius: 99, counterAlign: "CENTER" });
      const dot = figma.createEllipse();
      row.appendChild(dot);
      dot.name = "Dot";
      dot.resize(9, 9);
      dot.fills = [paint(col)];
      text(row, { value: label || `${v || "Online"} \xB7 Active now`, size: 12, color: t.fg, weight: "Medium" });
      return true;
    }
    if (p.item === "profile-card" || p.item === "public-profile-header" || p.item === "profile-status-menu" || p.item === "account-switcher" || p.item === "team-invitation-card" || p.item === "profile-completion" || p.item === "user-directory" || p.item === "contact-info-card") {
      outline(root, t.border);
      if (p.item === "public-profile-header") {
        const banner = box(root, "Cover banner", { mode: "VERTICAL", fillWidth: true, h: 84, fill: t.surface, radius: 8, align: "CENTER", counterAlign: "CENTER" });
        text(banner, { value: "\u25EB  Profile cover banner", size: 11, color: t.muted });
      }
      const hdr = box(root, "User header", { mode: "HORIZONTAL", fillWidth: true, gap: 10, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
      const av = box(hdr, "Avatar", { mode: "HORIZONTAL", w: 40, h: 40, fill: t.fg, radius: 99, align: "CENTER", counterAlign: "CENTER" });
      text(av, { value: "AM", size: 13, color: t.inverse, weight: "Semi Bold" });
      const copy = box(hdr, "Meta", { mode: "VERTICAL", fillWidth: true, gap: 2 });
      text(copy, { value: label || "Alex Morgan", size: 14, color: t.fg, weight: "Semi Bold", fillWidth: true });
      text(copy, { value: p.item === "profile-status-menu" ? "\u25CF In a meeting" : "@alexmorgan \xB7 Design Lead", size: 12, color: t.muted, fillWidth: true });
      buttonNode(hdr, t, p.item === "account-switcher" ? "Switch" : "Follow", { style: "outline", hugWidth: true, size: "sm" });
      if (p.item === "profile-completion") {
        const pct = v === "100% Done" ? 1 : 0.75;
        const trk = box(root, "Progress", { mode: "HORIZONTAL", fillWidth: true, h: 7, fill: t.surface, radius: 99 });
        const bar = figma.createRectangle();
        trk.appendChild(bar);
        bar.name = "Fill";
        bar.resize(Math.round((p.width - 48) * pct), 7);
        bar.cornerRadius = 99;
        bar.fills = [paint(t.fg)];
        checkRow(root, t, "Add profile photo & bio", { checked: true });
        checkRow(root, t, "Enable two-factor auth", { checked: pct === 1 });
      } else if (p.item === "user-directory" || p.item === "contact-info-card") {
        line(root, t.border);
        ["alex@studio.co \xB7 San Francisco", "samira@studio.co \xB7 London", "devon@studio.co \xB7 Tokyo"].forEach(
          (r) => text(root, { value: r, size: 12, color: t.fg, fillWidth: true })
        );
      } else if (p.item === "team-invitation-card") {
        fieldNode(root, t, "Invite by email", "teammate@company.com");
        buttonNode(root, t, "Send invitation", { style: "primary", fillWidth: true });
      }
      return true;
    }
    if (p.item === "product-color-selector" || p.item === "quantity-selector" || p.item === "stock-indicator" || p.item === "product-variants") {
      if (p.item === "stock-indicator") {
        const col = v === "Out of Stock" ? t.destructive : v === "Low Stock" ? "#d97706" : t.success;
        const pill = box(root, "Stock", { mode: "HORIZONTAL", hugWidth: true, padding: [5, 10], gap: 6, fill: t.surface, stroke: t.border, radius: 99, counterAlign: "CENTER" });
        const d = figma.createEllipse();
        pill.appendChild(d);
        d.name = "Dot";
        d.resize(8, 8);
        d.fills = [paint(col)];
        text(pill, { value: label || (v === "Out of Stock" ? "Out of stock" : v === "Low Stock" ? "Only 3 left" : "In stock \xB7 Ships today"), size: 12, color: t.fg, weight: "Medium" });
        return true;
      }
      if (p.item === "quantity-selector") {
        const grp = box(root, "Quantity", { mode: "HORIZONTAL", hugWidth: true, padding: 2, gap: 0, fill: t.bg, stroke: t.border, radius: v === "Pill" ? 99 : 6, counterAlign: "CENTER" });
        ["\u2212", "1", "+"].forEach((x) => {
          const c = box(grp, x, { mode: "HORIZONTAL", w: 32, h: 30, align: "CENTER", counterAlign: "CENTER" });
          text(c, { value: x, size: 13, color: t.fg, weight: "Medium" });
        });
        return true;
      }
      if (p.item === "product-color-selector") {
        const row2 = box(root, "Colors", { mode: "HORIZONTAL", hugWidth: true, gap: 8, counterAlign: "CENTER" });
        ["#09090b", "#3b82f6", "#10b981", "#f59e0b"].forEach((hex, idx) => {
          const sw = box(row2, hex, { mode: "HORIZONTAL", w: 24, h: 24, fill: hex, stroke: idx === 0 ? t.fg : t.border, radius: 99 });
          sw.strokeWeight = idx === 0 ? 2 : 1;
        });
        text(row2, { value: label || "Obsidian Black", size: 12, color: t.muted, weight: "Medium" });
        return true;
      }
      const row = box(root, "Size variants", { mode: "HORIZONTAL", fillWidth: true, gap: 6, wrap: true });
      ["XS", "S", "M", "L", "XL"].forEach((sz, idx) => {
        const b = box(row, sz, { mode: "HORIZONTAL", hugWidth: true, padding: [6, 12], fill: idx === 2 ? t.fg : t.bg, stroke: t.border, radius: 6 });
        text(b, { value: sz, size: 12, color: idx === 2 ? t.inverse : t.fg, weight: "Medium" });
      });
      return true;
    }
    if (p.item === "product-details" || p.item === "product-gallery" || p.item === "product-grid" || p.item === "recently-viewed" || p.item === "wishlist-card" || p.item === "cart-item" || p.item === "mini-cart" || p.item === "checkout-address" || p.item === "shipping-selector" || p.item === "payment-method-selector" || p.item === "order-summary" || p.item === "product-image-zoom" || p.item === "subscription-product" || p.item === "product-filter-sidebar" || p.item === "product-sort" || p.item === "product-comparison") {
      if (p.item === "product-comparison") {
        tableNode(root, t, [
          ["Feature", "Studio Pro", "Lite"],
          ["Price", "$149", "$89"],
          ["Battery", "40 hrs", "24 hrs"],
          ["Warranty", "2 years", "1 year"]
        ]);
        return true;
      }
      if (p.item === "product-grid" || p.item === "recently-viewed") {
        const cols = box(root, "Product grid", { mode: "HORIZONTAL", fillWidth: true, gap: 10 });
        [
          ["Studio Headphones", "$199"],
          ["Minimalist Desk Lamp", "$79"],
          ...p.item === "recently-viewed" ? [["Leather Sleeve", "$45"]] : []
        ].forEach(([title, price]) => {
          const card2 = box(cols, title, { mode: "VERTICAL", fillWidth: true, padding: 12, gap: 8, fill: t.bg, stroke: t.border, radius: 10 });
          const img = box(card2, "Media", { mode: "VERTICAL", fillWidth: true, h: 86, fill: t.surface, radius: 6, align: "CENTER", counterAlign: "CENTER" });
          text(img, { value: "\u25EB", size: 16, color: t.muted });
          text(card2, { value: title, size: 13, color: t.fg, weight: "Semi Bold", fillWidth: true });
          text(card2, { value: price, size: 13, color: t.muted, fillWidth: true });
          buttonNode(card2, t, "Add", { style: "outline", fillWidth: true, size: "sm" });
        });
        return true;
      }
      outline(root, t.border);
      headingNode(root, t, label || entry.name, entry.description.split(".")[0], 16);
      if (p.item === "product-gallery" || p.item === "product-details" || p.item === "product-image-zoom") {
        const stage = box(root, "Product photo", { mode: "VERTICAL", fillWidth: true, h: 140, fill: t.surface, radius: 8, align: "CENTER", counterAlign: "CENTER" });
        text(stage, { value: p.item === "product-image-zoom" ? "\u{1F50D}  2\xD7 Zoom Product View" : "\u25EB  Product Showcase Photo", size: 13, color: t.muted });
        const thumbs = box(root, "Thumbnails", { mode: "HORIZONTAL", fillWidth: true, gap: 8 });
        [1, 2, 3, 4].forEach((n) => {
          const th = box(thumbs, `Thumb ${n}`, { mode: "HORIZONTAL", fillWidth: true, h: 42, fill: t.surface, stroke: n === 1 ? t.fg : t.border, radius: 6, align: "CENTER", counterAlign: "CENTER" });
          text(th, { value: String(n), size: 11, color: t.muted });
        });
      } else if (p.item === "shipping-selector" || p.item === "subscription-product" || p.item === "product-filter-sidebar") {
        checkRow(root, t, p.item === "shipping-selector" ? "Standard Free \xB7 3\u20135 days" : p.item === "subscription-product" ? "Subscribe & Save 15% ($24/mo)" : "Category: Electronics", { checked: true, radio: p.item !== "product-filter-sidebar" });
        checkRow(root, t, p.item === "shipping-selector" ? "Express \xB7 Next day ($14)" : p.item === "subscription-product" ? "One-time purchase ($29)" : "In Stock Only", { checked: false, radio: p.item !== "product-filter-sidebar" });
      } else if (p.item === "checkout-address" || p.item === "payment-method-selector") {
        fieldNode(root, t, p.item === "checkout-address" ? "Street address" : "Card number", p.item === "checkout-address" ? "120 Market St, San Francisco" : "4532 \u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022 4242");
      }
      buttonNode(root, t, p.item.includes("cart") || p.item === "order-summary" ? "Checkout \xB7 $199.00" : "Continue", { style: "primary", fillWidth: true });
      return true;
    }
    if (p.item === "chat-date-separator" || p.item === "unread-divider" || p.item === "typing-indicator" || p.item === "message-status" || p.item === "message-emoji-bar") {
      if (p.item === "chat-date-separator" || p.item === "unread-divider") {
        const col = p.item === "unread-divider" ? t.destructive : t.border;
        const row = box(root, entry.name, { mode: "HORIZONTAL", fillWidth: true, gap: 10, counterAlign: "CENTER" });
        line(row, col);
        badgeNode(row, t, label || (p.item === "unread-divider" ? "NEW MESSAGES" : "Today \xB7 Dec 6"), p.item === "unread-divider" ? "Destructive" : "Secondary");
        line(row, col);
        return true;
      }
      if (p.item === "message-emoji-bar") {
        const bar = box(root, "Emoji bar", { mode: "HORIZONTAL", hugWidth: true, padding: [5, 10], gap: 8, fill: t.bg, stroke: t.border, radius: 99 });
        ["\u{1F44D}", "\u2764\uFE0F", "\u{1F602}", "\u{1F389}", "\u{1F525}", "+"].forEach((em) => text(bar, { value: em, size: 14, color: t.fg }));
        return true;
      }
      const pill = box(root, entry.name, { mode: "HORIZONTAL", hugWidth: true, padding: [5, 10], gap: 6, fill: t.surface, radius: 99, counterAlign: "CENTER" });
      text(pill, { value: label || (p.item === "typing-indicator" ? "\u2022\u2022\u2022  Samira is typing\u2026" : "14:32  \u2713\u2713 Read"), size: 12, color: p.item === "message-status" ? t.blue : t.muted, weight: "Medium" });
      return true;
    }
    if (p.item === "conversation-list" || p.item === "message-group" || p.item === "message-reactions" || p.item === "message-reply" || p.item === "message-thread" || p.item === "online-users" || p.item === "voice-message" || p.item === "audio-call" || p.item === "video-call" || p.item === "chat-attachment" || p.item === "pinned-message" || p.item === "chat-header" || p.item === "group-chat-info" || p.item === "conversation-search" || p.item === "chat-notification") {
      const card2 = box(root, entry.name, { mode: "VERTICAL", fillWidth: true, padding: 14, gap: 10, fill: t.bg, stroke: t.border, radius: 10 });
      if (p.item === "audio-call" || p.item === "video-call") {
        const stage = box(card2, "Call stage", { mode: "VERTICAL", fillWidth: true, h: p.item === "video-call" ? 120 : 80, fill: "#18181b", radius: 8, align: "CENTER", counterAlign: "CENTER" });
        text(stage, { value: p.item === "video-call" ? "\u{1F4F9}  Alex & Samira \xB7 12:08" : "\u{1F399}  Voice Call \xB7 04:12", size: 14, color: "#fafafa", weight: "Semi Bold" });
        const ctrls = box(card2, "Call controls", { mode: "HORIZONTAL", fillWidth: true, gap: 8, align: "CENTER" });
        buttonNode(ctrls, t, "Mute", { style: "outline", hugWidth: true, size: "sm" });
        if (p.item === "video-call") buttonNode(ctrls, t, "Camera", { style: "outline", hugWidth: true, size: "sm" });
        buttonNode(ctrls, t, "End call", { style: "destructive", hugWidth: true, size: "sm" });
        return true;
      }
      if (p.item === "voice-message") {
        const row = box(card2, "Voice note", { mode: "HORIZONTAL", fillWidth: true, gap: 10, counterAlign: "CENTER" });
        buttonNode(row, t, "\u25B6", { style: "primary", hugWidth: true, size: "sm" });
        const bars = box(row, "Waveform", { mode: "HORIZONTAL", fillWidth: true, h: 24, gap: 3, counterAlign: "CENTER" });
        [8, 16, 22, 12, 20, 14, 24, 10, 18, 12].forEach((hv) => {
          const b = figma.createRectangle();
          bars.appendChild(b);
          b.name = "Wave";
          b.resize(4, hv);
          b.layoutSizingHorizontal = "FILL";
          b.cornerRadius = 2;
          b.fills = [paint(t.fg)];
        });
        text(row, { value: "0:24", size: 11, color: t.muted, weight: "Medium" });
        return true;
      }
      const hdr = box(card2, "Header", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
      text(hdr, { value: label || entry.name, size: 14, color: t.fg, weight: "Semi Bold", fillWidth: true });
      badgeNode(hdr, t, p.item === "pinned-message" ? "\u{1F4CC} Pinned" : "Live", "Secondary");
      text(card2, { value: p.item === "message-reactions" ? "Shipped the responsive Figma components! \u{1F680}" : "Alex Morgan: Looking great, let\u2019s review the design tokens.", size: 13, color: t.fg, fillWidth: true });
      if (p.item === "message-reactions") {
        const rx = box(card2, "Reactions", { mode: "HORIZONTAL", hugWidth: true, gap: 6 });
        badgeNode(rx, t, "\u{1F44D} 4", "Outline");
        badgeNode(rx, t, "\u{1F389} 2", "Outline");
        badgeNode(rx, t, "\u2764\uFE0F 1", "Outline");
      }
      return true;
    }
    if (p.item === "file-breadcrumb") {
      const row = box(root, "File breadcrumb", { mode: "HORIZONTAL", hugWidth: true, gap: 6, counterAlign: "CENTER", wrap: true });
      ["My Drive", "\u203A", "Design System", "\u203A", label || "Components"].forEach(
        (seg, i) => text(row, { value: seg, size: 13, color: i === 4 ? t.fg : t.muted, weight: i === 4 ? "Semi Bold" : "Regular" })
      );
      return true;
    }
    if (p.item === "dropzone" || p.item === "upload-queue" || p.item === "file-upload-card" || p.item === "multi-file-upload" || p.item === "file-preview-modal" || p.item === "image-file-preview" || p.item === "video-file-preview" || p.item === "audio-file-preview" || p.item === "file-details-sidebar" || p.item === "file-list-row" || p.item === "folder-sidebar" || p.item === "storage-dashboard" || p.item === "shared-file-card" || p.item === "file-permissions" || p.item === "recent-files" || p.item === "trash-item" || p.item === "file-version-history" || p.item === "file-activity" || p.item === "file-sharing-dialog") {
      const card2 = box(root, entry.name, { mode: "VERTICAL", fillWidth: true, padding: 14, gap: 10, fill: t.bg, stroke: t.border, radius: 10 });
      if (p.item === "dropzone" || p.item === "file-upload-card" || p.item === "multi-file-upload") {
        const zone = box(card2, "Dropzone", { mode: "VERTICAL", fillWidth: true, padding: 20, gap: 6, fill: t.surfaceHover, stroke: t.border, radius: 8, align: "CENTER", counterAlign: "CENTER" });
        text(zone, { value: "\u2601  Drag & drop files here or click to browse", size: 13, color: t.fg, weight: "Medium", align: "CENTER", fillWidth: true });
        text(zone, { value: "Supports .fig, .make, PNG, PDF up to 50 MB", size: 11, color: t.muted, align: "CENTER", fillWidth: true });
      } else {
        headingNode(card2, t, label || entry.name, entry.description.split(".")[0], 15);
      }
      if (p.item === "upload-queue" || p.item === "storage-dashboard") {
        const trk = box(card2, "Progress bar", { mode: "HORIZONTAL", fillWidth: true, h: 8, fill: t.surface, radius: 99 });
        const bar = figma.createRectangle();
        trk.appendChild(bar);
        bar.name = "Progress";
        bar.resize(Math.round((p.width - 48) * 0.72), 8);
        bar.cornerRadius = 99;
        bar.fills = [paint(t.fg)];
      }
      const row = box(card2, "File item", { mode: "HORIZONTAL", fillWidth: true, padding: 8, fill: t.surface, radius: 6, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
      text(row, { value: "\u{1F4C4}  component-library.fig \xB7 4.2 MB", size: 12, color: t.fg, weight: "Medium", fillWidth: true });
      badgeNode(row, t, p.item === "file-permissions" ? "Can Edit \u2304" : p.item === "trash-item" ? "Restore" : "Ready", "Outline");
      return true;
    }
    if (p.item === "table-density") {
      const bar = box(root, "Density", { mode: "HORIZONTAL", hugWidth: true, padding: 3, gap: 4, fill: t.surface, stroke: t.border, radius: 8 });
      ["Compact", "Standard", "Comfortable"].forEach((d) => {
        const active = (v || "Standard") === d;
        const seg = box(bar, d, { mode: "HORIZONTAL", hugWidth: true, padding: [5, 10], fill: active ? t.bg : void 0, radius: 5 });
        text(seg, { value: d, size: 12, color: active ? t.fg : t.muted, weight: active ? "Semi Bold" : "Regular" });
      });
      return true;
    }
    if (p.item === "spreadsheet" || p.item === "editable-table" || p.item === "nested-table" || p.item === "tree-table" || p.item === "pivot-table" || p.item === "comparison-table") {
      tableNode(root, t, [
        ["# / Key", "Column A", "Column B", "Total"],
        ["Row 1", "Design Tokens", "Active", "$1,240"],
        ["Row 2", "Auto Layout", "Verified", "$2,480"],
        ["Row 3", "Variants", "Ready", "$3,120"]
      ]);
      return true;
    }
    if (p.item === "month-calendar" || p.item === "week-calendar" || p.item === "day-calendar" || p.item === "calendar-mini-nav") {
      outline(root, t.border);
      const hdr = box(root, "Calendar header", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
      text(hdr, { value: label || (p.item === "week-calendar" ? "Dec 6 \u2013 Dec 12, 2026" : "December 2026"), size: 15, color: t.fg, weight: "Semi Bold", fillWidth: true });
      badgeNode(hdr, t, "Today", "Outline");
      const wk = box(root, "Weekdays", { mode: "HORIZONTAL", fillWidth: true, gap: 4 });
      ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].forEach(
        (d) => text(wk, { value: d, size: 11, color: t.muted, weight: "Medium", align: "CENTER", fillWidth: true })
      );
      const row = box(root, "Events row", { mode: "HORIZONTAL", fillWidth: true, gap: 4 });
      ["Design Sync", "Sprint Plan", "1:1 Review", "Free", "Demo Day", "\u2014", "\u2014"].forEach((ev, idx) => {
        const cell = box(row, ev, { mode: "VERTICAL", fillWidth: true, padding: 6, gap: 4, fill: idx < 3 ? t.surface : t.bg, stroke: t.border, radius: 6 });
        text(cell, { value: String(idx + 6), size: 11, color: t.fg, weight: "Semi Bold" });
        if (ev !== "\u2014") text(cell, { value: ev, size: 10, color: idx === 0 ? t.blue : t.muted, fillWidth: true });
      });
      return true;
    }
    if (p.item === "gantt-chart" || p.item === "resource-scheduler" || p.item === "gantt-task-bar") {
      const card2 = box(root, entry.name, { mode: "VERTICAL", fillWidth: true, padding: 14, gap: 8, fill: t.bg, stroke: t.border, radius: 10 });
      headingNode(card2, t, label || entry.name, "Timeline & resource allocation", 15);
      [
        ["Design System Audit", 0.85, t.fg],
        ["Component Builders", 0.65, t.blue],
        ["QA & Preview Sync", 0.45, t.success]
      ].forEach(([task, pct, col]) => {
        const r = box(card2, String(task), { mode: "HORIZONTAL", fillWidth: true, gap: 10, counterAlign: "CENTER" });
        text(r, { value: String(task), size: 12, color: t.fg, weight: "Medium", width: 130 });
        const trk = box(r, "Track", { mode: "HORIZONTAL", fillWidth: true, h: 10, fill: t.surface, radius: 99 });
        const bar = figma.createRectangle();
        trk.appendChild(bar);
        bar.name = "Bar";
        bar.resize(Math.max(24, Math.round(160 * Number(pct))), 10);
        bar.cornerRadius = 99;
        bar.fills = [paint(String(col))];
      });
      return true;
    }
    if (p.item === "map-card" || p.item === "map-location-picker" || p.item === "delivery-tracking-map" || p.item === "store-locator") {
      outline(root, t.border);
      const map = box(root, "Map viewport", { mode: "VERTICAL", fillWidth: true, h: 130, padding: 12, fill: t.surface, stroke: t.border, radius: 8, align: "SPACE_BETWEEN" });
      const top2 = box(map, "Controls", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN" });
      badgeNode(top2, t, p.item === "delivery-tracking-map" ? "\u{1F69A} Arriving in 12 min" : "\u{1F4CD} San Francisco, CA", "Default");
      badgeNode(top2, t, "+ / \u2212", "Outline");
      text(map, { value: "\u{1F5FA}  Interactive Map Canvas Slot", size: 12, color: t.muted, align: "CENTER", fillWidth: true });
      const foot = box(root, "Address bar", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
      text(foot, { value: label || "120 Market St \xB7 Suite 400", size: 13, color: t.fg, weight: "Medium", fillWidth: true });
      buttonNode(foot, t, p.item === "map-location-picker" ? "Confirm pin" : "Directions", { style: "primary", hugWidth: true, size: "sm" });
      return true;
    }
    if (p.item.includes("chart") || p.item === "calendar-heatmap" || p.item === "progress-comparison" || p.item === "chart-legend") {
      return buildRichChartCard(root, p, t, entry.name);
    }
    const card = box(root, entry.name, { mode: "VERTICAL", fillWidth: true, padding: 14, gap: 10, fill: t.bg, stroke: t.border, radius: 10 });
    const top = box(card, "Header", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
    text(top, { value: label || entry.name, size: 14, color: t.fg, weight: "Semi Bold", fillWidth: true });
    badgeNode(top, t, v || entry.category, "Secondary");
    text(card, { value: entry.description, size: 12, color: t.muted, fillWidth: true });
    if (p.item === "layers-panel" || p.item === "task-list" || p.item === "setup-checklist" || p.item === "privacy-controls") {
      ;
      [
        "Primary Container \xB7 Auto Layout",
        "Header & Actions Row",
        "Responsive Content Body"
      ].forEach((rowTxt, idx) => {
        if (p.item === "privacy-controls") toggleRow(card, t, rowTxt, idx < 2);
        else checkRow(card, t, rowTxt, { checked: idx < 2 });
      });
    } else if (p.item === "rich-text-editor" || p.item === "block-editor" || p.item === "code-editor" || p.item === "split-code-editor" || p.item === "diff-editor") {
      const bar = box(card, "Toolbar", { mode: "HORIZONTAL", fillWidth: true, padding: 6, gap: 6, fill: t.surface, radius: 6 });
      ["B", "I", "U", "</>", "Preview"].forEach((btnTxt) => badgeNode(bar, t, btnTxt, "Outline"));
      fieldNode(card, t, "Content", p.item.includes("code") ? "export const Component = () => <Card />" : "Start writing editable content\u2026", { multi: true });
    } else if (p.item === "device-management" || p.item === "active-sessions-card" || p.item === "review-item") {
      const row = box(card, "Detail row", { mode: "HORIZONTAL", fillWidth: true, padding: 8, fill: t.surface, radius: 6, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
      text(row, { value: p.item === "review-item" ? "\u2605\u2605\u2605\u2605\u2605  \u201CCleanest Figma Auto Layout library!\u201D" : "Linux Desktop \xB7 Chrome \xB7 Current session", size: 12, color: t.fg, weight: "Medium", fillWidth: true });
      badgeNode(row, t, p.item === "review-item" ? "\u2713 Verified" : "Active", "Outline");
    } else {
      const foot = box(card, "Footer", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
      text(foot, { value: `Level: ${entry.level || "composition"}`, size: 11, color: t.muted, fillWidth: true });
      buttonNode(foot, t, "Action", { style: "outline", hugWidth: true, size: "sm" });
    }
    return true;
  }
  function buildRichChartCard(root, p, t, fallbackTitle) {
    const id = p.item;
    const label = p.label;
    const v = p.variant;
    if (id === "chart-legend") {
      const row = box(root, "Legend", { mode: "HORIZONTAL", hugWidth: true, gap: 14, wrap: true });
      [
        ["Desktop (64%)", t.fg],
        ["Mobile (24%)", t.blue],
        ["Tablet (12%)", t.success]
      ].forEach(([nameStr, col]) => {
        const item = box(row, nameStr, { mode: "HORIZONTAL", hugWidth: true, gap: 6, counterAlign: "CENTER" });
        const d = figma.createEllipse();
        item.appendChild(d);
        d.name = "Dot";
        d.resize(10, 10);
        d.fills = [paint(col)];
        text(item, { value: nameStr, size: 12, color: t.fg, weight: "Medium" });
      });
      return true;
    }
    const card = box(root, fallbackTitle, {
      mode: "VERTICAL",
      fillWidth: true,
      padding: 20,
      gap: 14,
      fill: t.bg,
      stroke: t.border,
      radius: t.radiusCard ?? 12
    });
    const hdr = box(card, "Chart Header", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN", counterAlign: "CENTER", gap: 12 });
    const titleWrap = box(hdr, "Titles", { mode: "VERTICAL", fillWidth: true, gap: 3 });
    text(titleWrap, { value: label || fallbackTitle, size: 16, color: t.fg, weight: "Semi Bold", fillWidth: true });
    text(titleWrap, { value: "128,420 total sessions \xB7 Last 6 months", size: 12, color: t.muted, fillWidth: true });
    badgeNode(hdr, t, v && v !== "Full" ? `${v} \xB7 +18.4%` : "+18.4%", "Secondary");
    const legend = box(card, "Series Legend", { mode: "HORIZONTAL", fillWidth: true, gap: 16, wrap: true, counterAlign: "CENTER" });
    [
      ["Primary", t.fg],
      ["Benchmark", t.blue],
      ["Target", t.success]
    ].forEach(([lblTxt, col]) => {
      const item = box(legend, lblTxt, { mode: "HORIZONTAL", hugWidth: true, gap: 6, counterAlign: "CENTER" });
      const dot = figma.createEllipse();
      item.appendChild(dot);
      dot.name = "Dot";
      dot.resize(8, 8);
      dot.fills = [paint(col)];
      text(item, { value: lblTxt, size: 11, color: t.muted, weight: "Medium" });
    });
    if (id === "bar-chart-horizontal" || id === "progress-comparison" || id === "funnel-chart") {
      const rowsData = id === "funnel-chart" ? [
        { name: "Site Visits", val: "42.4k", pct: 95, col: t.fg },
        { name: "Sign Ups", val: "26.8k", pct: 68, col: t.blue },
        { name: "Activated", val: "15.2k", pct: 46, col: t.blue },
        { name: "Paid Plan", val: "6.9k", pct: 26, col: t.success }
      ] : [
        { name: "Chrome", val: "58.2k", pct: 86, col: t.fg },
        { name: "Safari", val: "34.1k", pct: 62, col: t.blue },
        { name: "Firefox", val: "19.8k", pct: 42, col: t.success },
        { name: "Edge", val: "16.3k", pct: 34, col: t.muted }
      ];
      const plot2 = box(card, "Plot Rows", { mode: "VERTICAL", fillWidth: true, padding: 14, gap: 10, fill: t.surfaceHover, stroke: t.border, radius: 10 });
      rowsData.forEach((r) => {
        const row = box(plot2, r.name, { mode: "VERTICAL", fillWidth: true, gap: 4 });
        const meta = box(row, "Row Meta", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN" });
        text(meta, { value: r.name, size: 12, color: t.fg, weight: "Medium" });
        text(meta, { value: `${r.val} (${r.pct}%)`, size: 12, color: t.muted, weight: "Semi Bold" });
        const track = box(row, "Track", { mode: "HORIZONTAL", fillWidth: true, h: 10, fill: t.surface, radius: 99 });
        const bar = figma.createRectangle();
        track.appendChild(bar);
        bar.name = r.name;
        bar.resize(Math.max(24, Math.round(r.pct * 3.2)), 10);
        bar.cornerRadius = 99;
        bar.fills = [paint(r.col)];
      });
      return true;
    }
    if (id === "donut-chart-card" || id === "gauge-chart" || id === "radar-chart") {
      const split = box(card, "Radial Plot", { mode: "HORIZONTAL", fillWidth: true, padding: 16, gap: 18, fill: t.surfaceHover, stroke: t.border, radius: 10, counterAlign: "CENTER" });
      const ring = box(split, "Donut Ring", { mode: "VERTICAL", w: 112, h: 112, fill: t.bg, stroke: t.blue, radius: 99, align: "CENTER", counterAlign: "CENTER" });
      ring.strokeWeight = 10;
      text(ring, { value: id === "gauge-chart" ? "86 / 100" : "78.4%", size: 18, color: t.fg, weight: "Semi Bold", align: "CENTER" });
      text(ring, { value: id === "gauge-chart" ? "Excellent" : "Growth", size: 11, color: t.success, weight: "Medium", align: "CENTER" });
      const col = box(split, "Breakdown", { mode: "VERTICAL", fillWidth: true, gap: 8 });
      [
        ["Desktop App", "64% \xB7 82.1k", t.fg],
        ["Mobile Web", "24% \xB7 30.8k", t.blue],
        ["Referral / Direct", "12% \xB7 15.5k", t.success]
      ].forEach(([lblStr, valStr, accent]) => {
        const r = box(col, lblStr, { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
        text(r, { value: `\u25CF  ${lblStr}`, size: 12, color: t.fg, weight: "Medium" });
        text(r, { value: valStr, size: 12, color: accent, weight: "Semi Bold" });
      });
      return true;
    }
    const plot = box(card, "Plot Area", {
      mode: "HORIZONTAL",
      fillWidth: true,
      h: 176,
      padding: [14, 14, 10, 14],
      gap: 10,
      fill: t.surfaceHover,
      stroke: t.border,
      radius: 10,
      counterAlign: "MAX"
    });
    const series = [
      { m: "Jan", v: "18k", h: 58, h2: 30 },
      { m: "Feb", v: "26k", h: 86, h2: 42 },
      { m: "Mar", v: "22k", h: 72, h2: 36 },
      { m: "Apr", v: "34k", h: 110, h2: 50 },
      { m: "May", v: "29k", h: 94, h2: 44 },
      { m: "Jun", v: "38k", h: 122, h2: 56 }
    ];
    series.forEach((pt, idx) => {
      const col = box(plot, pt.m, { mode: "VERTICAL", fillWidth: true, gap: 5, counterAlign: "CENTER", align: "MAX" });
      text(col, { value: pt.v, size: 10, color: t.muted, weight: "Medium", align: "CENTER", fillWidth: true });
      const b1 = figma.createRectangle();
      col.appendChild(b1);
      b1.name = `${pt.m} Primary`;
      b1.resize(28, pt.h);
      b1.layoutSizingHorizontal = "FILL";
      b1.cornerRadius = 4;
      const fillCol = id === "candlestick-chart" ? idx % 2 === 0 ? t.success : t.destructive : idx === series.length - 1 ? t.blue : idx % 2 === 1 ? t.blue : t.fg;
      b1.fills = [paint(fillCol)];
      if (v?.includes("Stacked") || id === "stacked-bar-chart") {
        const b2 = figma.createRectangle();
        col.appendChild(b2);
        b2.name = `${pt.m} Base`;
        b2.resize(28, pt.h2);
        b2.layoutSizingHorizontal = "FILL";
        b2.cornerRadius = 4;
        b2.fills = [paint(t.surface)];
      }
      text(col, { value: pt.m, size: 11, color: t.muted, weight: "Medium", align: "CENTER", fillWidth: true });
    });
    return true;
  }
  var init_families = __esm({
    "src/plugin/builders/families.ts"() {
      "use strict";
      init_catalog();
      init_figma_helpers();
    }
  });

  // src/plugin/builders/framer.ts
  function buildFramer(root, p, t) {
    const label = p.label;
    const v = p.variant;
    switch (p.item) {
      case "glass-button": {
        const darkGlass = v === "Frosted Dark";
        const irid = v === "Iridescent Pill";
        const stage = box(root, "Glass backdrop", {
          mode: "HORIZONTAL",
          hugWidth: true,
          padding: 12,
          fill: darkGlass ? "#0f172a" : irid ? "#312e81" : "#e0e7ff",
          radius: 14
        });
        const btn = box(stage, "Glass button", {
          mode: "HORIZONTAL",
          hugWidth: true,
          padding: [10, 18],
          gap: 8,
          fill: darkGlass ? "#ffffff" : irid ? "#c4b5fd" : "#ffffff",
          fillOpacity: darkGlass ? 0.14 : irid ? 0.28 : 0.62,
          stroke: "#ffffff",
          radius: irid ? 99 : 10,
          align: "CENTER",
          counterAlign: "CENTER"
        });
        text(btn, {
          value: `\u2726  ${label || "Get started"}`,
          size: 13,
          color: darkGlass || irid ? "#ffffff" : "#09090b",
          weight: "Semi Bold"
        });
        return true;
      }
      case "cartoon-button": {
        const bgHex = v === "Sky Blue" ? "#38bdf8" : v === "Coral Pink" ? "#fb7185" : "#facc15";
        const holder = box(root, "Cartoon 3D button", {
          mode: "VERTICAL",
          hugWidth: true,
          padding: [0, 4, 4, 0],
          gap: 0
        });
        const face = box(holder, "Button face", {
          mode: "HORIZONTAL",
          hugWidth: true,
          padding: [10, 18],
          gap: 8,
          fill: bgHex,
          stroke: "#09090b",
          radius: 10,
          align: "CENTER",
          counterAlign: "CENTER"
        });
        face.strokeWeight = 2;
        text(face, { value: `${label || "Let\u2019s go!"} \u2192`, size: 14, color: "#09090b", weight: "Semi Bold" });
        const shadowLip = figma.createRectangle();
        holder.appendChild(shadowLip);
        shadowLip.name = "3D offset base";
        shadowLip.resize(120, 4);
        shadowLip.layoutSizingHorizontal = "FILL";
        shadowLip.cornerRadius = 4;
        shadowLip.fills = [paint("#09090b")];
        return true;
      }
      case "gradient-button": {
        const fillHex = v === "Emerald" ? "#059669" : v === "Mono Pill" ? t.fg : "#4f46e5";
        const txtHex = v === "Mono Pill" ? t.inverse : "#ffffff";
        const btn = box(root, "Gradient CTA", {
          mode: "HORIZONTAL",
          hugWidth: true,
          padding: [10, 20],
          gap: 8,
          fill: fillHex,
          radius: 99,
          align: "CENTER",
          counterAlign: "CENTER"
        });
        text(btn, { value: `\u2726  ${label || "Start free trial"}  \u2192`, size: 13, color: txtHex, weight: "Semi Bold" });
        return true;
      }
      case "notifications-popover": {
        const card = box(root, "Notifications popover", {
          mode: "VERTICAL",
          fillWidth: true,
          padding: 14,
          gap: 10,
          fill: t.bg,
          stroke: t.border,
          radius: 10
        });
        const hdr = box(card, "Header", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
        text(hdr, { value: label || "Notifications", size: 14, color: t.fg, weight: "Semi Bold" });
        text(hdr, { value: "Mark all read", size: 11, color: t.blue, weight: "Medium" });
        line(card, t.border);
        [
          ["New component added: Bookshelf", "2m ago", v !== "All Read"],
          ["Design tokens synced to Light/Dark", "1h ago", v !== "All Read"],
          ["Welcome to Component shelf v2", "1d ago", false]
        ].forEach(([msg, time, unread]) => {
          const row = box(card, String(msg), { mode: "HORIZONTAL", fillWidth: true, gap: 8, counterAlign: "CENTER" });
          const dot = figma.createEllipse();
          row.appendChild(dot);
          dot.name = "Unread dot";
          dot.resize(7, 7);
          dot.fills = [paint(unread ? t.blue : t.border)];
          text(row, { value: String(msg), size: 12, color: t.fg, weight: unread ? "Medium" : "Regular", fillWidth: true });
          text(row, { value: String(time), size: 11, color: t.muted });
        });
        return true;
      }
      case "floating-dock": {
        const dock = box(root, "Floating dock", {
          mode: "HORIZONTAL",
          hugWidth: true,
          padding: 8,
          gap: 8,
          fill: v === "Solid Pill" ? t.bg : t.surface,
          stroke: t.border,
          radius: 16,
          counterAlign: "CENTER"
        });
        ["\u2302", "\u2315", "\u2756", "\u25EB", "\u2699"].forEach((ic, idx) => {
          const tile = box(dock, `App ${idx + 1}`, {
            mode: "VERTICAL",
            w: 38,
            h: 38,
            gap: 2,
            fill: idx === 2 ? t.fg : t.bg,
            stroke: idx === 2 ? void 0 : t.border,
            radius: 10,
            align: "CENTER",
            counterAlign: "CENTER"
          });
          text(tile, { value: ic, size: 15, color: idx === 2 ? t.inverse : t.fg });
        });
        return true;
      }
      case "user-menu": {
        const card = box(root, "User menu", {
          mode: "VERTICAL",
          fillWidth: true,
          padding: 8,
          gap: 4,
          fill: t.bg,
          stroke: t.border,
          radius: 10
        });
        const trig = box(card, "User row", { mode: "HORIZONTAL", fillWidth: true, padding: [6, 8], gap: 10, counterAlign: "CENTER" });
        const av = box(trig, "Avatar", { mode: "HORIZONTAL", w: 32, h: 32, fill: t.surface, radius: 99, align: "CENTER", counterAlign: "CENTER" });
        text(av, { value: "AM", size: 11, color: t.fg, weight: "Semi Bold" });
        const meta = box(trig, "Info", { mode: "VERTICAL", fillWidth: true, gap: 1 });
        text(meta, { value: label || "Alex Morgan", size: 13, color: t.fg, weight: "Semi Bold", fillWidth: true });
        text(meta, { value: "alex@studio.dev", size: 11, color: t.muted, fillWidth: true });
        badgeNode(trig, t, "Pro", "Secondary");
        if (v !== "Compact Trigger") {
          line(card, t.border);
          ["Account settings", "Team billing", "Keyboard shortcuts", "Log out"].forEach((item) => {
            const r = box(card, item, { mode: "HORIZONTAL", fillWidth: true, padding: [6, 8], radius: 6 });
            text(r, { value: item, size: 12, color: item === "Log out" ? t.destructive : t.fg, fillWidth: true });
          });
        }
        return true;
      }
      case "kanban-card": {
        const card = box(root, "Kanban card", {
          mode: "VERTICAL",
          fillWidth: true,
          padding: 14,
          gap: 10,
          fill: t.bg,
          stroke: t.border,
          radius: 10
        });
        const top = box(card, "Top badges", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
        badgeNode(top, t, v === "Completed" ? "Done" : "High priority", v === "Completed" ? "Secondary" : "Destructive");
        text(top, { value: "DES-142", size: 11, color: t.muted, weight: "Medium" });
        checkRow(card, t, label || "Ship responsive Auto Layout variants for all buttons", { checked: v === "Completed" });
        const foot = box(card, "Footer", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
        text(foot, { value: "\u2713 4/5 subtasks \xB7 Dec 8", size: 11, color: t.muted, fillWidth: true });
        const av = box(foot, "Assignee", { mode: "HORIZONTAL", w: 24, h: 24, fill: t.surface, radius: 99, align: "CENTER", counterAlign: "CENTER" });
        text(av, { value: "SL", size: 10, color: t.fg, weight: "Semi Bold" });
        return true;
      }
      case "editor-toolbar": {
        const bar = box(root, "Editor toolbar", {
          mode: "HORIZONTAL",
          hugWidth: true,
          padding: 6,
          gap: 4,
          fill: t.bg,
          stroke: t.border,
          radius: 8,
          wrap: true,
          counterAlign: "CENTER"
        });
        const items = v === "Compact" ? ["B", "I", "U", "</>", "\u{1F517}"] : ["H1 \u2304", "B", "I", "U", "</>", "\u2022 List", "\u{1F517}"];
        items.forEach((it, i) => {
          const b = box(bar, it, {
            mode: "HORIZONTAL",
            hugWidth: true,
            padding: [5, 8],
            fill: i === 1 ? t.surface : void 0,
            radius: 5
          });
          text(b, { value: it, size: 12, color: t.fg, weight: i === 1 ? "Semi Bold" : "Medium" });
        });
        return true;
      }
      case "error-404": {
        outline(root, t.border);
        const stack = box(root, "404 Center", { mode: "VERTICAL", fillWidth: true, padding: 12, gap: 10, counterAlign: "CENTER" });
        badgeNode(stack, t, "404 \xB7 Page not found", "Secondary");
        text(stack, { value: label || "We couldn\u2019t find that page", size: 22, color: t.fg, weight: "Semi Bold", align: "CENTER", fillWidth: true });
        if (v !== "Minimal") {
          text(stack, { value: "The link may be broken or the page may have moved.", size: 13, color: t.muted, align: "CENTER", fillWidth: true });
        }
        const row = box(stack, "Actions", { mode: "HORIZONTAL", hugWidth: true, gap: 8 });
        buttonNode(row, t, "Go home", { style: "primary", hugWidth: true });
        buttonNode(row, t, "Support", { style: "outline", hugWidth: true });
        return true;
      }
      // Free Framer Marketplace Templates
      case "framer-saas-kit": {
        outline(root, t.border);
        const nav = box(root, "Top nav", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
        text(nav, { value: "\u2756 Acme SaaS", size: 14, color: t.fg, weight: "Semi Bold" });
        buttonNode(nav, t, "Start free", { style: "primary", hugWidth: true, size: "sm" });
        line(root, t.border);
        const hero = box(root, "Hero", { mode: "VERTICAL", fillWidth: true, gap: 10, counterAlign: "CENTER" });
        badgeNode(hero, t, "Framer Free SaaS Kit", "Secondary");
        text(hero, { value: label || "Ship products faster with modular blocks", size: 22, color: t.fg, weight: "Semi Bold", align: "CENTER", fillWidth: true });
        text(hero, { value: "Clean sections, responsive grids, and dark/light tokens.", size: 13, color: t.muted, align: "CENTER", fillWidth: true });
        const ctas = box(hero, "CTAs", { mode: "HORIZONTAL", hugWidth: true, gap: 8 });
        buttonNode(ctas, t, "Get template", { style: "primary", hugWidth: true });
        buttonNode(ctas, t, "Live demo", { style: "outline", hugWidth: true });
        if (v !== "Hero + Features") {
          const dashMock = box(root, "Dashboard frame", { mode: "VERTICAL", fillWidth: true, h: 96, padding: 14, fill: t.surface, stroke: t.border, radius: 10, align: "CENTER", counterAlign: "CENTER" });
          text(dashMock, { value: "\u25EB  App Dashboard Preview Slot", size: 12, color: t.muted });
        }
        const grid = box(root, "Feature trio", { mode: "HORIZONTAL", fillWidth: true, gap: 8 });
        ["Fast Setup", "Auto Layout", "CMS Ready"].forEach((fTitle) => {
          const c = box(grid, fTitle, { mode: "VERTICAL", fillWidth: true, padding: 10, gap: 4, fill: t.surfaceHover, stroke: t.border, radius: 8 });
          text(c, { value: fTitle, size: 12, color: t.fg, weight: "Semi Bold", fillWidth: true });
          text(c, { value: "Editable block", size: 11, color: t.muted, fillWidth: true });
        });
        return true;
      }
      case "framer-ai-dark": {
        const darkBg = v === "Midnight Violet" ? "#0f0720" : "#09090b";
        const accent = v === "Midnight Violet" ? "#a78bfa" : "#38bdf8";
        root.fills = [paint(darkBg)];
        outline(root, "#27272a");
        const stack = box(root, "AI Hero", { mode: "VERTICAL", fillWidth: true, gap: 12, counterAlign: "CENTER" });
        const pill = box(stack, "AI Badge", { mode: "HORIZONTAL", hugWidth: true, padding: [4, 10], fill: "#18181b", stroke: "#3f3f46", radius: 99 });
        text(pill, { value: "\u2726  Maya AI \xB7 Private Beta", size: 11, color: accent, weight: "Medium" });
        text(stack, { value: label || "Automate complex design workflows with AI", size: 22, color: "#fafafa", weight: "Semi Bold", align: "CENTER", fillWidth: true });
        text(stack, { value: "Built for product teams shipping high-craft software.", size: 13, color: "#a1a1aa", align: "CENTER", fillWidth: true });
        const form = box(stack, "Waitlist row", { mode: "HORIZONTAL", fillWidth: true, gap: 8 });
        const inp = box(form, "Email", { mode: "HORIZONTAL", fillWidth: true, padding: [9, 12], fill: "#18181b", stroke: "#3f3f46", radius: 8 });
        text(inp, { value: "founder@startup.ai", size: 12, color: "#71717a", fillWidth: true });
        const cta = box(form, "Join", { mode: "HORIZONTAL", hugWidth: true, padding: [9, 16], fill: "#fafafa", radius: 8 });
        text(cta, { value: "Join waitlist", size: 12, color: "#09090b", weight: "Semi Bold" });
        return true;
      }
      case "framer-b2b-agency": {
        outline(root, t.border);
        headingNode(root, t, label || "Built for high-velocity B2B teams", "Measurable conversion gains with modern SaaS architecture.", 20);
        const kpis = box(root, "KPI strip", { mode: "HORIZONTAL", fillWidth: true, gap: 8 });
        [
          ["99.9%", "Uptime SLA"],
          ["10x", "Faster handoff"],
          ["24/7", "Global edge"]
        ].forEach(([val, sub]) => {
          const c = box(kpis, sub, { mode: "VERTICAL", fillWidth: true, padding: 12, gap: 2, fill: t.surface, radius: 8 });
          text(c, { value: val, size: 18, color: t.fg, weight: "Semi Bold", fillWidth: true });
          text(c, { value: sub, size: 11, color: t.muted, fillWidth: true });
        });
        if (v !== "Compact") {
          const tiers = box(root, "2-tier pricing", { mode: "HORIZONTAL", fillWidth: true, gap: 8 });
          [
            ["Growth", "$49/mo", false],
            ["Scale", "$149/mo", true]
          ].forEach(([name, price, hl]) => {
            const card = box(tiers, String(name), { mode: "VERTICAL", fillWidth: true, padding: 12, gap: 6, fill: t.bg, stroke: hl ? t.fg : t.border, radius: 8 });
            text(card, { value: String(name), size: 13, color: t.fg, weight: "Semi Bold", fillWidth: true });
            text(card, { value: String(price), size: 18, color: t.fg, weight: "Semi Bold", fillWidth: true });
            buttonNode(card, t, "Book demo", { style: hl ? "primary" : "outline", fillWidth: true, size: "sm" });
          });
        }
        return true;
      }
      case "framer-mobile-app": {
        outline(root, t.border);
        const split = box(root, "App showcase", { mode: v === "Stacked" ? "VERTICAL" : "HORIZONTAL", fillWidth: true, gap: 14, counterAlign: "CENTER" });
        const left = box(split, "Copy", { mode: "VERTICAL", fillWidth: true, gap: 10 });
        badgeNode(left, t, "iOS & Android", "Secondary");
        text(left, { value: label || "Your daily workspace in your pocket", size: 20, color: t.fg, weight: "Semi Bold", fillWidth: true });
        text(left, { value: "Instant sync, offline mode, and clean native gestures.", size: 12, color: t.muted, fillWidth: true });
        const btns = box(left, "Stores", { mode: "HORIZONTAL", hugWidth: true, gap: 6 });
        buttonNode(btns, t, "App Store", { style: "primary", hugWidth: true, size: "sm" });
        buttonNode(btns, t, "Play Store", { style: "outline", hugWidth: true, size: "sm" });
        const phone = box(split, "Phone mockup", { mode: "VERTICAL", w: 140, h: 210, padding: 10, gap: 8, fill: t.surface, stroke: t.fg, radius: 22, counterAlign: "CENTER" });
        const notch = figma.createRectangle();
        phone.appendChild(notch);
        notch.name = "Dynamic Island";
        notch.resize(44, 10);
        notch.cornerRadius = 99;
        notch.fills = [paint(t.fg)];
        text(phone, { value: "Active App", size: 12, color: t.fg, weight: "Semi Bold" });
        const tile = box(phone, "Card", { mode: "VERTICAL", fillWidth: true, padding: 8, fill: t.bg, radius: 8 });
        text(tile, { value: "Today: 8 tasks", size: 11, color: t.muted, fillWidth: true });
        return true;
      }
      case "framer-changelog": {
        outline(root, t.border);
        headingNode(root, t, label || "Changelog", "Latest updates, improvements, and fixes.", 18);
        const releases = v === "Compact" ? [["v2.4.0", "Dec 6, 2026", "New", "Added 16 Framer-inspired templates & button styles."]] : [
          ["v2.4.0", "Dec 6, 2026", "New", "Added Glassmorphism, Cartoon 3D buttons, and Framer SaaS kits."],
          ["v2.3.0", "Nov 28, 2026", "Improved", "Refined shadcn/ui Auto Layout & dark mode contrast."]
        ];
        releases.forEach(([ver, dt, tag, summary]) => {
          const card = box(root, ver, { mode: "VERTICAL", fillWidth: true, padding: 12, gap: 6, fill: t.surfaceHover, stroke: t.border, radius: 8 });
          const hdr = box(card, "Meta", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
          text(hdr, { value: `${ver} \xB7 ${dt}`, size: 12, color: t.fg, weight: "Semi Bold" });
          badgeNode(hdr, t, tag, tag === "New" ? "Default" : "Secondary");
          text(card, { value: summary, size: 12, color: t.muted, fillWidth: true });
        });
        return true;
      }
      case "framer-waitlist": {
        outline(root, t.border);
        const card = box(root, "Waitlist", { mode: "VERTICAL", fillWidth: true, gap: 10, counterAlign: "CENTER" });
        badgeNode(card, t, "\u25CF Launching Q1 2027", "Secondary");
        text(card, { value: label || "Get early access to the design kit", size: 20, color: t.fg, weight: "Semi Bold", align: "CENTER", fillWidth: true });
        if (v !== "Minimal") {
          text(card, { value: "Join 2,400+ designers & developers on the waitlist.", size: 12, color: t.muted, align: "CENTER", fillWidth: true });
        }
        const row = box(card, "Signup", { mode: "HORIZONTAL", fillWidth: true, gap: 8 });
        const inp = box(row, "Email", { mode: "HORIZONTAL", fillWidth: true, padding: [9, 12], fill: t.bg, stroke: t.border, radius: 8 });
        text(inp, { value: "you@domain.com", size: 12, color: t.muted, fillWidth: true });
        buttonNode(row, t, "Notify me", { style: "primary", hugWidth: true });
        return true;
      }
      case "framer-bento-portfolio": {
        outline(root, t.border);
        const row1 = box(root, "Top bento row", { mode: "HORIZONTAL", fillWidth: true, gap: 10 });
        const intro = box(row1, "Studio intro", { mode: "VERTICAL", fillWidth: true, padding: 14, gap: 8, fill: t.surface, stroke: t.border, radius: 10 });
        badgeNode(intro, t, "\u25CF Available for work", "Outline");
        text(intro, { value: label || "Northstar Design Studio", size: 16, color: t.fg, weight: "Semi Bold", fillWidth: true });
        text(intro, { value: "Crafting SaaS websites & Figma systems.", size: 12, color: t.muted, fillWidth: true });
        const work = box(row1, "Featured case", { mode: "VERTICAL", w: 130, padding: 14, gap: 6, fill: t.fg, radius: 10, align: "SPACE_BETWEEN" });
        text(work, { value: "2026 Case Study", size: 11, color: t.muted, fillWidth: true });
        text(work, { value: "Fintech App \u2197", size: 14, color: t.inverse, weight: "Semi Bold", fillWidth: true });
        if (v !== "Compact") {
          const row2 = box(root, "Bottom bento row", { mode: "HORIZONTAL", fillWidth: true, gap: 10 });
          const stack = box(row2, "Stack", { mode: "HORIZONTAL", fillWidth: true, padding: 12, gap: 6, fill: t.bg, stroke: t.border, radius: 10, wrap: true });
          ["Figma", "Framer", "React", "Tokens"].forEach((s) => badgeNode(stack, t, s, "Secondary"));
          const contact = box(row2, "Contact tile", { mode: "VERTICAL", w: 130, padding: 12, gap: 4, fill: t.bg, stroke: t.border, radius: 10 });
          text(contact, { value: "Say hello", size: 13, color: t.fg, weight: "Semi Bold", fillWidth: true });
          text(contact, { value: "hi@studio.co", size: 11, color: t.muted, fillWidth: true });
        }
        return true;
      }
      default:
        return false;
    }
  }
  var init_framer2 = __esm({
    "src/plugin/builders/framer.ts"() {
      "use strict";
      init_figma_helpers();
    }
  });

  // src/plugin/builders/pack-builder.ts
  function buildPackComponent(root, p, t) {
    const entry = getEntryById(p.item);
    if (!entry) return false;
    const label = p.label;
    const v = p.variant;
    switch (p.item) {
      case "code-box": {
        const card = box(root, "Code box", { mode: "VERTICAL", fillWidth: true, gap: 0, fill: t.surface, stroke: t.border, radius: 8, clips: true });
        const hdr = box(card, "Header", { mode: "HORIZONTAL", fillWidth: true, padding: [8, 12], fill: t.bg, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
        const left = box(hdr, "File", { mode: "HORIZONTAL", hugWidth: true, gap: 8, counterAlign: "CENTER" });
        badgeNode(left, t, "TSX", "Secondary");
        text(left, { value: label || "components/code-box.tsx", size: 12, color: t.fg, weight: "Medium" });
        badgeNode(hdr, t, "\u29C9 Copy", "Outline");
        line(card, t.border);
        const body = box(card, "Code lines", { mode: "VERTICAL", fillWidth: true, padding: 12, gap: 4 });
        const lines = [
          "export function CodeBox({ code }: Props) {",
          '  return <pre className="rounded-lg p-4">{code}</pre>',
          "}"
        ];
        lines.forEach((ln, idx) => {
          const r = box(body, `Line ${idx + 1}`, { mode: "HORIZONTAL", fillWidth: true, gap: 10 });
          if (v !== "Compact") text(r, { value: String(idx + 1), size: 11, color: t.muted });
          text(r, { value: ln, size: 12, color: t.fg, fillWidth: true });
        });
        return true;
      }
      case "code-preview-box": {
        const card = box(root, "Code preview box", { mode: "VERTICAL", fillWidth: true, gap: 0, fill: t.bg, stroke: t.border, radius: 10, clips: true });
        const tabBar = box(card, "Tabs bar", { mode: "HORIZONTAL", fillWidth: true, padding: [8, 12], fill: t.surfaceHover, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
        const tabs = box(tabBar, "Tabs", { mode: "HORIZONTAL", hugWidth: true, gap: 6 });
        const prevActive = v !== "Code Active";
        const t1 = box(tabs, "Preview", { mode: "HORIZONTAL", hugWidth: true, padding: [4, 10], fill: prevActive ? t.bg : void 0, stroke: prevActive ? t.border : void 0, radius: 6 });
        text(t1, { value: "Preview", size: 12, color: prevActive ? t.fg : t.muted, weight: "Medium" });
        const t2 = box(tabs, "Code", { mode: "HORIZONTAL", hugWidth: true, padding: [4, 10], fill: !prevActive ? t.bg : void 0, stroke: !prevActive ? t.border : void 0, radius: 6 });
        text(t2, { value: "Code", size: 12, color: !prevActive ? t.fg : t.muted, weight: "Medium" });
        badgeNode(tabBar, t, "\u29C9 Copy", "Outline");
        line(card, t.border);
        const stage = box(card, prevActive ? "Preview stage" : "Code stage", {
          mode: "VERTICAL",
          fillWidth: true,
          padding: 24,
          gap: 8,
          fill: prevActive ? t.bg : t.surface,
          align: "CENTER",
          counterAlign: prevActive ? "CENTER" : "MIN"
        });
        if (prevActive) {
          buttonNode(stage, t, label || "Interactive Preview Button", { style: "primary", hugWidth: true });
        } else {
          text(stage, { value: '<Button variant="default">\n  Interactive Preview Button\n</Button>', size: 12, color: t.fg, fillWidth: true });
        }
        return true;
      }
      case "terminal-window": {
        const term = box(root, "Terminal window", { mode: "VERTICAL", fillWidth: true, gap: 0, fill: "#09090b", stroke: "#27272a", radius: 10, clips: true });
        const bar = box(term, "Titlebar", { mode: "HORIZONTAL", fillWidth: true, padding: [10, 12], gap: 6, fill: "#18181b", counterAlign: "CENTER" });
        if (v !== "Minimal") {
          ;
          ["#ef4444", "#f59e0b", "#22c55e"].forEach((hex) => {
            const d = figma.createEllipse();
            bar.appendChild(d);
            d.name = "Traffic dot";
            d.resize(10, 10);
            d.fills = [paint(hex)];
          });
        }
        text(bar, { value: label || "zsh \u2014 component-shelf", size: 11, color: "#a1a1aa", fillWidth: true });
        const body = box(term, "Output", { mode: "VERTICAL", fillWidth: true, padding: 12, gap: 6 });
        text(body, { value: "$ npx shadcn@latest add button card", size: 12, color: "#4ade80", weight: "Medium", fillWidth: true });
        text(body, { value: "\u2713 Installing dependencies...\n\u2713 Created 2 responsive components.", size: 12, color: "#e4e4e7", fillWidth: true });
        return true;
      }
      case "api-endpoint-card": {
        const row = box(root, "API endpoint", { mode: "HORIZONTAL", fillWidth: true, padding: 12, gap: 10, fill: t.bg, stroke: t.border, radius: 8, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
        const method = v || "GET";
        const mColor = method === "DELETE" ? t.destructive : method === "POST" ? t.blue : t.success;
        const pill = box(row, method, { mode: "HORIZONTAL", hugWidth: true, padding: [3, 8], fill: mColor, radius: 5 });
        text(pill, { value: method, size: 11, color: "#ffffff", weight: "Semi Bold" });
        text(row, { value: label || "/v1/components/export", size: 13, color: t.fg, weight: "Medium", fillWidth: true });
        buttonNode(row, t, "Try it", { style: "outline", hugWidth: true, size: "sm" });
        return true;
      }
      case "diff-viewer": {
        const card = box(root, "Diff viewer", { mode: "VERTICAL", fillWidth: true, gap: 0, fill: t.bg, stroke: t.border, radius: 8, clips: true });
        const hdr = box(card, "Diff header", { mode: "HORIZONTAL", fillWidth: true, padding: [8, 12], fill: t.surface, align: "SPACE_BETWEEN" });
        text(hdr, { value: label || "src/button.tsx", size: 12, color: t.fg, weight: "Medium" });
        text(hdr, { value: "+2  \u22121", size: 11, color: t.muted });
        [
          { ln: '- const size = "fixed"', bg: t.dark ? "#450a0a" : "#fee2e2", fg: t.destructive },
          { ln: '+ const size = "fill"', bg: t.dark ? "#052e16" : "#dcfce7", fg: t.success },
          { ln: "+ const responsive = true", bg: t.dark ? "#052e16" : "#dcfce7", fg: t.success }
        ].forEach((d) => {
          const r = box(card, d.ln, { mode: "HORIZONTAL", fillWidth: true, padding: [5, 12], fill: d.bg });
          text(r, { value: d.ln, size: 12, color: d.fg, fillWidth: true });
        });
        return true;
      }
      case "status-page-uptime": {
        const card = box(root, "Uptime card", { mode: "VERTICAL", fillWidth: true, padding: 14, gap: 10, fill: t.bg, stroke: t.border, radius: 10 });
        const hdr = box(card, "Header", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
        text(hdr, { value: label || "Component Registry API", size: 14, color: t.fg, weight: "Semi Bold", fillWidth: true });
        badgeNode(hdr, t, v === "Degraded" ? "98.4% \xB7 Incident" : "99.98% Operational", v === "Degraded" ? "Destructive" : "Secondary");
        const bars = box(card, "24-day bars", { mode: "HORIZONTAL", fillWidth: true, h: 28, gap: 3 });
        for (let i = 0; i < 20; i++) {
          const b = figma.createRectangle();
          bars.appendChild(b);
          b.name = `Day ${i + 1}`;
          b.resize(8, 26);
          b.layoutSizingHorizontal = "FILL";
          b.cornerRadius = 2;
          b.fills = [paint(v === "Degraded" && i === 15 ? t.destructive : t.success)];
        }
        return true;
      }
      case "snippet-inline": {
        const pill = box(root, "Inline snippet", { mode: "HORIZONTAL", hugWidth: true, padding: [5, 10], gap: 8, fill: t.surface, stroke: t.border, radius: 6, counterAlign: "CENTER" });
        text(pill, { value: label || "npm i @shadcn/ui", size: 12, color: t.fg, weight: "Medium" });
        if (v !== "Plain") text(pill, { value: "\u29C9", size: 11, color: t.muted });
        return true;
      }
      case "json-viewer":
      case "env-vars-card":
      case "webhook-log-row":
      case "cli-install-tabs":
      case "shortcut-cheat-sheet":
      case "package-card":
      case "markdown-editor":
      case "log-stream":
      case "schema-table":
      case "release-tag-card":
      case "integration-tile": {
        return buildStructuredByArchetype(root, entry.id, entry.name, entry.description, p, t);
      }
      default:
        return buildStructuredByArchetype(root, entry.id, entry.name, entry.description, p, t);
    }
  }
  function buildStructuredByArchetype(root, id, name, description, p, t) {
    const label = p.label;
    const v = p.variant;
    if (id === "icon-button") {
      const b = box(root, "Icon button", { mode: "HORIZONTAL", w: 36, h: 36, fill: v === "Default" ? t.fg : t.bg, stroke: v === "Ghost" ? void 0 : t.border, radius: 6, align: "CENTER", counterAlign: "CENTER" });
      text(b, { value: label || "\u2726", size: 15, color: v === "Default" ? t.inverse : t.fg });
      return true;
    }
    if (id === "split-button") {
      const grp = box(root, "Split button", { mode: "HORIZONTAL", hugWidth: true, gap: 0, fill: v === "Outline" ? t.bg : t.fg, stroke: v === "Outline" ? t.border : void 0, radius: 6, clips: true });
      const l = box(grp, "Action", { mode: "HORIZONTAL", hugWidth: true, padding: [8, 12] });
      text(l, { value: label || "Publish", size: 13, color: v === "Outline" ? t.fg : t.inverse, weight: "Medium" });
      line(grp, v === "Outline" ? t.border : t.muted, 34, true);
      const r = box(grp, "Menu", { mode: "HORIZONTAL", hugWidth: true, padding: [8, 10] });
      text(r, { value: "\u2304", size: 13, color: v === "Outline" ? t.fg : t.inverse });
      return true;
    }
    if (id === "loading-button" || id === "download-button" || id === "hold-to-confirm" || id === "play-pause-pill" || id === "back-to-top-button" || id === "share-pill-button" || id === "bookmark-button" || id === "upvote-button" || id === "fab-button") {
      const textMap = {
        "loading-button": v === "Idle" ? "Submit" : "\u25CC  Saving\u2026",
        "download-button": "\u2193  Download .fig (2.4 MB)",
        "hold-to-confirm": v === "Idle" ? "Delete workspace" : "Hold to confirm\u2026",
        "play-pause-pill": v === "Playing" ? "\u275A\u275A  Pause \xB7 01:24" : "\u25B6  Watch demo \xB7 01:24",
        "back-to-top-button": "\u2191  Back to top",
        "share-pill-button": "\u2197  Share \xB7 42",
        "bookmark-button": v === "Unsaved" ? "\u2606  Save" : "\u2605  Saved",
        "upvote-button": "\u25B2  128",
        "fab-button": v === "Circle" ? "+" : "+  New design"
      };
      const radius = id === "fab-button" || id.includes("pill") || id === "back-to-top-button" ? 99 : 8;
      const b = box(root, name, {
        mode: "HORIZONTAL",
        hugWidth: true,
        padding: id === "fab-button" && v === "Circle" ? [12, 16] : [9, 16],
        fill: id === "hold-to-confirm" ? t.destructive : v === "Outline" ? t.bg : t.fg,
        stroke: v === "Outline" ? t.border : void 0,
        radius,
        align: "CENTER",
        counterAlign: "CENTER"
      });
      text(b, { value: label || textMap[id] || name, size: 13, color: v === "Outline" ? t.fg : t.inverse, weight: "Medium" });
      return true;
    }
    if (id === "pill-cta-bar" || id === "print-export-bar" || id === "undo-redo-bar" || id === "zoom-controls" || id === "like-reaction-bar" || id === "segmented-nav" || id === "tab-pills" || id === "currency-switcher" || id === "language-switcher" || id === "breadcrumbs-dropdown" || id === "back-forward-bar" || id === "project-selector" || id === "ai-model-selector" || id === "filter-reset-pill" || id === "number-stepper" || id === "command-shortcut-toast") {
      const row = box(root, name, { mode: "HORIZONTAL", hugWidth: true, padding: 4, gap: 6, fill: t.bg, stroke: t.border, radius: 8, wrap: true, counterAlign: "CENTER" });
      const itemsMap = {
        "pill-cta-bar": ["Get started \u2192", "View pricing"],
        "print-export-bar": ["PDF", "CSV", "Share"],
        "undo-redo-bar": ["\u21B6 Undo", "\u21B7 Redo"],
        "zoom-controls": ["\u2212", "100%", "+", "Fit"],
        "like-reaction-bar": ["\u{1F44D} 24", "\u{1F525} 12", "\u{1F680} 8"],
        "segmented-nav": ["Grid", "List", "Board"],
        "tab-pills": ["All (138)", "Active", "Draft"],
        "currency-switcher": ["USD", "EUR", "GBP"],
        "language-switcher": ["\u{1F310} EN \u2304"],
        "breadcrumbs-dropdown": ["Acme", "\u203A", "main \u2304", "\u203A", "Components"],
        "back-forward-bar": ["\u2039", "\u203A", "\u21BB", "components/button"],
        "project-selector": ["\u25CF component-shelf", "Production \u2304"],
        "ai-model-selector": ["\u2726 Pro 2.5", "Fast \u2304"],
        "filter-reset-pill": ["Status: Paid  \u2715"],
        "number-stepper": ["\u2212", "2", "+"],
        "command-shortcut-toast": ["\u2318", "+", "\u21E7", "+", "P"]
      };
      (itemsMap[id] || [label || name]).forEach((item, idx) => {
        const active = idx === 0 && !["number-stepper", "command-shortcut-toast", "breadcrumbs-dropdown"].includes(id);
        const seg = box(row, item, { mode: "HORIZONTAL", hugWidth: true, padding: [5, 10], fill: active ? t.surface : void 0, radius: 6 });
        text(seg, { value: idx === 0 && label ? label : item, size: 12, color: active ? t.fg : t.muted, weight: active ? "Semi Bold" : "Medium" });
      });
      return true;
    }
    if (id === "rail-navigation") {
      const rail = box(root, "Icon rail", { mode: "VERTICAL", w: 52, padding: 8, gap: 8, fill: t.surface, stroke: t.border, radius: 10, counterAlign: "CENTER" });
      ["\u2756", "\u2302", "\u2315", "\u25EB", "\u2699"].forEach((ic, idx) => {
        const tile = box(rail, ic, { mode: "HORIZONTAL", w: 36, h: 36, fill: idx === 0 ? t.fg : void 0, radius: 8, align: "CENTER", counterAlign: "CENTER" });
        text(tile, { value: ic, size: 15, color: idx === 0 ? t.inverse : t.fg });
      });
      return true;
    }
    if (id === "expandable-fab") {
      const stack = box(root, "Speed dial", { mode: "VERTICAL", hugWidth: true, gap: 6, counterAlign: "MAX" });
      if (v !== "Closed") {
        ;
        ["New component", "Import .make"].forEach((a) => badgeNode(stack, t, a, "Outline"));
      }
      buttonNode(stack, t, "+", { style: "primary", hugWidth: true });
      return true;
    }
    if (id === "color-picker") {
      const card2 = box(root, "Color picker", { mode: "VERTICAL", fillWidth: true, padding: 12, gap: 10, fill: t.bg, stroke: t.border, radius: 10 });
      text(card2, { value: label || "Brand color", size: 13, color: t.fg, weight: "Semi Bold", fillWidth: true });
      const swatches = box(card2, "Swatches", { mode: "HORIZONTAL", fillWidth: true, gap: 6, wrap: true });
      ["#09090b", "#0d99ff", "#9747ff", "#16a34a", "#ef4444", "#f59e0b", "#ec4899"].forEach((hex) => {
        const sw = figma.createRectangle();
        swatches.appendChild(sw);
        sw.name = hex;
        sw.resize(26, 26);
        sw.cornerRadius = 6;
        sw.fills = [paint(hex)];
      });
      fieldNode(card2, t, "Hex value", "#0D99FF");
      return true;
    }
    if (id === "poll-voting-card") {
      const card2 = box(root, "Poll card", { mode: "VERTICAL", fillWidth: true, padding: 16, gap: 10, fill: t.bg, stroke: t.border, radius: 10 });
      headingNode(card2, t, label || "Preferred Figma workflow?", "428 votes \xB7 Ends in 2 days", 16);
      [
        ["Auto Layout + Variables", 0.62, "62%"],
        ["Component Sets + Variants", 0.28, "28%"],
        ["Dev Mode Inspection", 0.1, "10%"]
      ].forEach(([opt, pct, pctTxt], i) => {
        const row = box(card2, String(opt), { mode: "VERTICAL", fillWidth: true, padding: 10, gap: 6, fill: i === 0 ? t.surface : t.bg, stroke: i === 0 ? t.fg : t.border, radius: 8 });
        const top2 = box(row, "Label", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN" });
        text(top2, { value: String(opt), size: 13, color: t.fg, weight: "Medium", fillWidth: true });
        text(top2, { value: String(pctTxt), size: 12, color: t.muted, weight: "Semi Bold" });
        const bar = figma.createRectangle();
        row.appendChild(bar);
        bar.name = "Vote bar";
        bar.resize(Math.max(20, Math.round((p.width - 70) * Number(pct))), 5);
        bar.cornerRadius = 99;
        bar.fills = [paint(i === 0 ? t.fg : t.muted)];
      });
      return true;
    }
    if (id === "feedback-nps-scale") {
      const card2 = box(root, "NPS scale", { mode: "VERTICAL", fillWidth: true, padding: 14, gap: 10, fill: t.bg, stroke: t.border, radius: 10 });
      text(card2, { value: label || "How likely are you to recommend Component shelf?", size: 14, color: t.fg, weight: "Semi Bold", fillWidth: true });
      const row = box(card2, "Scores", { mode: "HORIZONTAL", fillWidth: true, gap: 4 });
      for (let i = 0; i <= 10; i++) {
        const c = box(row, String(i), { mode: "HORIZONTAL", fillWidth: true, padding: [6, 0], fill: i === 9 ? t.fg : t.surface, radius: 5, align: "CENTER" });
        text(c, { value: String(i), size: 11, color: i === 9 ? t.inverse : t.fg, weight: "Medium", align: "CENTER", fillWidth: true });
      }
      return true;
    }
    if (id === "countdown-timer-card") {
      const card2 = box(root, "Countdown", { mode: "VERTICAL", fillWidth: true, padding: 16, gap: 12, fill: v === "Light" ? t.bg : "#09090b", stroke: t.border, radius: 12 });
      const fgCol = v === "Light" ? t.fg : "#fafafa";
      text(card2, { value: label || "Release v3.0 launches in", size: 13, color: t.muted, align: "CENTER", fillWidth: true });
      const row = box(card2, "Units", { mode: "HORIZONTAL", fillWidth: true, gap: 8 });
      [
        ["04", "Days"],
        ["12", "Hours"],
        ["38", "Mins"],
        ["52", "Secs"]
      ].forEach(([num, unit]) => {
        const tile = box(row, unit, { mode: "VERTICAL", fillWidth: true, padding: 10, gap: 2, fill: v === "Light" ? t.surface : "#18181b", radius: 8, counterAlign: "CENTER" });
        text(tile, { value: num, size: 20, color: fgCol, weight: "Semi Bold", align: "CENTER", fillWidth: true });
        text(tile, { value: unit, size: 10, color: t.muted, align: "CENTER", fillWidth: true });
      });
      return true;
    }
    if (id === "credit-card-input" || id === "address-form" || id === "form-section-card" || id === "modal-invite-team" || id === "modal-api-key" || id === "modal-confirm-delete" || id === "modal-upgrade-plan" || id === "newsletter-modal") {
      outline(root, t.border);
      headingNode(root, t, label || name, description.split(".")[0], 17);
      if (id === "credit-card-input") {
        fieldNode(root, t, "Card number", "4532 \u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022 4242");
        const pair = box(root, "Expiry & CVC", { mode: "HORIZONTAL", fillWidth: true, gap: 10 });
        fieldNode(pair, t, "Expiry", "12 / 29");
        fieldNode(pair, t, "CVC", "842");
        buttonNode(root, t, "Pay $29.00", { style: "primary", fillWidth: true });
      } else if (id === "address-form") {
        fieldNode(root, t, "Street address", "742 Evergreen Terrace");
        const pair = box(root, "City & Zip", { mode: "HORIZONTAL", fillWidth: true, gap: 10 });
        fieldNode(pair, t, "City", "San Francisco");
        fieldNode(pair, t, "Postal code", "94107");
        buttonNode(root, t, "Save address", { style: "primary", fillWidth: true });
      } else {
        fieldNode(root, t, id === "modal-confirm-delete" ? "Type DELETE to confirm" : "Email / Name", id === "modal-confirm-delete" ? "DELETE" : "alex@company.com");
        const acts = box(root, "Actions", { mode: "HORIZONTAL", fillWidth: true, gap: 8, align: "MAX" });
        buttonNode(acts, t, "Cancel", { style: "outline", hugWidth: true });
        buttonNode(acts, t, id === "modal-confirm-delete" ? "Delete" : "Confirm", { style: id === "modal-confirm-delete" ? "destructive" : "primary", hugWidth: true });
      }
      return true;
    }
    if (id === "schema-table" || id === "activity-audit-log" || id === "role-permissions-matrix" || id === "feature-comparison-table") {
      const tables = {
        "schema-table": [
          ["Prop", "Type", "Default"],
          ["variant", "string", "default"],
          ["size", "sm | md | lg", "md"],
          ["responsive", "boolean", "true"]
        ],
        "activity-audit-log": [
          ["Actor", "Action", "Time"],
          ["alex@acme.co", "Published v2.4", "2m ago"],
          ["samira@acme.co", "Updated tokens", "1h ago"]
        ],
        "role-permissions-matrix": [
          ["Capability", "Admin", "Viewer"],
          ["Insert components", "\u2713", "\u2713"],
          ["Edit tokens", "\u2713", "\u2014"]
        ],
        "feature-comparison-table": [
          ["Feature", "Free", "Pro"],
          ["300+ components", "\u2713", "\u2713"],
          ["Variant Sets", "\u2014", "\u2713"]
        ]
      };
      tableNode(root, t, tables[id]);
      return true;
    }
    if (id === "empty-search" || id === "empty-inbox" || id === "permission-denied-card" || id === "verification-pending-card") {
      const card2 = box(root, name, { mode: "VERTICAL", fillWidth: true, padding: 24, gap: 10, fill: t.bg, stroke: t.border, radius: 10, counterAlign: "CENTER" });
      badgeNode(card2, t, id === "permission-denied-card" ? "403 Restricted" : id === "verification-pending-card" ? "Verify Email" : "Empty", "Secondary");
      text(card2, { value: label || name, size: 16, color: t.fg, weight: "Semi Bold", align: "CENTER", fillWidth: true });
      text(card2, { value: description, size: 12, color: t.muted, align: "CENTER", fillWidth: true });
      buttonNode(card2, t, id === "empty-search" ? "Clear search" : id === "verification-pending-card" ? "Resend email" : "Continue", { style: "outline", hugWidth: true });
      return true;
    }
    if (id === "social-proof-bar") {
      const row = box(root, "Social proof", { mode: "HORIZONTAL", hugWidth: true, padding: [6, 10], gap: 10, fill: t.bg, stroke: t.border, radius: 99, counterAlign: "CENTER" });
      ["AM", "SL", "DK"].forEach((init) => {
        const av = box(row, init, { mode: "HORIZONTAL", w: 26, h: 26, fill: t.surface, stroke: t.bg, radius: 99, align: "CENTER", counterAlign: "CENTER" });
        text(av, { value: init, size: 10, color: t.fg, weight: "Semi Bold" });
      });
      text(row, { value: label || "\u2605\u2605\u2605\u2605\u2605  Loved by 4,000+ makers", size: 12, color: t.fg, weight: "Medium" });
      return true;
    }
    if (id === "area-chart-card" || id === "donut-chart-card") {
      return buildRichChartCard(root, p, t, name);
    }
    if (id === "sparkline-kpi-row" || id === "metric-comparison-card" || id === "summary-stat-banner" || id === "stats-banner-section") {
      const card2 = box(root, name, { mode: "VERTICAL", fillWidth: true, padding: 16, gap: 12, fill: t.bg, stroke: t.border, radius: 10 });
      const hdr = box(card2, "Header", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
      text(hdr, { value: label || name, size: 15, color: t.fg, weight: "Semi Bold", fillWidth: true });
      badgeNode(hdr, t, "+18.4%", "Secondary");
      const cols = box(card2, "Metrics", { mode: "HORIZONTAL", fillWidth: true, gap: 10 });
      [
        ["$48.2K", "Revenue"],
        ["2,840", "Active users"],
        ["99.9%", "Uptime"]
      ].forEach(([val, sub]) => {
        const c = box(cols, sub, { mode: "VERTICAL", fillWidth: true, padding: 10, gap: 2, fill: t.surface, radius: 8 });
        text(c, { value: val, size: 16, color: t.fg, weight: "Semi Bold", fillWidth: true });
        text(c, { value: sub, size: 11, color: t.muted, fillWidth: true });
      });
      return true;
    }
    const card = box(root, name, { mode: "VERTICAL", fillWidth: true, padding: 16, gap: 10, fill: t.bg, stroke: t.border, radius: 10 });
    const top = box(card, "Header", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
    text(top, { value: label || name, size: 15, color: t.fg, weight: "Semi Bold", fillWidth: true });
    badgeNode(top, t, v || entryBadgeLabel(id), "Secondary");
    text(card, { value: description, size: 12, color: t.muted, fillWidth: true });
    if (id.includes("switch") || id === "integration-tile" || id === "toggle-card" || id === "schedule-availability") {
      line(card, t.border);
      toggleRow(card, t, id === "integration-tile" ? "GitHub Sync" : "Enabled", v !== "Disconnected" && v !== "Unavailable");
    } else if (id.includes("input") || id.includes("search") || id.includes("select") || id.includes("picker") || id.includes("markdown")) {
      fieldNode(card, t, "Value", id === "api-key-generator" ? "sk_live_\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u20224242" : "Enter value\u2026");
    } else if (id.includes("checkbox") || id.includes("radio") || id.includes("checklist")) {
      checkRow(card, t, "Responsive Auto Layout enabled", { checked: true });
      checkRow(card, t, "Light & Dark design tokens", { checked: true });
    } else {
      const foot = box(card, "Footer", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
      text(foot, { value: "Editable Figma component", size: 11, color: t.muted, fillWidth: true });
      buttonNode(foot, t, "Action", { style: "outline", hugWidth: true, size: "sm" });
    }
    return true;
  }
  function entryBadgeLabel(id) {
    if (id.startsWith("ai-")) return "AI";
    if (id.includes("footer")) return "Footer";
    if (id.includes("modal")) return "Modal";
    return "Component";
  }
  var init_pack_builder = __esm({
    "src/plugin/builders/pack-builder.ts"() {
      "use strict";
      init_catalog();
      init_figma_helpers();
      init_families();
    }
  });

  // src/plugin/builders/shadcn.ts
  function buildShadcn(root, p, t) {
    const label = p.label;
    const v = p.variant;
    switch (p.item) {
      case "alert-dialog-button": {
        const trigRow = box(root, "Trigger row", { mode: "HORIZONTAL", fillWidth: true });
        buttonNode(trigRow, t, label || "Delete account", { style: "destructive", hugWidth: true });
        if (v !== "Trigger Only") {
          const dlg = box(root, "Alert dialog surface", {
            mode: "VERTICAL",
            fillWidth: true,
            padding: 18,
            gap: 12,
            fill: t.bg,
            stroke: t.border,
            radius: 10
          });
          headingNode(
            dlg,
            t,
            "Are you absolutely sure?",
            "This action cannot be undone. This will permanently delete your account.",
            16
          );
          const acts = box(dlg, "Actions", { mode: "HORIZONTAL", fillWidth: true, gap: 8, align: "MAX" });
          buttonNode(acts, t, "Cancel", { style: "outline", hugWidth: true });
          buttonNode(acts, t, "Confirm delete", { style: "destructive", hugWidth: true });
        }
        return true;
      }
      case "attachment": {
        if (v !== "File Chips Only") {
          const drop = box(root, "Attachment dropzone", {
            mode: "VERTICAL",
            fillWidth: true,
            padding: 18,
            gap: 6,
            fill: t.surfaceHover,
            stroke: t.border,
            radius: 8,
            align: "CENTER",
            counterAlign: "CENTER"
          });
          text(drop, { value: "\u{1F4CE}  Drop files here or click to attach", size: 13, color: t.fg, weight: "Medium", align: "CENTER", fillWidth: true });
          if (v !== "Compact Upload") {
            text(drop, { value: "PNG, PDF, FIG up to 10 MB", size: 11, color: t.muted, align: "CENTER", fillWidth: true });
          }
        }
        if (v !== "Compact Upload") {
          const files = ["design-tokens.json \xB7 24 KB", "component-spec.pdf \xB7 1.4 MB"];
          files.forEach((fName, idx) => {
            const chip = box(root, `Attachment ${idx + 1}`, {
              mode: "HORIZONTAL",
              fillWidth: true,
              padding: [8, 12],
              gap: 8,
              fill: t.bg,
              stroke: t.border,
              radius: 8,
              align: "SPACE_BETWEEN",
              counterAlign: "CENTER"
            });
            text(chip, { value: `\u{1F4C4}  ${idx === 0 && label ? label : fName}`, size: 12, color: t.fg, weight: "Medium", fillWidth: true });
            text(chip, { value: "\u2715", size: 12, color: t.muted });
          });
        }
        return true;
      }
      case "bubble": {
        const assistant = box(root, "Assistant bubble", {
          mode: "HORIZONTAL",
          fillWidth: true,
          gap: 10,
          counterAlign: "MIN"
        });
        const av = box(assistant, "AI Avatar", { mode: "HORIZONTAL", w: 30, h: 30, fill: t.fg, radius: 99, align: "CENTER", counterAlign: "CENTER" });
        text(av, { value: "\u2726", size: 12, color: t.inverse });
        const msg = box(assistant, "Message card", {
          mode: "VERTICAL",
          fillWidth: true,
          padding: 12,
          gap: 6,
          fill: t.surface,
          radius: 10
        });
        text(msg, {
          value: label || "Here is your responsive Auto Layout component ready to insert into Figma.",
          size: 13,
          color: t.fg,
          fillWidth: true
        });
        text(msg, { value: "\u29C9 Copy   \u{1F44D}   \u{1F44E}", size: 11, color: t.muted, fillWidth: true });
        if (v !== "Assistant Only") {
          const userRow = box(root, "User bubble row", { mode: "HORIZONTAL", fillWidth: true, align: "MAX" });
          const userMsg = box(userRow, "User bubble", {
            mode: "VERTICAL",
            hugWidth: true,
            padding: [10, 14],
            fill: t.fg,
            radius: 10
          });
          text(userMsg, { value: "Can I switch this to Dark theme?", size: 13, color: t.inverse });
        }
        return true;
      }
      case "marker": {
        const statuses = [
          { name: label || "Systems operational", color: t.success },
          { name: "Syncing library tokens", color: t.blue },
          { name: "Disconnected", color: t.destructive }
        ];
        const list = v === "Inline Dot" ? statuses.slice(0, 1) : statuses;
        list.forEach((st) => {
          const row = box(root, st.name, { mode: "HORIZONTAL", fillWidth: true, gap: 8, counterAlign: "CENTER" });
          const dot = figma.createEllipse();
          row.appendChild(dot);
          dot.name = "Marker dot";
          dot.resize(9, 9);
          dot.fills = [paint(st.color)];
          text(row, { value: st.name, size: 13, color: t.fg, weight: "Medium", fillWidth: true });
        });
        return true;
      }
      case "message": {
        const boxComp = box(root, "Message composer", {
          mode: "VERTICAL",
          fillWidth: true,
          padding: 12,
          gap: 10,
          fill: t.bg,
          stroke: t.border,
          radius: 10
        });
        text(boxComp, {
          value: label || "Ask anything or describe a component to generate\u2026",
          size: 13,
          color: t.muted,
          fillWidth: true
        });
        const bar = box(boxComp, "Toolbar", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
        const left = box(bar, "Tools", { mode: "HORIZONTAL", hugWidth: true, gap: 6 });
        badgeNode(left, t, "\u{1F4CE} Attach", "Outline");
        if (v !== "Compact") badgeNode(left, t, "Model: Pro", "Secondary");
        buttonNode(bar, t, "Send \u2191", { style: "primary", hugWidth: true, size: "sm" });
        return true;
      }
      case "native-select": {
        fieldNode(root, t, label || "Country", "United States  \u25BE", {
          helper: v === "With Helper" ? "Uses native OS picker behavior on mobile & desktop." : void 0
        });
        return true;
      }
      case "questionnaire": {
        outline(root, t.border);
        const top = box(root, "Progress", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
        text(top, { value: v === "Multi Step" ? "Question 1 of 3" : "Quick survey", size: 12, color: t.muted, weight: "Medium", fillWidth: true });
        badgeNode(top, t, "Required", "Secondary");
        headingNode(root, t, label || "How do you organize your Figma components?", "Choose the workflow that best fits your team.", 17);
        ["Design tokens + Auto Layout", "Shared team library file", "Local component shelf"].forEach((opt, i) => {
          const card = box(root, opt, {
            mode: "VERTICAL",
            fillWidth: true,
            padding: 10,
            fill: i === 0 ? t.surface : t.bg,
            stroke: i === 0 ? t.fg : t.border,
            radius: 8
          });
          checkRow(card, t, opt, { checked: i === 0, radio: true });
        });
        const foot = box(root, "Footer", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN" });
        buttonNode(foot, t, "Back", { style: "outline", hugWidth: true });
        buttonNode(foot, t, v === "Multi Step" ? "Next \u2192" : "Submit", { style: "primary", hugWidth: true });
        return true;
      }
      case "trace": {
        outline(root, t.border);
        text(root, { value: label || "Execution trace", size: 15, color: t.fg, weight: "Semi Bold", fillWidth: true });
        const steps = [
          { title: "Parse component schema", time: "12ms", color: t.success },
          { title: "Resolve light & dark tokens", time: "18ms", color: t.success },
          {
            title: v === "With Error Step" ? "Missing font fallback" : "Build Auto Layout frames",
            time: v === "With Error Step" ? "Failed" : "34ms",
            color: v === "With Error Step" ? t.destructive : t.blue
          }
        ];
        steps.forEach((st) => {
          const row = box(root, st.title, { mode: "HORIZONTAL", fillWidth: true, gap: 10, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
          const dot = figma.createEllipse();
          row.appendChild(dot);
          dot.name = "Step dot";
          dot.resize(10, 10);
          dot.fills = [paint(st.color)];
          text(row, { value: st.title, size: 13, color: t.fg, weight: "Medium", fillWidth: true });
          text(row, { value: st.time, size: 11, color: t.muted });
        });
        return true;
      }
      case "alert-dialog": {
        outline(root, t.border);
        headingNode(
          root,
          t,
          label || "Are you absolutely sure?",
          "This action cannot be undone. This will permanently delete your account and remove your data.",
          18
        );
        const row = box(root, "Actions", { mode: "HORIZONTAL", fillWidth: true, gap: 8, align: "MAX" });
        buttonNode(row, t, "Cancel", { style: "outline", hugWidth: true });
        buttonNode(row, t, v === "Default" ? "Continue" : "Delete account", {
          style: v === "Default" ? "primary" : "destructive",
          hugWidth: true
        });
        return true;
      }
      case "aspect-ratio": {
        const ratioMap = { "16:9": 0.5625, "4:3": 0.75, "1:1": 1 };
        const ratio = ratioMap[v] || 0.5625;
        const w = Math.max(200, p.width - 48);
        const frame = box(root, `Ratio / ${v || "16:9"}`, {
          mode: "VERTICAL",
          w,
          h: Math.round(w * ratio),
          fillWidth: true,
          padding: 16,
          fill: t.surface,
          stroke: t.border,
          radius: 10,
          align: "CENTER",
          counterAlign: "CENTER"
        });
        text(frame, { value: label || `${v || "16:9"} Media Frame`, size: 14, color: t.muted, weight: "Medium" });
        return true;
      }
      case "breadcrumb": {
        const row = box(root, "Breadcrumb", { mode: "HORIZONTAL", fillWidth: true, gap: 6, wrap: true, counterAlign: "CENTER" });
        const parts = v === "With Ellipsis" ? ["Home", "\u2026", "Components", label || "Breadcrumb"] : ["Home", "Components", label || "Breadcrumb"];
        parts.forEach((seg, idx) => {
          const last = idx === parts.length - 1;
          text(row, { value: seg, size: 13, color: last ? t.fg : t.muted, weight: last ? "Medium" : "Regular" });
          if (!last) text(row, { value: "\u203A", size: 13, color: t.muted });
        });
        return true;
      }
      case "button-group": {
        const grp = box(root, "Button group", {
          mode: "HORIZONTAL",
          hugWidth: true,
          gap: 0,
          stroke: t.border,
          radius: 6,
          clips: true
        });
        const items = v === "Split Action" ? [label || "Deploy", "\u2304"] : ["Archive", "Report", "Delete"];
        items.forEach((item, idx) => {
          const seg = box(grp, item, {
            mode: "HORIZONTAL",
            hugWidth: true,
            padding: [8, 12],
            fill: idx === 0 && v === "Split Action" ? t.fg : t.bg,
            align: "CENTER",
            counterAlign: "CENTER"
          });
          text(seg, {
            value: item,
            size: 13,
            color: idx === 0 && v === "Split Action" ? t.inverse : t.fg,
            weight: "Medium"
          });
          if (idx < items.length - 1) line(grp, t.border, 32, true);
        });
        return true;
      }
      case "calendar": {
        outline(root, t.border);
        const head = box(root, "Month header", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
        buttonNode(head, t, "\u2039", { style: "outline", hugWidth: true, size: "sm" });
        text(head, { value: label || "December 2026", size: 14, color: t.fg, weight: "Semi Bold" });
        buttonNode(head, t, "\u203A", { style: "outline", hugWidth: true, size: "sm" });
        const week = box(root, "Weekdays", { mode: "HORIZONTAL", fillWidth: true, gap: 4 });
        ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].forEach(
          (d) => text(week, { value: d, size: 11, color: t.muted, weight: "Medium", align: "CENTER", fillWidth: true })
        );
        const rows = [
          ["29", "30", "1", "2", "3", "4", "5"],
          ["6", "7", "8", "9", "10", "11", "12"],
          ["13", "14", "15", "16", "17", "18", "19"],
          ["20", "21", "22", "23", "24", "25", "26"]
        ];
        rows.forEach((r, rIdx) => {
          const row = box(root, `Week ${rIdx + 1}`, { mode: "HORIZONTAL", fillWidth: true, gap: 4 });
          r.forEach((day, cIdx) => {
            const active = rIdx === 1 && cIdx === 0;
            const inRange = v === "Range Selection" && rIdx === 1 && cIdx <= 3;
            const cell = box(row, `Day ${day}`, {
              mode: "HORIZONTAL",
              fillWidth: true,
              padding: [6, 0],
              fill: active ? t.fg : inRange ? t.surface : void 0,
              radius: 6,
              align: "CENTER",
              counterAlign: "CENTER"
            });
            text(cell, {
              value: day,
              size: 12,
              color: active ? t.inverse : rIdx === 0 && cIdx < 2 ? t.muted : t.fg,
              weight: active ? "Semi Bold" : "Regular",
              align: "CENTER",
              fillWidth: true
            });
          });
        });
        return true;
      }
      case "carousel": {
        const row = box(root, "Carousel stage", { mode: "HORIZONTAL", fillWidth: true, gap: 10, counterAlign: "CENTER" });
        buttonNode(row, t, "\u2039", { style: "outline", hugWidth: true, size: "sm" });
        const slide = box(row, "Slide 1", {
          mode: "VERTICAL",
          fillWidth: true,
          padding: 28,
          gap: 6,
          fill: t.surface,
          stroke: t.border,
          radius: 10,
          align: "CENTER",
          counterAlign: "CENTER"
        });
        text(slide, { value: label || "Slide 01", size: 22, color: t.fg, weight: "Semi Bold", align: "CENTER", fillWidth: true });
        text(slide, { value: v === "Multi Slide" ? "1 of 5 featured items" : "Swipe or click arrows to browse", size: 12, color: t.muted, align: "CENTER", fillWidth: true });
        buttonNode(row, t, "\u203A", { style: "outline", hugWidth: true, size: "sm" });
        return true;
      }
      case "chart": {
        return buildRichChartCard(root, p, t, "Visitors overview");
      }
      case "code-block": {
        const card = box(root, "Code block", {
          mode: "VERTICAL",
          fillWidth: true,
          gap: 0,
          fill: t.surface,
          stroke: t.border,
          radius: 8,
          clips: true
        });
        if (v !== "Minimal") {
          const hdr = box(card, "Header", {
            mode: "HORIZONTAL",
            fillWidth: true,
            padding: [8, 12],
            fill: t.bg,
            align: "SPACE_BETWEEN",
            counterAlign: "CENTER"
          });
          text(hdr, { value: label || "components/button.tsx", size: 12, color: t.muted, weight: "Medium", fillWidth: true });
          badgeNode(hdr, t, "Copy", "Outline");
          line(card, t.border);
        }
        const code = box(card, "Code", { mode: "VERTICAL", fillWidth: true, padding: 12, gap: 4 });
        text(code, {
          value: 'export function Button({ children }) {\n  return <button className="btn">{children}</button>\n}',
          size: 12,
          color: t.fg,
          fillWidth: true
        });
        return true;
      }
      case "collapsible": {
        const open = v !== "Collapsed" && p.state === "Expanded";
        const hdr = box(root, "Trigger row", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
        text(hdr, { value: label || "@radix-ui/primitives starred 3 repositories", size: 13, color: t.fg, weight: "Medium", fillWidth: true });
        badgeNode(hdr, t, open ? "\u25B2 Hide" : "\u25BC Show", "Outline");
        const first = box(root, "Pinned item", { mode: "VERTICAL", fillWidth: true, padding: [10, 12], fill: t.bg, stroke: t.border, radius: 6 });
        text(first, { value: "@radix-ui/primitives", size: 13, color: t.fg, weight: "Medium", fillWidth: true });
        if (open) {
          ;
          ["@radix-ui/colors", "@stitches/react"].forEach((repo) => {
            const item = box(root, repo, { mode: "VERTICAL", fillWidth: true, padding: [10, 12], fill: t.bg, stroke: t.border, radius: 6 });
            text(item, { value: repo, size: 13, color: t.fg, fillWidth: true });
          });
        }
        return true;
      }
      case "combobox": {
        const trigger = box(root, "Combobox trigger", {
          mode: "HORIZONTAL",
          fillWidth: true,
          padding: [10, 12],
          fill: t.bg,
          stroke: t.border,
          radius: 6,
          align: "SPACE_BETWEEN",
          counterAlign: "CENTER"
        });
        text(trigger, { value: label || "Next.js", size: 14, color: t.fg, fillWidth: true });
        text(trigger, { value: "\u21C5", size: 13, color: t.muted });
        if (v !== "Closed") {
          const pop = box(root, "Combobox popover", { mode: "VERTICAL", fillWidth: true, padding: 6, gap: 4, fill: t.bg, stroke: t.border, radius: 8 });
          const search = box(pop, "Search input", { mode: "HORIZONTAL", fillWidth: true, padding: [6, 8], fill: t.surface, radius: 5 });
          text(search, { value: "Search framework\u2026", size: 12, color: t.muted, fillWidth: true });
          line(pop, t.border);
          ["Next.js", "SvelteKit", "Nuxt.js", "Remix"].forEach((fw, i) => {
            const row = box(pop, fw, { mode: "HORIZONTAL", fillWidth: true, padding: [7, 8], fill: i === 0 ? t.surface : void 0, radius: 5, align: "SPACE_BETWEEN" });
            text(row, { value: fw, size: 13, color: t.fg, weight: i === 0 ? "Medium" : "Regular", fillWidth: true });
            if (i === 0) text(row, { value: "\u2713", size: 12, color: t.fg });
          });
        }
        return true;
      }
      case "command": {
        outline(root, t.border);
        const search = box(root, "Search row", { mode: "HORIZONTAL", fillWidth: true, padding: [8, 10], gap: 8, fill: t.surface, radius: 6, counterAlign: "CENTER" });
        text(search, { value: "\u2315", size: 14, color: t.muted });
        text(search, { value: label || "Type a command or search\u2026", size: 13, color: t.muted, fillWidth: true });
        text(search, { value: "\u2318K", size: 11, color: t.muted, weight: "Medium" });
        text(root, { value: "Suggestions", size: 11, color: t.muted, weight: "Medium", fillWidth: true });
        const cmds = [
          { name: "Calendar", kbd: "\u2318C" },
          { name: "Search Emoji", kbd: "\u2318E" },
          { name: "Settings", kbd: "\u2318S" }
        ];
        cmds.forEach((c, idx) => {
          const row = box(root, c.name, {
            mode: "HORIZONTAL",
            fillWidth: true,
            padding: [8, 10],
            fill: idx === 0 ? t.surface : void 0,
            radius: 6,
            align: "SPACE_BETWEEN",
            counterAlign: "CENTER"
          });
          text(row, { value: c.name, size: 13, color: t.fg, weight: idx === 0 ? "Medium" : "Regular", fillWidth: true });
          text(row, { value: c.kbd, size: 11, color: t.muted });
        });
        return true;
      }
      case "context-menu": {
        const target = box(root, "Right-click target", {
          mode: "VERTICAL",
          fillWidth: true,
          padding: 24,
          fill: t.surfaceHover,
          stroke: t.border,
          radius: 8,
          align: "CENTER",
          counterAlign: "CENTER"
        });
        text(target, { value: label || "Right click here", size: 13, color: t.muted, align: "CENTER", fillWidth: true });
        if (v !== "Target Only") {
          const menu = box(root, "Context menu", { mode: "VERTICAL", fillWidth: true, padding: 6, gap: 2, fill: t.bg, stroke: t.border, radius: 8 });
          [
            ["Back", "\u2318["],
            ["Forward", "\u2318]"],
            ["Reload", "\u2318R"],
            ["Save Page As\u2026", "\u21E7\u2318S"]
          ].forEach(([act, sc]) => {
            const row = box(menu, act, { mode: "HORIZONTAL", fillWidth: true, padding: [7, 10], align: "SPACE_BETWEEN" });
            text(row, { value: act, size: 13, color: t.fg, fillWidth: true });
            text(row, { value: sc, size: 11, color: t.muted });
          });
        }
        return true;
      }
      case "data-table": {
        const bar = box(root, "Table toolbar", { mode: "HORIZONTAL", fillWidth: true, gap: 8, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
        const filter = box(bar, "Filter input", { mode: "HORIZONTAL", fillWidth: true, padding: [8, 10], fill: t.bg, stroke: t.border, radius: 6 });
        text(filter, { value: label || "Filter emails\u2026", size: 13, color: t.muted, fillWidth: true });
        buttonNode(bar, t, "Columns \u2304", { style: "outline", hugWidth: true, size: "sm" });
        tableNode(root, t, [
          ["Status", "Email", "Amount"],
          ["Success", "ken99@example.com", "$316.00"],
          ["Processing", "abe45@example.com", "$242.00"],
          ["Failed", "carmella@example.com", "$837.00"]
        ]);
        const foot = box(root, "Table footer", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
        text(foot, { value: "0 of 3 row(s) selected", size: 12, color: t.muted, fillWidth: true });
        const pager = box(foot, "Pager", { mode: "HORIZONTAL", hugWidth: true, gap: 6 });
        buttonNode(pager, t, "Previous", { style: "outline", hugWidth: true, size: "sm" });
        buttonNode(pager, t, "Next", { style: "outline", hugWidth: true, size: "sm" });
        return true;
      }
      case "date-picker": {
        const trig = box(root, "Date trigger", {
          mode: "HORIZONTAL",
          fillWidth: true,
          padding: [10, 12],
          gap: 8,
          fill: t.bg,
          stroke: t.border,
          radius: 6,
          counterAlign: "CENTER"
        });
        text(trig, { value: "\u{1F4C5}", size: 13, color: t.muted });
        text(trig, { value: label || "Dec 6, 2026", size: 14, color: t.fg, fillWidth: true });
        if (v !== "Trigger Only") {
          const pop = box(root, "Calendar popover", { mode: "VERTICAL", fillWidth: true, padding: 12, gap: 8, fill: t.bg, stroke: t.border, radius: 8 });
          text(pop, { value: "December 2026", size: 13, color: t.fg, weight: "Semi Bold", align: "CENTER", fillWidth: true });
          const wk = box(pop, "Week", { mode: "HORIZONTAL", fillWidth: true, gap: 4 });
          ["1", "2", "3", "4", "5", "6", "7"].forEach((d, idx) => {
            const cell = box(wk, d, { mode: "HORIZONTAL", fillWidth: true, padding: [5, 0], fill: idx === 5 ? t.fg : void 0, radius: 5, align: "CENTER" });
            text(cell, { value: d, size: 12, color: idx === 5 ? t.inverse : t.fg, align: "CENTER", fillWidth: true });
          });
        }
        return true;
      }
      case "drawer": {
        outline(root, t.border);
        const handleWrap = box(root, "Handle", { mode: "HORIZONTAL", fillWidth: true, align: "CENTER" });
        const handle = figma.createRectangle();
        handleWrap.appendChild(handle);
        handle.name = "Drag handle";
        handle.resize(64, 5);
        handle.cornerRadius = 99;
        handle.fills = [paint(t.border)];
        headingNode(root, t, label || "Move goal", "Set your daily activity target.", 18);
        if (v !== "Simple") {
          const meter = box(root, "Goal stepper", { mode: "HORIZONTAL", fillWidth: true, gap: 12, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
          buttonNode(meter, t, "\u2212", { style: "outline", hugWidth: true });
          text(meter, { value: "350 CAL/DAY", size: 22, color: t.fg, weight: "Semi Bold", align: "CENTER", fillWidth: true });
          buttonNode(meter, t, "+", { style: "outline", hugWidth: true });
        }
        buttonNode(root, t, "Submit", { style: "primary", fillWidth: true });
        buttonNode(root, t, "Cancel", { style: "outline", fillWidth: true });
        return true;
      }
      case "empty": {
        const card = box(root, "Empty state", {
          mode: "VERTICAL",
          fillWidth: true,
          padding: 28,
          gap: 12,
          fill: v === "Card" ? t.surface : t.bg,
          stroke: t.border,
          radius: 10,
          align: "CENTER",
          counterAlign: "CENTER"
        });
        const iconBox = box(card, "Icon", { mode: "HORIZONTAL", w: 44, h: 44, fill: t.surface, stroke: t.border, radius: 10, align: "CENTER", counterAlign: "CENTER" });
        text(iconBox, { value: "\u25EB", size: 18, color: t.muted });
        text(card, { value: label || "No projects yet", size: 16, color: t.fg, weight: "Semi Bold", align: "CENTER", fillWidth: true });
        text(card, { value: "Get started by creating your first component library project.", size: 13, color: t.muted, align: "CENTER", fillWidth: true });
        buttonNode(card, t, "Create project", { style: "primary", hugWidth: true });
        return true;
      }
      case "field": {
        fieldNode(root, t, label || "Username", "aaryan", {
          helper: v === "Error" ? void 0 : "This is your public display name.",
          error: v === "Error" ? "Username must be at least 3 characters." : void 0
        });
        return true;
      }
      case "hover-card": {
        text(root, { value: label || "@shadcn", size: 14, color: t.fg, weight: "Medium", fillWidth: true });
        if (v !== "Trigger Only") {
          const pop = box(root, "Hover card", { mode: "HORIZONTAL", fillWidth: true, padding: 14, gap: 12, fill: t.bg, stroke: t.border, radius: 8, counterAlign: "MIN" });
          const av = box(pop, "Avatar", { mode: "HORIZONTAL", w: 40, h: 40, fill: t.surface, radius: 99, align: "CENTER", counterAlign: "CENTER" });
          text(av, { value: "SC", size: 13, color: t.fg, weight: "Semi Bold" });
          const info = box(pop, "Bio", { mode: "VERTICAL", fillWidth: true, gap: 4 });
          text(info, { value: "@shadcn", size: 14, color: t.fg, weight: "Semi Bold", fillWidth: true });
          text(info, { value: "The React component library \u2013 designed for copy & paste.", size: 12, color: t.muted, fillWidth: true });
          text(info, { value: "Joined December 2021", size: 11, color: t.muted, fillWidth: true });
        }
        return true;
      }
      case "input-group": {
        const grp = box(root, "Input group", {
          mode: "HORIZONTAL",
          fillWidth: true,
          gap: 0,
          fill: t.bg,
          stroke: t.border,
          radius: 6,
          counterAlign: "CENTER",
          clips: true
        });
        const prefix = box(grp, "Prefix", { mode: "HORIZONTAL", hugWidth: true, padding: [9, 10], fill: t.surface });
        text(prefix, { value: v === "Search + Kbd" ? "\u2315" : "https://", size: 13, color: t.muted });
        line(grp, t.border, 36, true);
        const mid = box(grp, "Input value", { mode: "HORIZONTAL", fillWidth: true, padding: [9, 10] });
        text(mid, { value: label || (v === "Search + Kbd" ? "Search docs\u2026" : "example.com"), size: 13, color: t.fg, fillWidth: true });
        const end = box(grp, "Trailing action", { mode: "HORIZONTAL", hugWidth: true, padding: [9, 12], fill: v === "Search + Kbd" ? t.surface : t.fg });
        text(end, { value: v === "Search + Kbd" ? "\u2318K" : "Check", size: 12, color: v === "Search + Kbd" ? t.muted : t.inverse, weight: "Medium" });
        return true;
      }
      case "input-otp": {
        text(root, { value: label || "One-time password", size: 13, color: t.fg, weight: "Medium", fillWidth: true });
        const row = box(root, "OTP slots", { mode: "HORIZONTAL", fillWidth: true, gap: 10, align: "CENTER", counterAlign: "CENTER" });
        const digits = v === "Empty" ? ["", "", "", "", "", ""] : ["4", "8", "2", "9", "1", "0"];
        const makeGroup = (slice) => {
          const g = box(row, "Group", { mode: "HORIZONTAL", hugWidth: true, gap: 0, stroke: t.border, radius: 6, clips: true });
          slice.forEach((d, idx) => {
            const cell = box(g, `Slot ${idx + 1}`, { mode: "HORIZONTAL", w: 38, h: 42, fill: t.bg, align: "CENTER", counterAlign: "CENTER" });
            text(cell, { value: d || "\u2022", size: 16, color: d ? t.fg : t.muted, weight: "Semi Bold" });
            if (idx < slice.length - 1) line(g, t.border, 42, true);
          });
        };
        makeGroup(digits.slice(0, 3));
        text(row, { value: "\u2013", size: 16, color: t.muted });
        makeGroup(digits.slice(3, 6));
        return true;
      }
      case "item": {
        const row = box(root, "List item", {
          mode: "HORIZONTAL",
          fillWidth: true,
          padding: 12,
          gap: 12,
          fill: v === "Muted" ? t.surface : t.bg,
          stroke: t.border,
          radius: 8,
          counterAlign: "CENTER"
        });
        const av = box(row, "Icon", { mode: "HORIZONTAL", w: 36, h: 36, fill: t.surface, stroke: t.border, radius: 8, align: "CENTER", counterAlign: "CENTER" });
        text(av, { value: "\u2726", size: 14, color: t.fg });
        const body = box(row, "Content", { mode: "VERTICAL", fillWidth: true, gap: 2 });
        text(body, { value: label || "Design system tokens", size: 14, color: t.fg, weight: "Medium", fillWidth: true });
        text(body, { value: "Updated 2 minutes ago \xB7 Editable Figma node", size: 12, color: t.muted, fillWidth: true });
        buttonNode(row, t, "Open", { style: "outline", hugWidth: true, size: "sm" });
        return true;
      }
      case "kbd": {
        const row = box(root, "Kbd row", { mode: "HORIZONTAL", fillWidth: true, gap: 6, wrap: true, counterAlign: "CENTER" });
        const keys = v === "Keycaps" ? ["\u2318", "\u21E7", "K"] : ["Press", "\u2318", "+", "K", "to open palette"];
        keys.forEach((k) => {
          if (k.length > 3 && v !== "Keycaps") {
            text(row, { value: label && k === "to open palette" ? label : k, size: 13, color: t.muted });
          } else if (k === "+") {
            text(row, { value: "+", size: 12, color: t.muted });
          } else {
            const cap = box(row, `Key / ${k}`, { mode: "HORIZONTAL", hugWidth: true, padding: [4, 8], fill: t.surface, stroke: t.border, radius: 5 });
            text(cap, { value: k, size: 12, color: t.fg, weight: "Medium" });
          }
        });
        return true;
      }
      case "label": {
        if (v === "Inline Checkbox") {
          checkRow(root, t, label || "Accept terms and conditions", { checked: true });
        } else {
          const row = box(root, "Label row", { mode: "HORIZONTAL", fillWidth: true, gap: 4 });
          text(row, { value: label || "Email address", size: 13, color: t.fg, weight: "Medium" });
          text(row, { value: "*", size: 13, color: t.destructive, weight: "Medium" });
        }
        return true;
      }
      case "menubar": {
        const bar = box(root, "Menubar", { mode: "HORIZONTAL", fillWidth: true, padding: 4, gap: 4, fill: t.bg, stroke: t.border, radius: 6 });
        ["File", "Edit", "View", "Profiles"].forEach((m, i) => {
          const item = box(bar, m, { mode: "HORIZONTAL", hugWidth: true, padding: [5, 10], fill: i === 0 && v !== "Bar Only" ? t.surface : void 0, radius: 4 });
          text(item, { value: m, size: 13, color: t.fg, weight: "Medium" });
        });
        if (v !== "Bar Only") {
          const menu = box(root, "File menu", { mode: "VERTICAL", fillWidth: true, padding: 6, gap: 2, fill: t.bg, stroke: t.border, radius: 8 });
          [
            ["New Tab", "\u2318T"],
            ["New Window", "\u2318N"],
            ["Share", ""],
            ["Print\u2026", "\u2318P"]
          ].forEach(([act, sc]) => {
            const r = box(menu, act, { mode: "HORIZONTAL", fillWidth: true, padding: [6, 8], align: "SPACE_BETWEEN" });
            text(r, { value: act, size: 13, color: t.fg, fillWidth: true });
            if (sc) text(r, { value: sc, size: 11, color: t.muted });
          });
        }
        return true;
      }
      case "navigation-menu": {
        const nav = box(root, "Navbar", { mode: "HORIZONTAL", fillWidth: true, gap: 14, wrap: true, counterAlign: "CENTER" });
        ["Getting started \u2304", "Components \u2304", "Documentation"].forEach((item, i) => {
          const pill = box(nav, item, { mode: "HORIZONTAL", hugWidth: true, padding: [6, 10], fill: i === 0 && v !== "Links Bar" ? t.surface : void 0, radius: 6 });
          text(pill, { value: item, size: 13, color: t.fg, weight: "Medium" });
        });
        if (v !== "Links Bar") {
          const mega = box(root, "Mega menu panel", { mode: "VERTICAL", fillWidth: true, padding: 14, gap: 10, fill: t.bg, stroke: t.border, radius: 8 });
          text(mega, { value: label || "shadcn/ui", size: 15, color: t.fg, weight: "Semi Bold", fillWidth: true });
          text(mega, { value: "Beautifully designed components built for modern design systems.", size: 12, color: t.muted, fillWidth: true });
        }
        return true;
      }
      case "popover": {
        buttonNode(root, t, label || "Open popover", { style: "outline", hugWidth: true });
        if (v !== "Closed") {
          const pop = box(root, "Popover surface", { mode: "VERTICAL", fillWidth: true, padding: 14, gap: 10, fill: t.bg, stroke: t.border, radius: 8 });
          headingNode(pop, t, "Dimensions", "Set the dimensions for the layer.", 15);
          [
            ["Width", "100%"],
            ["Max. width", "300px"],
            ["Height", "25px"]
          ].forEach(([k, val]) => {
            const r = box(pop, k, { mode: "HORIZONTAL", fillWidth: true, gap: 12, align: "SPACE_BETWEEN", counterAlign: "CENTER" });
            text(r, { value: k, size: 12, color: t.fg, weight: "Medium", fillWidth: true });
            const boxVal = box(r, "Value", { mode: "HORIZONTAL", w: 110, padding: [5, 8], fill: t.bg, stroke: t.border, radius: 5 });
            text(boxVal, { value: val, size: 12, color: t.fg, fillWidth: true });
          });
        }
        return true;
      }
      case "resizable": {
        const outer = box(root, "Resizable container", {
          mode: v === "Vertical Split" ? "VERTICAL" : "HORIZONTAL",
          fillWidth: true,
          h: 160,
          gap: 0,
          stroke: t.border,
          radius: 8,
          clips: true
        });
        const paneA = box(outer, "Pane A", {
          mode: "VERTICAL",
          fillWidth: true,
          padding: 16,
          fill: t.bg,
          align: "CENTER",
          counterAlign: "CENTER"
        });
        text(paneA, { value: label || "One", size: 14, color: t.fg, weight: "Semi Bold" });
        line(outer, t.border, v === "Vertical Split" ? 200 : 160, v !== "Vertical Split");
        const paneB = box(outer, "Pane B", {
          mode: "VERTICAL",
          fillWidth: true,
          padding: 16,
          fill: t.surfaceHover,
          align: "CENTER",
          counterAlign: "CENTER"
        });
        text(paneB, { value: "Two", size: 14, color: t.fg, weight: "Semi Bold" });
        return true;
      }
      case "scroll-area": {
        const card = box(root, "Scroll area", { mode: "HORIZONTAL", fillWidth: true, padding: 12, gap: 10, fill: t.bg, stroke: t.border, radius: 8 });
        const list = box(card, "Items", { mode: "VERTICAL", fillWidth: true, gap: 8 });
        text(list, { value: label || "Tags", size: 13, color: t.fg, weight: "Semi Bold", fillWidth: true });
        ["v1.2.0-beta.50", "v1.2.0-beta.49", "v1.2.0-beta.48", "v1.2.0-beta.47"].forEach((tag, idx) => {
          text(list, { value: tag, size: 13, color: t.fg, fillWidth: true });
          if (idx < 3) line(list, t.border);
        });
        const track = box(card, "Scrollbar", { mode: "VERTICAL", w: 6, h: 120, fill: t.surface, radius: 99 });
        const thumb = figma.createRectangle();
        track.appendChild(thumb);
        thumb.name = "Thumb";
        thumb.resize(6, 48);
        thumb.cornerRadius = 99;
        thumb.fills = [paint(t.border)];
        return true;
      }
      case "separator": {
        text(root, { value: label || "Radix Primitives", size: 14, color: t.fg, weight: "Semi Bold", fillWidth: true });
        text(root, { value: "An open-source UI component library.", size: 13, color: t.muted, fillWidth: true });
        line(root, t.border);
        if (v !== "Horizontal Only") {
          const row = box(root, "Inline links", { mode: "HORIZONTAL", fillWidth: true, gap: 12, counterAlign: "CENTER" });
          text(row, { value: "Blog", size: 13, color: t.fg });
          line(row, t.border, 16, true);
          text(row, { value: "Docs", size: 13, color: t.fg });
          line(row, t.border, 16, true);
          text(row, { value: "Source", size: 13, color: t.fg });
        }
        return true;
      }
      case "sheet": {
        outline(root, t.border);
        headingNode(root, t, label || "Edit profile", "Make changes to your profile here. Click save when done.", 18);
        fieldNode(root, t, "Name", "Pedro Duarte");
        fieldNode(root, t, "Username", "@peduarte");
        buttonNode(root, t, "Save changes", { style: "primary", fillWidth: true });
        return true;
      }
      case "sidebar": {
        const sb = box(root, "Sidebar", { mode: "VERTICAL", fillWidth: true, padding: 12, gap: 12, fill: t.surfaceHover, stroke: t.border, radius: 8 });
        const ws = box(sb, "Workspace", { mode: "HORIZONTAL", fillWidth: true, padding: 8, gap: 8, fill: t.bg, stroke: t.border, radius: 6, counterAlign: "CENTER" });
        const logo = box(ws, "Logo", { mode: "HORIZONTAL", w: 24, h: 24, fill: t.fg, radius: 5, align: "CENTER", counterAlign: "CENTER" });
        text(logo, { value: "\u2318", size: 12, color: t.inverse });
        text(ws, { value: label || "Acme Inc", size: 13, color: t.fg, weight: "Semi Bold", fillWidth: true });
        text(sb, { value: "Platform", size: 11, color: t.muted, weight: "Medium", fillWidth: true });
        ["Overview", "Components", "Settings", "Billing"].forEach((item, idx) => {
          const navItem = box(sb, item, { mode: "HORIZONTAL", fillWidth: true, padding: [7, 10], fill: idx === 1 ? t.surface : void 0, radius: 6 });
          text(navItem, { value: item, size: 13, color: idx === 1 ? t.fg : t.muted, weight: idx === 1 ? "Medium" : "Regular", fillWidth: true });
        });
        return true;
      }
      case "skeleton": {
        if (v === "Card Skeleton") {
          const rect = figma.createRectangle();
          root.appendChild(rect);
          rect.name = "Media skeleton";
          rect.resize(200, 110);
          rect.layoutSizingHorizontal = "FILL";
          rect.cornerRadius = 8;
          rect.fills = [paint(t.surface)];
        }
        const row = box(root, "Skeleton row", { mode: "HORIZONTAL", fillWidth: true, gap: 12, counterAlign: "CENTER" });
        const circ = figma.createEllipse();
        row.appendChild(circ);
        circ.name = "Avatar skeleton";
        circ.resize(44, 44);
        circ.fills = [paint(t.surface)];
        const lines = box(row, "Text skeletons", { mode: "VERTICAL", fillWidth: true, gap: 8 });
        const l1 = figma.createRectangle();
        lines.appendChild(l1);
        l1.name = "Line 1";
        l1.resize(180, 14);
        l1.layoutSizingHorizontal = "FILL";
        l1.cornerRadius = 4;
        l1.fills = [paint(t.surface)];
        const l2 = figma.createRectangle();
        lines.appendChild(l2);
        l2.name = "Line 2";
        l2.resize(130, 14);
        l2.cornerRadius = 4;
        l2.fills = [paint(t.surface)];
        return true;
      }
      case "slider": {
        if (v !== "Default") {
          const hdr = box(root, "Slider label", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN" });
          text(hdr, { value: label || "Volume", size: 13, color: t.fg, weight: "Medium", fillWidth: true });
          text(hdr, { value: "60%", size: 13, color: t.muted });
        }
        const track = box(root, "Slider track", { mode: "HORIZONTAL", fillWidth: true, h: 8, gap: 0, fill: t.surface, radius: 99, counterAlign: "CENTER" });
        const fill = figma.createRectangle();
        track.appendChild(fill);
        fill.name = "Active fill";
        fill.resize(Math.round((p.width - 48) * 0.6), 8);
        fill.cornerRadius = 99;
        fill.fills = [paint(t.fg)];
        const thumb = figma.createEllipse();
        track.appendChild(thumb);
        thumb.name = "Thumb";
        thumb.resize(18, 18);
        thumb.fills = [paint(t.bg)];
        outline(thumb, t.fg, 2);
        return true;
      }
      case "spinner": {
        const row = box(root, "Spinner row", {
          mode: "HORIZONTAL",
          fillWidth: true,
          padding: v === "Inside Button" ? [10, 16] : [8, 0],
          gap: 10,
          fill: v === "Inside Button" ? t.fg : void 0,
          radius: 6,
          align: v === "Inside Button" ? "CENTER" : "MIN",
          counterAlign: "CENTER"
        });
        text(row, { value: "\u25CC", size: 16, color: v === "Inside Button" ? t.inverse : t.fg, weight: "Semi Bold" });
        text(row, {
          value: label || (v === "Inside Button" ? "Saving changes\u2026" : "Loading components\u2026"),
          size: 14,
          color: v === "Inside Button" ? t.inverse : t.muted,
          weight: "Medium"
        });
        return true;
      }
      case "toast": {
        const toast = box(root, "Toast", {
          mode: "HORIZONTAL",
          fillWidth: true,
          padding: 14,
          gap: 12,
          fill: t.bg,
          stroke: t.border,
          radius: 8,
          align: "SPACE_BETWEEN",
          counterAlign: "CENTER"
        });
        const copy = box(toast, "Message", { mode: "VERTICAL", fillWidth: true, gap: 2 });
        text(copy, { value: label || "Event has been created", size: 13, color: t.fg, weight: "Semi Bold", fillWidth: true });
        text(copy, { value: "Sunday, December 06, 2026 at 2:45 PM", size: 12, color: t.muted, fillWidth: true });
        if (v !== "Success") buttonNode(toast, t, "Undo", { style: "outline", hugWidth: true, size: "sm" });
        return true;
      }
      case "toggle": {
        const pressed = v !== "Default";
        const row = box(root, "Toggle row", { mode: "HORIZONTAL", fillWidth: true });
        const btn = box(row, "Toggle", {
          mode: "HORIZONTAL",
          hugWidth: true,
          padding: [8, 12],
          gap: 6,
          fill: pressed ? t.surface : t.bg,
          stroke: t.border,
          radius: 6
        });
        text(btn, { value: "B", size: 14, color: t.fg, weight: "Semi Bold" });
        if (label) text(btn, { value: label, size: 13, color: t.fg, weight: "Medium" });
        return true;
      }
      case "toggle-group": {
        const grp = box(root, "Toggle group", { mode: "HORIZONTAL", hugWidth: true, gap: 4 });
        const labels = v === "View Mode" ? ["Grid", "List", "Kanban"] : ["B", "I", "U", "S"];
        labels.forEach((l, i) => {
          const item = box(grp, l, {
            mode: "HORIZONTAL",
            hugWidth: true,
            padding: [8, 12],
            fill: i === 0 ? t.surface : t.bg,
            stroke: t.border,
            radius: 6
          });
          text(item, { value: l, size: 13, color: t.fg, weight: i === 0 ? "Semi Bold" : "Medium" });
        });
        return true;
      }
      case "tooltip": {
        const stack = box(root, "Tooltip stack", { mode: "VERTICAL", fillWidth: true, gap: 8, counterAlign: "CENTER" });
        if (v !== "Hover Trigger") {
          const bubble = box(stack, "Tooltip bubble", { mode: "HORIZONTAL", hugWidth: true, padding: [6, 10], fill: t.fg, radius: 6 });
          text(bubble, { value: label || "Add to library", size: 12, color: t.inverse, weight: "Medium" });
        }
        buttonNode(stack, t, "Hover me", { style: "outline", hugWidth: true, size: "sm" });
        return true;
      }
      case "typography": {
        text(root, { value: label || "Taxing Laughter: The Joke Tax Chronicles", size: 24, color: t.fg, weight: "Semi Bold", fillWidth: true });
        text(root, { value: "Once upon a time, in a far-off land, there was a very lazy king who spent all day lounging on his throne.", size: 15, color: t.muted, fillWidth: true });
        if (v !== "Compact") {
          const quote = box(root, "Blockquote", { mode: "HORIZONTAL", fillWidth: true, padding: [4, 0, 4, 12], gap: 12 });
          const bar = figma.createRectangle();
          quote.appendChild(bar);
          bar.name = "Accent rule";
          bar.resize(2, 36);
          bar.fills = [paint(t.border)];
          text(quote, { value: "\u201CAfter all,\u201D he said, \u201Ceveryone enjoys a good joke, so it\u2019s only fair that they should pay for the privilege.\u201D", size: 13, color: t.fg, fillWidth: true });
        }
        return true;
      }
      case "signup-block": {
        outline(root, t.border);
        headingNode(root, t, label || "Create an account", "Enter your information to create an account.");
        const names = box(root, "Name row", { mode: "HORIZONTAL", fillWidth: true, gap: 10 });
        fieldNode(names, t, "First name", "Max");
        fieldNode(names, t, "Last name", "Robinson");
        fieldNode(root, t, "Email", "m@example.com");
        fieldNode(root, t, "Password", "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022");
        buttonNode(root, t, "Create an account", { style: "primary", fillWidth: true });
        if (v !== "Compact") buttonNode(root, t, "Sign up with GitHub", { style: "outline", fillWidth: true });
        return true;
      }
      case "sidebar-layout": {
        outline(root, t.border);
        const shell = box(root, "App shell", { mode: "HORIZONTAL", fillWidth: true, gap: 12, counterAlign: "MIN" });
        const nav = box(shell, "Sidebar", { mode: "VERTICAL", w: 132, padding: 10, gap: 6, fill: t.surface, radius: 8 });
        text(nav, { value: "Workspace", size: 12, color: t.fg, weight: "Semi Bold", fillWidth: true });
        ["Home", "Components", "Tokens", "Settings"].forEach((s, idx) => {
          const item = box(nav, s, { mode: "HORIZONTAL", fillWidth: true, padding: [5, 8], fill: idx === 1 ? t.bg : void 0, radius: 5 });
          text(item, { value: s, size: 12, color: idx === 1 ? t.fg : t.muted, fillWidth: true });
        });
        const main = box(shell, "Main content", { mode: "VERTICAL", fillWidth: true, gap: 10 });
        text(main, { value: label || "Components", size: 16, color: t.fg, weight: "Semi Bold", fillWidth: true });
        const card = box(main, "Content card", { mode: "VERTICAL", fillWidth: true, padding: 14, gap: 6, fill: t.bg, stroke: t.border, radius: 8 });
        text(card, { value: "89 editable components", size: 13, color: t.fg, weight: "Medium", fillWidth: true });
        text(card, { value: "Resize this shell frame to watch the main pane adapt fluidly.", size: 12, color: t.muted, fillWidth: true });
        return true;
      }
      default:
        return false;
    }
  }
  var init_shadcn2 = __esm({
    "src/plugin/builders/shadcn.ts"() {
      "use strict";
      init_figma_helpers();
      init_families();
    }
  });

  // src/plugin/builders/sites.ts
  function buildFullSites(root, p, t) {
    const label = p.label;
    const v = p.variant;
    if (p.item === "site-websitetodesign") {
      const dark = t.dark;
      const pageBg = dark ? "#09090b" : "#ffffff";
      const heroTint = dark ? "#1c1917" : "#fff6f4";
      const fg = dark ? "#fafafa" : "#1c1e21";
      const muted = dark ? "#a1a1aa" : "#696969";
      const borderCol = dark ? "#27272a" : "#d1d0d6";
      const coral = "#ff6846";
      root.fills = [paint(pageBg)];
      outline(root, borderCol);
      const heroBand = box(root, "Hero & Navbar", {
        mode: "VERTICAL",
        fillWidth: true,
        padding: [24, 28, 32, 28],
        gap: 24,
        fill: heroTint,
        radius: 10
      });
      const nav = box(heroBand, "Navbar", {
        mode: "HORIZONTAL",
        fillWidth: true,
        align: "SPACE_BETWEEN",
        counterAlign: "CENTER",
        wrap: true
      });
      const brand = box(nav, "Brand", { mode: "HORIZONTAL", hugWidth: true, gap: 8, counterAlign: "CENTER" });
      const logoDot = box(brand, "Logo", { mode: "HORIZONTAL", w: 22, h: 22, fill: coral, radius: 6, align: "CENTER", counterAlign: "CENTER" });
      text(logoDot, { value: "W", size: 11, color: "#ffffff", weight: "Semi Bold" });
      text(brand, { value: "Website to Design", size: 15, color: fg, weight: "Semi Bold" });
      const navLinks = box(nav, "Links", { mode: "HORIZONTAL", hugWidth: true, gap: 20 });
      ["Login", "Blog", "Contact Us"].forEach((l) => text(navLinks, { value: l, size: 13, color: muted }));
      const heroCenter = box(heroBand, "Hero content", {
        mode: "VERTICAL",
        fillWidth: true,
        gap: 14,
        counterAlign: "CENTER"
      });
      const headlineRow = box(heroCenter, "Highlighted Headline", {
        mode: "HORIZONTAL",
        fillWidth: true,
        gap: 8,
        align: "CENTER",
        counterAlign: "CENTER",
        wrap: true
      });
      const hlConvert = box(headlineRow, "Highlight / Convert", {
        mode: "HORIZONTAL",
        hugWidth: true,
        padding: [4, 10],
        fill: "#c2eed8",
        radius: 6
      });
      text(hlConvert, { value: "Convert", size: 28, color: "#1c1e21", weight: "Semi Bold" });
      text(headlineRow, { value: label || "any website into editable", size: 28, color: fg, weight: "Semi Bold" });
      const hlFigma = box(headlineRow, "Highlight / Figma design", {
        mode: "HORIZONTAL",
        hugWidth: true,
        padding: [4, 10],
        fill: "#ffdea7",
        radius: 6
      });
      text(hlFigma, { value: "Figma design", size: 28, color: "#1c1e21", weight: "Semi Bold" });
      text(heroCenter, {
        value: "Import websites into Figma to iterate, redesign and benchmark without building from scratch.",
        size: 15,
        color: muted,
        align: "CENTER",
        fillWidth: true
      });
      const ctaBtn = box(heroCenter, "Install CTA", {
        mode: "HORIZONTAL",
        hugWidth: true,
        padding: [12, 24],
        fill: coral,
        radius: 8,
        align: "CENTER",
        counterAlign: "CENTER"
      });
      text(ctaBtn, { value: "Install the plugin", size: 15, color: "#ffffff", weight: "Semi Bold" });
      const showcase = box(heroBand, "Plugin showcase", {
        mode: "VERTICAL",
        fillWidth: true,
        h: 130,
        padding: 16,
        gap: 6,
        fill: pageBg,
        stroke: borderCol,
        radius: 10,
        align: "CENTER",
        counterAlign: "CENTER"
      });
      text(showcase, { value: "\u25EB  Website \u2192 Editable Auto Layout Figma Frames Preview", size: 13, color: muted });
      if (v !== "Hero + Pricing") {
        const testSec = box(root, "Testimonials", { mode: "VERTICAL", fillWidth: true, padding: [12, 0], gap: 16 });
        text(testSec, { value: "Loved by designers around the world", size: 24, color: fg, weight: "Semi Bold", align: "CENTER", fillWidth: true });
        const testRow = box(testSec, "Testimonial cards", { mode: "HORIZONTAL", fillWidth: true, gap: 16 });
        [
          ['"Incredible plugin! It saved me hours of work by converting entire websites into editable Figma designs."', "David Fan", "Product Developer"],
          ['"This plugin makes converting websites to Figma designs incredibly easy\u2014saved me hours of manual work!"', "Stephen Alvin", "Freelance Product Designer"],
          ['"Takes the hassle out of website redesigns by bringing everything straight into Figma seamlessly."', "Philip Andrew Wee", "Startup Founder"]
        ].forEach(([quote, author, role]) => {
          const card = box(testRow, author, {
            mode: "VERTICAL",
            fillWidth: true,
            padding: 16,
            gap: 12,
            fill: dark ? "#18181b" : "#fafafa",
            stroke: borderCol,
            radius: 10,
            align: "SPACE_BETWEEN"
          });
          text(card, { value: quote, size: 13, color: fg, fillWidth: true });
          const auth = box(card, "Author", { mode: "VERTICAL", fillWidth: true, gap: 2 });
          text(auth, { value: author, size: 13, color: fg, weight: "Semi Bold", fillWidth: true });
          text(auth, { value: role, size: 11, color: muted, fillWidth: true });
        });
        const whySec = box(root, "Why Website to Design", { mode: "VERTICAL", fillWidth: true, padding: [8, 0], gap: 12 });
        text(whySec, { value: "Why you should use Website To Design", size: 22, color: fg, weight: "Semi Bold", fillWidth: true });
        const whyGrid = box(whySec, "Reasons", { mode: "HORIZONTAL", fillWidth: true, gap: 8, wrap: true });
        [
          "Redesign existing websites",
          "Reference websites for new designs",
          "Collaborate on existing webpages",
          "Sync back your live websites to Figma",
          "Import design assets for current projects"
        ].forEach((reason) => {
          const pill = box(whyGrid, reason, {
            mode: "HORIZONTAL",
            hugWidth: true,
            padding: [8, 12],
            fill: dark ? "#18181b" : "#f4f4f5",
            stroke: borderCol,
            radius: 8
          });
          text(pill, { value: `\u2713  ${reason}`, size: 12, color: fg, weight: "Medium" });
        });
      }
      const priceSec = box(root, "Pricing", { mode: "VERTICAL", fillWidth: true, padding: [8, 0], gap: 14 });
      text(priceSec, { value: "Choose Your Plan", size: 24, color: fg, weight: "Semi Bold", align: "CENTER", fillWidth: true });
      text(priceSec, { value: "Upgrade to Pro for unlimited usage & advanced features", size: 13, color: muted, align: "CENTER", fillWidth: true });
      const plans = box(priceSec, "Plans row", { mode: "HORIZONTAL", fillWidth: true, gap: 16 });
      [
        {
          name: "Free",
          price: "$0",
          sub: "Try it out",
          feats: ["Up to 5 conversions", "Convert at different breakpoints", "Convert in light or dark mode"],
          hl: false
        },
        {
          name: "Pro",
          price: "$10 / month",
          sub: "Unlimited conversions",
          feats: ["Everything in Free", "Unlimited conversions", "Chrome extension & batch import"],
          hl: true
        }
      ].forEach((pl) => {
        const card = box(plans, pl.name, {
          mode: "VERTICAL",
          fillWidth: true,
          padding: 18,
          gap: 10,
          fill: pageBg,
          stroke: pl.hl ? coral : borderCol,
          radius: 12
        });
        text(card, { value: pl.name, size: 16, color: fg, weight: "Semi Bold", fillWidth: true });
        text(card, { value: pl.price, size: 24, color: fg, weight: "Semi Bold", fillWidth: true });
        pl.feats.forEach((f) => checkRow(card, t, f, { checked: true }));
        const btnWrap = box(card, "Get Started", {
          mode: "HORIZONTAL",
          fillWidth: true,
          padding: [10, 14],
          fill: pl.hl ? coral : t.surface,
          radius: 8,
          align: "CENTER"
        });
        text(btnWrap, { value: "Get Started", size: 13, color: pl.hl ? "#ffffff" : fg, weight: "Semi Bold", align: "CENTER", fillWidth: true });
      });
      line(root, borderCol);
      const foot = box(root, "Footer", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN", counterAlign: "CENTER", wrap: true });
      text(foot, { value: "Convert a website into Figma today", size: 14, color: fg, weight: "Semi Bold" });
      text(foot, { value: "\xA9 Website to Design \xB7 Imported from .make", size: 12, color: muted });
      return true;
    }
    if (p.item === "site-kaimarlow") {
      const obsidian = v === "Obsidian Dark" || t.dark;
      const bg = obsidian ? "#0f0f0f" : "#fcfaf8";
      const fg = obsidian ? "#fcfaf8" : "#0f0f0f";
      const muted = obsidian ? "#a1a1aa" : "#52525b";
      const cardBg = obsidian ? "#18181b" : "#f3efe9";
      const borderCol = obsidian ? "#27272a" : "#e7e2da";
      root.fills = [paint(bg)];
      outline(root, borderCol);
      const hdr = box(root, "Header", {
        mode: "HORIZONTAL",
        fillWidth: true,
        align: "SPACE_BETWEEN",
        counterAlign: "CENTER",
        wrap: true
      });
      text(hdr, { value: "Kai Marlow", size: 16, color: fg, weight: "Semi Bold" });
      const meta = box(hdr, "Meta", { mode: "HORIZONTAL", hugWidth: true, gap: 16 });
      ["Brand designer", "GMT\u22124", "Selected projects", "Menu"].forEach(
        (m) => text(meta, { value: m, size: 12, color: muted })
      );
      line(root, borderCol);
      const hero = box(root, "Hero", { mode: "VERTICAL", fillWidth: true, padding: [16, 0], gap: 16 });
      text(hero, {
        value: label || "I design strategic brand identities that help ambitious businesses earn instant trust and attract the clients they actually want.",
        size: 26,
        color: fg,
        weight: "Medium",
        fillWidth: true
      });
      const talkBtn = box(hero, "Let's talk", {
        mode: "HORIZONTAL",
        hugWidth: true,
        padding: [10, 20],
        fill: fg,
        radius: 99
      });
      text(talkBtn, { value: "Let's talk \u2192", size: 13, color: bg, weight: "Medium" });
      text(root, { value: "Selected projects", size: 13, color: muted, weight: "Medium", fillWidth: true });
      const projects = [
        ["Ostro Coffee", ["Visual Identity", "Packaging"]],
        ["Ovenbird Bakery", ["Art Direction", "Packaging"]],
        ["Contrada", ["Brand Strategy", "Visual Identity"]],
        ["Solene", ["Brand Strategy", "Digital"]],
        ["Plump Soda", ["Packaging", "Visual Identity"]],
        ["Dusk Chocolate", ["Art Direction", "Packaging"]]
      ];
      for (let i = 0; i < projects.length; i += 2) {
        const row = box(root, `Projects row ${i / 2 + 1}`, { mode: "HORIZONTAL", fillWidth: true, gap: 14 });
        projects.slice(i, i + 2).forEach(([title, tags]) => {
          const card = box(row, title, {
            mode: "VERTICAL",
            fillWidth: true,
            padding: 12,
            gap: 10,
            fill: bg,
            stroke: borderCol,
            radius: 10
          });
          const media = box(card, "Project visual", {
            mode: "VERTICAL",
            fillWidth: true,
            h: 110,
            fill: cardBg,
            radius: 6,
            align: "CENTER",
            counterAlign: "CENTER"
          });
          text(media, { value: title.toUpperCase(), size: 12, color: muted, weight: "Semi Bold" });
          const bottom = box(card, "Meta", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN", counterAlign: "CENTER", wrap: true });
          text(bottom, { value: title, size: 14, color: fg, weight: "Semi Bold" });
          const tagWrap = box(bottom, "Tags", { mode: "HORIZONTAL", hugWidth: true, gap: 4 });
          tags.forEach((tg) => badgeNode(tagWrap, t, tg, "Outline"));
        });
      }
      line(root, borderCol);
      const foot = box(root, "Footer", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN", counterAlign: "CENTER", wrap: true });
      text(foot, { value: "Let\u2019s talk \xB7 hello@kaimarlow.com", size: 14, color: fg, weight: "Medium" });
      text(foot, { value: "Instagram \xB7 LinkedIn \xB7 Framer Template", size: 12, color: muted });
      return true;
    }
    return false;
  }
  function buildImportedMakeSite(root, spec, p, t) {
    const bg = t.dark ? "#09090b" : spec.bgHex || t.bg;
    const fg = t.dark ? "#fafafa" : spec.fgHex || t.fg;
    const muted = t.dark ? "#a1a1aa" : spec.mutedHex || t.muted;
    const borderCol = t.dark ? "#27272a" : "#e4e4e7";
    const accent = spec.accentHex || t.fg;
    root.fills = [paint(bg)];
    outline(root, borderCol);
    for (const sec of spec.sections) {
      if (sec.kind === "nav") {
        const nav = box(root, "Navbar", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN", counterAlign: "CENTER", wrap: true });
        text(nav, { value: sec.title || spec.name, size: 15, color: fg, weight: "Semi Bold" });
        const links = box(nav, "Links", { mode: "HORIZONTAL", hugWidth: true, gap: 14, wrap: true });
        sec.items.slice(0, 6).forEach((l) => text(links, { value: l, size: 12, color: muted }));
        line(root, borderCol);
      } else if (sec.kind === "hero") {
        const hero = box(root, "Hero", { mode: "VERTICAL", fillWidth: true, padding: [18, 12], gap: 12, fill: sec.accentHex || void 0, radius: 10, counterAlign: "CENTER" });
        text(hero, { value: p.label || sec.title, size: 24, color: fg, weight: "Semi Bold", align: "CENTER", fillWidth: true });
        if (sec.subtitle) text(hero, { value: sec.subtitle, size: 14, color: muted, align: "CENTER", fillWidth: true });
        if (sec.items.length) {
          const ctas = box(hero, "Actions", { mode: "HORIZONTAL", hugWidth: true, gap: 8, wrap: true });
          sec.items.slice(0, 2).forEach((cta, i) => {
            if (i === 0) {
              const b = box(ctas, cta, { mode: "HORIZONTAL", hugWidth: true, padding: [10, 18], fill: accent, radius: 8 });
              text(b, { value: cta, size: 13, color: "#ffffff", weight: "Semi Bold" });
            } else {
              buttonNode(ctas, t, cta, { style: "outline", hugWidth: true });
            }
          });
        }
      } else if (sec.kind === "grid" || sec.kind === "pricing") {
        const wrap = box(root, sec.title || "Section", { mode: "VERTICAL", fillWidth: true, gap: 10 });
        if (sec.title) text(wrap, { value: sec.title, size: 18, color: fg, weight: "Semi Bold", fillWidth: true });
        const row = box(wrap, "Cards", { mode: "HORIZONTAL", fillWidth: true, gap: 10, wrap: true });
        sec.items.slice(0, 6).forEach((item) => {
          const c = box(row, item.slice(0, 30), { mode: "VERTICAL", fillWidth: true, padding: 12, gap: 4, fill: t.surfaceHover, stroke: borderCol, radius: 8 });
          text(c, { value: item, size: 13, color: fg, weight: "Medium", fillWidth: true });
        });
      } else if (sec.kind === "footer") {
        line(root, borderCol);
        const foot = box(root, "Footer", { mode: "HORIZONTAL", fillWidth: true, align: "SPACE_BETWEEN", wrap: true });
        text(foot, { value: sec.title || spec.name, size: 12, color: fg, weight: "Medium" });
        text(foot, { value: sec.items.slice(0, 4).join(" \xB7 ") || "Imported from .make", size: 11, color: muted });
      } else {
        const block = box(root, sec.title || "Section", { mode: "VERTICAL", fillWidth: true, padding: 12, gap: 6, stroke: borderCol, radius: 8 });
        if (sec.title) text(block, { value: sec.title, size: 16, color: fg, weight: "Semi Bold", fillWidth: true });
        if (sec.subtitle) text(block, { value: sec.subtitle, size: 13, color: muted, fillWidth: true });
        sec.items.slice(0, 6).forEach((it) => text(block, { value: `\u2022 ${it}`, size: 12, color: fg, fillWidth: true }));
      }
    }
  }
  var init_sites = __esm({
    "src/plugin/builders/sites.ts"() {
      "use strict";
      init_figma_helpers();
    }
  });

  // src/plugin/root-style.ts
  function getRootStyleKind(id) {
    if (ATOM_IDS.has(id) || getEntryById(id)?.isAtom) return "atom";
    if (CARD_IDS.has(id)) return "card";
    return "flush";
  }
  function applyRootContainerStyle(root, id, width, tokens) {
    const kind = getRootStyleKind(id);
    root.layoutMode = "VERTICAL";
    root.primaryAxisSizingMode = "AUTO";
    root.clipsContent = false;
    if (kind === "atom") {
      root.counterAxisSizingMode = "AUTO";
      root.layoutSizingHorizontal = "HUG";
      root.layoutSizingVertical = "HUG";
      root.paddingTop = 0;
      root.paddingBottom = 0;
      root.paddingLeft = 0;
      root.paddingRight = 0;
      root.itemSpacing = 8;
      root.fills = [];
      root.cornerRadius = 0;
    } else if (kind === "flush") {
      root.resize(width, 1);
      root.counterAxisSizingMode = "FIXED";
      root.layoutSizingHorizontal = "FIXED";
      root.layoutSizingVertical = "HUG";
      root.paddingTop = 0;
      root.paddingBottom = 0;
      root.paddingLeft = 0;
      root.paddingRight = 0;
      root.itemSpacing = 10;
      root.fills = [];
      root.cornerRadius = 0;
    } else {
      root.resize(width, 1);
      root.counterAxisSizingMode = "FIXED";
      root.layoutSizingHorizontal = "FIXED";
      root.layoutSizingVertical = "HUG";
      root.paddingTop = 24;
      root.paddingBottom = 24;
      root.paddingLeft = 24;
      root.paddingRight = 24;
      root.itemSpacing = 14;
      root.fills = [paint(tokens.bg, tokens.bgOpacity ?? 1)];
      root.cornerRadius = tokens.radiusCard ?? 12;
    }
  }
  var ATOM_IDS, CARD_IDS;
  var init_root_style = __esm({
    "src/plugin/root-style.ts"() {
      "use strict";
      init_catalog();
      init_figma_helpers();
      ATOM_IDS = /* @__PURE__ */ new Set([
        "button",
        "glass-button",
        "cartoon-button",
        "gradient-button",
        "badge",
        "copy-button",
        "status-button",
        "github-stars",
        "theme-switcher",
        "button-group",
        "toggle",
        "toggle-group",
        "kbd",
        "avatar",
        "breadcrumb",
        "pagination",
        "rating",
        "floating-dock",
        "editor-toolbar",
        "tooltip",
        "label",
        "spinner",
        "marker",
        "share-menu"
      ]);
      CARD_IDS = /* @__PURE__ */ new Set([
        "card",
        "dialog",
        "alert-dialog",
        "login",
        "pricing",
        "settings",
        "dashboard",
        "calendar",
        "command",
        "drawer",
        "sheet",
        "consent-manager",
        "testimonial",
        "work-experience",
        "bookshelf",
        "questionnaire",
        "trace",
        "timeline",
        "stat-card",
        "product-card",
        "cart-drawer",
        "blog-card",
        "newsletter-box",
        "hero-section",
        "contact-section",
        "footer-section",
        "timescale",
        "react-wheel-picker",
        "lightbox",
        "toc-minimap",
        "signup-block",
        "sidebar-layout",
        "error-404",
        "framer-saas-kit",
        "framer-ai-dark",
        "framer-b2b-agency",
        "framer-mobile-app",
        "framer-changelog",
        "framer-waitlist",
        "framer-bento-portfolio",
        "site-websitetodesign",
        "site-kaimarlow",
        "credit-card-input",
        "address-form",
        "form-section-card",
        "modal-invite-team",
        "modal-api-key",
        "modal-confirm-delete",
        "modal-upgrade-plan",
        "newsletter-modal",
        "social-auth-card",
        "two-factor-auth",
        "email-verification",
        "password-reset",
        "passkey-auth",
        "profile-card",
        "public-profile-header",
        "product-details",
        "product-gallery",
        "appointment-booking",
        "month-calendar",
        "week-calendar",
        "map-card",
        "map-location-picker",
        "delivery-tracking-map",
        "store-locator",
        "live-activity",
        "lock-screen-widget",
        "app-icon-grid",
        "permission-request",
        "biometric-auth",
        "pin-keypad",
        "swipe-card-stack",
        "snap-bottom-sheet",
        "onboarding-slider",
        "app-update-prompt",
        "device-pairing",
        "qr-scanner",
        "qr-code-card",
        "bluetooth-device-picker",
        "battery-widget",
        "design-token-viewer",
        "color-token-palette",
        "type-scale-preview",
        "spacing-scale",
        "shadow-token-gallery",
        "radius-selector",
        "variant-matrix",
        "component-properties",
        "design-doc-card",
        "theme-token-editor",
        "contrast-checker",
        "breakpoint-preview",
        "component-comparison",
        "design-system-changelog",
        "token-export-panel",
        "patient-summary-card",
        "appointment-calendar",
        "prescription-card",
        "medical-history-timeline",
        "health-metric-card",
        "doctor-profile-card",
        "lab-result-card",
        "vital-signs-panel",
        "bank-account-card",
        "credit-score-meter",
        "bank-transfer-form",
        "savings-goal-card",
        "budget-category-card",
        "investment-portfolio",
        "payment-activity-feed",
        "financial-statement",
        "flight-booking-card",
        "hotel-booking-card",
        "travel-itinerary",
        "boarding-pass",
        "hotel-room-selector",
        "trip-expense-card",
        "travel-destination-card",
        "booking-confirmation",
        "course-card",
        "course-progress",
        "lesson-sidebar",
        "video-lesson-player",
        "quiz-question-card",
        "exam-timer",
        "certificate-card",
        "student-grade-table",
        "property-listing-card",
        "property-gallery",
        "property-details",
        "mortgage-calculator",
        "property-comparison",
        "agent-contact-card",
        "property-map-card",
        "property-amenities",
        "sortable-list",
        "sortable-kanban",
        "nested-sortable-tree",
        "split-panel",
        "multi-step-wizard",
        "command-palette-advanced",
        "spotlight-preview",
        "infinite-feed",
        "swipeable-carousel",
        "multi-select-list",
        "comparison-slider",
        "long-press-menu",
        "undo-history",
        "image-hotspots",
        "floating-window",
        "browser-mockup",
        "desktop-window",
        "terminal-prompt",
        "device-frame",
        "website-preview",
        "qr-share-panel",
        "keyboard-shortcut-overlay",
        "changelog-timeline",
        "version-history-panel",
        "feedback-widget",
        "cookie-preferences",
        "maintenance-countdown",
        "referral-card",
        "loyalty-points",
        "achievement-popup",
        "gamification-leaderboard",
        "streak-tracker",
        "map-legend",
        "pricing-calculator",
        "qr-payment-card",
        "style-minimal-kit",
        "style-neumorphism-kit",
        "style-glassmorphism-card",
        "style-brutalist-panel",
        "style-neobrutalist-card",
        "style-retro-pixel-ui",
        "style-claymorphism-card",
        "style-swiss-poster",
        "style-editorial-card",
        "style-material-surface",
        "style-fluent-acrylic",
        "style-ios-sheet",
        "style-android-material3",
        "style-skeuomorphic-ctrl",
        "style-y2k-chrome",
        "style-cyberpunk-hud",
        "style-retro-terminal-ui",
        "style-aurora-glass",
        "style-bento-showcase",
        "style-monochrome-grid"
      ]);
    }
  });

  // src/websiteCapture/assetLoader.ts
  function sanitizeSvgMarkup(rawMarkup) {
    if (typeof rawMarkup !== "string" || !rawMarkup.trim()) {
      return { ok: false, reason: "Empty SVG markup." };
    }
    if (rawMarkup.length > MAX_SVG_CHARS) {
      return { ok: false, reason: `SVG markup exceeds ${(MAX_SVG_CHARS / 1024).toFixed(0)} KB limit.` };
    }
    let clean = rawMarkup.trim();
    clean = clean.replace(/<\?xml[\s\S]*?\?>/gi, "");
    clean = clean.replace(/<!DOCTYPE[\s\S]*?>/gi, "");
    clean = clean.replace(/<!--[\s\S]*?-->/g, "");
    if (/<script\b/i.test(clean) || /<foreignObject\b/i.test(clean)) {
      clean = clean.replace(/<script\b[\s\S]*?<\/script>/gi, "").replace(/<script\b[^>]*\/>/gi, "").replace(/<foreignObject\b[\s\S]*?<\/foreignObject>/gi, "");
    }
    clean = clean.replace(/<(iframe|object|embed|meta)\b[\s\S]*?<\/\1>/gi, "").replace(/<(iframe|object|embed|meta)\b[^>]*\/?>/gi, "");
    clean = clean.replace(/\s+on[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "");
    clean = clean.replace(/(?:xlink:)?href\s*=\s*("javascript:[^"]*"|'javascript:[^']*')/gi, "");
    clean = clean.replace(/(?:xlink:)?href\s*=\s*("https?:[^"]*"|'https?:[^']*')/gi, "");
    clean = clean.replace(/url\(\s*['"]?\s*https?:[^)]*\)/gi, "none");
    const openIdx = clean.search(/<svg\b/i);
    const closeIdx = clean.toLowerCase().lastIndexOf("</svg>");
    if (openIdx === -1 || closeIdx === -1 || closeIdx < openIdx) {
      return { ok: false, reason: "Markup does not contain a valid <svg>...</svg> element." };
    }
    return { ok: true, svg: clean.slice(openIdx, closeIdx + 6) };
  }
  function decodeBase64Bytes(b64) {
    const clean = b64.replace(/[^A-Za-z0-9+/=]/g, "");
    const pad = clean.endsWith("==") ? 2 : clean.endsWith("=") ? 1 : 0;
    const len = clean.length * 3 / 4 - pad;
    const out = new Uint8Array(Math.max(0, Math.floor(len)));
    let p = 0;
    for (let i = 0; i < clean.length; i += 4) {
      const c1 = B64_CHARS.indexOf(clean[i]);
      const c2 = B64_CHARS.indexOf(clean[i + 1]);
      const c3 = B64_CHARS.indexOf(clean[i + 2]);
      const c4 = B64_CHARS.indexOf(clean[i + 3]);
      if (c1 < 0 || c2 < 0) break;
      out[p++] = c1 << 2 | c2 >> 4;
      if (c3 >= 0 && p < out.length) out[p++] = (c2 & 15) << 4 | c3 >> 2;
      if (c4 >= 0 && p < out.length) out[p++] = (c3 & 3) << 6 | c4;
    }
    return out;
  }
  function decodeUtf8(bytes) {
    let raw = "";
    for (let i = 0; i < bytes.length; i++) {
      raw += `%${bytes[i].toString(16).padStart(2, "0")}`;
    }
    try {
      return decodeURIComponent(raw);
    } catch {
      let fallback = "";
      for (let i = 0; i < bytes.length; i++) fallback += String.fromCharCode(bytes[i]);
      return fallback;
    }
  }
  function parseSvgDataUri(dataUri) {
    const commaIdx = dataUri.indexOf(",");
    if (commaIdx === -1) return { ok: false, reason: "Malformed SVG data URI." };
    const header = dataUri.slice(0, commaIdx).toLowerCase();
    const payload = dataUri.slice(commaIdx + 1);
    try {
      const rawSvg = header.includes(";base64") ? decodeUtf8(decodeBase64Bytes(payload)) : decodeURIComponent(payload);
      return sanitizeSvgMarkup(rawSvg);
    } catch {
      return { ok: false, reason: "Failed to decode SVG data URI." };
    }
  }
  function isAllowedImageUrl(url) {
    const trimmed = url.trim();
    if (/^data:image\/svg\+xml/i.test(trimmed)) {
      return { allowed: true, isDataUrl: true, isSvgData: true };
    }
    if (/^data:image\/(png|jpeg|jpg|webp|gif|bmp|x-icon|avif)/i.test(trimmed)) {
      return { allowed: true, isDataUrl: true, isSvgData: false };
    }
    if (/^https:\/\//i.test(trimmed)) {
      return { allowed: true, isDataUrl: false, isSvgData: false };
    }
    if (/^http:\/\/(localhost|127\.0\.0\.1)[:/]/i.test(trimmed)) {
      return { allowed: true, isDataUrl: false, isSvgData: false };
    }
    if (/^http:\/\//i.test(trimmed)) {
      return {
        allowed: false,
        isDataUrl: false,
        isSvgData: false,
        reason: "Insecure http:// image URLs require embedded capture assets or HTTPS."
      };
    }
    return { allowed: false, isDataUrl: false, isSvgData: false, reason: "Unsupported or unsafe image URI scheme." };
  }
  function createAssetLoader(assetsMap) {
    const cache = /* @__PURE__ */ new Map();
    async function resolveFromDataUri(dataUri) {
      if (/^data:image\/svg\+xml/i.test(dataUri)) {
        const san = parseSvgDataUri(dataUri);
        if (!san.ok || !san.svg) return { ok: false, reason: san.reason || "Invalid embedded SVG" };
        return { ok: true, kind: "svg", svgMarkup: san.svg };
      }
      const commaIdx = dataUri.indexOf(",");
      if (commaIdx === -1) return { ok: false, reason: "Malformed image data URI." };
      const bytes = decodeBase64Bytes(dataUri.slice(commaIdx + 1));
      if (bytes.length === 0) return { ok: false, reason: "Empty base64 image payload." };
      try {
        const img = figma.createImage(bytes);
        return { ok: true, kind: "image", imageHash: img.hash };
      } catch (err) {
        return {
          ok: false,
          reason: err instanceof Error ? err.message : "Unsupported image format in Figma"
        };
      }
    }
    async function fetchSingle(url) {
      if (assetsMap && Object.prototype.hasOwnProperty.call(assetsMap, url)) {
        const embedded = assetsMap[url];
        if (embedded && typeof embedded.dataUri === "string" && embedded.dataUri.startsWith("data:")) {
          return resolveFromDataUri(embedded.dataUri);
        }
        if (embedded && embedded.error && !/^https:\/\//i.test(url)) {
          return { ok: false, reason: `Capture embed failed (${embedded.error})` };
        }
      }
      const check = isAllowedImageUrl(url);
      if (!check.allowed) {
        return { ok: false, reason: check.reason || "Disallowed image URL." };
      }
      try {
        if (check.isDataUrl) {
          return resolveFromDataUri(url);
        }
        if (typeof figma.createImageAsync === "function") {
          try {
            const img = await figma.createImageAsync(url);
            if (img && img.hash) return { ok: true, kind: "image", imageHash: img.hash };
          } catch {
          }
        }
        if (typeof fetch === "function") {
          const res = await fetch(url);
          if (!res || typeof res.ok === "boolean" && !res.ok) {
            return { ok: false, reason: `HTTP ${res ? res.status : "error"} loading image` };
          }
          const buf = await res.arrayBuffer();
          const bytes = new Uint8Array(buf);
          if (bytes.length === 0) return { ok: false, reason: "Empty image response" };
          const img = figma.createImage(bytes);
          return { ok: true, kind: "image", imageHash: img.hash };
        }
        return { ok: false, reason: "No Figma network image loader available." };
      } catch (err) {
        return {
          ok: false,
          reason: err instanceof Error ? err.message : "Network/CORS failure fetching image"
        };
      }
    }
    return {
      loadImage(url) {
        const key = url.trim();
        if (!key) return Promise.resolve({ ok: false, reason: "Empty image URL." });
        let pending = cache.get(key);
        if (!pending) {
          pending = fetchSingle(key);
          cache.set(key, pending);
        }
        return pending;
      },
      getCachedCount() {
        return cache.size;
      }
    };
  }
  var MAX_SVG_CHARS, B64_CHARS;
  var init_assetLoader = __esm({
    "src/websiteCapture/assetLoader.ts"() {
      "use strict";
      MAX_SVG_CHARS = 512 * 1024;
      B64_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    }
  });

  // src/websiteCapture/styleMappers.ts
  function parseCssColor(raw) {
    if (typeof raw !== "string") return null;
    const s = raw.trim().toLowerCase();
    if (!s || s === "none" || s === "initial" || s === "inherit") return null;
    if (NAMED_COLORS[s]) return NAMED_COLORS[s];
    if (s.startsWith("#")) {
      const hex = s.slice(1);
      if (/^[0-9a-f]{3}$/.test(hex) || /^[0-9a-f]{4}$/.test(hex)) {
        const r = parseInt(hex[0] + hex[0], 16) / 255;
        const g = parseInt(hex[1] + hex[1], 16) / 255;
        const b = parseInt(hex[2] + hex[2], 16) / 255;
        const a = hex.length === 4 ? parseInt(hex[3] + hex[3], 16) / 255 : 1;
        return { r, g, b, a };
      }
      if (/^[0-9a-f]{6}$/.test(hex) || /^[0-9a-f]{8}$/.test(hex)) {
        const r = parseInt(hex.slice(0, 2), 16) / 255;
        const g = parseInt(hex.slice(2, 4), 16) / 255;
        const b = parseInt(hex.slice(4, 6), 16) / 255;
        const a = hex.length === 8 ? parseInt(hex.slice(6, 8), 16) / 255 : 1;
        return { r, g, b, a };
      }
      return null;
    }
    const rgbMatch = s.match(/^rgba?\(([^)]+)\)$/);
    if (rgbMatch) {
      const body = rgbMatch[1].replace(/\//g, " ").replace(/,/g, " ").trim();
      const parts = body.split(/\s+/).filter(Boolean);
      if (parts.length >= 3) {
        const ch = (tok) => {
          if (tok.endsWith("%")) return Math.max(0, Math.min(1, parseFloat(tok) / 100));
          return Math.max(0, Math.min(255, parseFloat(tok))) / 255;
        };
        const r = ch(parts[0]);
        const g = ch(parts[1]);
        const b = ch(parts[2]);
        let a = 1;
        if (parts[3] !== void 0) {
          a = parts[3].endsWith("%") ? parseFloat(parts[3]) / 100 : parseFloat(parts[3]);
          if (!Number.isFinite(a)) a = 1;
          a = Math.max(0, Math.min(1, a));
        }
        if ([r, g, b].every((n) => Number.isFinite(n))) return { r, g, b, a };
      }
    }
    const hslMatch = s.match(/^hsla?\(([^)]+)\)$/);
    if (hslMatch) {
      const body = hslMatch[1].replace(/\//g, " ").replace(/,/g, " ").trim();
      const parts = body.split(/\s+/).filter(Boolean);
      if (parts.length >= 3) {
        let h = parseFloat(parts[0]);
        if (parts[0].endsWith("rad")) h = h * 180 / Math.PI;
        else if (parts[0].endsWith("turn")) h = h * 360;
        h = (h % 360 + 360) % 360;
        const sat = Math.max(0, Math.min(1, parseFloat(parts[1]) / 100));
        const lig = Math.max(0, Math.min(1, parseFloat(parts[2]) / 100));
        let a = 1;
        if (parts[3] !== void 0) {
          a = parts[3].endsWith("%") ? parseFloat(parts[3]) / 100 : parseFloat(parts[3]);
          if (!Number.isFinite(a)) a = 1;
          a = Math.max(0, Math.min(1, a));
        }
        if ([h, sat, lig].every((n) => Number.isFinite(n))) {
          const c = (1 - Math.abs(2 * lig - 1)) * sat;
          const x = c * (1 - Math.abs(h / 60 % 2 - 1));
          const m = lig - c / 2;
          let r1 = 0, g1 = 0, b1 = 0;
          if (h < 60) {
            r1 = c;
            g1 = x;
          } else if (h < 120) {
            r1 = x;
            g1 = c;
          } else if (h < 180) {
            g1 = c;
            b1 = x;
          } else if (h < 240) {
            g1 = x;
            b1 = c;
          } else if (h < 300) {
            r1 = x;
            b1 = c;
          } else {
            r1 = c;
            b1 = x;
          }
          return { r: r1 + m, g: g1 + m, b: b1 + m, a };
        }
      }
    }
    const srgbMatch = s.match(/^color\(\s*srgb\s+([^)]+)\)$/);
    if (srgbMatch) {
      const body = srgbMatch[1].replace(/\//g, " ").trim();
      const parts = body.split(/\s+/).filter(Boolean);
      if (parts.length >= 3) {
        const ch = (tok) => tok.endsWith("%") ? Math.max(0, Math.min(1, parseFloat(tok) / 100)) : Math.max(0, Math.min(1, parseFloat(tok)));
        const r = ch(parts[0]);
        const g = ch(parts[1]);
        const b = ch(parts[2]);
        let a = 1;
        if (parts[3] !== void 0) {
          a = parts[3].endsWith("%") ? parseFloat(parts[3]) / 100 : parseFloat(parts[3]);
          if (!Number.isFinite(a)) a = 1;
          a = Math.max(0, Math.min(1, a));
        }
        if ([r, g, b].every((n) => Number.isFinite(n))) return { r, g, b, a };
      }
    }
    return null;
  }
  function cssColorToSolidPaint(raw) {
    const c = parseCssColor(raw);
    if (!c || c.a <= 1e-3) return null;
    return {
      type: "SOLID",
      color: { r: c.r, g: c.g, b: c.b },
      opacity: c.a
    };
  }
  function parsePx(raw, fallback) {
    if (typeof raw === "number") return Number.isFinite(raw) ? raw : fallback;
    if (typeof raw !== "string") return fallback;
    const s = raw.trim().toLowerCase();
    if (!s || s === "auto" || s === "normal" || s === "none") return fallback;
    if (s.endsWith("rem") || s.endsWith("em")) {
      const n2 = parseFloat(s);
      return Number.isFinite(n2) ? n2 * 16 : fallback;
    }
    const n = parseFloat(s);
    return Number.isFinite(n) ? n : fallback;
  }
  function parseBorderRadius(raw) {
    if (typeof raw === "number") return Number.isFinite(raw) ? Math.max(0, raw) : 0;
    if (typeof raw !== "string") return 0;
    const first = raw.trim().split(/\s+/)[0];
    const n = parsePx(first, 0);
    return n !== void 0 ? Math.max(0, Math.round(n)) : 0;
  }
  function parsePadding(raw) {
    if (Array.isArray(raw)) {
      const nums = raw.map((n) => Number.isFinite(Number(n)) ? Math.max(0, Number(n)) : 0);
      if (nums.length >= 4) return [nums[0], nums[1], nums[2], nums[3]];
      if (nums.length === 2) return [nums[0], nums[1], nums[0], nums[1]];
      if (nums.length === 1) return [nums[0], nums[0], nums[0], nums[0]];
      return [0, 0, 0, 0];
    }
    if (typeof raw === "string") {
      const parts = raw.trim().split(/\s+/).map((p) => Math.max(0, parsePx(p, 0) ?? 0));
      if (parts.length >= 4) return [parts[0], parts[1], parts[2], parts[3]];
      if (parts.length === 2) return [parts[0], parts[1], parts[0], parts[1]];
      if (parts.length === 1) return [parts[0], parts[0], parts[0], parts[0]];
    }
    return [0, 0, 0, 0];
  }
  function parseBoxShadow(raw, scale = 1) {
    if (typeof raw !== "string") return [];
    const s = raw.trim();
    if (!s || s === "none") return [];
    const segments = s.split(/,(?![^()]*\))/).slice(0, 6);
    const out = [];
    for (const seg of segments) {
      const clean = seg.trim();
      if (!clean) continue;
      const isInset = /\binset\b/i.test(clean);
      const noInset = clean.replace(/\binset\b/gi, "").trim();
      const colorMatch = noInset.match(/(?:rgba?|hsla?|color)\([^)]+\)|#[0-9a-f]{3,8}/i);
      const parsedColor = colorMatch ? parseCssColor(colorMatch[0]) : { r: 0, g: 0, b: 0, a: 0.16 };
      if (parsedColor && parsedColor.a <= 1e-3) continue;
      const withoutColor = colorMatch ? noInset.replace(colorMatch[0], "").trim() : noInset;
      const nums = withoutColor.split(/\s+/).map((t) => parsePx(t)).filter((n) => typeof n === "number" && Number.isFinite(n));
      if (nums.length >= 2) {
        out.push({
          type: isInset ? "INNER_SHADOW" : "DROP_SHADOW",
          color: parsedColor || { r: 0, g: 0, b: 0, a: 0.16 },
          offset: { x: nums[0] * scale, y: nums[1] * scale },
          radius: Math.max(0, (nums[2] ?? 0) * scale),
          spread: (nums[3] ?? 0) * scale,
          visible: true,
          blendMode: "NORMAL"
        });
      }
    }
    return out;
  }
  function parsePrimaryFontFamilies(fontFamily) {
    const generic = /* @__PURE__ */ new Set([
      "sans-serif",
      "serif",
      "monospace",
      "cursive",
      "fantasy",
      "system-ui",
      "ui-sans-serif",
      "ui-serif",
      "ui-monospace",
      "-apple-system",
      "blinkmacsystemfont",
      "segoe ui"
    ]);
    const out = [];
    if (typeof fontFamily === "string") {
      for (const part of fontFamily.split(",")) {
        const clean = part.replace(/['"]/g, "").trim();
        if (!clean || generic.has(clean.toLowerCase()) || out.includes(clean)) continue;
        out.push(clean);
      }
    }
    if (!out.includes("Inter")) out.push("Inter");
    return out;
  }
  function parseFontWeightStyleCandidates(weight, fontStyle) {
    const isItalic = String(fontStyle || "").toLowerCase().includes("italic");
    const wStr = String(weight ?? "").trim().toLowerCase();
    const num = Number(weight);
    let base;
    if (Number.isFinite(num) && num >= 900) {
      base = ["Black", "Extra Bold", "Bold", "Semi Bold", "Medium", "Regular"];
    } else if (Number.isFinite(num) && num >= 800) {
      base = ["Extra Bold", "Black", "Bold", "Semi Bold", "Medium", "Regular"];
    } else if (wStr === "bold" || Number.isFinite(num) && num >= 700) {
      base = ["Bold", "Semi Bold", "Medium", "Regular"];
    } else if (wStr.includes("semi") || Number.isFinite(num) && num >= 600) {
      base = ["Semi Bold", "Bold", "Medium", "Regular"];
    } else if (wStr === "medium" || Number.isFinite(num) && num >= 500) {
      base = ["Medium", "Regular", "Semi Bold"];
    } else if (wStr === "light" || Number.isFinite(num) && num > 0 && num <= 350) {
      base = num <= 150 ? ["Thin", "Extra Light", "Light", "Regular"] : num <= 250 ? ["Extra Light", "Light", "Thin", "Regular"] : ["Light", "Regular"];
    } else {
      base = ["Regular"];
    }
    if (!isItalic) return base;
    const withItalic = [];
    for (const s of base) {
      withItalic.push(s === "Regular" ? "Italic" : `${s} Italic`);
    }
    return [...withItalic, ...base];
  }
  function parseRadii(style, scale = 1) {
    if (!style) return [0, 0, 0, 0];
    if (Array.isArray(style.radii) && style.radii.length >= 4) {
      return [
        Math.max(0, Math.round(style.radii[0] * scale)),
        Math.max(0, Math.round(style.radii[1] * scale)),
        Math.max(0, Math.round(style.radii[2] * scale)),
        Math.max(0, Math.round(style.radii[3] * scale))
      ];
    }
    const r = Math.round(parseBorderRadius(style.borderRadius) * scale);
    return [r, r, r, r];
  }
  function parseBorders(style, scale = 1) {
    if (!style) return null;
    const b = style.borders;
    if (b) {
      const sides = [b.top, b.right, b.bottom, b.left];
      const active = sides.find((s) => s && s.width > 0 && s.color);
      if (active) {
        const paint3 = cssColorToSolidPaint(active.color);
        if (paint3) {
          const stName = String(active.style || "solid").toLowerCase();
          const dashPattern = stName === "dashed" ? [Math.max(3, Math.round(active.width * 3 * scale)), Math.max(2, Math.round(active.width * 2 * scale))] : stName === "dotted" ? [Math.max(1, Math.round(active.width * scale)), Math.max(2, Math.round(active.width * 2 * scale))] : void 0;
          return {
            paint: paint3,
            top: b.top && b.top.width > 0 ? Math.max(1, Math.round(b.top.width * scale)) : 0,
            right: b.right && b.right.width > 0 ? Math.max(1, Math.round(b.right.width * scale)) : 0,
            bottom: b.bottom && b.bottom.width > 0 ? Math.max(1, Math.round(b.bottom.width * scale)) : 0,
            left: b.left && b.left.width > 0 ? Math.max(1, Math.round(b.left.width * scale)) : 0,
            dashPattern,
            strokeAlign: "INSIDE"
          };
        }
      }
    }
    const paint2 = cssColorToSolidPaint(style.borderColor);
    const w = parsePx(style.borderWidth, 0) ?? 0;
    if (paint2 && w > 0) {
      const scaled = Math.max(1, Math.round(w * scale));
      return { paint: paint2, top: scaled, right: scaled, bottom: scaled, left: scaled, strokeAlign: "INSIDE" };
    }
    if (style.outline && style.outline.width > 0 && style.outline.color) {
      const oPaint = cssColorToSolidPaint(style.outline.color);
      if (oPaint) {
        const scaled = Math.max(1, Math.round(style.outline.width * scale));
        const stName = String(style.outline.style || "solid").toLowerCase();
        return {
          paint: oPaint,
          top: scaled,
          right: scaled,
          bottom: scaled,
          left: scaled,
          dashPattern: stName === "dashed" ? [scaled * 3, scaled * 2] : stName === "dotted" ? [scaled, scaled * 2] : void 0,
          strokeAlign: "OUTSIDE"
        };
      }
    }
    return null;
  }
  function splitCssArgs(body) {
    const args = [];
    let depth = 0;
    let cur = "";
    for (const ch of body) {
      if (ch === "(") depth++;
      if (ch === ")") depth--;
      if (ch === "," && depth === 0) {
        args.push(cur.trim());
        cur = "";
      } else {
        cur += ch;
      }
    }
    if (cur.trim()) args.push(cur.trim());
    return args;
  }
  function parseColorStops(rawStops) {
    const colorStops = [];
    rawStops.forEach((tok, idx) => {
      const cMatch = tok.match(/(?:rgba?|hsla?|color)\([^)]+\)|#[0-9a-f]{3,8}|[a-z]+/i);
      const c = cMatch ? parseCssColor(cMatch[0]) : null;
      if (!c) return;
      const pctMatch = tok.match(/(\d+(?:\.\d+)?)%/);
      const pos = pctMatch ? Math.max(0, Math.min(1, parseFloat(pctMatch[1]) / 100)) : rawStops.length > 1 ? idx / (rawStops.length - 1) : 0;
      colorStops.push({ position: pos, color: { r: c.r, g: c.g, b: c.b, a: c.a } });
    });
    return colorStops;
  }
  function parseCssGradient(raw) {
    if (typeof raw !== "string") return null;
    const s = raw.trim();
    const radialMatch = s.match(/^(?:repeating-)?radial-gradient\(([\s\S]+)\)$/i);
    if (radialMatch) {
      const args2 = splitCssArgs(radialMatch[1]);
      if (args2.length < 2) return null;
      let stopStart = 0;
      let cx = 0.5;
      let cy = 0.5;
      const first2 = args2[0].toLowerCase();
      if (!/(?:rgba?|hsla?|color)\(|^#[0-9a-f]{3,8}/i.test(first2) && !NAMED_COLORS[first2.split(/\s+/)[0]]) {
        stopStart = 1;
        const atMatch = first2.match(/\bat\s+([^\s]+)(?:\s+([^\s]+))?/i);
        if (atMatch) {
          const mapCoord = (tok, axis) => {
            if (tok === "left" || tok === "top") return 0;
            if (tok === "right" || tok === "bottom") return 1;
            if (tok === "center") return 0.5;
            if (tok.endsWith("%")) return Math.max(0, Math.min(1, parseFloat(tok) / 100));
            return axis === "x" ? 0.5 : 0.5;
          };
          cx = mapCoord(atMatch[1], "x");
          cy = atMatch[2] ? mapCoord(atMatch[2], "y") : 0.5;
        }
      }
      const stops = parseColorStops(args2.slice(stopStart));
      if (stops.length < 2) {
        return stops[0] ? { type: "SOLID", color: { r: stops[0].color.r, g: stops[0].color.g, b: stops[0].color.b }, opacity: stops[0].color.a } : null;
      }
      return {
        type: "GRADIENT_RADIAL",
        gradientStops: stops,
        gradientTransform: [
          [1, 0, 0.5 - cx],
          [0, 1, 0.5 - cy]
        ]
      };
    }
    const conicMatch = s.match(/^(?:repeating-)?conic-gradient\(([\s\S]+)\)$/i);
    if (conicMatch) {
      const args2 = splitCssArgs(conicMatch[1]);
      const first2 = args2[0]?.toLowerCase() || "";
      const hasPrefix = first2.startsWith("from ") || first2.includes(" at ");
      const stops = parseColorStops(args2.slice(hasPrefix ? 1 : 0));
      if (stops.length >= 2) {
        return {
          type: "GRADIENT_ANGULAR",
          gradientStops: stops,
          gradientTransform: [
            [1, 0, 0],
            [0, 1, 0]
          ]
        };
      }
    }
    const match = s.match(/^(?:repeating-)?linear-gradient\(([\s\S]+)\)$/i);
    if (!match) {
      const colMatch = s.match(/(?:rgba?|hsla?|color)\([^)]+\)|#[0-9a-f]{3,8}/i);
      return colMatch ? cssColorToSolidPaint(colMatch[0]) : null;
    }
    const args = splitCssArgs(match[1]);
    if (args.length < 2) return null;
    let deg = 180;
    let stopStartIdx = 0;
    const first = args[0].toLowerCase();
    if (first.endsWith("deg")) {
      const parsedDeg = parseFloat(first);
      if (Number.isFinite(parsedDeg)) deg = parsedDeg;
      stopStartIdx = 1;
    } else if (first.startsWith("to ")) {
      if (first.includes("right") && first.includes("bottom")) deg = 135;
      else if (first.includes("right") && first.includes("top")) deg = 45;
      else if (first.includes("left") && first.includes("bottom")) deg = 225;
      else if (first.includes("left") && first.includes("top")) deg = 315;
      else if (first.includes("right")) deg = 90;
      else if (first.includes("left")) deg = 270;
      else if (first.includes("top")) deg = 0;
      stopStartIdx = 1;
    }
    const colorStops = parseColorStops(args.slice(stopStartIdx));
    if (colorStops.length < 2) return colorStops[0] ? { type: "SOLID", color: { r: colorStops[0].color.r, g: colorStops[0].color.g, b: colorStops[0].color.b }, opacity: colorStops[0].color.a } : null;
    const rad = deg * Math.PI / 180;
    const dx = Math.sin(rad);
    const dy = -Math.cos(rad);
    const x0 = 0.5 - 0.5 * dx - 0.5 * dy;
    const y0 = 0.5 + 0.5 * dy - 0.5 * dx;
    return {
      type: "GRADIENT_LINEAR",
      gradientStops: colorStops,
      gradientTransform: [
        [dx, dy, x0],
        [-dy, dx, y0]
      ]
    };
  }
  function parseBlurEffect(raw, type, scale = 1) {
    if (typeof raw !== "string") return null;
    const m = raw.match(/blur\(\s*([\d.]+)px\s*\)/i);
    if (!m) return null;
    const radius = Math.max(0, parseFloat(m[1]) * scale);
    if (!Number.isFinite(radius) || radius <= 0.1) return null;
    return {
      type,
      blurType: "NORMAL",
      radius,
      visible: true
    };
  }
  function parseBlendMode(raw) {
    if (typeof raw !== "string") return null;
    return BLEND_MODE_MAP[raw.trim().toLowerCase()] || null;
  }
  function inferAutoLayout(node, scale = 1) {
    const st = node.style || {};
    const disp = String(st.display || "").toLowerCase();
    const children = node.children || [];
    if (disp !== "flex" && disp !== "inline-flex") return null;
    if (children.length === 0) return null;
    const dir = String(st.flexDirection || "row").toLowerCase();
    if (dir !== "row" && dir !== "column") return null;
    for (const child of children) {
      const pos = String(child.style?.position || "").toLowerCase();
      if (pos === "absolute" || pos === "fixed" || child.pseudo || child.marker || child.transform && child.transform.rotation) {
        return null;
      }
      if (child.bounds.width <= 0 && child.bounds.height <= 0) return null;
    }
    const wrap = String(st.flexWrap || "").toLowerCase() === "wrap";
    const isRow = dir === "row";
    if (!wrap && children.length > 1) {
      for (let i = 1; i < children.length; i++) {
        const prev = children[i - 1].bounds;
        const curr = children[i].bounds;
        if (isRow) {
          if (curr.x + 2 < prev.x + prev.width) return null;
        } else {
          if (curr.y + 2 < prev.y + prev.height) return null;
        }
      }
    }
    const rawGap = isRow ? parsePx(st.columnGap ?? st.gap, void 0) : parsePx(st.rowGap ?? st.gap, void 0);
    let gap = rawGap !== void 0 ? Math.max(0, Math.round(rawGap * scale)) : 0;
    if (rawGap === void 0 && children.length > 1 && !wrap) {
      const diffs = [];
      for (let i = 1; i < children.length; i++) {
        const prev = children[i - 1].bounds;
        const curr = children[i].bounds;
        const d = isRow ? curr.x - (prev.x + prev.width) : curr.y - (prev.y + prev.height);
        diffs.push(Math.max(0, Math.round(d * scale)));
      }
      gap = diffs[0] ?? 0;
    }
    const rawPad = parsePadding(st.padding);
    const scaledPad = [
      Math.round(rawPad[0] * scale),
      Math.round(rawPad[1] * scale),
      Math.round(rawPad[2] * scale),
      Math.round(rawPad[3] * scale)
    ];
    const jc = String(st.justifyContent || "flex-start").toLowerCase();
    let primaryAxisAlignItems = "MIN";
    if (jc === "center") primaryAxisAlignItems = "CENTER";
    else if (jc === "flex-end" || jc === "end") primaryAxisAlignItems = "MAX";
    else if (jc === "space-between") primaryAxisAlignItems = "SPACE_BETWEEN";
    const ai = String(st.alignItems || "stretch").toLowerCase();
    let counterAxisAlignItems = "MIN";
    if (ai === "center") counterAxisAlignItems = "CENTER";
    else if (ai === "flex-end" || ai === "end") counterAxisAlignItems = "MAX";
    return {
      layoutMode: isRow ? "HORIZONTAL" : "VERTICAL",
      gap,
      padding: scaledPad,
      primaryAxisAlignItems,
      counterAxisAlignItems,
      wrap
    };
  }
  function shouldApplyAutoLayout(node, auto, scale = 1) {
    const st = node.style || {};
    const children = node.children || [];
    if (children.length === 0) return false;
    if (auto.wrap && children.length > 1) return false;
    const jc = String(st.justifyContent || "flex-start").toLowerCase();
    if (jc.includes("around") || jc.includes("evenly")) return false;
    const isRow = auto.layoutMode === "HORIZONTAL";
    const tol = 3;
    const pw = node.bounds.width * scale;
    const ph = node.bounds.height * scale;
    const [pt, pr, pb, pl] = auto.padding;
    if (children.length > 1 && auto.primaryAxisAlignItems === "MIN") {
      const firstStart = (isRow ? children[0].bounds.x : children[0].bounds.y) * scale;
      const expectedStart = isRow ? pl : pt;
      if (Math.abs(firstStart - expectedStart) > tol) return false;
      for (let i = 1; i < children.length; i++) {
        const prev = children[i - 1].bounds;
        const curr = children[i].bounds;
        const actualGap = isRow ? (curr.x - (prev.x + prev.width)) * scale : (curr.y - (prev.y + prev.height)) * scale;
        if (Math.abs(actualGap - auto.gap) > tol) return false;
      }
    } else if (children.length >= 1 && (auto.primaryAxisAlignItems === "CENTER" || auto.primaryAxisAlignItems === "MAX")) {
      let sum = 0;
      for (const c of children) {
        sum += (isRow ? c.bounds.width : c.bounds.height) * scale;
      }
      sum += auto.gap * Math.max(0, children.length - 1);
      const avail = isRow ? pw - pl - pr : ph - pt - pb;
      const expectedFirst = auto.primaryAxisAlignItems === "CENTER" ? (isRow ? pl : pt) + (avail - sum) / 2 : (isRow ? pw - pr : ph - pb) - sum;
      const actualFirst = (isRow ? children[0].bounds.x : children[0].bounds.y) * scale;
      if (Math.abs(actualFirst - expectedFirst) > tol + 2) return false;
    } else if (children.length >= 2 && auto.primaryAxisAlignItems === "SPACE_BETWEEN") {
      const firstActual = (isRow ? children[0].bounds.x : children[0].bounds.y) * scale;
      const expectedFirst = isRow ? pl : pt;
      if (Math.abs(firstActual - expectedFirst) > tol + 2) return false;
      if (children.length > 2) return false;
    }
    for (const c of children) {
      const cCross = (isRow ? c.bounds.y : c.bounds.x) * scale;
      const cSize = (isRow ? c.bounds.height : c.bounds.width) * scale;
      const pCrossStart = isRow ? pt : pl;
      const pCrossEnd = isRow ? pb : pr;
      const pSize = isRow ? ph : pw;
      let expected = pCrossStart;
      if (auto.counterAxisAlignItems === "CENTER") {
        expected = pCrossStart + (pSize - pCrossStart - pCrossEnd - cSize) / 2;
      } else if (auto.counterAxisAlignItems === "MAX") {
        expected = pSize - pCrossEnd - cSize;
      }
      if (Math.abs(cCross - expected) > tol + 2) return false;
    }
    return true;
  }
  var NAMED_COLORS, BLEND_MODE_MAP;
  var init_styleMappers = __esm({
    "src/websiteCapture/styleMappers.ts"() {
      "use strict";
      NAMED_COLORS = {
        black: { r: 0, g: 0, b: 0, a: 1 },
        white: { r: 1, g: 1, b: 1, a: 1 },
        red: { r: 1, g: 0, b: 0, a: 1 },
        green: { r: 0, g: 128 / 255, b: 0, a: 1 },
        blue: { r: 0, g: 0, b: 1, a: 1 },
        gray: { r: 128 / 255, g: 128 / 255, b: 128 / 255, a: 1 },
        grey: { r: 128 / 255, g: 128 / 255, b: 128 / 255, a: 1 },
        transparent: { r: 0, g: 0, b: 0, a: 0 }
      };
      BLEND_MODE_MAP = {
        multiply: "MULTIPLY",
        screen: "SCREEN",
        overlay: "OVERLAY",
        darken: "DARKEN",
        lighten: "LIGHTEN",
        "color-dodge": "COLOR_DODGE",
        "color-burn": "COLOR_BURN",
        "hard-light": "HARD_LIGHT",
        "soft-light": "SOFT_LIGHT",
        difference: "DIFFERENCE",
        exclusion: "EXCLUSION",
        hue: "HUE",
        saturation: "SATURATION",
        color: "COLOR",
        luminosity: "LUMINOSITY"
      };
    }
  });

  // src/websiteCapture/types.ts
  var CAPTURE_FORMAT, CAPTURE_SUPPORTED_VERSIONS, MAX_CAPTURE_NODES, MAX_CAPTURE_DEPTH, MAX_CAPTURE_BYTES;
  var init_types2 = __esm({
    "src/websiteCapture/types.ts"() {
      "use strict";
      CAPTURE_FORMAT = "component-shelf-site-capture";
      CAPTURE_SUPPORTED_VERSIONS = [1, 2];
      MAX_CAPTURE_NODES = 6e4;
      MAX_CAPTURE_DEPTH = 150;
      MAX_CAPTURE_BYTES = 100 * 1024 * 1024;
    }
  });

  // src/websiteCapture/validateCapture.ts
  function isRecord(v) {
    return Boolean(v) && typeof v === "object" && !Array.isArray(v);
  }
  function isFiniteNonNeg(v) {
    return typeof v === "number" && Number.isFinite(v) && v >= 0;
  }
  function isFiniteNum(v) {
    return typeof v === "number" && Number.isFinite(v);
  }
  function deriveNodeDisplayName(node, fallbackIndex = 0) {
    const explicit = typeof node.name === "string" ? node.name.trim() : "";
    if (explicit) return explicit.slice(0, 80);
    if (node.type === "text" && typeof node.text === "string" && node.text.trim()) {
      return node.text.trim().replace(/\s+/g, " ").slice(0, 48);
    }
    if (node.type === "image" && node.asset && node.asset.kind === "image" && node.asset.alt) {
      return `Image \xB7 ${node.asset.alt.slice(0, 40)}`;
    }
    const tag = typeof node.tag === "string" && node.tag ? node.tag : node.type || "layer";
    const idAttr = typeof node.idAttribute === "string" && node.idAttribute ? `#${node.idAttribute}` : "";
    const clsAttr = !idAttr && typeof node.className === "string" && node.className.trim() ? `.${node.className.trim().split(/\s+/)[0]}` : "";
    const id = typeof node.id === "string" && node.id ? "" : `-${fallbackIndex}`;
    return `${tag}${idAttr}${clsAttr}${id}`.slice(0, 80);
  }
  function validateCapture(raw) {
    const errors = [];
    const warnings = [];
    const stats = {
      nodeCount: 0,
      maxDepth: 0,
      containerCount: 0,
      textCount: 0,
      imageCount: 0,
      svgCount: 0,
      embeddedAssetCount: 0
    };
    const outline2 = [];
    if (!isRecord(raw)) {
      return {
        valid: false,
        errors: ["Capture JSON must be an object at the top level."],
        warnings,
        stats,
        outline: outline2
      };
    }
    if (raw.format !== CAPTURE_FORMAT) {
      errors.push(`Unsupported format "${String(raw.format ?? "")}". Expected "${CAPTURE_FORMAT}".`);
    }
    if (typeof raw.version !== "number" || !CAPTURE_SUPPORTED_VERSIONS.includes(raw.version)) {
      errors.push(
        `Unsupported capture version "${String(raw.version ?? "")}". Supported versions: ${CAPTURE_SUPPORTED_VERSIONS.join(", ")}.`
      );
    }
    if (!isRecord(raw.source)) {
      errors.push('Missing required "source" metadata object.');
    } else {
      if (typeof raw.source.url !== "string" || !raw.source.url.trim()) {
        warnings.push('Capture "source.url" is missing; external asset relative paths may fail.');
      }
      if (typeof raw.source.title !== "string" || !raw.source.title.trim()) {
        warnings.push('Capture "source.title" is missing; defaulting root frame name.');
      }
    }
    if (!isRecord(raw.canvas) || !isFiniteNum(raw.canvas.width) || !isFiniteNum(raw.canvas.height) || raw.canvas.width <= 0 || raw.canvas.height <= 0) {
      errors.push('Invalid "canvas" dimensions: width and height must be positive finite numbers.');
    }
    const assetsMap = isRecord(raw.assets) ? raw.assets : void 0;
    if (assetsMap) {
      for (const entry of Object.values(assetsMap)) {
        if (entry && typeof entry.dataUri === "string" && entry.dataUri.startsWith("data:")) {
          stats.embeddedAssetCount += 1;
        }
      }
    }
    if (!isRecord(raw.document)) {
      errors.push('Missing required "document" root node.');
      return { valid: false, errors, warnings, stats, outline: outline2 };
    }
    const seenIds = /* @__PURE__ */ new Set();
    let limitExceeded = false;
    let depthExceeded = false;
    function walk(node, path, depth) {
      if (errors.length >= 25) return;
      if (depth > MAX_CAPTURE_DEPTH) {
        if (!depthExceeded) {
          depthExceeded = true;
          errors.push(`Nesting depth exceeds maximum supported limit (${MAX_CAPTURE_DEPTH} levels) at ${path}.`);
        }
        return;
      }
      if (!isRecord(node)) {
        errors.push(`Invalid node at ${path}: expected an object.`);
        return;
      }
      stats.nodeCount += 1;
      if (depth > stats.maxDepth) stats.maxDepth = depth;
      if (stats.nodeCount > MAX_CAPTURE_NODES) {
        if (!limitExceeded) {
          limitExceeded = true;
          errors.push(`Capture has over ${MAX_CAPTURE_NODES} nodes. Split or capture a section to stay within safe Figma import limits.`);
        }
        return;
      }
      const type = node.type;
      if (!VALID_TYPES.has(type)) {
        errors.push(
          `Unsupported node type "${String(node.type ?? "")}" at ${path}. Allowed: ${Array.from(VALID_TYPES).join(", ")}.`
        );
      } else {
        if (type === "container" || type === "iframe" || type === "input") stats.containerCount += 1;
        else if (type === "text") stats.textCount += 1;
        else if (type === "image" || type === "video" || type === "canvas") stats.imageCount += 1;
        else if (type === "svg") stats.svgCount += 1;
      }
      if (typeof node.id !== "string" || !node.id.trim()) {
        warnings.push(`Node at ${path} is missing a string "id".`);
      } else if (seenIds.has(node.id)) {
        warnings.push(`Duplicate node id "${node.id}" at ${path}.`);
      } else {
        seenIds.add(node.id);
      }
      if (!isRecord(node.bounds)) {
        errors.push(`Missing "bounds" object on node at ${path}.`);
      } else {
        const b = node.bounds;
        if (!isFiniteNum(b.x) || !isFiniteNum(b.y) || !isFiniteNonNeg(b.width) || !isFiniteNonNeg(b.height)) {
          errors.push(
            `Invalid bounds at ${path}: x/y must be finite and width/height must be finite non-negative numbers.`
          );
        }
      }
      if (type === "image" || type === "video" || type === "canvas") {
        const url = isRecord(node.asset) && typeof node.asset.url === "string" ? node.asset.url.trim() : "";
        if (!url) {
          if (warnings.length < 15) {
            warnings.push(`Media node at ${path} has no usable URL; a placeholder frame will be created.`);
          }
        } else {
          const embedded = assetsMap && assetsMap[url];
          const hasEmbeddedData = Boolean(embedded && typeof embedded.dataUri === "string" && embedded.dataUri.startsWith("data:"));
          if (!hasEmbeddedData && !/^https?:\/\//i.test(url) && !/^data:image\//i.test(url)) {
            if (warnings.length < 15) {
              warnings.push(`Unsupported media URI on node at ${path}; placeholder will be created unless embedded.`);
            }
          }
        }
      }
      if (type === "svg") {
        if (!isRecord(node.asset) || node.asset.kind !== "svg" || typeof node.asset.markup !== "string" || !node.asset.markup.includes("<svg")) {
          if (warnings.length < 15) {
            warnings.push(`SVG node at ${path} is missing valid <svg> markup; a placeholder frame will be created.`);
          }
        }
      }
      if (depth <= 2 && outline2.length < 40 && isRecord(node.bounds)) {
        const w = isFiniteNum(node.bounds.width) ? Math.round(node.bounds.width) : 0;
        const h = isFiniteNum(node.bounds.height) ? Math.round(node.bounds.height) : 0;
        outline2.push({
          id: typeof node.id === "string" ? node.id : path,
          type: VALID_TYPES.has(type) ? type : "container",
          name: deriveNodeDisplayName(node),
          depth,
          dimensions: `${w}\xD7${h}`
        });
      }
      if (node.children !== void 0) {
        if (!Array.isArray(node.children)) {
          errors.push(`Invalid "children" on node at ${path}: expected an array.`);
          return;
        }
        for (let i = 0; i < node.children.length; i++) {
          walk(node.children[i], `${path}.children[${i}]`, depth + 1);
          if (limitExceeded || errors.length >= 25) break;
        }
      }
    }
    walk(raw.document, "document", 0);
    if (stats.nodeCount > 5e3 && errors.length === 0) {
      warnings.push(
        `Deep capture (${stats.nodeCount.toLocaleString()} nodes): import will stream in async batches to keep Figma responsive.`
      );
    }
    return {
      valid: errors.length === 0,
      errors,
      warnings,
      stats,
      outline: outline2
    };
  }
  var VALID_TYPES;
  var init_validateCapture = __esm({
    "src/websiteCapture/validateCapture.ts"() {
      "use strict";
      init_types2();
      VALID_TYPES = /* @__PURE__ */ new Set([
        "container",
        "text",
        "image",
        "svg",
        "video",
        "canvas",
        "iframe",
        "input"
      ]);
    }
  });

  // src/websiteCapture/buildFigmaNodes.ts
  function generateUniqueFrameName(page, title) {
    const base = `Capture: ${title.trim() || "Website"}`.slice(0, 72);
    const existing = new Set(page.children.map((n) => n.name));
    if (!existing.has(base)) return base;
    let suffix = 2;
    while (existing.has(`${base} (${suffix})`)) suffix += 1;
    return `${base} (${suffix})`;
  }
  function countTotalNodes(node, depth = 0) {
    if (depth > MAX_CAPTURE_DEPTH) return 0;
    let total = 1;
    for (const child of node.children || []) {
      total += countTotalNodes(child, depth + 1);
      if (total >= MAX_CAPTURE_NODES) return MAX_CAPTURE_NODES;
    }
    return total;
  }
  function applyRadiiToNode(node, radii) {
    const [tl, tr, br, bl] = radii;
    if (tl === tr && tr === br && br === bl) {
      node.cornerRadius = tl;
    } else {
      node.topLeftRadius = tl;
      node.topRightRadius = tr;
      node.bottomRightRadius = br;
      node.bottomLeftRadius = bl;
    }
  }
  function applyBordersToNode(node, border) {
    if (!border || !border.paint) return;
    node.strokes = [border.paint];
    try {
      node.strokeAlign = border.strokeAlign || "INSIDE";
    } catch {
    }
    if (border.dashPattern && "dashPattern" in node) {
      try {
        node.dashPattern = border.dashPattern;
      } catch {
      }
    }
    const { top, right, bottom, left } = border;
    if (top === right && right === bottom && bottom === left) {
      node.strokeWeight = top;
    } else {
      try {
        node.strokeTopWeight = top;
        node.strokeRightWeight = right;
        node.strokeBottomWeight = bottom;
        node.strokeLeftWeight = left;
      } catch {
        node.strokeWeight = Math.max(top, right, bottom, left);
      }
    }
  }
  function applyCenterRotation(node, x, y, w, h, cssRotDeg) {
    if (typeof cssRotDeg !== "number" || !Number.isFinite(cssRotDeg) || Math.abs(cssRotDeg) < 0.5) {
      node.x = x;
      node.y = y;
      return;
    }
    const figmaDeg = -cssRotDeg;
    try {
      node.rotation = figmaDeg;
      const rad = figmaDeg * Math.PI / 180;
      const cos = Math.cos(rad);
      const sin = Math.sin(rad);
      const cx = x + w / 2;
      const cy = y + h / 2;
      const dx = w / 2 * cos + h / 2 * sin;
      const dy = -(w / 2) * sin + h / 2 * cos;
      node.x = Math.round(cx - dx);
      node.y = Math.round(cy - dy);
    } catch {
      node.x = x;
      node.y = y;
    }
  }
  function createPlaceholderFrame(node, label, fillRgb, scale) {
    const frame = figma.createFrame();
    frame.name = deriveNodeDisplayName(node);
    frame.layoutMode = "VERTICAL";
    frame.primaryAxisSizingMode = "FIXED";
    frame.counterAxisSizingMode = "FIXED";
    frame.primaryAxisAlignItems = "CENTER";
    frame.counterAxisAlignItems = "CENTER";
    frame.paddingTop = 4;
    frame.paddingBottom = 4;
    frame.paddingLeft = 6;
    frame.paddingRight = 6;
    const w = Math.max(12, Math.round((node.bounds.width || 120) * scale));
    const h = Math.max(12, Math.round((node.bounds.height || 64) * scale));
    frame.resize(w, h);
    applyRadiiToNode(frame, parseRadii(node.style, scale));
    frame.fills = [{ type: "SOLID", color: fillRgb, opacity: 0.7 }];
    frame.strokes = [{ type: "SOLID", color: { r: 0.72, g: 0.74, b: 0.78 }, opacity: 1 }];
    frame.strokeWeight = 1;
    const msg = figma.createText();
    frame.appendChild(msg);
    msg.fontName = { family: "Inter", style: "Regular" };
    msg.fontSize = 10;
    msg.characters = label.slice(0, 80);
    msg.fills = [{ type: "SOLID", color: { r: 0.35, g: 0.38, b: 0.42 }, opacity: 1 }];
    msg.textAlignHorizontal = "CENTER";
    msg.resize(Math.max(8, frame.width - 12), 14);
    msg.textAutoResize = "HEIGHT";
    return frame;
  }
  function appendControlDecoration(frame, control, w, h) {
    const accent = cssColorToSolidPaint(control.accent) || {
      type: "SOLID",
      color: { r: 0.05, g: 0.5, b: 0.98 },
      opacity: 1
    };
    if (control.kind === "checkbox" || control.kind === "radio") {
      frame.cornerRadius = control.kind === "radio" ? Math.max(99, h) : 4;
      if (control.checked) {
        frame.fills = [accent];
        const dot = figma.createFrame();
        frame.appendChild(dot);
        dot.name = control.kind === "radio" ? "Selected Dot" : "Check Mark";
        const sz = Math.max(4, Math.round(Math.min(w, h) * 0.45));
        dot.resize(sz, sz);
        dot.cornerRadius = control.kind === "radio" ? 99 : 2;
        dot.fills = [{ type: "SOLID", color: { r: 1, g: 1, b: 1 }, opacity: 1 }];
        dot.x = Math.round((w - sz) / 2);
        dot.y = Math.round((h - sz) / 2);
      }
    } else if (control.kind === "range") {
      const min = Number(control.min || 0);
      const max = Number(control.max || 100);
      const val = Number(control.value ?? (min + max) / 2);
      const pct = max > min ? Math.max(0, Math.min(1, (val - min) / (max - min))) : 0.5;
      const track = figma.createRectangle();
      frame.appendChild(track);
      track.name = "Slider Track";
      track.resize(w, 4);
      track.cornerRadius = 99;
      track.fills = [{ type: "SOLID", color: { r: 0.85, g: 0.86, b: 0.89 }, opacity: 1 }];
      track.x = 0;
      track.y = Math.round((h - 4) / 2);
      const thumb = figma.createEllipse();
      frame.appendChild(thumb);
      thumb.name = "Slider Thumb";
      thumb.resize(14, 14);
      thumb.fills = [accent];
      thumb.x = Math.round(Math.max(0, w - 14) * pct);
      thumb.y = Math.round((h - 14) / 2);
    }
  }
  async function importWebsiteCapture(payload, onProgress, options = {}) {
    const warnings = [];
    const dpr = payload.version >= 2 && options.normalizeDpr !== false && payload.canvas.devicePixelRatio && payload.canvas.devicePixelRatio > 0 ? payload.canvas.devicePixelRatio : 1;
    const scale = 1 / dpr;
    const assetLoader = createAssetLoader(payload.assets);
    const loadedFonts = /* @__PURE__ */ new Map();
    async function resolveFont(fontFamily, fontWeight, fontStyle) {
      const families = parsePrimaryFontFamilies(fontFamily);
      const styles = parseFontWeightStyleCandidates(fontWeight, fontStyle);
      const tryLoad = (family, style) => {
        const key = `${family}::${style}`;
        let p = loadedFonts.get(key);
        if (!p) {
          p = figma.loadFontAsync({ family, style }).then(() => ({ family, style })).catch(() => null);
          loadedFonts.set(key, p);
        }
        return p;
      };
      for (const fam of families) {
        for (const st of styles) {
          const ok = await tryLoad(fam, st);
          if (ok) return ok;
        }
        const reg = await tryLoad(fam, "Regular");
        if (reg) return reg;
      }
      for (const st of styles) {
        const interWeighted = await tryLoad("Inter", st);
        if (interWeighted) return interWeighted;
      }
      await tryLoad("Inter", "Regular");
      return { family: "Inter", style: "Regular" };
    }
    await resolveFont("Inter", "Regular");
    const totalNodes = Math.max(1, countTotalNodes(payload.document));
    let processed = 0;
    let importedLayers = 0;
    let importedImages = 0;
    let importedSvgs = 0;
    let skippedNodes = 0;
    let createdRoot = null;
    const emitProgress = (phase, detail) => {
      if (!onProgress) return;
      const percent = Math.min(99, Math.round(processed / totalNodes * 100));
      onProgress({ phase, processed, total: totalNodes, percent, detail });
    };
    async function buildNode(node, parent, isRoot = false) {
      processed += 1;
      if (processed > MAX_CAPTURE_NODES) {
        skippedNodes += 1;
        return null;
      }
      if (processed % 35 === 0) {
        emitProgress("nodes", `Importing ${deriveNodeDisplayName(node)}`);
        await new Promise((r) => setTimeout(r, 0));
      }
      const st = node.style || {};
      const w = Math.max(1, Math.round((node.bounds.width || (isRoot ? payload.canvas.width : 1)) * scale));
      const h = Math.max(1, Math.round((node.bounds.height || (isRoot ? payload.canvas.height : 1)) * scale));
      const x = Math.round((node.bounds.x || 0) * scale);
      const y = Math.round((node.bounds.y || 0) * scale);
      const opacityVal = parsePx(st.opacity, 1);
      const opacity = opacityVal !== void 0 ? Math.max(0, Math.min(1, opacityVal)) : 1;
      const blend = parseBlendMode(st.mixBlendMode);
      if (node.type === "text") {
        const content = (node.text ?? "").trim();
        if (!content) {
          skippedNodes += 1;
          return null;
        }
        const textNode = figma.createText();
        parent.appendChild(textNode);
        textNode.name = deriveNodeDisplayName(node);
        const resolvedFont = await resolveFont(st.fontFamilyStack || st.fontFamily, st.fontWeight, st.fontStyle);
        textNode.fontName = resolvedFont;
        const fontSize = Math.max(8, Math.min(200, Math.round((parsePx(st.fontSize, 14) ?? 14) * scale)));
        textNode.fontSize = fontSize;
        textNode.characters = node.text ?? content;
        const textFills = [];
        if (st.backgroundClip === "text" && Array.isArray(st.backgroundLayers)) {
          for (const layer of [...st.backgroundLayers].reverse()) {
            if (layer.kind === "gradient" && layer.value) {
              const grad = parseCssGradient(layer.value);
              if (grad) textFills.push(grad);
            } else if (layer.kind === "image" && layer.url) {
              const bgImg = await assetLoader.loadImage(layer.url);
              if (bgImg.ok && bgImg.kind === "image" && bgImg.imageHash) {
                textFills.push({
                  type: "IMAGE",
                  scaleMode: layer.size === "contain" ? "FIT" : "FILL",
                  imageHash: bgImg.imageHash
                });
                importedImages += 1;
              }
            }
          }
        }
        if (textFills.length > 0) {
          textNode.fills = textFills;
        } else {
          const textPaint = cssColorToSolidPaint(st.fill || st.color);
          textNode.fills = textPaint ? [textPaint] : [{ type: "SOLID", color: { r: 0.08, g: 0.08, b: 0.1 }, opacity: 1 }];
        }
        const align = String(st.textAlign || "left").toLowerCase();
        textNode.textAlignHorizontal = align === "center" ? "CENTER" : align === "right" ? "RIGHT" : "LEFT";
        if (st.textDecoration?.line) {
          const lineStr = st.textDecoration.line.toLowerCase();
          if (lineStr.includes("underline")) textNode.textDecoration = "UNDERLINE";
          else if (lineStr.includes("line-through")) textNode.textDecoration = "STRIKETHROUGH";
        }
        const lh = parsePx(st.lineHeight, void 0);
        if (lh && lh > 0) {
          textNode.lineHeight = { unit: "PIXELS", value: Math.max(8, Math.round(lh * scale)) };
        }
        const ls = parsePx(st.letterSpacing, void 0);
        if (ls !== void 0 && ls !== 0) {
          textNode.letterSpacing = { unit: "PIXELS", value: Number((ls * scale).toFixed(2)) };
        }
        const textShadows = parseBoxShadow(st.textShadow, scale);
        if (textShadows.length > 0 && "effects" in textNode) {
          try {
            textNode.effects = textShadows;
          } catch {
          }
        }
        textNode.opacity = opacity;
        if (blend && "blendMode" in textNode) {
          try {
            textNode.blendMode = blend;
          } catch {
          }
        }
        const singleLine = node.lines && node.lines.length <= 1 || st.whiteSpace === "nowrap";
        const padWidth = Math.max(6, Math.ceil(fontSize * 0.35));
        if (singleLine && align !== "center" && align !== "right") {
          textNode.resize(w + padWidth, Math.max(h, fontSize));
          textNode.textAutoResize = "WIDTH_AND_HEIGHT";
        } else {
          textNode.resize(w + padWidth, Math.max(h, fontSize));
          textNode.textAutoResize = "HEIGHT";
        }
        applyCenterRotation(textNode, x, y, w, h, node.transform?.rotation);
        importedLayers += 1;
        return textNode;
      }
      if (node.type === "image" || node.type === "video" || node.type === "canvas") {
        const imgAsset = node.asset && node.asset.kind === "image" ? node.asset : null;
        if (!imgAsset || !imgAsset.url) {
          warnings.push(`Placeholder inserted for "${deriveNodeDisplayName(node)}" (missing media URL).`);
          const placeholder = createPlaceholderFrame(node, `[${node.type}: ${deriveNodeDisplayName(node)}]`, {
            r: 0.93,
            g: 0.94,
            b: 0.96
          }, scale);
          parent.appendChild(placeholder);
          placeholder.x = x;
          placeholder.y = y;
          importedLayers += 1;
          return placeholder;
        }
        emitProgress("assets", `Loading ${imgAsset.alt || imgAsset.url.slice(0, 48)}`);
        const loaded = await assetLoader.loadImage(imgAsset.url);
        if (loaded.ok && loaded.kind === "svg" && loaded.svgMarkup) {
          try {
            const svgFrame = figma.createNodeFromSvg(loaded.svgMarkup);
            parent.appendChild(svgFrame);
            svgFrame.name = deriveNodeDisplayName(node);
            svgFrame.resize(w, h);
            svgFrame.opacity = opacity;
            svgFrame.x = x;
            svgFrame.y = y;
            importedLayers += 1;
            importedSvgs += 1;
            return svgFrame;
          } catch {
          }
        }
        if (!loaded.ok || !loaded.imageHash) {
          warnings.push(`Image failed (${loaded.reason || "fetch error"}): ${imgAsset.url.slice(0, 96)}`);
          const placeholder = createPlaceholderFrame(
            node,
            `[Image unavailable${imgAsset.alt ? `: ${imgAsset.alt}` : ""}]`,
            { r: 0.96, g: 0.94, b: 0.94 },
            scale
          );
          parent.appendChild(placeholder);
          placeholder.x = x;
          placeholder.y = y;
          importedLayers += 1;
          return placeholder;
        }
        const rect = figma.createRectangle();
        parent.appendChild(rect);
        rect.name = deriveNodeDisplayName(node);
        rect.resize(w, h);
        applyRadiiToNode(rect, parseRadii(st, scale));
        rect.opacity = opacity;
        rect.fills = [
          {
            type: "IMAGE",
            scaleMode: String(st.objectFit || "").toLowerCase() === "contain" ? "FIT" : "FILL",
            imageHash: loaded.imageHash
          }
        ];
        applyBordersToNode(rect, parseBorders(st, scale));
        const imgEffects = [...parseBoxShadow(st.boxShadow, scale)];
        if (imgEffects.length > 0 && "effects" in rect) {
          try {
            rect.effects = imgEffects;
          } catch {
          }
        }
        if (blend && "blendMode" in rect) {
          try {
            rect.blendMode = blend;
          } catch {
          }
        }
        applyCenterRotation(rect, x, y, w, h, node.transform?.rotation);
        importedLayers += 1;
        importedImages += 1;
        return rect;
      }
      if (node.type === "svg") {
        const svgAsset = node.asset && node.asset.kind === "svg" ? node.asset : null;
        const sanitized = sanitizeSvgMarkup(svgAsset?.markup);
        if (!sanitized.ok || !sanitized.svg) {
          warnings.push(`SVG fallback placeholder used for "${deriveNodeDisplayName(node)}" (${sanitized.reason || "invalid SVG"}).`);
          const placeholder = createPlaceholderFrame(node, `[SVG: ${deriveNodeDisplayName(node)}]`, {
            r: 0.94,
            g: 0.95,
            b: 0.98
          }, scale);
          parent.appendChild(placeholder);
          placeholder.x = x;
          placeholder.y = y;
          importedLayers += 1;
          return placeholder;
        }
        try {
          const svgFrame = figma.createNodeFromSvg(sanitized.svg);
          parent.appendChild(svgFrame);
          svgFrame.name = deriveNodeDisplayName(node);
          svgFrame.resize(w, h);
          svgFrame.opacity = opacity;
          if (blend && "blendMode" in svgFrame) {
            try {
              svgFrame.blendMode = blend;
            } catch {
            }
          }
          applyCenterRotation(svgFrame, x, y, w, h, node.transform?.rotation);
          importedLayers += 1;
          importedSvgs += 1;
          return svgFrame;
        } catch (err) {
          warnings.push(
            `SVG vector import failed for "${deriveNodeDisplayName(node)}": ${err instanceof Error ? err.message : "parse error"}`
          );
          const placeholder = createPlaceholderFrame(node, `[SVG fallback: ${deriveNodeDisplayName(node)}]`, {
            r: 0.95,
            g: 0.95,
            b: 0.97
          }, scale);
          parent.appendChild(placeholder);
          placeholder.x = x;
          placeholder.y = y;
          importedLayers += 1;
          return placeholder;
        }
      }
      if (node.type === "iframe" && node.crossOrigin) {
        warnings.push(`Cross-origin iframe placeholder created for "${deriveNodeDisplayName(node)}".`);
        const placeholder = createPlaceholderFrame(node, `[${deriveNodeDisplayName(node)}]`, {
          r: 0.95,
          g: 0.96,
          b: 0.98
        }, scale);
        parent.appendChild(placeholder);
        placeholder.x = x;
        placeholder.y = y;
        importedLayers += 1;
        return placeholder;
      }
      const frame = figma.createFrame();
      if (isRoot) {
        createdRoot = frame;
        frame.name = generateUniqueFrameName(figma.currentPage, payload.source.title);
      } else {
        frame.name = deriveNodeDisplayName(node);
      }
      parent.appendChild(frame);
      frame.resize(
        isRoot ? Math.max(w, Math.round(payload.canvas.width * scale)) : w,
        isRoot ? Math.max(h, Math.round(payload.canvas.height * scale)) : h
      );
      frame.opacity = opacity;
      frame.clipsContent = Boolean(st.clip) || String(st.overflow || "").toLowerCase() === "hidden" || isRoot;
      applyRadiiToNode(frame, parseRadii(st, scale));
      const fills = [];
      const bgPaint = cssColorToSolidPaint(st.backgroundColor);
      if (bgPaint) {
        fills.push(bgPaint);
      } else if (isRoot) {
        fills.push({ type: "SOLID", color: { r: 1, g: 1, b: 1 }, opacity: 1 });
      }
      if (Array.isArray(st.backgroundLayers)) {
        for (const layer of [...st.backgroundLayers].reverse()) {
          if (layer.kind === "gradient" && layer.value) {
            const grad = parseCssGradient(layer.value);
            if (grad) fills.push(grad);
          } else if (layer.kind === "image" && layer.url) {
            const bgImg = await assetLoader.loadImage(layer.url);
            if (bgImg.ok && bgImg.kind === "image" && bgImg.imageHash) {
              fills.push({
                type: "IMAGE",
                scaleMode: layer.size === "contain" ? "FIT" : "FILL",
                imageHash: bgImg.imageHash
              });
              importedImages += 1;
            }
          }
        }
      }
      frame.fills = fills;
      applyBordersToNode(frame, parseBorders(st, scale));
      const effects = [...parseBoxShadow(st.boxShadow, scale)];
      const bgBlur = parseBlurEffect(st.backdropFilter, "BACKGROUND_BLUR", scale);
      if (bgBlur) effects.push(bgBlur);
      const layerBlur = parseBlurEffect(st.filter, "LAYER_BLUR", scale);
      if (layerBlur) effects.push(layerBlur);
      if (effects.length > 0 && "effects" in frame) {
        try {
          frame.effects = effects;
        } catch {
        }
      }
      if (blend && "blendMode" in frame) {
        try {
          frame.blendMode = blend;
        } catch {
        }
      }
      const rawAuto = !isRoot && node.type === "container" ? inferAutoLayout(node, scale) : null;
      const auto = rawAuto && shouldApplyAutoLayout(node, rawAuto, scale) ? rawAuto : null;
      if (auto) {
        frame.layoutMode = auto.layoutMode;
        frame.primaryAxisSizingMode = "FIXED";
        frame.counterAxisSizingMode = "FIXED";
        frame.primaryAxisAlignItems = auto.primaryAxisAlignItems;
        frame.counterAxisAlignItems = auto.counterAxisAlignItems;
        frame.itemSpacing = auto.gap;
        frame.paddingTop = auto.padding[0];
        frame.paddingRight = auto.padding[1];
        frame.paddingBottom = auto.padding[2];
        frame.paddingLeft = auto.padding[3];
        if (auto.wrap) {
          frame.layoutWrap = "WRAP";
          frame.counterAxisSpacing = auto.gap;
        }
      } else {
        frame.layoutMode = "NONE";
      }
      if (!isRoot) {
        applyCenterRotation(frame, x, y, w, h, node.transform?.rotation);
      }
      if (node.type === "input" && node.control) {
        appendControlDecoration(frame, node.control, w, h);
      }
      importedLayers += 1;
      for (const child of node.children || []) {
        await buildNode(child, frame, false);
      }
      return frame;
    }
    try {
      emitProgress("nodes", "Creating root capture frame\u2026");
      const rootNode = await buildNode(payload.document, figma.currentPage, true);
      if (!rootNode) {
        throw new Error("Failed to create root frame from document.");
      }
      emitProgress("finalize", "Finalizing selection and viewport\u2026");
      let maxRight = figma.viewport.center.x - rootNode.width / 2;
      let hasOther = false;
      for (const sibling of figma.currentPage.children) {
        if (sibling === rootNode) continue;
        hasOther = true;
        const right = sibling.x + sibling.width + 64;
        if (right > maxRight) maxRight = right;
      }
      rootNode.x = hasOther ? Math.round(maxRight) : Math.round(figma.viewport.center.x - rootNode.width / 2);
      rootNode.y = Math.round(figma.viewport.center.y - rootNode.height / 2);
      figma.currentPage.selection = [rootNode];
      figma.viewport.scrollAndZoomIntoView([rootNode]);
      return {
        rootId: rootNode.id,
        rootName: rootNode.name,
        importedLayers,
        importedImages,
        importedSvgs,
        skippedNodes,
        warnings,
        sourceTitle: payload.source.title,
        sourceUrl: payload.source.url
      };
    } catch (err) {
      if (createdRoot && typeof createdRoot.remove === "function") {
        try {
          ;
          createdRoot.remove();
        } catch {
        }
      }
      throw err;
    }
  }
  var init_buildFigmaNodes = __esm({
    "src/websiteCapture/buildFigmaNodes.ts"() {
      "use strict";
      init_assetLoader();
      init_styleMappers();
      init_types2();
      init_validateCapture();
    }
  });

  // src/plugin/main.ts
  var require_main = __commonJS({
    "src/plugin/main.ts"() {
      init_catalog();
      init_chanhdai2();
      init_creative_devtools_assets();
      init_design_kits2();
      init_existing2();
      init_extended_families();
      init_families();
      init_framer2();
      init_pack_builder();
      init_shadcn2();
      init_sites();
      init_figma_helpers();
      init_root_style();
      init_buildFigmaNodes();
      init_validateCapture();
      var TOOL_ID = "45facbb0-e289-4766-80f9-73f8ac3df71c";
      var DISPLAY_NAME = "Component shelf";
      var KEY = TOOL_ID + ":params";
      var DEFAULTS = {
        item: "button",
        theme: "Light",
        width: 400,
        label: "",
        state: "Expanded",
        variant: "Primary + Secondary",
        asVariantSet: false
      };
      var busy = false;
      function safeParseParams(raw) {
        try {
          const parsed = JSON.parse(raw);
          if (!parsed || typeof parsed.item !== "string") return null;
          const entry = CATALOG_MAP.get(parsed.item);
          const importedSite = parsed.importedSite;
          if (!entry && !(importedSite && importedSite.id === parsed.item)) return null;
          const theme = parsed.theme === "Dark" ? "Dark" : parsed.theme === "Light" ? "Light" : null;
          if (!theme) return null;
          if (!Number.isFinite(parsed.width) || parsed.width < 320 || parsed.width > 1920) {
            return null;
          }
          const label = typeof parsed.label === "string" ? parsed.label.slice(0, 80) : "";
          const state = parsed.state === "Collapsed" ? "Collapsed" : "Expanded";
          const variant = entry && typeof parsed.variant === "string" && entry.variants.includes(parsed.variant) ? parsed.variant : entry?.defaultVariant || "Full Page";
          return {
            item: entry ? entry.id : parsed.item,
            theme,
            width: Math.round(parsed.width),
            label,
            state,
            variant,
            stylePreset: parsed.stylePreset || "default",
            asVariantSet: Boolean(parsed.asVariantSet),
            importedSite
          };
        } catch {
          return null;
        }
      }
      function buildComponentNode(p, nameOverride) {
        const entry = getEntryById(p.item);
        const importedSite = p.importedSite;
        if (!entry && !importedSite) throw new Error(`Unknown component id: ${p.item}`);
        const tokens = getTokens(p.theme, resolveStyleForItem(p.item, p.stylePreset));
        const root = figma.createComponent();
        const displayName = entry ? entry.name : importedSite.name;
        root.name = nameOverride || `${displayName} / ${p.theme} / ${p.variant}`;
        applyRootContainerStyle(root, entry ? p.item : "framer-saas-kit", p.width, tokens);
        if (entry) {
          const src = SOURCES[entry.source];
          root.description = [
            entry.description,
            `Source: ${src.label} (${src.license}) \u2014 ${entry.referenceUrl}`,
            `Responsive Auto Layout: ${entry.responsiveNotes}`,
            entry.figmaLimitation ? `Note: ${entry.figmaLimitation}` : ""
          ].filter(Boolean).join("\n");
        } else if (importedSite) {
          root.description = `Imported full site from .make archive (${importedSite.name}). Editable Auto Layout nodes.`;
        }
        let built = false;
        if (importedSite && !entry) {
          buildImportedMakeSite(root, importedSite, p, tokens);
          built = true;
        } else {
          built = buildExisting23(root, p, tokens) || buildShadcn(root, p, tokens) || buildChanhDai(root, p, tokens) || buildDesignKits(root, p, tokens) || buildFramer(root, p, tokens) || buildFullSites(root, p, tokens) || buildPackComponent(root, p, tokens) || buildFamilyComponent(root, p, tokens) || buildExtendedFamilies(root, p, tokens) || buildCreativeDevtoolsAssets(root, p, tokens);
        }
        if (!built) {
          throw new Error(`No Figma builder registered for "${p.item}"`);
        }
        return root;
      }
      async function insert(p) {
        await Promise.all([
          figma.loadFontAsync({ family: "Inter", style: "Regular" }),
          figma.loadFontAsync({ family: "Inter", style: "Medium" }),
          figma.loadFontAsync({ family: "Inter", style: "Semi Bold" })
        ]);
        const entry = getEntryById(p.item);
        const importedSite = p.importedSite;
        if (!entry && !importedSite) return;
        const displayName = entry ? entry.name : importedSite.name;
        const variants = entry ? entry.variants : ["Full Page"];
        let createdNode;
        if (p.asVariantSet && variants.length > 1) {
          const components = variants.map(
            (variantName) => buildComponentNode({ ...p, variant: variantName }, `Variant=${variantName}`)
          );
          const set = figma.combineAsVariants(components, figma.currentPage);
          set.name = `${displayName} / ${p.theme}`;
          set.layoutMode = "VERTICAL";
          set.primaryAxisSizingMode = "AUTO";
          set.counterAxisSizingMode = "AUTO";
          set.paddingTop = 20;
          set.paddingBottom = 20;
          set.paddingLeft = 20;
          set.paddingRight = 20;
          set.itemSpacing = 20;
          set.clipsContent = false;
          createdNode = set;
        } else {
          createdNode = buildComponentNode(p);
        }
        createdNode.x = figma.viewport.center.x - createdNode.width / 2;
        createdNode.y = figma.viewport.center.y - createdNode.height / 2;
        createdNode.setPluginData(KEY, JSON.stringify({ ...p, importedSite: void 0 }));
        createdNode.setRelaunchData({ [TOOL_ID]: DISPLAY_NAME });
        figma.currentPage.selection = [createdNode];
        figma.viewport.scrollAndZoomIntoView([createdNode]);
        figma.notify(
          p.asVariantSet && variants.length > 1 ? `${displayName} inserted as a ${variants.length}-variant ComponentSet` : `${displayName} (${p.variant}) inserted as a responsive component`
        );
      }
      var sel = figma.currentPage.selection;
      var saved = sel.length === 1 ? safeParseParams(sel[0].getPluginData(KEY)) : null;
      var initial = {
        ...saved || DEFAULTS,
        fromSelection: Boolean(saved)
      };
      var html = __html__;
      var bootScript = `<script>window.__INITIAL_PARAMS__=${JSON.stringify(initial).replace(/</g, "\\u003c")};</script>`;
      html = html.includes("</head>") ? html.replace("</head>", `${bootScript}</head>`) : bootScript + html;
      figma.root.setRelaunchData({ [TOOL_ID]: DISPLAY_NAME });
      figma.showUI(html, { width: 380, height: 600, themeColors: true });
      var REGISTRY_STORAGE_KEY = TOOL_ID + ":github-registry-cache-v1";
      figma.ui.onmessage = async (msg) => {
        if (msg.type === "resize") {
          const w = Number.isFinite(msg.width) ? Math.min(600, Math.max(320, Math.round(msg.width))) : 380;
          const h = Number.isFinite(msg.height) ? Math.min(820, Math.max(420, Math.round(msg.height))) : 600;
          figma.ui.resize(w, h);
          return;
        }
        if (msg.type === "ready") {
          let registryState = null;
          try {
            registryState = await figma.clientStorage?.getAsync(REGISTRY_STORAGE_KEY) || null;
          } catch {
            registryState = null;
          }
          figma.ui.postMessage({ type: "init", initial, registryState });
          return;
        }
        if (msg.type === "registry-save-chunk" && typeof msg.chunkIndex === "number" && Array.isArray(msg.items)) {
          try {
            const prev = await figma.clientStorage?.getAsync(REGISTRY_STORAGE_KEY) || {};
            const chunks = prev.chunks || {};
            chunks[String(msg.chunkIndex)] = msg.items;
            const cachedChunkIds = Object.keys(chunks).map(Number).filter(Number.isInteger);
            await figma.clientStorage?.setAsync(REGISTRY_STORAGE_KEY, {
              ...prev,
              cachedChunkIds,
              chunks
            });
          } catch {
          }
          return;
        }
        if (msg.type === "registry-save-config" && msg.config) {
          try {
            const prev = await figma.clientStorage?.getAsync(REGISTRY_STORAGE_KEY) || {};
            await figma.clientStorage?.setAsync(REGISTRY_STORAGE_KEY, {
              ...prev,
              config: msg.config
            });
          } catch {
          }
          return;
        }
        if (msg.type === "registry-clear") {
          try {
            const prev = await figma.clientStorage?.getAsync(REGISTRY_STORAGE_KEY) || {};
            await figma.clientStorage?.setAsync(REGISTRY_STORAGE_KEY, {
              config: prev.config || void 0,
              cachedChunkIds: [],
              chunks: {}
            });
          } catch {
          }
          return;
        }
        if (msg.type === "import-website-capture") {
          if (busy) {
            figma.ui.postMessage({ type: "capture-done", error: true, message: "Another import is currently running." });
            return;
          }
          const validation = validateCapture(msg.payload);
          if (!validation.valid || !msg.payload) {
            figma.ui.postMessage({
              type: "capture-done",
              error: true,
              message: validation.errors[0] || "Invalid website capture payload."
            });
            return;
          }
          busy = true;
          try {
            const report = await importWebsiteCapture(
              msg.payload,
              (progress) => {
                figma.ui.postMessage({ type: "capture-progress", progress });
              },
              msg.options || {}
            );
            figma.notify(`Imported "${report.rootName}" (${report.importedLayers} layers)`);
            figma.ui.postMessage({ type: "capture-done", report });
          } catch (error) {
            const message = error instanceof Error ? error.message : "Website capture import failed.";
            figma.notify(message, { error: true });
            figma.ui.postMessage({ type: "capture-done", error: true, message });
          } finally {
            busy = false;
          }
          return;
        }
        if (msg.type !== "insert" || busy) return;
        const raw = msg.params;
        if (!raw) return;
        const normalized = {
          ...raw,
          width: Number.isFinite(raw.width) ? Math.min(1920, Math.max(320, Number(raw.width))) : 400,
          label: typeof raw.label === "string" ? raw.label.slice(0, 80) : ""
        };
        const p = safeParseParams(JSON.stringify(normalized));
        if (!p) {
          figma.notify("Choose a component and valid settings.", { error: true });
          figma.ui.postMessage({ type: "done", error: true, message: "Invalid component parameters" });
          return;
        }
        busy = true;
        try {
          await insert(p);
          figma.ui.postMessage({ type: "done", item: p.item, variant: p.variant });
        } catch (error) {
          const message = error instanceof Error ? error.message : "Could not insert the component.";
          figma.ui.postMessage({ type: "done", error: true, message });
          figma.notify("Could not insert the component.", { error: true });
        } finally {
          busy = false;
        }
      };
    }
  });
  require_main();
})();

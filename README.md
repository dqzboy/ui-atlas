<p align="right">
  <strong>English</strong> | <a href="README.zh-CN.md">简体中文</a>
</p>

# UI Atlas

A UI reference skill for AI coding assistants. Turn ideas like “make this button feel more tactile,” “add subtle motion,” or “improve the dashboard layout” into concrete interfaces and interactions.

Includes **216 references across 18 categories**, covering everyday components, interaction and motion, page layouts, materials, and typography. Curated visuals and implementation recipes help AI choose an approach, build it in your existing project, and check the result.

New admin projects default to the [Clean Blue & White Admin](references/recipes/clean-admin.md) style when no other style is specified, with guidance for sign-in pages, layouts, buttons, and component motion. Prefer a softer look? Choose [Pastel Rounded Admin](references/recipes/pastel-admin.md): purple and yellow accents, pastel metrics, and rounded white panels.

<table>
  <tr>
    <td width="50%" align="center">
      <a href="assets/details/enterprise-workbenches/clean-admin-overview.webp"><img src="assets/details/enterprise-workbenches/clean-admin-overview.webp" alt="Light admin dashboard: sidebar, top bar, four-color metric cards, and workspace" width="100%" /></a>
      <br /><sub>Light mode</sub>
    </td>
    <td width="50%" align="center">
      <a href="assets/details/enterprise-workbenches/clean-admin-overview-dark.webp"><img src="assets/details/enterprise-workbenches/clean-admin-overview-dark.webp" alt="Dark admin dashboard: sidebar, top bar, four-color metric cards, and workspace" width="100%" /></a>
      <br /><sub>Dark mode</sub>
    </td>
  </tr>
</table>

<p align="center">
  <img src="assets/details/enterprise-workbenches/clean-admin-interactions.webp" alt="Animated admin reference: continuous report transitions, checklist reflow, and heatmap expansion" width="100%" />
  <br /><sub>Report transitions · Checklist reflow · Heatmap details</sub>
</p>

[34 interactive examples](references/templates/clean-admin/index.html) · Download the HTML and open it locally.

<p align="center"><sub>Pastel Rounded Admin</sub></p>
<table>
  <tr>
    <td width="50%" align="center">
      <a href="assets/details/enterprise-workbenches/pastel-admin-light.webp"><img src="assets/details/enterprise-workbenches/pastel-admin-light.webp" alt="Pastel admin dashboard · Light" width="100%" /></a>
    </td>
    <td width="50%" align="center">
      <a href="assets/details/enterprise-workbenches/pastel-admin-dark.webp"><img src="assets/details/enterprise-workbenches/pastel-admin-dark.webp" alt="Pastel admin dashboard · Dark" width="100%" /></a>
    </td>
  </tr>
</table>

Requests for glassmorphism, glass effects, or frosted glass default to the [iOS / macOS Glass](references/recipes/ios-macos-glass.md) style, with material, component, and motion specifications plus high-resolution light and dark references.

<table>
  <tr>
    <td width="50%" align="center">
      <a href="assets/details/glass-materials/ios-macos-glass/light.webp"><img src="assets/details/glass-materials/ios-macos-glass/light.webp" alt="Light glass style: frosted menu, rounded confirmation dialog, toolbar buttons, and seamless tooltip arrows" width="100%" /></a>
      <br /><sub>Glass · Light mode</sub>
    </td>
    <td width="50%" align="center">
      <a href="assets/details/glass-materials/ios-macos-glass/dark.webp"><img src="assets/details/glass-materials/ios-macos-glass/dark.webp" alt="Dark glass style: frosted menu, rounded confirmation dialog, toolbar buttons, and seamless tooltip arrows" width="100%" /></a>
      <br /><sub>Glass · Dark mode</sub>
    </td>
  </tr>
</table>

## Installation

Ask your AI coding assistant:

```text
Install the ui-atlas skill from github.com/dqzboy/ui-atlas.
```

Or run:

```bash
npx skills add dqzboy/ui-atlas
```

## Usage

After installation, include `Use $ui-atlas` in your request and describe the interface you want to change and the intended result.

**Choose an admin style**

```text
Use $ui-atlas to create an admin dashboard in the Pastel Rounded Admin style.
Include dark mode and a responsive mobile layout.
```

Available styles: **Clean Blue & White** (default) · **Pastel Rounded Admin** (optional).

**Refine component details**

```text
Use $ui-atlas to make the existing buttons feel more tactile.
Add a slight downward press and tighten the shadow, keeping their size and visual hierarchy.
```

**Add interaction and motion**

```text
Use $ui-atlas to add a moving highlight along the border of the recommended plan card.
Keep its content intact, keep the motion subtle, and verify the result in the running app.
```

**Improve page layouts**

```text
Use $ui-atlas to improve the information hierarchy of this admin dashboard.
Emphasize key metrics and pending tasks, preserve existing functionality, and adapt it to narrow screens.
```

## What’s included

- **Core components:** Buttons, forms, cards, tables, overlays, loading states, and error states.
- **Interaction and motion:** Scrolling, dragging, magnetic interactions, springs, staggered animation, moving highlights, and text and background effects.
- **Page layouts:** Dashboards, Clean Blue & White Admin, Pastel Rounded Admin, enterprise workspaces, mobile service portals, documentation hubs, and design guidance for websites and demo pages.
- **Visual details:** Card materials, consistent icons, corner radii, shadows, Chinese and English typography, and [40 implementation recipes](references/craft-recipes.md).

Explore [all references](references/index.md) · Read the [skill instructions](SKILL.md)

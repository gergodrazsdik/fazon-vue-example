---
# Every field: docs/spec/spec-format.md in the Fazon repository.
fazon: 0
name: Card
tier: composite
uses: [Button]
summary: Groups content about one subject on a raised surface.
parts:
  Header:
    parent: Card
    count: optional
    description: The card's title, as a heading, with an optional description below it.
    props:
      level:
        type: number
        default: 3
        description: The title's heading level, a whole number from 2 to 6.
    slots:
      default:
        required: true
        description: The title text.
      description:
        description: A description shown below the title.
  Body:
    parent: Card
    count: optional
    description: The card's main content.
    slots:
      default:
        required: true
        description: The body content.
  Footer:
    parent: Card
    count: optional
    description: The card's actions, placed at its end. They wrap onto more lines when they don't fit.
    slots:
      default:
        required: true
        description: The actions, usually Buttons or Links.
# The API (props, events, slots, methods, forward, form, parts) comes from `fazon propose` and
# `fazon approve`; states, a11y, fixtures, matrix and tokens build on it.
fixtures:
  project:
    parts:
      Header:
        - slots:
            default: Design system
            description: Tokens, components and their documentation.
      Body:
        - slots:
            default: Updated two hours ago. 17 components, 3 waiting for review.
      Footer:
        - slots:
            default:
              - { component: Button, props: { variant: secondary }, slots: { default: Settings } }
              - { component: Button, props: { variant: primary }, slots: { default: Open } }
    frame:
      width: 360
  header-only:
    parts:
      Header:
        - slots:
            default: Design system
            description: Tokens, components and their documentation.
    frame:
      width: 360
  long-content:
    extends: project
    parts:
      Header:
        - slots:
            default: The design system shared by every product team in the company
            description: Tokens, components, their documentation and the guidelines for contributing to them.
      Footer:
        - slots:
            default:
              - { component: Button, props: { variant: ghost }, slots: { default: Archive project } }
              - { component: Button, props: { variant: secondary }, slots: { default: Open settings } }
              - { component: Button, props: { variant: primary }, slots: { default: Open project } }
    frame:
      width: 240
matrix:
  fixtures: [project, header-only, long-content]
tokens:
  - use:
      background-color: color.surface.raised
      color: color.text.primary
      border-radius: radius.surface
      box-shadow: shadow.raised
---

## Purpose

Groups content about one subject on a raised surface. Use Card to set one item apart in a list or grid, such as a project, a person or a setting, with its title, content and actions together. For a section of a page, use a heading. For content that needs a decision before the page goes on, use Dialog.

## Behaviour

- It's composed from three optional parts, in this order: CardHeader, CardBody and CardFooter. The spacing between them comes from the Card.
- CardHeader shows a title, as a heading at the level the consumer sets, 2 to 6 and 3 by default, and an optional description below it.
- CardFooter holds actions, usually Buttons or Links, at its end.
- It's a static surface: it takes no focus and responds to no pointer or keyboard input. Links and buttons inside it work as usual.
- Comes in one look, with no variants or sizes.
- It fills the width it's given and grows to fit its content. A long title or description wraps onto more lines; it is never clipped. Footer actions wrap onto more lines when they don't fit.

## Appearance

- The Card reads as one surface, set apart from the page behind it, in both themes.
- The title reads as the most prominent text in the Card; the description is quieter.
- The space around and between header, body and footer is even, with no part touching the edge.

## Accessibility

- It has no role of its own: screen-reader users find a Card by its title's heading. A list of Cards goes in a list the consumer provides.

## Never

- Never a link or button as a whole; put a Link or Button inside it.
- Never placed inside another Card.
- Never used to frame a whole section of a page; use a heading.
- Never holds a single line of text with nothing else; use the text itself, or a Badge for a status.

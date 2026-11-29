---
# Every field: docs/spec/spec-format.md in the Fazon repository.
fazon: 0
name: Avatar
tier: primitive
summary: Shows a person's picture, or their initials when there's no picture.
props:
  src:
    type: string
    description: The URL of the person's picture. Without it, or when it fails to load, the initials or the glyph show.
  name:
    type: string
    description: The person's name. It gives the initials and the accessible name; without it, the avatar is hidden from assistive technology.
  size:
    type: enum
    values: [sm, md, lg]
    default: md
forward: root
# The API (props, events, slots, methods, forward, form, parts) comes from `fazon propose` and
# `fazon approve`; states, a11y, fixtures, matrix and tokens build on it.
a11y:
  name: prop:name
fixtures:
  photo:
    props: { name: Ada Lovelace, src: { image: square } }
  wide-photo:
    extends: photo
    props: { src: { image: wide } }
  tall-photo:
    extends: photo
    props: { src: { image: tall } }
  initials:
    description: The picture fails to load, so the initials show.
    props: { name: Ada Lovelace, src: { image: missing } }
  one-name:
    description: No picture, and a name of one word, so one initial.
    props: { name: Ada }
  anonymous:
    description: No picture and no name, so the glyph, hidden from assistive technology.
matrix:
  axes: [size]
  fixtures: [photo, wide-photo, tall-photo, initials, one-name, anonymous]
  include:
    - fixture: initials
      props: { size: sm }
    - fixture: initials
      props: { size: lg }
judge:
  - id: initials-fit
    question: Are the initials centred in the circle, and do they fit inside it?
    select:
      fixture: initials
---

## Purpose

Shows a person's picture, or their initials when there's no picture. Use Avatar to identify a person next to their name or content, such as a comment's author or a member list. For a logo or a product image, use an image.

## Behaviour

- Shows the person's picture, cropped to fill a circle.
- Without a picture, or when the picture fails to load, it shows up to two initials from the person's name: the first letters of its first and last words.
- Without a name either, it shows a generic person glyph, drawn by the component.
- Comes in three sizes, sm, md and lg, with md the default.
- While the picture loads, the initials, or the glyph, show in the same circle; the loaded picture replaces them without changing the circle's size.
- It's not interactive: it takes no focus and responds to no input.

## Appearance

- The picture fills the circle without stretching; a wide or tall picture is cropped around its centre.
- The three sizes read as distinct, and each suits text of the matching size beside it.

## Accessibility

- With a name, it's an image whose accessible name is the person's name, whether the picture, the initials or the glyph shows.
- Without a name, it's hidden from assistive technology.

## Never

- Never interactive by itself; put it inside a Button or Link when it should act.
- Never shows a logo, a product or anything other than a person.
- Never carries a presence or status badge; show status in text or with a Badge beside it.
- Never stretches or squashes the picture.

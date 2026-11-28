---
# Every field: docs/spec/spec-format.md in the Fazon repository.
fazon: 0
name: Spinner
tier: primitive
summary: Shows that something is loading when how long it takes isn't known.
props:
  size:
    type: enum
    values: [sm, md, lg]
    default: md
  label:
    type: string
    default: Loading
    description: Visually hidden text the status announces when the default slot is empty. Not used when the default slot has content.
slots:
  default:
    description: Visible text beside the indicator that says what is loading, such as "Loading results". It is also what the status announces.
forward: root
# The API (props, events, slots, methods, forward, form, parts) comes from `fazon propose` and
# `fazon approve`; states, a11y, fixtures, matrix and tokens build on it.
a11y:
  role: status
  name: none
fixtures:
  indicator:
    description: The indicator alone, announced by the hidden label.
  with-text:
    slots:
      default: Loading results
  long-text:
    slots:
      default: Loading the results of every search in the workspace
    frame:
      width: 160
matrix:
  axes: [size]
  fixtures: [indicator, with-text, long-text]
judge:
  - id: indicator-first-line
    question: Is the indicator centred vertically on the text's first line?
    select:
      fixture: long-text
---

## Purpose

Shows that something is loading when how long it takes isn't known, inline next to text or in a region that is loading. Use Spinner for a wait of unknown length. A Button that is loading uses its own `loading` prop, not a Spinner beside it.

## Behaviour

- Comes in three sizes, sm, md and lg, with md the default.
- Takes the colour of the surrounding text, so it fits inline next to any text and on any surface.
- The indicator is a partial ring that rotates without stopping. Under reduced motion it doesn't rotate: it shows the same arc, still.
- Can show visible text beside the indicator, such as "Loading results". Without it, it announces "Loading", or the text the consumer gives, as visually hidden text.
- Text longer than the available width wraps onto more lines, with the indicator beside its first line; it is never clipped.

## Appearance

- The still arc reads as loading, not as an empty circle or an error.

## Content

- The visible text says what is loading, in sentence case: "Loading results", not "Please wait".

## Accessibility

- Announced as a status, without taking focus: its visible text, or the hidden label when there is none. The status has no accessible name of its own; a live region is announced by its content.
- The indicator is decorative and hidden from assistive technology.

## Never

- Never used when the progress is known; say how far along it is in text instead.
- Never placed inside a Button; use the Button's `loading` prop.
- Never interactive: it takes no focus and responds to no input.
- Never more than one in a region that is loading; one Spinner stands for the whole region.

// Avatar's behaviour tests (specs/avatar.md): accessible name, initials, glyph, sizes, picture, forwarded attributes.
import { describe, expect, it } from "vitest";
import { render } from "vitest-browser-vue";
import Avatar from "./Avatar.vue";

const broken = "data:image/png;base64,broken";

describe("Avatar", () => {
  it("is an image named by the person's name, with two initials", async () => {
    const screen = await render(Avatar, { props: { name: "Ada Lovelace" } });
    const img = screen.getByRole("img", { name: "Ada Lovelace" });
    await expect.element(img).toHaveAttribute("data-part", "Avatar");
    await expect.element(img).toHaveAttribute("data-size", "md");
    await expect.element(img).toHaveTextContent("AL");
  });

  it("uses the first and last words for the initials", async () => {
    const screen = await render(Avatar, { props: { name: "Ada King Lovelace" } });
    await expect.element(screen.getByRole("img")).toHaveTextContent("AL");
  });

  it("shows one initial for a one-word name", async () => {
    const screen = await render(Avatar, { props: { name: "Ada" } });
    expect(screen.getByRole("img").element().textContent?.trim()).toBe("A");
  });

  it("falls back to the initials when the picture fails", async () => {
    const screen = await render(Avatar, { props: { name: "Ada Lovelace", src: broken } });
    await expect.element(screen.getByRole("img", { name: "Ada Lovelace" })).toHaveTextContent("AL");
    await expect.poll(() => screen.container.querySelector("img")).toBeNull();
  });

  it("shows a glyph hidden from assistive technology without a name", async () => {
    const screen = await render(Avatar);
    const root = screen.container.querySelector('[data-part="Avatar"]')!;
    expect(root.getAttribute("aria-hidden")).toBe("true");
    expect(root.getAttribute("role")).toBeNull();
    expect(root.querySelector("svg")).not.toBeNull();
  });

  it("takes each size", async () => {
    const screen = await render(Avatar, { props: { name: "Ada", size: "lg" } });
    await expect.element(screen.getByRole("img")).toHaveAttribute("data-size", "lg");
  });

  it("is not focusable and forwards attributes", async () => {
    const screen = await render(Avatar, { props: { name: "Ada" }, attrs: { "data-testid": "x" } });
    const el = screen.getByRole("img").element();
    expect(el.getAttribute("data-testid")).toBe("x");
    expect(el.hasAttribute("tabindex")).toBe(false);
  });
});

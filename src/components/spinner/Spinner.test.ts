// Spinner's behaviour tests (specs/spinner.md): what the status announces, the decorative indicator,
// sizes, colour, wrapping, that it takes no focus, and forwarded attributes.
import { describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import { render } from "vitest-browser-vue";
import { h, ref } from "vue";
import Spinner from "./Spinner.vue";

const long = "Loading the results of every search in the workspace";

function parts(container: Element) {
  const root = container.querySelector<HTMLElement>('[data-part="Spinner"]')!;
  const ring = root.querySelector("svg")!;
  return { root, ring };
}

describe("Spinner", () => {
  it("is a status that announces the hidden default label, at size md", async () => {
    const screen = await render(Spinner);
    const status = screen.getByRole("status");
    await expect.element(status).toHaveAttribute("data-part", "Spinner");
    await expect.element(status).toHaveAttribute("data-size", "md");
    await expect.element(status).toHaveTextContent("Loading");
    await expect.element(status).not.toHaveAttribute("aria-label");
    const label = screen.getByText("Loading").element();
    expect(label.getBoundingClientRect().width).toBe(0);
  });

  it("announces the label the consumer gives", async () => {
    const screen = await render(Spinner, { props: { label: "Loading invoices" } });
    await expect.element(screen.getByRole("status")).toHaveTextContent("Loading invoices");
  });

  it("shows the slot's text in place of the label", async () => {
    const screen = await render(Spinner, {
      props: { label: "Unused" },
      slots: { default: () => "Loading results" },
    });
    await expect.element(screen.getByText("Loading results")).toBeVisible();
    expect(screen.getByRole("status").element().textContent?.trim()).toBe("Loading results");
  });

  it("falls back to the label while the slot renders nothing", async () => {
    const text = ref("");
    const screen = await render({
      render: () => h(Spinner, null, { default: () => text.value }),
    });
    const status = screen.getByRole("status");
    await expect.element(status).toHaveTextContent("Loading");
    text.value = "Fetching results";
    await expect.element(status).toHaveTextContent("Fetching results");
    expect(status.element().textContent?.trim()).toBe("Fetching results");
  });

  it("hides the indicator from assistive technology", async () => {
    const screen = await render(Spinner);
    const { ring } = parts(screen.container);
    expect(ring.closest('[aria-hidden="true"]')).not.toBeNull();
  });

  it("sizes the indicator by the size prop", async () => {
    const widths: number[] = [];
    for (const size of ["sm", "md", "lg"] as const) {
      const screen = await render(Spinner, { props: { size } });
      widths.push(parts(screen.container).ring.getBoundingClientRect().width);
      await screen.unmount();
    }
    expect(widths).toEqual([16, 20, 24]);
  });

  it("takes the surrounding text's colour", async () => {
    const screen = await render({
      render: () => h("div", { style: "color: rgb(1, 2, 3)" }, [h(Spinner)]),
    });
    const { root, ring } = parts(screen.container);
    expect(getComputedStyle(root).color).toBe("rgb(1, 2, 3)");
    expect(getComputedStyle(ring).stroke).toBe("rgb(1, 2, 3)");
  });

  it("wraps long text, with the indicator centred on its first line", async () => {
    const screen = await render({
      render: () => h("div", { style: "width: 160px" }, [h(Spinner, null, { default: () => long })]),
    });
    const { root, ring } = parts(screen.container);
    const text = screen.getByText(long).element();
    const lineHeight = parseFloat(getComputedStyle(root).lineHeight);
    const textBox = text.getBoundingClientRect();
    const ringBox = ring.getBoundingClientRect();

    expect(textBox.height).toBeGreaterThan(lineHeight * 1.5);
    expect(root.scrollWidth).toBeLessThanOrEqual(160);
    expect(Math.abs(ringBox.top + ringBox.height / 2 - (textBox.top + lineHeight / 2))).toBeLessThan(1);
  });

  it("rotates the ring, except under reduced motion", async () => {
    const screen = await render(Spinner);
    const style = getComputedStyle(parts(screen.container).ring);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      expect(style.animationName).toBe("none");
    } else {
      expect(style.animationName).not.toBe("none");
      expect(style.animationIterationCount).toBe("infinite");
    }
  });

  it("takes no focus", async () => {
    const screen = await render({
      render: () => h("div", [h("button", "Before"), h(Spinner), h("button", "After")]),
    });
    (screen.getByRole("button", { name: "Before" }).element() as HTMLElement).focus();
    await userEvent.tab();
    await expect.element(screen.getByRole("button", { name: "After" })).toHaveFocus();
    expect(parts(screen.container).root.hasAttribute("tabindex")).toBe(false);
  });

  it("forwards attributes to the root", async () => {
    const screen = await render(Spinner, { attrs: { id: "results-status", class: "inline" } });
    const status = screen.getByRole("status");
    await expect.element(status).toHaveAttribute("id", "results-status");
    await expect.element(status).toHaveClass("inline");
  });
});

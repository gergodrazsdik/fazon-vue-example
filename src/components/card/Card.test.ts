// Card's behaviour tests (specs/card.md): parts, heading level, optional description, static surface.
import { describe, expect, it } from "vitest";
import { render } from "vitest-browser-vue";
import { h } from "vue";
import Card from "./Card.vue";
import CardBody from "./CardBody.vue";
import CardFooter from "./CardFooter.vue";
import CardHeader from "./CardHeader.vue";

function card(level?: number, description = true) {
  return render({
    render: () =>
      h(Card, { id: "c" }, () => [
        h(
          CardHeader,
          { level },
          {
            default: () => "Title",
            ...(description ? { description: () => "Quiet" } : {}),
          },
        ),
        h(CardBody, null, () => "Body text"),
        h(CardFooter, null, () => h("button", "Act")),
      ]),
  });
}

describe("Card", () => {
  it("renders the parts and forwards attributes to the root", async () => {
    const screen = await card();
    const root = screen.container.querySelector<HTMLElement>('[data-part="Card"]')!;
    expect(root.id).toBe("c");
    for (const p of ["Header", "Body", "Footer"]) {
      expect(root.querySelector(`[data-part="${p}"]`)).not.toBeNull();
    }
    expect(root.getAttribute("role")).toBeNull();
    expect(root.tabIndex).toBe(-1);
  });

  it("titles with an h3 by default and the level the consumer sets", async () => {
    const a = await card();
    await expect.element(a.getByRole("heading", { level: 3 })).toHaveTextContent("Title");
    const b = await card(5);
    await expect.element(b.getByRole("heading", { level: 5 })).toHaveTextContent("Title");
  });

  it("shows the description only when given", async () => {
    const a = await card(2, true);
    await expect.element(a.getByText("Quiet")).toBeVisible();
    const b = await card(2, false);
    expect(b.container.querySelector(".description")).toBeNull();
  });
});

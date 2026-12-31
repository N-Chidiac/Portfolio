import { afterEach, describe, it, expect } from "vitest";
import { enableAutoUnmount, mount } from "@vue/test-utils";
import OlrTag from "@/components/OlrTag.vue";
import { olrs } from "@/assets/wpl/olr";
import { stagelogboek } from "@/assets/wpl/stagelogboek";

enableAutoUnmount(afterEach);

const mountTag = () => mount(OlrTag, { props: { code: "OLR6" }, attachTo: document.body });
const card = () => document.querySelector(".olr-card");

describe("OlrTag", () => {
  it("has a description for every OLR in the logbook", () => {
    const codes = stagelogboek.flatMap((day) => day.activiteiten.map(({ olr }) => olr));
    for (const code of codes.filter(Boolean)) expect(olrs[code], code).toBeDefined();
  });

  it("shows the description on focus and hides it on blur", async () => {
    const wrapper = mountTag();
    expect(card()).toBeNull();
    await wrapper.find("button").trigger("focus");
    expect(card().textContent).toContain(olrs.OLR6.text);
    await wrapper.find("button").trigger("blur");
    expect(card()).toBeNull();
  });

  it("stays open after a click until a click elsewhere or Escape", async () => {
    const wrapper = mountTag();
    const button = wrapper.find("button");
    await button.trigger("click");
    await button.trigger("pointerleave");
    expect(card()).not.toBeNull();

    document.body.dispatchEvent(new Event("pointerdown", { bubbles: true }));
    await wrapper.vm.$nextTick();
    expect(card()).toBeNull();

    await button.trigger("click");
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    await wrapper.vm.$nextTick();
    expect(card()).toBeNull();
  });
});

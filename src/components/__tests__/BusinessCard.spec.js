import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { mount } from "@vue/test-utils";
import BusinessCard from "@/components/BusinessCard.vue";

const mountCard = () =>
  mount(BusinessCard, { slots: { default: '<a href="tel:1">Bel</a>' }, attachTo: document.body });

describe("BusinessCard", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("flips on click and back again with the button", async () => {
    const wrapper = mountCard();
    await wrapper.trigger("click");
    expect(wrapper.find(".flip").classes()).toContain("flipped");
    await wrapper.find(".flip-button").trigger("click");
    expect(wrapper.find(".flip").classes()).not.toContain("flipped");
    wrapper.unmount();
  });

  it("does not flip when a link on the card is clicked", async () => {
    const wrapper = mountCard();
    await wrapper.trigger("click");
    await wrapper.find("a").trigger("click");
    expect(wrapper.find(".flip").classes()).toContain("flipped");
    wrapper.unmount();
  });

  it("shows the back by itself, unless the visitor takes over", async () => {
    const idle = mountCard();
    await vi.advanceTimersByTimeAsync(3000);
    expect(idle.find(".flip").classes()).toContain("flipped");
    idle.unmount();

    const active = mountCard();
    await active.trigger("pointerenter");
    await vi.advanceTimersByTimeAsync(3000);
    expect(active.find(".flip").classes()).not.toContain("flipped");
    active.unmount();
  });
});

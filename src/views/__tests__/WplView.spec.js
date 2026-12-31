import { describe, it, expect, vi, beforeEach } from "vitest";
import { existsSync } from "node:fs";
import { flushPromises, mount } from "@vue/test-utils";
import { createMemoryHistory, createRouter } from "vue-router";
import WplView from "@/views/WplView.vue";
import { beoordelingen, intervisies } from "@/assets/wpl/documenten";

const mountAt = async (path) => {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: "/:any(.*)*", component: WplView }],
  });
  await router.push(path);
  const wrapper = mount(WplView, {
    global: { plugins: [router], stubs: { TheHeader: true, TheFooter: true } },
    attachTo: document.body,
  });
  return { router, wrapper };
};
const openChapters = (wrapper) =>
  wrapper.findAll(".chapter:not([hidden])").map((chapter) => chapter.attributes("id"));

describe("WplView", () => {
  beforeEach(() => {
    Element.prototype.scrollIntoView = vi.fn();
  });

  it("opens the first chapter by default and for an unknown hash", async () => {
    expect(openChapters((await mountAt("/wpl")).wrapper)).toEqual(["aim-wpl3"]);
    expect(openChapters((await mountAt("/wpl#bestaat-niet")).wrapper)).toEqual(["aim-wpl3"]);
  });

  it("opens the chapter from the URL with its folder", async () => {
    const { wrapper } = await mountAt("/wpl#learnings");
    expect(openChapters(wrapper)).toEqual(["learnings"]);
    expect(wrapper.find(".folder-tab.open").text()).toBe("WPL 2");
  });

  it("reaches every chapter exactly once through the next links", async () => {
    const { wrapper } = await mountAt("/wpl");
    const visited = openChapters(wrapper);
    while (wrapper.find(".next").exists()) {
      await wrapper.find(".next").trigger("click");
      await flushPromises();
      visited.push(...openChapters(wrapper));
    }
    expect(visited).toEqual(wrapper.findAll(".chapter").map((c) => c.attributes("id")));
  });

  it("only offers documents that exist", () => {
    for (const { file } of [...beoordelingen, ...intervisies]) {
      if (file) expect(existsSync(`public/downloads/${file}`), file).toBe(true);
    }
  });

  it("opens one swatch at a time", async () => {
    const { wrapper } = await mountAt("/wpl#x-factor-wpl3");
    const swatches = wrapper.find("#x-factor-wpl3").findAll(".swatch");
    await swatches[3].find("button").trigger("click");
    expect(swatches.map((s) => s.classes("open"))).toEqual([false, false, false, true, false]);
  });

  it("switches tab panels with the arrow keys", async () => {
    const { wrapper } = await mountAt("/wpl#ontwikkelingsgesprekken");
    const chapter = wrapper.find("#ontwikkelingsgesprekken");
    await chapter.find('[role="tablist"]').trigger("keydown", { key: "ArrowLeft" });
    expect(chapter.find('[aria-selected="true"]').text()).toContain("18 december 2026");
    expect(chapter.findAll(".panel.current")).toHaveLength(1);
  });

  it("links every talk to its day in the logbook and back", async () => {
    const { wrapper } = await mountAt("/wpl#ontwikkelingsgesprekken");
    expect(wrapper.findAll(".to-log")).toHaveLength(4);
    await wrapper.findAll(".to-log")[3].trigger("click");
    await flushPromises();
    expect(openChapters(wrapper)).toEqual(["stagelogboek"]);
    expect(wrapper.find(".day-title").text()).toBe("vrijdag 18 december");
    expect(wrapper.findAll(".has-talk")).toHaveLength(2);

    await wrapper
      .find('[aria-label="vrijdag 4 december, met ontwikkelingsgesprek"]')
      .trigger("click");
    await wrapper.find(".activities.current .to-talk").trigger("click");
    await flushPromises();
    expect(openChapters(wrapper)).toEqual(["ontwikkelingsgesprekken"]);
    const selected = wrapper.find('#ontwikkelingsgesprekken [aria-selected="true"]');
    expect(selected.text()).toContain("4 december 2026");
  });
});

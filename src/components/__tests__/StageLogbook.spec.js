import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import StageLogbook from "@/components/StageLogbook.vue";
import { stagelogboek } from "@/assets/wpl/stagelogboek";

const mountLogbook = () => mount(StageLogbook, { props: { days: stagelogboek } });
const current = (wrapper) => wrapper.find(".activities.current");
const button = (wrapper, text) => wrapper.findAll("button").find((b) => b.text() === text);

describe("StageLogbook", () => {
  it("has valid, chronological data", () => {
    const dates = stagelogboek.map((day) => day.datum);
    expect(dates).toEqual([...new Set(dates)].sort());
    for (const { activiteiten } of stagelogboek) {
      expect(activiteiten.length).toBeGreaterThan(0);
      for (const { start, einde } of activiteiten) expect(start < einde).toBe(true);
    }
  });

  it("opens on the first day and places it under the right weekday", () => {
    const wrapper = mountLogbook();
    expect(wrapper.find(".month").text()).toBe("november 2026");
    expect(wrapper.find(".day-title").text()).toBe("woensdag 18 november");
    expect(wrapper.findAll(".activities.current")).toHaveLength(1);
    expect(current(wrapper).findAll(".activity")).toHaveLength(stagelogboek[0].activiteiten.length);

    const row = wrapper.findAll("tbody tr").find((tr) => tr.find("button").exists());
    expect(row.findAll("td")[2].text()).toBe("18");
  });

  it("only makes logged days clickable and shows the chosen day", async () => {
    const wrapper = mountLogbook();
    const inNovember = stagelogboek.filter((day) => day.datum.startsWith("2026-11"));
    expect(wrapper.findAll("button.day")).toHaveLength(inNovember.length);

    await button(wrapper, "20").trigger("click");
    expect(wrapper.find(".day-title").text()).toBe("vrijdag 20 november");
    expect(current(wrapper).text()).toContain("Planningsgesprek");
  });

  it("switches month, also when stepping from day to day", async () => {
    const wrapper = mountLogbook();
    await wrapper.find('[aria-label="Volgende maand"]').trigger("click");
    expect(wrapper.find(".month").text()).toBe("december 2026");
    expect(wrapper.find(".day-title").text()).toBe("woensdag 2 december");

    await wrapper.find('[aria-label="Vorige stagedag"]').trigger("click");
    expect(wrapper.find(".month").text()).toBe("november 2026");
    expect(wrapper.find(".day-title").text()).toBe("vrijdag 27 november");
  });
});

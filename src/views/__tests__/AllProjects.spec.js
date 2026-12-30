import { describe, it, expect } from "vitest";
import { mount, flushPromises, RouterLinkStub } from "@vue/test-utils";
import { createRouter, createMemoryHistory } from "vue-router";
import AllProjects from "@/views/AllProjects.vue";
import { projects } from "@/assets/projects/projects";

async function mountAt(url) {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: "/projects", component: AllProjects }],
  });
  await router.push(url);
  const wrapper = mount(AllProjects, {
    global: {
      plugins: [router],
      stubs: {
        RouterLink: RouterLinkStub,
        TheHeader: true,
        TheFooter: true,
        TheButton: true,
        TheProjectCard: true,
      },
    },
  });
  const cards = () => wrapper.findAll("the-project-card-stub");
  const chip = (label) => wrapper.findAll("main button").find((b) => b.text() === label);
  const click = async (label) => {
    await chip(label).trigger("click");
    await flushPromises();
  };
  return { router, cards, chip, click };
}

const count = (test) => projects.filter(test).length;

describe("AllProjects filters", () => {
  it("shows every project by default", async () => {
    const { cards } = await mountAt("/projects");
    expect(cards()).toHaveLength(projects.length);
  });

  it("filters by technology and toggles it off again", async () => {
    const { router, cards, click } = await mountAt("/projects");
    await click("Figma");
    expect(cards()).toHaveLength(count((p) => p.tech.includes("figma")));
    expect(router.currentRoute.value.query).toEqual({ tech: "figma" });
    await click("Figma");
    expect(cards()).toHaveLength(projects.length);
  });

  it("combines type and technology, and clears both", async () => {
    const { cards, click } = await mountAt("/projects?type=School+project");
    await click("VueJs");
    expect(cards()).toHaveLength(
      count((p) => p.type === "School project" && p.tech.includes("vue")),
    );
    await click("Wis filters");
    expect(cards()).toHaveLength(projects.length);
  });

  it("disables technologies without results and skips the ones nearly every project uses", async () => {
    const { chip } = await mountAt("/projects?type=Personal+project");
    expect(chip("Docker").attributes("disabled")).toBeDefined();
    expect(chip("HTML")).toBeUndefined();
  });

  it("ignores unknown filters in the URL", async () => {
    const { cards } = await mountAt("/projects?tech=cobol&type=nope");
    expect(cards()).toHaveLength(projects.length);
  });
});

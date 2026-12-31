<script setup>
import { computed } from "vue";
import OlrTag from "@/components/OlrTag.vue";

// Verwacht dagen op volgorde: [{ datum: "JJJJ-MM-DD", activiteiten: [...] }].
const props = defineProps({
  days: {
    type: Array,
    required: true,
  },
  // Datums van de ontwikkelingsgesprekken; die dagen krijgen een markering.
  talkDates: {
    type: Array,
    default: () => [],
  },
});

const emit = defineEmits(["open-talk"]);

// De gekozen dag (JJJJ-MM-DD); zonder keuze de eerste.
const date = defineModel("date", { type: String, default: null });

const WEEKDAYS = ["maandag", "dinsdag", "woensdag", "donderdag", "vrijdag", "zaterdag", "zondag"];

const selectedIndex = computed({
  get: () =>
    Math.max(
      0,
      props.days.findIndex((day) => day.datum === date.value),
    ),
  set: (index) => (date.value = props.days[index].datum),
});
const selectedDay = computed(() => props.days[selectedIndex.value]);

// Lokale datum in plaats van new Date("JJJJ-MM-DD"): dat laatste is UTC en kan
// in andere tijdzones een dag verspringen.
function toDate(isoDate) {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function format(date, options) {
  return date.toLocaleDateString("nl-BE", options);
}

function formatDay(isoDate) {
  return format(toDate(isoDate), { weekday: "long", day: "numeric", month: "long" });
}

const hasTalk = (isoDate) => props.talkDates.includes(isoDate);
const isTalk = (isoDate, activity) =>
  hasTalk(isoDate) && activity.omschrijving.startsWith("Ontwikkelingsgesprek");

// De getoonde maand volgt altijd de gekozen dag.
const monthKey = computed(() => selectedDay.value.datum.slice(0, 7));
const monthLabel = computed(() =>
  format(toDate(selectedDay.value.datum), { month: "long", year: "numeric" }),
);

const months = computed(() => [...new Set(props.days.map((day) => day.datum.slice(0, 7)))]);
const monthIndex = computed(() => months.value.indexOf(monthKey.value));

function goToMonth(index) {
  selectedIndex.value = props.days.findIndex((day) => day.datum.startsWith(months.value[index]));
}

// Weken van maandag tot zondag; lege vakjes voor en na de maand zijn null.
// Altijd zes weken, zodat elke maand even hoog is.
const weeks = computed(() => {
  const [year, month] = monthKey.value.split("-").map(Number);
  const offset = (new Date(year, month - 1, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(year, month, 0).getDate();

  const cells = Array(offset).fill(null);
  for (let number = 1; number <= daysInMonth; number++) {
    const isoDate = `${monthKey.value}-${String(number).padStart(2, "0")}`;
    cells.push({
      number,
      isoDate,
      index: props.days.findIndex((day) => day.datum === isoDate),
    });
  }

  return Array.from({ length: 6 }, (_, week) =>
    Array.from({ length: 7 }, (_, day) => cells[week * 7 + day] ?? null),
  );
});
</script>

<template>
  <div class="logbook">
    <div class="calendar">
      <div class="calendar-head">
        <h3 class="month">{{ monthLabel }}</h3>
        <button
          type="button"
          class="arrow"
          aria-label="Vorige maand"
          :disabled="monthIndex === 0"
          @click="goToMonth(monthIndex - 1)"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="15 5 8 12 15 19" /></svg>
        </button>
        <button
          type="button"
          class="arrow"
          aria-label="Volgende maand"
          :disabled="monthIndex === months.length - 1"
          @click="goToMonth(monthIndex + 1)"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="9 5 16 12 9 19" /></svg>
        </button>
      </div>
      <table>
        <thead>
          <tr>
            <th v-for="weekday in WEEKDAYS" :key="weekday" scope="col" :abbr="weekday">
              {{ weekday.slice(0, 2) }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(week, i) in weeks" :key="i">
            <td v-for="(cell, j) in week" :key="j" class="cell">
              <button
                v-if="cell && cell.index !== -1"
                type="button"
                class="day"
                :class="{ 'has-talk': hasTalk(cell.isoDate) }"
                :aria-label="
                  formatDay(cell.isoDate) +
                  (hasTalk(cell.isoDate) ? ', met ontwikkelingsgesprek' : '')
                "
                :aria-pressed="cell.index === selectedIndex"
                @click="selectedIndex = cell.index"
              >
                {{ cell.number }}
              </button>
              <span v-else-if="cell" class="day">{{ cell.number }}</span>
            </td>
          </tr>
        </tbody>
      </table>
      <p v-if="talkDates.length" class="legend">Ontwikkelingsgesprek</p>
    </div>

    <div class="day-log">
      <div class="day-head">
        <h3 class="day-title" aria-live="polite">{{ formatDay(selectedDay.datum) }}</h3>
        <button
          type="button"
          class="arrow"
          aria-label="Vorige stagedag"
          :disabled="selectedIndex === 0"
          @click="selectedIndex--"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="15 5 8 12 15 19" /></svg>
        </button>
        <button
          type="button"
          class="arrow"
          aria-label="Volgende stagedag"
          :disabled="selectedIndex === days.length - 1"
          @click="selectedIndex++"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="9 5 16 12 9 19" /></svg>
        </button>
      </div>
      <!-- Alle dagen liggen op elkaar in een blok met een vaste hoogte: zo verspringt
           de pagina niet. Een lange dag scrolt binnen het blok. -->
      <div class="day-stack">
        <ol
          v-for="(day, index) in days"
          :key="day.datum"
          class="activities"
          :tabindex="index === selectedIndex ? 0 : null"
          :aria-label="formatDay(day.datum)"
          :class="{ current: index === selectedIndex }"
        >
          <li v-for="activity in day.activiteiten" :key="activity.start" class="activity">
            <span class="time">{{ activity.start }} – {{ activity.einde }}</span>
            <span class="description">{{ activity.omschrijving }}</span>
            <OlrTag v-if="activity.olr" :code="activity.olr" />
            <button
              v-else-if="isTalk(day.datum, activity)"
              type="button"
              class="to-talk"
              aria-label="Bekijk dit gesprek in het overzicht"
              @click="emit('open-talk', day.datum)"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6" /></svg>
            </button>
          </li>
        </ol>
      </div>
    </div>
  </div>
</template>

<style scoped>
.logbook {
  display: flex;
  gap: 48px;
  font-family: var(--body-font);
}

.calendar {
  flex-shrink: 0;
  width: 364px;
}

.calendar-head,
.day-head {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.month,
.day-title {
  color: var(--accent-color);
  font-family: var(--subtitle-font);
  font-weight: 700;
  font-size: 24px;
  line-height: 110%;
}

.month::first-letter,
.day-title::first-letter {
  text-transform: uppercase;
}

.month,
.day-title {
  flex: 1;
}

.arrow {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  color: var(--secondary-color);
  background: none;
  border: none;
  cursor: pointer;
}

.arrow svg {
  width: 22px;
  height: 22px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.arrow:hover:not(:disabled) {
  color: var(--accent-strong);
}

.arrow:disabled {
  opacity: 0.25;
  cursor: default;
}

table {
  width: calc(100% + 12px);
  margin: 0 -6px;
  table-layout: fixed;
  border-spacing: 6px;
}

th {
  padding-bottom: 4px;
  color: #595959;
  font-weight: 400;
  font-size: 14px;
}

.cell {
  height: 54px;
}

.day {
  display: grid;
  place-items: center;
  width: 100%;
  height: 54px;
  color: #595959;
  font: inherit;
  font-size: 16px;
}

button.day {
  color: var(--accent-strong);
  font-weight: 700;
  background-color: #d5e1d8;
  border: 2px solid #d5e1d8;
  border-radius: 10px 0 10px 0;
  cursor: pointer;
  transition: border-color 0.2s ease;
}

button.day:hover {
  border-color: var(--accent-color);
}

button.day[aria-pressed="true"] {
  color: var(--white);
  background-color: var(--accent-color);
  border-color: var(--accent-color);
}

.day-log {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
}

.day-stack {
  position: relative;
  flex: 1;
  min-height: 460px;
}

.activities {
  position: absolute;
  inset: 0;
  padding-right: 14px;
  overflow-y: auto;
  list-style: none;
  scrollbar-width: thin;
  scrollbar-color: var(--accent-color) transparent;
  /* Schaduw onderaan zolang er nog meer te lezen is. */
  background:
    linear-gradient(transparent, var(--white) 70%) bottom / 100% 60px no-repeat local,
    linear-gradient(transparent, #c3d3c8) bottom / 100% 22px no-repeat scroll;
}

.activities:not(.current) {
  visibility: hidden;
}

.activity {
  display: grid;
  grid-template-columns: 94px 1fr 48px;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid rgba(0, 0, 0, 0.12);
  font-size: 15px;
  line-height: 140%;
}

.time {
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.description {
  overflow-wrap: break-word;
}

/* Klodder verf op de dagen met een ontwikkelingsgesprek. */
.has-talk {
  position: relative;
}

.has-talk::after,
.legend::before {
  content: "";
  width: 11px;
  height: 10px;
  background-color: var(--secondary-color);
  border-radius: 58% 42% 50% 50% / 48% 60% 40% 52%;
}

.has-talk::after {
  position: absolute;
  top: 5px;
  right: 5px;
}

.has-talk[aria-pressed="true"]::after {
  background-color: var(--white);
}

.legend {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 10px;
  color: #595959;
  font-size: 14px;
}

.to-talk {
  align-self: start;
  justify-self: end;
  margin: -6px 0;
  padding: 4px 0 4px 10px;
  color: var(--accent-strong);
  background: none;
  border: none;
  cursor: pointer;
}

.to-talk svg {
  display: block;
  width: 24px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.to-talk:hover {
  color: var(--secondary-color);
}

@container (max-width: 700px) {
  .logbook {
    flex-direction: column;
    gap: 32px;
  }

  .calendar,
  .day-log {
    width: 100%;
  }
}

@container (max-width: 480px) {
  .has-talk::after {
    top: 2px;
    right: 2px;
    width: 8px;
    height: 8px;
  }

  /* Plaats voor een datum die over twee regels loopt. */
  .calendar-head,
  .day-head {
    min-height: 44px;
  }

  .month,
  .day-title {
    font-size: 20px;
  }

  .cell,
  .day {
    height: 44px;
  }

  .activity {
    grid-template-columns: 1fr auto;
    gap: 6px 16px;
    font-size: 15px;
  }

  .description {
    grid-row: 2;
    grid-column: 1 / -1;
  }
}
</style>

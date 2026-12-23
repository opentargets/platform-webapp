import type { OtTableColumn } from "../types/tableTypes";

function study(
  id: string,
  trait: string,
  source: string,
  region: string,
  cohorts: (string | null)[],
  score: number | null,
  replicated: boolean | null,
  cases: number,
  controls: number
) {
  return {
    id,
    trait: { name: trait },
    source,
    region,
    cohorts,
    score,
    replicated,
    cases,
    controls,
  };
}

export type Study = ReturnType<typeof study>;

// Hand-checked across both pages, in ID order:
// Source = Biobank (7): S01, S03, S06, S09, S11, S14, S17
// Region = Europe (8): S01, S02, S06, S08, S11, S13, S16, S17
// Both (4): S01, S06, S11, S17
export const studies = [
  study("S01", "Asthma", "Biobank", "Europe", ["A", "B"], 0, false, 120, 480),
  study("S02", "Migraine", "Registry", "Europe", ["B", null], 0.1, true, 240, 310),
  study("S03", "Type 2 diabetes", "Biobank", "Asia", ["A", "A", "C"], 0.2, true, 680, 960),
  study("S04", "Eczema", "Hospital", "Africa", [], 0.3, null, 150, 300),
  study("S05", "Asthma", "Registry", "Americas", [null, null], 0.4, false, 320, 820),
  study("S06", "Hypertension", "Biobank", "Europe", ["A", "C"], 0.437, true, 950, 1200),
  study("S07", "Migraine", "Hospital", "Asia", ["B", "C"], 0.5, false, 240, 370),
  study("S08", "Eczema", "Registry", "Europe", ["C"], 0.6, true, 510, 620),
  study("S09", "Asthma", "Biobank", "Africa", ["A", ""], 0.7, true, 760, 880),
  study("S10", "Hypertension", "Hospital", "Unknown", ["D"], 0.762, false, 130, 240),
  study("S11", "Type 2 diabetes", "Biobank", "Europe", ["B", "D"], 0.8, true, 530, 670),
  study("S12", "Migraine", "Registry", "Asia", ["A"], 0.9, false, 250, 400),
  study("S13", "Asthma", "Hospital", "Europe", ["A", "D"], 1, true, 420, 640),
  study("S14", "Eczema", "Biobank", "Americas", [null, "D"], null, null, 650, 720),
  study("S15", "Type 2 diabetes", "Registry", "Africa", ["B"], 0.436, true, 470, 750),
  study("S16", "Hypertension", "Hospital", "Europe", [""], 0.763, false, 210, 270),
  study("S17", "Migraine", "Biobank", "Europe", ["A", "B", "C"], 0.55, false, 800, 950),
  study("S18", "Asthma", "Registry", "Asia", ["C", "D"], null, true, 380, 440),
];

const participants = (row: Study) => row.cases + row.controls;
const cohortLabels = (row: Study) => row.cohorts.filter(Boolean).join(", ");

export const columns: OtTableColumn<Study>[] = [
  {
    id: "id",
    label: "Study ID",
    sticky: true,
    enableHiding: false,
    sortable: true,
    sortField: "id",
    searchFields: ["id"],
  },
  {
    id: "trait.name",
    label: "Trait",
    sortable: true,
    sortField: "trait.name",
    searchFields: ["trait.name"],
  },
  {
    id: "source",
    label: "Source",
    group: "Recruitment",
    sortable: true,
    sortField: "source",
    searchFields: ["source"],
    enableColumnFilter: true,
  },
  {
    id: "region",
    label: "Region",
    group: "Recruitment",
    sortable: true,
    sortField: "region",
    searchFields: ["region"],
    enableColumnFilter: true,
  },
  {
    id: "cohorts",
    label: "Cohorts",
    group: "Recruitment",
    renderCell: (row) => cohortLabels(row) || "—",
    filterValue: cohortLabels,
  },
  {
    id: "participants",
    label: "Participants",
    group: "Recruitment",
    numeric: true,
    sortable: true,
    renderCell: participants,
    filterValue: participants,
    exportValue: participants,
  },
  {
    id: "score",
    label: "Score",
    group: "Results",
    numeric: true,
    sortable: true,
    sortField: "score",
    renderCell: (row) => row.score ?? "—",
  },
  {
    id: "replicated",
    label: "Replicated",
    group: "Results",
    renderCell: (row) => (row.replicated == null ? "—" : row.replicated ? "Yes" : "No"),
  },
];

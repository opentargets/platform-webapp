# MCP Widgets Server — Architecture & Widget Registry

## Directory Structure

```
apps/mcp-widgets-server/
├── src/                        # Server-side Node.js code (runs in Claude Desktop / MCP host)
│   ├── sections/
│   │   └── registry.ts         # Single source of truth: all section widget definitions
│   ├── widgets/
│   │   ├── index.ts            # Widget registry builder + sectionPathToId utility
│   │   ├── associations.ts     # Manual widget defs (associations on the fly, disease + target)
│   │   ├── molecular-structure.ts  # Manual widget def (AlphaFold 3D viewer)
│   │   └── types.ts            # WidgetDef type
│   ├── mcp-server.ts           # MCP tool + resource registration, widget HTML shell, CSP
│   ├── index.ts                # Server entrypoint
│   └── stdio.ts                # stdio MCP transport
│
├── widget-src/                 # Browser-side React code (compiled to IIFE bundles)
│   ├── associations/           # Associations on the fly (@ot/associations AssociationsView)
│   ├── molecular-structure/    # Custom 3D viewer React app
│   └── shared/
│       ├── createWidgetEntry.tsx  # mountWidget() — React root bootstrapper for all widgets
│       └── stubs/
│           ├── ui-index.tsx    # Stub replacements for @ot/ui barrel (used by all section widgets)
│           ├── ui-aotf-index.tsx # ui-index + real Viewer exports, for the associations widget
│           └── ui-ms-index.tsx # Stub/real mix for molecular-structure widget (includes real Viewer providers)
│
└── vite/                       # Build tooling
    ├── widget.config.base.ts   # Shared Vite config factory + Vite plugins
    ├── section-widget.plugin.ts # Auto-generates entry code + Vite config for section widgets
    ├── widget.config.associations.ts # Custom Vite config for the associations widget
    └── widget.config.ms.ts     # Custom Vite config for molecular-structure widget
```

### `src/` vs `widget-src/` — the key distinction

| | `src/` | `widget-src/` |
|---|---|---|
| **Runs in** | Node.js (server / MCP host) | Browser (iframe inside Claude Desktop) |
| **Purpose** | Registers MCP tools, serves the widget HTML shell + CSP allowlist | React components compiled into self-contained IIFE bundles |
| **Output** | Running MCP server process | `dist/widgets/*.js` IIFE bundle files |
| **Build tool** | `tsx` (TypeScript execution) | Vite (browser bundle) |

When Claude calls an MCP tool, `src/mcp-server.ts` serves the widget HTML shell (bundle inlined)
as an MCP App resource, with `_meta.ui.csp.connectDomains` allowlisting the GraphQL API origin
(and any extra origins the widget needs, via `WidgetDef.extraConnectDomains`). The widget's own
Apollo client then fetches data directly from the iframe — there is no server-side prefetch.

---

## How to add a new section widget

1. Add an entry to `src/sections/registry.ts`
2. Run `yarn build:widgets:<entity>` (or `yarn build:widgets` for all)
3. Restart Claude Desktop

If the section fetches anything beyond the OT GraphQL API (e.g. a third-party CDN), set
`extraConnectDomains` on the `SectionDef` entry itself (see `target/Bibliography`,
`evidence/EuropePmc`, `target/SubcellularLocation`, or `target/MolecularStructure` for examples).

If the section imports a package directly rather than through a shared `ui` wrapper (e.g. `3dmol`),
set `extraDedupe` too — see `target/MolecularStructure`. Before adding a new section, check it for
components that import platform modules (`Link`, `useConfigContext`, etc.) via a **relative path**
rather than the `"ui"` barrel — those bypass the widget stubs in `widget-src/shared/stubs/` and need
handling at the Vite-plugin level (`createPlatformStubsPlugin` in `vite/widget.config.base.ts`), not
just a barrel re-export. This bit `PublicationWrapper`/`ConfigurationProvider`/`Link` and
`OtAsyncTooltip`/`GenomicLocation` during the initial migration — grep the section's files for
`^import` and check anything not going through `"ui"`.

---

## Included section widgets (69 total)

### Target (18 sections)

| Tool name | Section | Input | Notes |
|-----------|---------|-------|-------|
| `get_target_cancer_hallmarks_widget` | `target/CancerHallmarks` | `ensemblId` | |
| `get_target_chemical_probes_widget` | `target/ChemicalProbes` | `ensemblId` | |
| `get_target_comparative_genomics_widget` | `target/ComparativeGenomics` | `ensemblId` | |
| `get_target_depmap_widget` | `target/DepMap` | `ensemblId` | |
| `get_target_drugs_widget` | `target/Drugs` | `ensemblId` | |
| `get_target_baseline_expression_widget` | `target/BaselineExpression` | `ensemblId` | |
| `get_target_bibliography_widget` | `target/Bibliography` | `ensemblId` | |
| `get_target_gene_ontology_widget` | `target/GeneOntology` | `ensemblId` | |
| `get_target_genetic_constraint_widget` | `target/GeneticConstraint` | `ensemblId` | |
| `get_target_molecular_interactions_widget` | `target/MolecularInteractions` | `ensemblId` | |
| `get_target_molecular_structure_widget` | `target/MolecularStructure` | `ensemblId` | Experimental PDB + AlphaFold viewer; raw `3dmol` usage (`extraDedupe`) and 3 extra CSP domains (UniProt, AlphaFold, PDBe) — distinct from the manual `variant/MolecularStructure` widget |
| `get_target_mouse_phenotypes_widget` | `target/MousePhenotypes` | `ensemblId` | |
| `get_target_pathways_widget` | `target/Pathways` | `ensemblId` | |
| `get_target_pharmacogenomics_widget` | `target/Pharmacogenomics` | `ensemblId` | |
| `get_target_qtl_credible_sets_widget` | `target/QTLCredibleSets` | `ensemblId` | |
| `get_target_safety_widget` | `target/Safety` | `ensemblId` | |
| `get_target_subcellular_location_widget` | `target/SubcellularLocation` | `ensemblId` | |
| `get_target_tractability_widget` | `target/Tractability` | `ensemblId` | |

### Disease (6 sections)

| Tool name | Section | Input |
|-----------|---------|-------|
| `get_disease_drugs_widget` | `disease/Drugs` | `efoId` |
| `get_disease_bibliography_widget` | `disease/Bibliography` | `efoId` |
| `get_disease_gwas_studies_widget` | `disease/GWASStudies` | `efoId` |
| `get_disease_ot_projects_widget` | `disease/OTProjects` | `efoId` |
| `get_disease_ontology_widget` | `disease/Ontology` | `efoId` |
| `get_disease_phenotypes_widget` | `disease/Phenotypes` | `efoId` |

### Drug (6 sections)

| Tool name | Section | Input | Notes |
|-----------|---------|-------|-------|
| `get_drug_adverse_events_widget` | `drug/AdverseEvents` | `chemblId` | |
| `get_drug_bibliography_widget` | `drug/Bibliography` | `chemblId` | |
| `get_drug_indications_widget` | `drug/Indications` | `chemblId` | Two-query: indications + `ClinicalRecordsQuery` (filtered on row click) |
| `get_drug_warnings_widget` | `drug/DrugWarnings` | `chemblId` | |
| `get_drug_mechanisms_of_action_widget` | `drug/MechanismsOfAction` | `chemblId` | |
| `get_drug_pharmacogenomics_widget` | `drug/Pharmacogenomics` | `chemblId` | |

### Evidence (23 sections)

| Tool name | Section | Input | Notes |
|-----------|---------|-------|-------|
| `get_evidence_crispr_widget` | `evidence/CRISPR` | `ensemblId` + `efoId` | |
| `get_evidence_crispr_screen_widget` | `evidence/CRISPRScreen` | `ensemblId` + `efoId` | |
| `get_evidence_cancer_biomarkers_widget` | `evidence/CancerBiomarkers` | `ensemblId` + `efoId` | |
| `get_evidence_cancer_gene_census_widget` | `evidence/CancerGeneCensus` | `ensemblId` + `efoId` | |
| `get_evidence_chembl_widget` | `evidence/Chembl` | `ensemblId` + `efoId` | |
| `get_evidence_clingen_widget` | `evidence/ClinGen` | `ensemblId` + `efoId` | |
| `get_evidence_eva_widget` | `evidence/EVA` | `ensemblId` + `efoId` | |
| `get_evidence_eva_somatic_widget` | `evidence/EVASomatic` | `ensemblId` + `efoId` | |
| `get_evidence_europe_pmc_widget` | `evidence/EuropePmc` | `ensemblId` + `efoId` | Fetches publication details directly from EuropePMC (extra CSP `connectDomains`) |
| `get_evidence_expression_atlas_widget` | `evidence/ExpressionAtlas` | `ensemblId` + `efoId` | |
| `get_evidence_gwas_credible_sets_widget` | `evidence/GWASCredibleSets` | `ensemblId` + `efoId` | |
| `get_evidence_gene2phenotype_widget` | `evidence/Gene2Phenotype` | `ensemblId` + `efoId` | |
| `get_evidence_gene_burden_widget` | `evidence/GeneBurden` | `ensemblId` + `efoId` | |
| `get_evidence_genomics_england_widget` | `evidence/GenomicsEngland` | `ensemblId` + `efoId` | |
| `get_evidence_impc_widget` | `evidence/Impc` | `ensemblId` + `efoId` | |
| `get_evidence_intogen_widget` | `evidence/IntOgen` | `ensemblId` + `efoId` | |
| `get_evidence_ot_crispr_widget` | `evidence/OTCRISPR` | `ensemblId` + `efoId` | |
| `get_evidence_ot_encore_widget` | `evidence/OTEncore` | `ensemblId` + `efoId` | |
| `get_evidence_ot_validation_widget` | `evidence/OTValidation` | `ensemblId` + `efoId` | |
| `get_evidence_orphanet_widget` | `evidence/Orphanet` | `ensemblId` + `efoId` | |
| `get_evidence_reactome_widget` | `evidence/Reactome` | `ensemblId` + `efoId` | |
| `get_evidence_uniprot_literature_widget` | `evidence/UniProtLiterature` | `ensemblId` + `efoId` | |
| `get_evidence_uniprot_variants_widget` | `evidence/UniProtVariants` | `ensemblId` + `efoId` | |

### Credible Set (5 sections)

| Tool name | Section | Input |
|-----------|---------|-------|
| `get_l2g_widget` | `credibleSet/Locus2Gene` | `studyLocusId` |
| `get_credible_set_gwas_coloc_widget` | `credibleSet/GWASColoc` | `studyLocusId` |
| `get_credible_set_mol_qtl_coloc_widget` | `credibleSet/MolQTLColoc` | `studyLocusId` |
| `get_credible_set_variants_widget` | `credibleSet/Variants` | `studyLocusId` |
| `get_credible_set_e2g_widget` | `credibleSet/EnhancerToGenePredictions` | `studyLocusId` |

### Study (3 sections)

| Tool name | Section | Input | Notes |
|-----------|---------|-------|-------|
| `get_gwas_credible_sets_widget` | `study/GWASCredibleSets` | `studyId` | |
| `get_study_qtl_credible_sets_widget` | `study/QTLCredibleSets` | `studyId` | |
| `get_shared_trait_studies_widget` | `study/SharedTraitStudies` | `studyId` | Two-query: fetches disease IDs first, then queries studies by `diseaseIds` |

### Variant (8 sections)

| Tool name | Section | Input |
|-----------|---------|-------|
| `get_variant_effect_widget` | `variant/VariantEffect` | `variantId` |
| `get_variant_eva_widget` | `variant/EVA` | `variantId` |
| `get_variant_e2g_widget` | `variant/EnhancerToGenePredictions` | `variantId` |
| `get_variant_gwas_credible_sets_widget` | `variant/GWASCredibleSets` | `variantId` |
| `get_variant_pharmacogenomics_widget` | `variant/Pharmacogenomics` | `variantId` |
| `get_variant_qtl_credible_sets_widget` | `variant/QTLCredibleSets` | `variantId` |
| `get_variant_uniprot_widget` | `variant/UniProtVariants` | `variantId` |
| `get_variant_vep_widget` | `variant/VariantEffectPredictor` | `variantId` |

### Manual widgets (custom entry points)

| Tool name | Section | Notes |
|-----------|---------|-------|
| `get_molecular_structure_widget` | `variant/MolecularStructure` | Custom 3D AlphaFold viewer; fetches CIF/pathogenicity/domain data directly from AlphaFold + UniProt (extra CSP `connectDomains`) |
| `get_disease_associations_widget` | `@ot/associations` | Associations on the fly for a disease. Input `efoId`, optional `targetIds` (list, the view's `rowsFilter`) and `table` (`associations` \| `prioritisations`, the view's `defaultTable`) |
| `get_target_associations_widget` | `@ot/associations` | Associations on the fly for a target. Input `ensemblId`, optional `diseaseIds` (list, `rowsFilter`) |

The two associations tools share one bundle, `associations.js`; the widget opens a disease or
target view by which id it gets. It renders `AssociationsView` with `stateStore="memory"`, the
`advancedFilters`, `columnOptions` and `displayMode` controls (no upload: the tool already
chose the rows; no export: how export works in an MCP app is still open), and the platform's
`associationsSections`, so expanded cells show the same evidence and target sections as the
platform (hence the Europe PMC, AlphaFold, UniProt and SwissBioPics `connectDomains`).
Platform paths open as full platform URLs through `app.openLink`. Their non-string inputs
come from `WidgetDef.inputSchema`, a zod shape that replaces `inputParam(s)` when set.

The associations query uses the new API schema (`sort`, `datasourcePolicyOverrides`). In
production that is `https://api.platform.opentargets.org/graphql`; the older
`/api/v4/graphql` path rejects it. Point `OT_API_URL` at an API with the new schema.

---

## Excluded sections

These sections exist in `packages/sections/src` but are not in the registry.

| Section | Entity | Reason excluded |
|---------|--------|-----------------|
| `variant/MolecularStructure` | Variant | Covered by `get_molecular_structure_widget` (manual) |

Note: `target/Bibliography`, `disease/Bibliography`, `drug/Bibliography`, `disease/GWASStudies`, `target/MolecularInteractions`, `target/SubcellularLocation`, `evidence/EuropePmc`, and `target/MolecularStructure` were previously listed here but turned out not to be real blockers. The first four were mostly documentation drift — the widget entry codegen just renders `Body` directly and lets it fetch its own data, so cursor pagination and array-shaped GraphQL variables inside `Body` don't matter. `MolecularInteractions` needed a one-line `usePlatformApi()` stub fix; `SubcellularLocation` and `EuropePmc` needed one `extraConnectDomains` entry each. `target/MolecularStructure` was a genuine miscategorization — it was claimed to be "covered by the manual widget," but it's a distinct component (its own experimental-PDB + AlphaFold viewer, own CIF parser) live on the platform (unlike `target/OverlappingVariants` below); it needed new per-section `extraDedupe` support (for its direct `3dmol` usage) plus 3 CSP domains. All eight are now in the registry above — every excluded section that's actually live on the platform has been migrated.

Note: `target/OverlappingVariants` was previously listed here but is out of scope entirely — it's not rendered on the real Open Targets Platform (disabled/commented out in `apps/platform/src/pages/TargetPage/Profile.tsx`), so there's no live platform widget to migrate.

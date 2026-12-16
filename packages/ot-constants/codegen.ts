import { resolve } from "node:path";
import type { CodegenConfig } from "@graphql-codegen/cli";
import { config as dotenvConfig } from "dotenv";

// Load .env from apps/platform directory
dotenvConfig({ path: resolve(__dirname, "../../apps/platform/.env") });

// The partner (PPP) API's schema is the public one plus the partner-only fields
// (`otarProjects`, the `otCrispr`/`encore`/`otCrisprValidation` evidence views, ...),
// so generate against it to type the partner widgets too:
//   CODEGEN_API_URL=https://api.partner-platform.opentargets.xyz/api/v4/graphql yarn generateAPITypes
const API_URL = process.env.CODEGEN_API_URL ?? process.env.VITE_API_URL;

if (!API_URL) {
  throw new Error("VITE_API_URL environment variable is not set in .env file");
}

// Documents already migrated to the current API: each gets an exact result type
// (`<OperationName>` / `<OperationName>Variables`) in src/types/index.ts. Add a
// page's documents here once its queries validate against the API.
const MIGRATED_DOCUMENTS = [
  "apps/platform/src/pages/DiseasePage/**/*.gql",
  "apps/platform/src/pages/DrugPage/**/*.gql",
  "apps/platform/src/pages/TargetPage/**/*.gql",
  "packages/ot-associations/src/queries/*.gql",
  "packages/ot-associations/src/components/Table/RowInteractors/InteractorsQuery.gql",
  "apps/platform/src/components/GeneEnrichmentAnalysis/api/*.gql",
  "packages/sections/src/disease/{Bibliography,Drugs,GWASStudies,Ontology,OTProjects,Phenotypes}/*.gql",
  "packages/sections/src/drug/**/*.gql",
  // OverlappingVariants stays out: the API has no Target.proteinCodingCoordinates.
  // Two globs because a single brace list this long exceeds the 255-byte limit of
  // a path component
  "packages/sections/src/target/{BaselineExpression,Bibliography,CancerHallmarks,ChemicalProbes,ComparativeGenomics,DepMap,Drugs,GeneOntology,GeneticConstraint}/*.gql",
  "packages/sections/src/target/{MolecularInteractions,MolecularStructure,MousePhenotypes,Pathways,Pharmacogenomics,QTLCredibleSets,Safety,SubcellularLocation,TargetGenomicRegion,Tractability}/*.gql",
  "packages/ui/src/components/ClinicalReports/*.gql",
  "apps/platform/src/pages/{VariantPage,StudyPage,CredibleSetPage,EvidencePage}/**/*.gql",
  "packages/sections/src/study/**/*.gql",
  "packages/sections/src/variant/{EVA,EnhancerToGenePredictions,GWASCredibleSets,MolecularStructure,Pharmacogenomics,QTLCredibleSets,UniProtVariants,VariantEffect,VariantEffectPredictor,VariantGenomicRegion}/*.gql",
  "packages/sections/src/credibleSet/**/*.gql",
  "packages/sections/src/evidence/{CancerBiomarkers,CancerGeneCensus,ClinGen,ClinicalPrecedence,CRISPR,CRISPRScreen,EuropePmc,EVA,EVASomatic,ExpressionAtlas}/*.gql",
  "packages/sections/src/evidence/{Gene2Phenotype,GeneBurden,GenomicsEngland,GWASCredibleSets,Impc,IntOgen,Orphanet,Reactome,UniProtLiterature,UniProtVariants}/*.gql",
  // partner-only (PPP) evidence widgets: need the PPP schema, see CODEGEN_API_URL above
  "packages/sections/src/evidence/{OTCRISPR,OTEncore,OTValidation}/*.gql",
].map((glob) => resolve(__dirname, "../..", glob));

// `<Name>.ppp.gql` files are the partner (PPP) variants of a shared `<Name>.gql`: the same
// operation, with fields only the PPP API has. They keep the operation name (tests and the
// API playground rely on it), so they stay out of the generated types, which come from the
// public document.
const PPP_VARIANTS = `!${resolve(__dirname, "../..")}/**/*.ppp.gql`;

const config: CodegenConfig = {
  overwrite: true,
  schema: API_URL,
  documents: [...MIGRATED_DOCUMENTS, PPP_VARIANTS],
  errorsOnly: false,
  generates: {
    "./src/types/index.ts": {
      plugins: ["typescript", "typescript-operations", "typescript-graphql-request"],
      config: { gqlTagName: "gql", rawRequest: false, omitOperationSuffix: true },
    },
  },
};

export default config;

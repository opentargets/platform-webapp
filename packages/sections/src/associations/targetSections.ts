import * as Target from "../target";

// Target sections shown when a prioritisation cell is expanded, keyed by column id.
const targetSections = new Map<any, any>([
  ["tractability", Target.Tractability.getBodyComponent()],
  ["drugs", Target.Drugs.getBodyComponent()],
  ["safety", Target.Safety.getBodyComponent()],
  ["expressions", Target.BaselineExpression.getBodyComponent()],
  ["depMapEssentiality", Target.DepMap.getBodyComponent()],
  ["geneOntology", Target.GeneOntology.getBodyComponent()],
  ["molecularStructure", Target.MolecularStructure.getBodyComponent()],
  ["pathways", Target.Pathways.getBodyComponent()],
  ["bibliography", Target.Bibliography.getBodyComponent()],
  ["subcellularLocation", Target.SubcellularLocation.getBodyComponent()],
  ["chemicalProbes", Target.ChemicalProbes.getBodyComponent()],
  ["cancerHallmarks", Target.CancerHallmarks.getBodyComponent()],
  ["geneticConstraint", Target.GeneticConstraint.getBodyComponent()],
  ["interactions", Target.MolecularInteractions.getBodyComponent()],
  ["mousePhenotypes", Target.MousePhenotypes.getBodyComponent()],
  ["compGenomics", Target.ComparativeGenomics.getBodyComponent()],
  ["qtlCredibleSets", Target.QTLCredibleSets.getBodyComponent()],
]);

export default targetSections;

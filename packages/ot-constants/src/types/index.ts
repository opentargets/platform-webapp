import { GraphQLClient, RequestOptions } from 'graphql-request';
import gql from 'graphql-tag';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  NaiveDate: { input: any; output: any; }
};

/**
 * Significant adverse events associated with drugs sharing the same pharmacological target. This
 * dataset is based on the FDA's Adverse Event Reporting System (FAERS) reporting post-marketing
 * surveillance data and it's filtered to include only reports submitted by health professionals.
 * The significance of a given target-ADR is estimated using a Likelihood Ratio Test (LRT) using
 * all reports associated with the drugs with the same target.
 */
export type AdverseEvent = {
  __typename?: 'AdverseEvent';
  /** Number of reports mentioning drug and adverse event. */
  count: Scalars['Int']['output'];
  /** Log-likelihood ratio. */
  logLR: Scalars['Float']['output'];
  /** 8 digit unique meddra identification number. */
  meddraCode: Scalars['String']['output'];
  /** Meddra term on adverse event. */
  name: Scalars['String']['output'];
};

/**
 * The result of a paginated query, containing the total number of items, the items, and statistics
 * about the query.
 */
export type AdverseEventPage = {
  __typename?: 'AdverseEventPage';
  count: Scalars['Int']['output'];
  rows: Array<AdverseEvent>;
  stats: AdverseEventStats;
};

/** Statistics for a set of adverse events. */
export type AdverseEventStats = {
  __typename?: 'AdverseEventStats';
  /** LLR critical value to define significance. */
  criticalValue: Scalars['Float']['output'];
};

/** Type of aggregation used to calculate the yearly evidence count. */
export enum AggregationType {
  /** Aggregates the evidence of each datasource separately. */
  DatasourceId = 'datasourceId',
  /** Aggregates all the evidence of all datasources into an overall score. */
  Overall = 'overall'
}

/** Allele frequencies of the variant in different populations. */
export type AlleleFrequency = {
  __typename?: 'AlleleFrequency';
  /** Frequency of the alternate allele in the population (ranging from 0 to 1). */
  alleleFrequency?: Maybe<Scalars['Float']['output']>;
  /** Name of the population where the allele frequency was measured. */
  populationName?: Maybe<Scalars['String']['output']>;
};

/** Assays used in the study. */
export type Assay = {
  __typename?: 'Assay';
  /** Description of the assay. */
  description?: Maybe<Scalars['String']['output']>;
  /** Indicates if the assay was positive or negative for the target. */
  isHit?: Maybe<Scalars['Boolean']['output']>;
  /** Short name of the assay. */
  shortName?: Maybe<Scalars['String']['output']>;
};

/** Sort types. Contain the sort field and direction. */
export type AssociationSort = {
  /** The direction to sort in. */
  direction: SortDirection;
  /**
   * The key to sort by. Can either be `score` to use the overall association score (default) or
   * a datasource id (e.g., `impc`).
   */
  key?: Scalars['String']['input'];
};

/** Association time series entry for a target-disease association. */
export type AssociationTimeseries = {
  __typename?: 'AssociationTimeseries';
  /** Type of aggregation used to calculate the yearly evidence count. */
  aggregationType: AggregationType;
  /**
   * Datasource identifier of the aggregation: eg. `gwas_credible_set` or `None` if the
   * aggregation is by overall score.
   */
  aggregationValue?: Maybe<Datasource>;
  /** Association score based on evidence up until a given year. */
  associationScore: Scalars['Float']['output'];
  /** EFO ID of the association disease. */
  diseaseId: Scalars['String']['output'];
  /**
   * Flag indicating whether the novelty calculation is based on direct evidence only or
   * includes indirect evidence.
   */
  isDirect: Scalars['Boolean']['output'];
  /** Novelty of the association at the given year. */
  novelty?: Maybe<Scalars['Float']['output']>;
  /** Ensembl ID of the association target. */
  targetId: Scalars['String']['output'];
  /** Year up to and including which evidence is considered. */
  year?: Maybe<Scalars['Int']['output']>;
  /**
   * Yearly count of evidence supporting the disease/target association (for a given
   * datasource).
   */
  yearlyEvidenceCount?: Maybe<Scalars['Int']['output']>;
};

/** The result of a paginated query, containing the total number of items and the items. */
export type AssociationTimeseriesPage = {
  __typename?: 'AssociationTimeseriesPage';
  count: Scalars['Int']['output'];
  rows: Array<AssociationTimeseries>;
};

/** Attributes of the hallmark annotation. */
export type Attributes = {
  __typename?: 'Attributes';
  /** Description of the hallmark attribute. */
  description: Scalars['String']['output'];
  /** Name of the hallmark attribute. */
  name: Scalars['String']['output'];
  /** PubMed ID of the supporting literature for the hallmark attribute [bioregistry:pubmed]. */
  pmid?: Maybe<Scalars['Int']['output']>;
};

/** Aggregated expression data generated from RNA-seq and mass spectrometry proteomic data. */
export type BaselineExpression = {
  __typename?: 'BaselineExpression';
  /** Cell type biosample reported by study. */
  celltypeBiosample?: Maybe<Biosample>;
  /** Tissue or cell type reported by study. */
  celltypeBiosampleFromSource?: Maybe<Scalars['String']['output']>;
  /** Cell type biosample parent reported by study. */
  celltypeBiosampleParent?: Maybe<Biosample>;
  /** Origin of expression data. */
  datasourceId: Scalars['String']['output'];
  /** Type of expression data. */
  datatypeId: Scalars['String']['output'];
  /**
   * Proportion of biosamples, within the dataset, that display median expression above a
   * threshold.
   */
  distributionScore: Scalars['Float']['output'];
  /** Maximum value of expression. */
  max?: Maybe<Scalars['Float']['output']>;
  /** Median value of expression. */
  median?: Maybe<Scalars['Float']['output']>;
  /** Minimum value of expression. */
  min?: Maybe<Scalars['Float']['output']>;
  /** First quantile of expression. */
  q1?: Maybe<Scalars['Float']['output']>;
  /** Third quantile of expression. */
  q3?: Maybe<Scalars['Float']['output']>;
  /** Quality control flags or notes for baseline expression. */
  qualityControls: Array<Scalars['String']['output']>;
  /** Measure of how specific expression is to a biosample. */
  specificityScore?: Maybe<Scalars['Float']['output']>;
  /** Target identifier from the source. */
  targetFromSourceId?: Maybe<Scalars['String']['output']>;
  /** Unique identifier for the target. */
  targetId: Scalars['String']['output'];
  /** Tissue biosample reported by study. */
  tissueBiosample?: Maybe<Biosample>;
  /** Cell type reported by study. */
  tissueBiosampleFromSource?: Maybe<Scalars['String']['output']>;
  /** Tissue biosample parent reported by study. */
  tissueBiosampleParent?: Maybe<Biosample>;
  /** Unit for the target expression. */
  unit: Scalars['String']['output'];
};

/** The result of a paginated query, containing the total number of items and the items. */
export type BaselineExpressionPage = {
  __typename?: 'BaselineExpressionPage';
  count: Scalars['Int']['output'];
  rows: Array<BaselineExpression>;
};

/** Container for all biological model-related attributes. */
export type BiologicalModels = {
  __typename?: 'BiologicalModels';
  /** The specific allelic composition of the mouse model. */
  allelicComposition: Scalars['String']['output'];
  /** The genetic background strain of the mouse model. */
  geneticBackground: Scalars['String']['output'];
  /** Unique identifier for the biological model [bioregistry:mgi]. */
  id?: Maybe<Scalars['String']['output']>;
  /** References related to the mouse model [bioregistry:pubmed]. */
  literature: Array<Scalars['String']['output']>;
};

export type BiomarkerGeneExpression = {
  __typename?: 'BiomarkerGeneExpression';
  id?: Maybe<GeneOntology>;
  /** Raw gene expression annotation from the source. */
  name?: Maybe<Scalars['String']['output']>;
};

/** List of biomarkers. */
export type Biomarkers = {
  __typename?: 'Biomarkers';
  /** List of gene expression altering biomarkers. */
  geneExpression: Array<BiomarkerGeneExpression>;
  /** List of genetic variation biomarkers. */
  geneticVariation: Array<GeneticVariation>;
};

/**
 * Integration of biosample metadata about tissues or cell types derived from multiple ontologies
 * including EFO, UBERON, CL, GO and others.
 */
export type Biosample = {
  __typename?: 'Biosample';
  /** List of ancestor biosample IDs in the ontology. */
  ancestors: Array<Scalars['String']['output']>;
  /** Unique identifier for the biosample. */
  biosampleId: Scalars['String']['output'];
  /** Name of the biosample. */
  biosampleName: Scalars['String']['output'];
  /** Direct child biosample IDs in the ontology. */
  children: Array<Scalars['String']['output']>;
  /** List of descendant biosample IDs in the ontology. */
  descendants: Array<Scalars['String']['output']>;
  /** Description of the biosample. */
  description?: Maybe<Scalars['String']['output']>;
  /** Direct parent biosample IDs in the ontology. */
  parents: Array<Scalars['String']['output']>;
  /** List of synonymous names for the term. */
  synonyms: Array<Scalars['String']['output']>;
  /** Cross-reference IDs from other ontologies. */
  xrefs: Array<Scalars['String']['output']>;
};

/** Cancer hallmarks associated with the target gene. */
export type CancerHallmarks = {
  __typename?: 'CancerHallmarks';
  /** Description of the cancer hallmark. */
  description: Scalars['String']['output'];
  /** Impact of the cancer hallmark on the target. */
  impact?: Maybe<Scalars['String']['output']>;
  /** Label associated with the cancer hallmark. */
  label: Scalars['String']['output'];
  /** PubMed ID of the supporting literature for the cancer hallmark [bioregistry:pubmed]. */
  pmid: Scalars['Int']['output'];
};

/** The Ensembl canonical transcript of the target gene. */
export type CanonicalTranscript = {
  __typename?: 'CanonicalTranscript';
  /** Chromosome location of the canonical transcript. */
  chromosome: Scalars['String']['output'];
  /** Genomic end position of the canonical transcript. */
  end: Scalars['Int']['output'];
  /** The Ensembl transcript identifier for the canonical transcript. */
  id: Scalars['String']['output'];
  /** Genomic start position of the canonical transcript. */
  start: Scalars['Int']['output'];
  /** Strand orientation of the canonical transcript. */
  strand: Strand;
};

/** Entity category this similarity refers to (`Target`, `Disease` or `Drug`). */
export enum Category {
  /** The similarity refers to a `Disease` entity. */
  Disease = 'DISEASE',
  /** The similarity refers to a `Drug` entity. */
  Drug = 'DRUG',
  /** The similarity refers to a `Target` entity. */
  Target = 'TARGET'
}

/**
 * Chemical probes related to the target. High-quality chemical probes are small molecules that can
 * be used to modulate and study the function of proteins.
 */
export type ChemicalProbe = {
  __typename?: 'ChemicalProbe';
  /** Whether the chemical probe serves as a control. */
  control?: Maybe<Scalars['String']['output']>;
  /** Probe identifier from the source, used to cross-reference drug information. */
  drugFromSourceId?: Maybe<Scalars['String']['output']>;
  /** Drug ID associated with the chemical probe. */
  drugId?: Maybe<Scalars['String']['output']>;
  /** Unique identifier for the chemical probe. */
  id: Scalars['String']['output'];
  /** Indicates if the chemical probe is high quality. */
  isHighQuality: Scalars['Boolean']['output'];
  /** Mechanism of action of the chemical probe. */
  mechanismOfAction: Array<Scalars['String']['output']>;
  /** Origin of the chemical probe. */
  origin: Array<Scalars['String']['output']>;
  /** Score for chemical probes related to druggability. */
  probesDrugsScore?: Maybe<Scalars['Float']['output']>;
  /** Score indicating chemical probe activity in cells. */
  scoreInCells?: Maybe<Scalars['Float']['output']>;
  /** Score indicating chemical probe activity in organisms. */
  scoreInOrganisms?: Maybe<Scalars['Float']['output']>;
  /** Ensembl gene ID of the target for the chemical probe. */
  targetFromSourceId: Scalars['String']['output'];
  /** URLs linking to more information about the chemical probe. */
  urls: Array<Url>;
};

/** Chromosome type. */
export enum Chromosome {
  Chr1 = 'chr1',
  Chr2 = 'chr2',
  Chr3 = 'chr3',
  Chr4 = 'chr4',
  Chr5 = 'chr5',
  Chr6 = 'chr6',
  Chr7 = 'chr7',
  Chr8 = 'chr8',
  Chr9 = 'chr9',
  Chr10 = 'chr10',
  Chr11 = 'chr11',
  Chr12 = 'chr12',
  Chr13 = 'chr13',
  Chr14 = 'chr14',
  Chr15 = 'chr15',
  Chr16 = 'chr16',
  Chr17 = 'chr17',
  Chr18 = 'chr18',
  Chr19 = 'chr19',
  Chr20 = 'chr20',
  Chr21 = 'chr21',
  Chr22 = 'chr22',
  Chrmt = 'chrmt',
  Chrx = 'chrx',
  Chry = 'chry'
}

/** Diseases associated with the clinical report. */
export type ClinicalDiseaseListItem = {
  __typename?: 'ClinicalDiseaseListItem';
  /** Disease in the clinical report. */
  disease?: Maybe<Disease>;
  /** Disease name as reported in the source. */
  diseaseFromSource: Scalars['String']['output'];
};

/**
 * A drug-disease pair as reported by clinical trial records.
 *
 * Rows are decoded by position, so field order must match the column order of
 * `src/sql/clinical_indication.sql`. Update both together.
 */
export type ClinicalIndication = {
  __typename?: 'ClinicalIndication';
  /** Number of clinical reports for the drug-disease pair. */
  clinicalReportCount: Scalars['Int']['output'];
  clinicalReports: Array<ClinicalReport>;
  /** The disease entity related to this clinical indication. */
  disease: Disease;
  /** Name of the disease. Null if the disease isn't found. */
  diseaseName?: Maybe<Scalars['String']['output']>;
  /** The molecule entity related to this clinical indication. */
  drug: Drug;
  /** Name of the drug. Null if the drug isn't found. */
  drugName?: Maybe<Scalars['String']['output']>;
  /** Hash of drugId and diseaseId. */
  id: Scalars['String']['output'];
  /** Maximum Clinical Development Status for the association. */
  maxClinicalStage: Scalars['String']['output'];
};

/** The result of a paginated query, containing the total number of items and the items. */
export type ClinicalIndicationPage = {
  __typename?: 'ClinicalIndicationPage';
  count: Scalars['Int']['output'];
  rows: Array<ClinicalIndication>;
};

/** Case-insensitive text search. */
export type ClinicalIndicationSearch = {
  /** Fields to search in. Defaults to all of them. */
  fields?: Array<ClinicalIndicationSearchField>;
  /** Text to look for. Matches if any of `fields` contains it. */
  text: Scalars['String']['input'];
};

/** Text fields that `search` can match against. */
export enum ClinicalIndicationSearchField {
  DrugName = 'DRUG_NAME'
}

/** Sort types. Contain the sort field and direction. */
export type ClinicalIndicationSort = {
  /** The direction to sort in. */
  direction?: SortDirection;
  /** The field to sort by. */
  key: ClinicalIndicationSortField;
};

/** Fields available for sorting. */
export enum ClinicalIndicationSortField {
  /** Number of clinical reports. */
  ClinicalReportCount = 'CLINICAL_REPORT_COUNT',
  /** Alphabetically by drug name. */
  DrugName = 'DRUG_NAME',
  /** By stage, from unknown and withdrawn up to approved and phase IV. */
  MaxClinicalStage = 'MAX_CLINICAL_STAGE'
}

/** A clinical record (e.g. trial, drug label) reporting on drugs and diseases. */
export type ClinicalReport = {
  __typename?: 'ClinicalReport';
  /** Clinical stage of the report. */
  clinicalStage: ClinicalStage;
  /** Countries associated with the clinical report. */
  countries: Array<Scalars['String']['output']>;
  /** Diseases associated with the clinical report. */
  diseases: Array<ClinicalDiseaseListItem>;
  /** Drugs associated with the clinical report. */
  drugs: Array<ClinicalReportDrugListItem>;
  /**
   * Kind of evidence the report describes: INDICATION for a drug/disease claim, SAFETY for a
   * drug warning.
   */
  evidenceType?: Maybe<Scalars['String']['output']>;
  /** Unique identifier for the clinical report. */
  id: Scalars['String']['output'];
  /** Nature of the record the report originates from. */
  origin: Origin;
  /** Clinical phase as reported in the source. */
  phaseFromSource?: Maybe<Scalars['String']['output']>;
  /** Resource or organisation that distributes the data fetched from the primary source. */
  provider: Provider;
  /** Quality control flags or notes for the clinical report. */
  qualityControls: Array<Scalars['String']['output']>;
  /** Side effects or adverse events associated with the clinical report. */
  sideEffects: Array<ClinicalSideEffectListItem>;
  /** Source database or registry from which the clinical report was obtained. */
  source: Scalars['String']['output'];
  /** Title of the clinical report. */
  title?: Maybe<Scalars['String']['output']>;
  /** Brief description of the clinical trial. */
  trialDescription?: Maybe<Scalars['String']['output']>;
  /** Literature references associated with the clinical trial. */
  trialLiterature: Array<TrialLiterature>;
  /** Number of arms in the clinical trial. */
  trialNumberOfArms?: Maybe<Scalars['Int']['output']>;
  /** Official title of the clinical trial as registered. */
  trialOfficialTitle?: Maybe<Scalars['String']['output']>;
  /** Overall status of the clinical trial (e.g. Completed, Terminated). */
  trialOverallStatus?: Maybe<Scalars['String']['output']>;
  /** Phase of the clinical trial. */
  trialPhase?: Maybe<Scalars['String']['output']>;
  /** Primary purpose of the clinical trial (e.g. Treatment, Prevention). */
  trialPrimaryPurpose?: Maybe<Scalars['String']['output']>;
  /** Lead sponsor associated with the clinical trial. */
  trialSponsor: TrialSponsor;
  /** Start date of the clinical trial. */
  trialStartDate?: Maybe<Scalars['NaiveDate']['output']>;
  /** Categories describing reasons why the trial was stopped. */
  trialStopReasonCategories: Array<Scalars['String']['output']>;
  /** Type of clinical study (e.g. Interventional, Observational). */
  trialStudyType?: Maybe<TrialStudyType>;
  /** Reason provided for stopping the clinical trial. */
  trialWhyStopped?: Maybe<Scalars['String']['output']>;
  /** URL linking to the source record. */
  url?: Maybe<Scalars['String']['output']>;
  /** Year the report was registered or published. */
  year?: Maybe<Scalars['Int']['output']>;
};

export type ClinicalReportDrugListItem = {
  __typename?: 'ClinicalReportDrugListItem';
  /** Drug in the clinical report. */
  drug: Drug;
  /** Drug name as reported in the source. */
  drugFromSource: Scalars['String']['output'];
};

/** Side effects or adverse events associated with the clinical report. */
export type ClinicalSideEffectListItem = {
  __typename?: 'ClinicalSideEffectListItem';
  /** Disease for the reported side effect. */
  disease?: Maybe<Disease>;
  /** Side effect disease name as reported in the source. */
  diseaseFromSource?: Maybe<Scalars['String']['output']>;
};

/** Clinical stage of the report. */
export enum ClinicalStage {
  /** The drog is approved for general use. */
  Approval = 'APPROVAL',
  /** Early phase 1. */
  EarlyPhase_1 = 'EARLY_PHASE_1',
  /** Ind. */
  Ind = 'IND',
  /** Phase 1. */
  Phase_1 = 'PHASE_1',
  /** Phase 1/2. */
  Phase_1_2 = 'PHASE_1_2',
  /** Phase 2. */
  Phase_2 = 'PHASE_2',
  /** Phase 2/3. */
  Phase_2_3 = 'PHASE_2_3',
  /** Phase 3. */
  Phase_3 = 'PHASE_3',
  /** Phase 4. */
  Phase_4 = 'PHASE_4',
  /** Preapproval. */
  Preapproval = 'PREAPPROVAL',
  /** Preclinical stage. */
  Preclinical = 'PRECLINICAL',
  /** Unknown phase. */
  Unknown = 'UNKNOWN',
  /** The drug has been Withdrawn. */
  Withdrawal = 'WITHDRAWAL'
}

/**
 * Target-drug associations derived from clinical reports, capturing the maximum clinical stage and
 * associated diseases for each target-drug pair.
 *
 * Rows are decoded by position, so field order must match the column order of
 * `src/sql/clinical_target.sql`. Update both together.
 */
export type ClinicalTargetFromTarget = {
  __typename?: 'ClinicalTargetFromTarget';
  /** Number of clinical reports for the target-drug pair. */
  clinicalReportCount: Scalars['Int']['output'];
  /** Reports related with the drug in question. */
  clinicalReports: Array<ClinicalReport>;
  /** Diseases associated with the clinical reports linked to the drug in question. */
  diseases: Array<ClinicalDiseaseListItem>;
  /** Drug or clinical candidate entity. */
  drug: Drug;
  /** Name of the drug. Null if the drug isn't found. */
  drugName?: Maybe<Scalars['String']['output']>;
  /** Hash between drugId and targetId. */
  id: Scalars['String']['output'];
  maxClinicalStage: Scalars['String']['output'];
};

/** The result of a paginated query, containing the total number of items and the items. */
export type ClinicalTargetPage = {
  __typename?: 'ClinicalTargetPage';
  count: Scalars['Int']['output'];
  rows: Array<ClinicalTargetFromTarget>;
};

/** Case-insensitive text search. */
export type ClinicalTargetSearch = {
  /** Fields to search in. Defaults to all of them. */
  fields?: Array<ClinicalTargetSearchField>;
  /** Text to look for. Matches if any of `fields` contains it. */
  text: Scalars['String']['input'];
};

/** Text fields that `search` can match against. */
export enum ClinicalTargetSearchField {
  DrugName = 'DRUG_NAME'
}

/** Sort types. Contain the sort field and direction. */
export type ClinicalTargetSort = {
  /** The direction to sort in. */
  direction?: SortDirection;
  /** The field to sort by. */
  key: ClinicalTargetSortField;
};

/** Fields available for sorting. */
export enum ClinicalTargetSortField {
  /** Number of clinical reports. */
  ClinicalReportCount = 'CLINICAL_REPORT_COUNT',
  /** Alphabetically by drug name. */
  DrugName = 'DRUG_NAME',
  /** By stage, from unknown and withdrawn up to approved and phase IV. */
  MaxClinicalStage = 'MAX_CLINICAL_STAGE'
}

/**
 * GWAS-GWAS and GWAS-molQTL credible set colocalisation results. Dataset includes colocalising
 * pairs as well as the method and statistics used to estimate the colocalisation.
 */
export type Colocalisation = {
  __typename?: 'Colocalisation';
  /** Average sign of the beta ratio between colocalised variants. */
  betaRatioSignAverage?: Maybe<Scalars['Float']['output']>;
  /** Chromosome where the colocalisation occurs. */
  chromosome: Chromosome;
  /**
   * Colocalisation posterior probability (CLPP) score estimating the probability of shared
   * causal variants. Used in eCAVIAR method.
   */
  clpp: Scalars['Float']['output'];
  /** Method used to estimate colocalisation (e.g., coloc, eCAVIAR). */
  colocalisationMethod: Scalars['String']['output'];
  /** Identifier of the credible set on this side of the colocalisation pair. */
  credibleSetId: Scalars['String']['output'];
  /**
   * Posterior probability that both traits are associated, but with different causal variants
   * (H3). Used in coloc method.
   */
  h3: Scalars['Float']['output'];
  /**
   * Posterior probability that both traits are associated and share a causal variant (H4). Used
   * in coloc method.
   */
  h4: Scalars['Float']['output'];
  /** Number of variants intersecting between two overlapping study-loci. */
  numberColocalisingVariants: Scalars['Int']['output'];
  /** The other credible set in the colocalisation pair. */
  otherCredibleSet?: Maybe<CredibleSet>;
  /** Identifier of the other credible set in the colocalisation pair. */
  otherCredibleSetId: Scalars['String']['output'];
  /** Type of the right-side study (e.g., gwas, eqtl, pqtl). */
  rightStudyType: StudyType;
};

/** Filter for colocalisations. */
export type ColocalisationFilter = {
  /** Keep colocalisations whose study type is one of these. */
  studyTypes?: Array<StudyType>;
};

/** The result of a paginated query, containing the total number of items and the items. */
export type ColocalisationPage = {
  __typename?: 'ColocalisationPage';
  count: Scalars['Int']['output'];
  rows: Array<Colocalisation>;
};

/**
 * Constraint scores for the target gene from GnomAD. Indicates gene intolerance to
 * loss-of-function mutations.
 */
export type Constraint = {
  __typename?: 'Constraint';
  /** Type of constraint applied to the target. */
  constraintType: Scalars['String']['output'];
  /** Expected constraint score. */
  exp?: Maybe<Scalars['Float']['output']>;
  /** Observed constraint score. */
  obs?: Maybe<Scalars['Int']['output']>;
  /** Observed/Expected (OE) constraint score. */
  oe?: Maybe<Scalars['Float']['output']>;
  /** Lower bound of the OE constraint score. */
  oeLower?: Maybe<Scalars['Float']['output']>;
  /** Upper bound of the OE constraint score. */
  oeUpper?: Maybe<Scalars['Float']['output']>;
  /** Constraint score indicating gene intolerance. */
  score?: Maybe<Scalars['Float']['output']>;
  /** Upper bin classification going from more constrained to less constrained. */
  upperBin?: Maybe<Scalars['Int']['output']>;
  /**
   * Interpretable classification of constraint based on 6 bins. [GnomAD labels: 0: `very high`,
   * 1: `high`, 2: `medium`, 3: `low`, 4: `very low`, 5: `very low`].
   */
  upperBin6?: Maybe<Scalars['Int']['output']>;
  /**
   * Upper rank classification for every coding gene assessed by GnomAD going from more
   * constrained to less constrained.
   */
  upperRank?: Maybe<Scalars['Int']['output']>;
};

/**
 * 95% credible sets for GWAS and molQTL studies. Credible sets include all variants in the
 * credible set (locus) as well as the fine-mapping method and derived statistics.
 */
export type CredibleSet = {
  __typename?: 'CredibleSet';
  /** Chromosome which the credible set is located. */
  chromosome: Chromosome;
  /**
   * GWAS-GWAS and GWAS-molQTL credible set colocalisation results. Dataset includes colocalising
   * pairs as well as the method and statistics used to estimate the colocalisation.
   */
  colocalisation: ColocalisationPage;
  /**
   * Flat, sortable and searchable list of this credible set's colocalisations with other
   * credible sets, for the GWAS and molQTL colocalisation tables. Use `colocalisation` for the
   * full colocalisations with the other credible set.
   */
  colocalisationView: CredibleSetColocalisationPage;
  /**
   * Confidence level of the credible set, from 1 (PICS on a reported top hit) to 4 (`SuSiE`
   * with in-sample LD); 0 means unknown.
   */
  confidence: Scalars['Int']['output'];
  /** Identifier of the credible set. */
  credibleSetId: Scalars['String']['output'];
  /** Method used for fine-mapping of credible set. */
  fineMappingMethod: FineMappingMethod;
  /** Whether this credible set is a trans-QTL. */
  isTransQtl: Scalars['Boolean']['output'];
  /** Predictions from Locus2gene gene assignment model. */
  l2GPredictions: L2GPredictionPage;
  /** Beta coefficient of the lead variant, as reported by the source. */
  leadBeta?: Maybe<Scalars['Float']['output']>;
  /** Effect allele frequency of the lead variant. */
  leadEffectAlleleFrequency?: Maybe<Scalars['Float']['output']>;
  /** Exponent value of the lead variant P-value. */
  leadPValueExponent?: Maybe<Scalars['Int']['output']>;
  /** Mantissa value of the lead variant P-value. */
  leadPValueMantissa?: Maybe<Scalars['Float']['output']>;
  /** Position of the lead variant for the credible set (`GRCh38`). */
  leadPosition: Scalars['Int']['output'];
  /** Sample size for the lead variant. */
  leadSampleSize?: Maybe<Scalars['Int']['output']>;
  /** Standard error of the lead variant, as reported by the source. */
  leadStandardError?: Maybe<Scalars['Float']['output']>;
  /** The lead variant for the credible set. */
  leadVariant?: Maybe<Variant>;
  /** Identifier of the lead variant of the credible set. */
  leadVariantId: Scalars['String']['output'];
  /** Variants in the credible set, with their fine-mapping statistics. */
  locus: LocusPage;
  /** End position of the region that was fine-mapped for this credible set. */
  locusEnd: Scalars['Int']['output'];
  /** Number of variants in the credible set. */
  locusSize: Scalars['Int']['output'];
  /** Start position of the region that was fine-mapped for this credible set. */
  locusStart: Scalars['Int']['output'];
  /**
   * Flat, sortable and searchable list of the credible set's variants, for tables. Use `locus`
   * for the full variants or to filter by variant IDs.
   */
  locusView: CredibleSetVariantPage;
  /** Natural log Bayes factor for the entire credible set. */
  logBayesFactor?: Maybe<Scalars['Float']['output']>;
  /** Mean R-squared linkage disequilibrium for variants in the credible set. */
  purityMeanR2?: Maybe<Scalars['Float']['output']>;
  /** Minimum R-squared linkage disequilibrium for variants in the credible set. */
  purityMinR2?: Maybe<Scalars['Float']['output']>;
  /** Quality control flags for this credible set. */
  qualityControls: Array<Scalars['String']['output']>;
  /** GWAS or molQTL study in which the credible set was identified. */
  study?: Maybe<Study>;
  /** Identifier of the GWAS or molQTL study in which the credible set was identified. */
  studyId: Scalars['String']['output'];
  /** Descriptor for whether the credible set is derived from GWAS or molecular QTL. */
  studyType: StudyType;
};


/**
 * 95% credible sets for GWAS and molQTL studies. Credible sets include all variants in the
 * credible set (locus) as well as the fine-mapping method and derived statistics.
 */
export type CredibleSetColocalisationArgs = {
  filter?: ColocalisationFilter;
  page?: Page;
};


/**
 * 95% credible sets for GWAS and molQTL studies. Credible sets include all variants in the
 * credible set (locus) as well as the fine-mapping method and derived statistics.
 */
export type CredibleSetColocalisationViewArgs = {
  page?: Page;
  search?: InputMaybe<CredibleSetColocalisationsSearch>;
  sort?: Array<CredibleSetColocalisationsSort>;
  studyTypes: Array<StudyType>;
};


/**
 * 95% credible sets for GWAS and molQTL studies. Credible sets include all variants in the
 * credible set (locus) as well as the fine-mapping method and derived statistics.
 */
export type CredibleSetL2GPredictionsArgs = {
  page?: Page;
};


/**
 * 95% credible sets for GWAS and molQTL studies. Credible sets include all variants in the
 * credible set (locus) as well as the fine-mapping method and derived statistics.
 */
export type CredibleSetLocusArgs = {
  filter?: InputMaybe<LocusFilter>;
  page?: Page;
};


/**
 * 95% credible sets for GWAS and molQTL studies. Credible sets include all variants in the
 * credible set (locus) as well as the fine-mapping method and derived statistics.
 */
export type CredibleSetLocusViewArgs = {
  page?: Page;
  search?: InputMaybe<CredibleSetVariantsSearch>;
  sort?: Array<CredibleSetVariantsSort>;
};

/**
 * A colocalisation of this credible set with another one, as shown in the credible set page's
 * GWAS and molQTL colocalisation tables. Study, lead variant and P-value fields describe the
 * **other** credible set.
 */
export type CredibleSetColocalisation = {
  __typename?: 'CredibleSetColocalisation';
  /** Average sign of the beta ratio between colocalised variants (directionality). */
  betaRatioSignAverage?: Maybe<Scalars['Float']['output']>;
  /** Description of `biosampleId`. */
  biosampleDescription?: Maybe<Scalars['String']['output']>;
  /** Tissue or cell type of the other credible set's molQTL study. */
  biosampleId?: Maybe<Scalars['String']['output']>;
  /** Name of `biosampleId`. Null when the biosample isn't in the biosample index. */
  biosampleName?: Maybe<Scalars['String']['output']>;
  /**
   * Colocalisation posterior probability (CLPP) score estimating the probability of shared
   * causal variants. Used in eCAVIAR method.
   */
  clpp: Scalars['Float']['output'];
  /** Method used to estimate colocalisation (e.g. coloc, eCAVIAR). */
  colocalisationMethod: Scalars['String']['output'];
  /** Condition of the other credible set's molQTL study (e.g. naive). */
  condition?: Maybe<Scalars['String']['output']>;
  /** This credible set, on the left side of the colocalisation pair. */
  credibleSetId: Scalars['String']['output'];
  /**
   * Posterior probability that both traits are associated, but with different causal variants
   * (H3). Used in coloc method.
   */
  h3: Scalars['Float']['output'];
  /**
   * Posterior probability that both traits are associated and share a causal variant (H4).
   * Used in coloc method.
   */
  h4: Scalars['Float']['output'];
  /** Whether the other credible set is a trans-QTL. */
  isTransQtl: Scalars['Boolean']['output'];
  /** Alternate allele of the lead variant. Null if the variant isn't in the variant index. */
  leadAlternateAllele?: Maybe<Scalars['String']['output']>;
  /** Chromosome of the lead variant. */
  leadChromosome: Chromosome;
  /** Position of the lead variant (`GRCh38`). */
  leadPosition: Scalars['Int']['output'];
  /** Reference allele of the lead variant. Null if the variant isn't in the variant index. */
  leadReferenceAllele?: Maybe<Scalars['String']['output']>;
  /** Lead variant of the other credible set. */
  leadVariantId: Scalars['String']['output'];
  /** Number of variants intersecting between the two credible sets. */
  numberColocalisingVariants: Scalars['Int']['output'];
  /** The other credible set in the colocalisation pair. */
  otherCredibleSetId: Scalars['String']['output'];
  /** Exponent of the other credible set's lead variant P-value. */
  pValueExponent?: Maybe<Scalars['Int']['output']>;
  /** Mantissa of the other credible set's lead variant P-value. */
  pValueMantissa?: Maybe<Scalars['Float']['output']>;
  /** Source project of the other credible set's study. */
  projectId: Scalars['String']['output'];
  /** First author of the publication of the other credible set's study. */
  publicationFirstAuthor?: Maybe<Scalars['String']['output']>;
  /** Study of the other credible set. */
  studyId: Scalars['String']['output'];
  /** Type of the other credible set's study (e.g. gwas, eqtl, pqtl). */
  studyType: StudyType;
  /** Approved symbol of `targetId`. Null when the target is unknown. */
  targetApprovedSymbol?: Maybe<Scalars['String']['output']>;
  /** Gene under study in the other credible set's molQTL study. */
  targetId?: Maybe<Scalars['String']['output']>;
  /** Trait, as reported by the source, of the other credible set's study. */
  traitFromSource: Scalars['String']['output'];
};

/** The result of a paginated query, containing the total number of items and the items. */
export type CredibleSetColocalisationPage = {
  __typename?: 'CredibleSetColocalisationPage';
  count: Scalars['Int']['output'];
  rows: Array<CredibleSetColocalisation>;
};

/** Case-insensitive text search. */
export type CredibleSetColocalisationsSearch = {
  /** Fields to search in. Defaults to all of them. */
  fields?: Array<CredibleSetColocalisationsSearchField>;
  /** Text to look for. Matches if any of `fields` contains it. */
  text: Scalars['String']['input'];
};

/**
 * Text fields that `search` can match against. The GWAS and molQTL tables each pass their
 * own `fields`.
 */
export enum CredibleSetColocalisationsSearchField {
  BiosampleName = 'BIOSAMPLE_NAME',
  Condition = 'CONDITION',
  LeadVariantId = 'LEAD_VARIANT_ID',
  PublicationFirstAuthor = 'PUBLICATION_FIRST_AUTHOR',
  StudyId = 'STUDY_ID',
  TargetApprovedSymbol = 'TARGET_APPROVED_SYMBOL',
  TraitFromSource = 'TRAIT_FROM_SOURCE'
}

/** Sort types. Contain the sort field and direction. */
export type CredibleSetColocalisationsSort = {
  /** The direction to sort in. */
  direction?: SortDirection;
  /** The field to sort by. */
  key: CredibleSetColocalisationsSortField;
};

/** Fields available for sorting. */
export enum CredibleSetColocalisationsSortField {
  Clpp = 'CLPP',
  H3 = 'H3',
  H4 = 'H4',
  /** By chromosome, then position, then variant ID. */
  LeadVariant = 'LEAD_VARIANT',
  NumberColocalisingVariants = 'NUMBER_COLOCALISING_VARIANTS',
  /** By exponent, then mantissa. */
  PValue = 'P_VALUE'
}

/** Filter for credible sets. */
export type CredibleSetFilter = {
  /** Keep credible sets whose study type is one of these. */
  studyTypes?: InputMaybe<Array<StudyType>>;
};

/** The result of a paginated query, containing the total number of items and the items. */
export type CredibleSetPage = {
  __typename?: 'CredibleSetPage';
  count: Scalars['Int']['output'];
  rows: Array<CredibleSet>;
};

/**
 * A variant in a credible set, as shown in the credible set page's variants table.
 *
 * Rows are decoded by position, so field order must match the column order of
 * `src/sql/credible_set_variants.sql`. Update both together.
 */
export type CredibleSetVariant = {
  __typename?: 'CredibleSetVariant';
  /** Alternate allele of the variant. */
  alternateAllele: Scalars['String']['output'];
  /** Chromosome of the variant. */
  chromosome: Chromosome;
  /** Effect of this variant from fine-mapping, conditional on the other signals in the locus. */
  conditionalBeta?: Maybe<Scalars['Float']['output']>;
  /** Standard error of the conditional beta. */
  conditionalStandardError?: Maybe<Scalars['Float']['output']>;
  /** Identifier of the credible set. */
  credibleSetId: Scalars['String']['output'];
  /** Effect allele frequency of this variant. */
  effectAlleleFrequency?: Maybe<Scalars['Float']['output']>;
  /** Whether this is the credible set's lead variant. */
  isLead: Scalars['Boolean']['output'];
  /** Natural log Bayes factor for the variant from fine-mapping. */
  logBayesFactor?: Maybe<Scalars['Float']['output']>;
  /** Sequence Ontology id of the variant's most severe consequence (e.g. `SO:0001583`). */
  mostSevereConsequenceId?: Maybe<Scalars['String']['output']>;
  /** Sequence Ontology label of the variant's most severe consequence (e.g. missense variant). */
  mostSevereConsequenceLabel?: Maybe<Scalars['String']['output']>;
  /** Exponent of the P-value for this variant in the credible set. */
  pValueExponent?: Maybe<Scalars['Int']['output']>;
  /** Mantissa of the P-value for this variant in the credible set. */
  pValueMantissa?: Maybe<Scalars['Float']['output']>;
  /** Position of the variant on the chromosome (`GRCh38`). */
  position: Scalars['Int']['output'];
  /** Posterior inclusion probability for the variant within this credible set. */
  posteriorProbability: Scalars['Float']['output'];
  /** R-squared (LD) between this credible set variant and the lead variant. */
  r2Overall?: Maybe<Scalars['Float']['output']>;
  /** Reference allele of the variant. */
  referenceAllele: Scalars['String']['output'];
  /** Beta coefficient of this variant, as reported by the source. Not comparable across studies. */
  reportedBeta?: Maybe<Scalars['Float']['output']>;
  /** Standard error of the reported beta. */
  reportedStandardError?: Maybe<Scalars['Float']['output']>;
  /** Absolute effect rescaled to be comparable across studies. */
  rescaledAbsBeta?: Maybe<Scalars['Float']['output']>;
  /** Direction of the rescaled effect (1 or -1). */
  rescaledDirection?: Maybe<Scalars['Int']['output']>;
  /** Standard error of the rescaled effect. */
  rescaledStandardError?: Maybe<Scalars['Float']['output']>;
  /** Sample size for this variant. */
  sampleSize?: Maybe<Scalars['Int']['output']>;
  /** Variant identifier (`chromosome_position_ref_alt`). */
  variantId: Scalars['String']['output'];
};

/** The result of a paginated query, containing the total number of items and the items. */
export type CredibleSetVariantPage = {
  __typename?: 'CredibleSetVariantPage';
  count: Scalars['Int']['output'];
  rows: Array<CredibleSetVariant>;
};

/** Case-insensitive text search. */
export type CredibleSetVariantsSearch = {
  /** Fields to search in. Defaults to all of them. */
  fields?: Array<CredibleSetVariantsSearchField>;
  /** Text to look for. Matches if any of `fields` contains it. */
  text: Scalars['String']['input'];
};

/** Text fields that `search` can match against. */
export enum CredibleSetVariantsSearchField {
  MostSevereConsequenceLabel = 'MOST_SEVERE_CONSEQUENCE_LABEL',
  VariantId = 'VARIANT_ID'
}

/** Sort types. Contain the sort field and direction. */
export type CredibleSetVariantsSort = {
  /** The direction to sort in. */
  direction?: SortDirection;
  /** The field to sort by. */
  key: CredibleSetVariantsSortField;
};

/** Fields available for sorting. */
export enum CredibleSetVariantsSortField {
  /** Effect from fine-mapping, conditional on the other signals in the locus. */
  ConditionalBeta = 'CONDITIONAL_BETA',
  ConditionalStandardError = 'CONDITIONAL_STANDARD_ERROR',
  EffectAlleleFrequency = 'EFFECT_ALLELE_FREQUENCY',
  /** Whether the variant is the credible set's lead variant. Sort descending to put it first. */
  IsLead = 'IS_LEAD',
  LogBayesFactor = 'LOG_BAYES_FACTOR',
  PosteriorProbability = 'POSTERIOR_PROBABILITY',
  /** By exponent, then mantissa. */
  PValue = 'P_VALUE',
  /** R-squared (LD) with the lead variant. */
  R2Overall = 'R2_OVERALL',
  ReportedBeta = 'REPORTED_BETA',
  ReportedStandardError = 'REPORTED_STANDARD_ERROR',
  /** Absolute effect rescaled to be comparable across studies. */
  RescaledAbsBeta = 'RESCALED_ABS_BETA',
  /** Direction of the rescaled effect (-1 before 1 ascending). */
  RescaledDirection = 'RESCALED_DIRECTION',
  RescaledStandardError = 'RESCALED_STANDARD_ERROR',
  SampleSize = 'SAMPLE_SIZE',
  /** By chromosome, then position, then alleles. */
  Variant = 'VARIANT'
}

/** Represents a datasource for association scoring. */
export enum Datasource {
  /**
   * Expert-curated cancer biomarkers of drug sensitivity, resistance, and toxicity from Cancer
   * Genome Interpreter, by cancer type.
   * See <https://platform-docs.opentargets.org/evidence#cancer-biomarkers>.
   */
  CancerBiomarkers = 'cancer_biomarkers',
  /**
   * Cancer Gene Census (CGC, part of COSMIC): curated genes with mutations causally implicated
   * in cancer, aggregated per target-disease.
   * See <https://platform-docs.opentargets.org/evidence#cancer-gene-census>.
   */
  CancerGeneCensus = 'cancer_gene_census',
  /**
   * ClinGen gene-disease validity curation: evaluates the strength of evidence for a gene
   * causing a disease, classified via a semi-quantitative framework.
   * See <https://platform-docs.opentargets.org/evidence#clingen>.
   */
  Clingen = 'clingen',
  /**
   * Clinical evidence linking a target/disease via a drug that targets the gene product and is
   * indicated for the disease (approved or in development); inferred from clinical reports +
   * drug MoA data.
   * See <https://platform-docs.opentargets.org/evidence#clinical-precedence>.
   */
  ClinicalPrecedence = 'clinical_precedence',
  /**
   * Cancer target dependencies from whole-genome CRISPR-Cas9 fitness screens in cell lines
   * (Project Score, Sanger), mapped to tumours; targets scoring ≥ 36.0.
   * See <https://platform-docs.opentargets.org/evidence#project-score>.
   */
  Crispr = 'crispr',
  /**
   * Target-disease evidence from genome-wide CRISPRi/a/KO functional genomics screens in human
   * brain cell types (CRISPRbrain), linking cell types to diseases.
   * See <https://platform-docs.opentargets.org/evidence#crispr-screens>.
   */
  CrisprScreen = 'crispr_screen',
  /**
   * Target-disease evidence derived from dual CRISPR screenings performed in cancer cell
   * lines.
   *
   * **PPP-Only data source**.
   *
   * See <https://home.opentargets.org/OTAR2062>.
   */
  Encore = 'encore',
  /**
   * Target-disease co-occurrences mined from Europe PMC literature via deep-learning NER,
   * aggregated per publication with a confidence assessment.
   * See <https://platform-docs.opentargets.org/evidence#europe-pmc>.
   */
  Europepmc = 'europepmc',
  /**
   * Germline variant-phenotype relationships from ClinVar (NIH archive), the germline subset;
   * each evidence captures a single RCV record.
   * See <https://platform-docs.opentargets.org/evidence#clinvar>.
   */
  Eva = 'eva',
  /**
   * Somatic variant-phenotype relationships from ClinVar (NIH archive), the somatic subset; each
   * evidence captures a single RCV record.
   * See <https://platform-docs.opentargets.org/evidence#clinvar-somatic>.
   */
  EvaSomatic = 'eva_somatic',
  /**
   * Target-disease evidence from differentially expressed genes (disease vs control) in EMBL-EBI
   * Expression Atlas; each study contrast is one evidence.
   * See <https://platform-docs.opentargets.org/evidence#expression-atlas>.
   */
  ExpressionAtlas = 'expression_atlas',
  /**
   * Gene-disease relationships from Gene2Phenotype (G2P), literature-curated by expert clinical
   * geneticist panels.
   * See <https://platform-docs.opentargets.org/evidence#gene2phenotype>.
   */
  Gene2phenotype = 'gene2phenotype',
  /**
   * Gene–phenotype relationships observed in gene-level association tests using rare variant
   * collapsing analyses.
   * See <https://platform-docs.opentargets.org/evidence#gene-burden>.
   */
  GeneBurden = 'gene_burden',
  /**
   * Gene-disease relationships from Genomics England PanelApp expert-reviewed gene panels.
   * See <https://platform-docs.opentargets.org/evidence#genomics-england-gel-panelapp>.
   */
  GenomicsEngland = 'genomics_england',
  /**
   * Target-disease relationships from GWAS-significant signals, fine-mapped, colocalised against
   * molQTL, and scored by the Locus-to-Gene (L2G) ML method; evidence is any credible set with
   * L2G > 0.05.
   * See <https://platform-docs.opentargets.org/evidence#gwas-associations>.
   */
  GwasCredibleSets = 'gwas_credible_sets',
  /**
   * Target-disease evidence from mouse knockout genotype-phenotype associations (IMPC), scored
   * by human-mouse phenotypic similarity (PhenoDigm).
   * See <https://platform-docs.opentargets.org/evidence#impc>.
   */
  Impc = 'impc',
  /**
   * IntOGen consensus cancer driver genes from harmonised tumour sequencing (PCAWG and others);
   * each evidence is a significant driver in one cohort.
   * See <https://platform-docs.opentargets.org/evidence#intogen>.
   */
  Intogen = 'intogen',
  /**
   * Orphanet gene-disease associations for rare disorders of genetic origin, with relationship
   * classification, mutation type, and supporting references.
   * See <https://platform-docs.opentargets.org/evidence#orphanet>.
   */
  Orphanet = 'orphanet',
  /**
   * Pre-publication target-disease evidence derived from Open Targets CRISPR screenings.
   *
   * **PPP-Only data source**.
   */
  OtCrispr = 'ot_crispr',
  /**
   * Pre-publication orthogonal validation of primary project target-disease evidence performed
   * by the Open Targets Validation Lab.
   *
   * **PPP-Only data source**.
   *
   * See <https://home.opentargets.org/OTAR2059>.
   */
  OtCrisprValidation = 'ot_crispr_validation',
  /**
   * Reactome-curated reaction pathways affected by disease, linking target to disease via
   * protein-coding mutation or altered expression.
   * See <https://platform-docs.opentargets.org/evidence#reactome>.
   */
  Reactome = 'reactome',
  /**
   * UniProt-curated target-disease relationships from publications supporting a protein's
   * involvement in disease, aggregated per evidence.
   * See <https://platform-docs.opentargets.org/evidence#uniprot-literature>.
   */
  UniprotLiterature = 'uniprot_literature',
  /**
   * UniProt-curated variants known to alter protein function in disease, aggregated from
   * supporting publications.
   * See <https://platform-docs.opentargets.org/evidence#uniprot-curated-variants>.
   */
  UniprotVariants = 'uniprot_variants'
}

/** Represents the policy for a datasource. */
export type DatasourcePolicy = {
  /**
   * Whether the datasource's evidence counts towards indirect associations (descendant or
   * ancestor diseases). If omitted, the datasource's default is used (`false` for
   * `expression_atlas`, `true` for all others).
   */
  propagate?: InputMaybe<Scalars['Boolean']['input']>;
  /** Whether the datasource is required for the association to be considered valid. */
  required: Scalars['Boolean']['input'];
  /** The weight of the datasource in association scoring. Range is [0.0, 1.0]. */
  weight: Scalars['Float']['input'];
};

/** Policy override for a datasource. */
export type DatasourcePolicyOverride = {
  /** The datasource to override the policy for. */
  id: Datasource;
  /** The policy to override with. */
  policy: DatasourcePolicy;
};

/** Cross-references for the variant in different databases. */
export type DbXref = {
  __typename?: 'DbXref';
  /** Identifier of the variant in the given database. */
  id?: Maybe<Scalars['String']['output']>;
  /** Name of the database the variant is referenced in. */
  source?: Maybe<Scalars['String']['output']>;
};

export type DepMapEssentiality = {
  __typename?: 'DepMapEssentiality';
  /** List of CRISPR screening experiments supporting the essentiality assessment. */
  screens: Array<GeneEssentialityScreen>;
  /** Identifier of the tissue from where the cells were sampled for assay [bioregistry:uberon]. */
  tissueId?: Maybe<Scalars['String']['output']>;
  /** Name of the tissue from where the cells were sampled for assay. */
  tissueName?: Maybe<Scalars['String']['output']>;
};

/** The result of a paginated query, containing the total number of items and the items. */
export type DepMapEssentialityPage = {
  __typename?: 'DepMapEssentialityPage';
  count: Scalars['Int']['output'];
  rows: Array<DepMapEssentiality>;
};

/**
 * Core annotation for diseases or phenotypes. A disease or phenotype in the Platform is understood
 * as any disease, phenotype, biological process or measurement that might have any type of
 * causality relationship with a human target. The EMBL-EBI Experimental Factor Ontology (EFO)
 * (slim version) is used as scaffold for the disease or phenotype entity.
 */
export type Disease = {
  __typename?: 'Disease';
  /** List of all ancestral disease terms. */
  ancestors: Array<Scalars['String']['output']>;
  /**
   * Disease-target associations computed on the fly with configurable datasource weights and
   * filters.
   */
  associatedTargets: TargetAssociationPage;
  /** Association time series. */
  associationTimeSeries: AssociationTimeseriesPage;
  /** Direct child terms in the disease ontology. */
  children: Array<Disease>;
  /** Cross-references in other disease ontologies. */
  dbXRefs: Array<Scalars['String']['output']>;
  /** List of all descendant terms. */
  descendants: Array<Scalars['String']['output']>;
  /** Description of the disease. */
  description?: Maybe<Scalars['String']['output']>;
  /** EFO terms for direct anatomical locations. */
  directLocationIds: Array<Scalars['String']['output']>;
  /** Clinical indications for this disease as reported by clinical trial records. */
  drugAndClinicalCandidates: ClinicalIndicationPage;
  /**
   * Sorted, searched and paged evidence tables for this disease and the given targets, one
   * field per datasource.
   */
  evidenceViews: EvidenceViews;
  evidences: EvidencePage;
  /** Open Targets disease identifier [bioregistry:efo]. */
  id: Scalars['String']['output'];
  /** EFO terms for indirect anatomical locations (propagated). */
  indirectLocationIds: Array<Scalars['String']['output']>;
  /** List of studies associated with the disease and its descendants. */
  indirectStudyIds: Array<Scalars['String']['output']>;
  /** Boolean column indicating if a disease is root of the ontology tree, a therapeutic area. */
  isTherapeuticArea: Scalars['Boolean']['output'];
  /**
   * Return the list of publications that mention the main entity, alone or in combination with
   * other entities.
   */
  literatureOcurrences: PublicationPage;
  /** Name of the disease. */
  name: Scalars['String']['output'];
  /** List of obsoleted terms. */
  obsoleteTerms: Array<Scalars['String']['output']>;
  /**
   * Open Targets (OTAR) projects linked to this disease. Data only available in Partner Platform
   * Preview (PPP).
   */
  otarProjects: ProjectPage;
  /** Direct parent terms in the disease ontology. */
  parents: Array<Disease>;
  /**
   * Clinical signs and symptoms observed in diseases or phenotypes. Signs and symptoms are
   * integrated from multiple sources including EFO, MONDO and HPO.
   */
  phenotypes: DiseasePhenotypePage;
  /** All ancestor diseases up to the top-level therapeutic area. */
  resolvedAncestors: Array<Disease>;
  /** Semantically similar diseases based on a PubMed word embedding model. */
  similarEntities: SimilarEntityPage;
  /** List of studies associated with the disease. */
  studyIds: Array<Scalars['String']['output']>;
  /** List of synonyms for the disease. */
  synonyms: Array<DiseaseSynonym>;
  /** List of major therapeutic areas the disease belongs to. */
  therapeuticAreas: Array<Disease>;
};


/**
 * Core annotation for diseases or phenotypes. A disease or phenotype in the Platform is understood
 * as any disease, phenotype, biological process or measurement that might have any type of
 * causality relationship with a human target. The EMBL-EBI Experimental Factor Ontology (EFO)
 * (slim version) is used as scaffold for the disease or phenotype entity.
 */
export type DiseaseAssociatedTargetsArgs = {
  BFilter?: InputMaybe<Scalars['String']['input']>;
  Bs?: Array<Scalars['String']['input']>;
  datasourcePolicyOverrides?: Array<DatasourcePolicyOverride>;
  facetFilters?: Array<Scalars['String']['input']>;
  indirectWeight?: Scalars['Float']['input'];
  page?: Page;
  sort?: AssociationSort;
};


/**
 * Core annotation for diseases or phenotypes. A disease or phenotype in the Platform is understood
 * as any disease, phenotype, biological process or measurement that might have any type of
 * causality relationship with a human target. The EMBL-EBI Experimental Factor Ontology (EFO)
 * (slim version) is used as scaffold for the disease or phenotype entity.
 */
export type DiseaseAssociationTimeSeriesArgs = {
  aggregationTypes?: InputMaybe<Array<AggregationType>>;
  endYear?: InputMaybe<Scalars['Int']['input']>;
  ensemblId: Scalars['String']['input'];
  isDirect: Scalars['Boolean']['input'];
  page?: Page;
  startYear?: InputMaybe<Scalars['Int']['input']>;
};


/**
 * Core annotation for diseases or phenotypes. A disease or phenotype in the Platform is understood
 * as any disease, phenotype, biological process or measurement that might have any type of
 * causality relationship with a human target. The EMBL-EBI Experimental Factor Ontology (EFO)
 * (slim version) is used as scaffold for the disease or phenotype entity.
 */
export type DiseaseDrugAndClinicalCandidatesArgs = {
  page?: Page;
  search?: InputMaybe<ClinicalIndicationSearch>;
  sort?: Array<ClinicalIndicationSort>;
};


/**
 * Core annotation for diseases or phenotypes. A disease or phenotype in the Platform is understood
 * as any disease, phenotype, biological process or measurement that might have any type of
 * causality relationship with a human target. The EMBL-EBI Experimental Factor Ontology (EFO)
 * (slim version) is used as scaffold for the disease or phenotype entity.
 */
export type DiseaseEvidenceViewsArgs = {
  enableIndirect?: Scalars['Boolean']['input'];
  ensemblIds: Array<Scalars['String']['input']>;
};


/**
 * Core annotation for diseases or phenotypes. A disease or phenotype in the Platform is understood
 * as any disease, phenotype, biological process or measurement that might have any type of
 * causality relationship with a human target. The EMBL-EBI Experimental Factor Ontology (EFO)
 * (slim version) is used as scaffold for the disease or phenotype entity.
 */
export type DiseaseEvidencesArgs = {
  datasourceIds?: Array<Datasource>;
  ensemblIds: Array<Scalars['String']['input']>;
  page?: Page;
};


/**
 * Core annotation for diseases or phenotypes. A disease or phenotype in the Platform is understood
 * as any disease, phenotype, biological process or measurement that might have any type of
 * causality relationship with a human target. The EMBL-EBI Experimental Factor Ontology (EFO)
 * (slim version) is used as scaffold for the disease or phenotype entity.
 */
export type DiseaseLiteratureOcurrencesArgs = {
  additionalIds?: InputMaybe<Array<Scalars['String']['input']>>;
  endMonth?: InputMaybe<Scalars['Int']['input']>;
  endYear?: InputMaybe<Scalars['Int']['input']>;
  page?: Page;
  startMonth?: InputMaybe<Scalars['Int']['input']>;
  startYear?: InputMaybe<Scalars['Int']['input']>;
};


/**
 * Core annotation for diseases or phenotypes. A disease or phenotype in the Platform is understood
 * as any disease, phenotype, biological process or measurement that might have any type of
 * causality relationship with a human target. The EMBL-EBI Experimental Factor Ontology (EFO)
 * (slim version) is used as scaffold for the disease or phenotype entity.
 */
export type DiseaseOtarProjectsArgs = {
  page?: Page;
};


/**
 * Core annotation for diseases or phenotypes. A disease or phenotype in the Platform is understood
 * as any disease, phenotype, biological process or measurement that might have any type of
 * causality relationship with a human target. The EMBL-EBI Experimental Factor Ontology (EFO)
 * (slim version) is used as scaffold for the disease or phenotype entity.
 */
export type DiseasePhenotypesArgs = {
  page?: Page;
};


/**
 * Core annotation for diseases or phenotypes. A disease or phenotype in the Platform is understood
 * as any disease, phenotype, biological process or measurement that might have any type of
 * causality relationship with a human target. The EMBL-EBI Experimental Factor Ontology (EFO)
 * (slim version) is used as scaffold for the disease or phenotype entity.
 */
export type DiseaseSimilarEntitiesArgs = {
  additionalIds?: InputMaybe<Array<Scalars['String']['input']>>;
  entityNames?: InputMaybe<Array<Scalars['String']['input']>>;
  page?: Page;
  threshold?: InputMaybe<Scalars['Float']['input']>;
};

/** A scored association between a disease and a target or vice versa. */
export type DiseaseAssociation = {
  __typename?: 'DiseaseAssociation';
  /** Association scores computed for every datasource (e.g., IMPC, ChEMBL, Gene2Phenotype). */
  datasourceScores: Array<Score>;
  /**
   * Association scores computed for every datatype (e.g., genetic association, literature),
   * combining the scores of the datasources in each datatype.
   */
  datatypeScores: Array<Score>;
  /** Associated disease entity. */
  disease?: Maybe<Disease>;
  /**
   * A measure of how novel the target–disease association is, calculated based on the
   * accumulation of direct evidence over time.
   */
  novelty?: Maybe<Scalars['Float']['output']>;
  /**
   * Overall association score aggregated across all evidence types. A higher score indicates a
   * stronger association between target and disease. Scores are normalized to a range of 0-1.
   */
  score: Scalars['Float']['output'];
};

/** The result of a paginated query, containing the total number of items and the items. */
export type DiseaseAssociationPage = {
  __typename?: 'DiseaseAssociationPage';
  count: Scalars['Int']['output'];
  rows: Array<DiseaseAssociation>;
};

/** Cancer cell lines used to generate evidence. */
export type DiseaseCellLine = {
  __typename?: 'DiseaseCellLine';
  /** Cell type identifier in cell ontology or in cell model database. */
  id?: Maybe<Scalars['String']['output']>;
  /** Name of the cell model. */
  name?: Maybe<Scalars['String']['output']>;
  /** Name of the tissue from which the cells were sampled. */
  tissue?: Maybe<Scalars['String']['output']>;
  /** Anatomical identifier of the sampled organ/tissue [bioregistry:uberon]. */
  tissueId?: Maybe<Scalars['String']['output']>;
};

/** A page of diseases, plus a combined view over the studies of all the requested diseases. */
export type DiseasePage = {
  __typename?: 'DiseasePage';
  /** Total number of diseases matching the query. */
  count: Scalars['Int']['output'];
  /** The diseases on this page. */
  rows: Array<Disease>;
  /**
   * Flat, sortable and searchable summary of the studies of all the requested diseases, for
   * tables. Covers every ID in `efoIds`, ignoring the diseases' `search` and `page`. A study
   * linked to several of the diseases appears once.
   */
  studiesView: DiseaseStudyPage;
};


/** A page of diseases, plus a combined view over the studies of all the requested diseases. */
export type DiseasePageStudiesViewArgs = {
  enableIndirect?: Scalars['Boolean']['input'];
  filter?: InputMaybe<DiseaseStudiesFilter>;
  page?: Page;
  search?: InputMaybe<DiseaseStudiesSearch>;
  sort?: Array<DiseaseStudiesSort>;
};

/**
 * Clinical signs and symptoms observed in diseases or phenotypes. Signs and symptoms are
 * integrated from multiple sources including EFO, MONDO and HPO.
 */
export type DiseasePhenotype = {
  __typename?: 'DiseasePhenotype';
  /**
   * A container for all evidence-related attributes supporting the disease-phenotype
   * association.
   */
  evidence: Array<PhenotypeEvidence>;
  /** Resolved EFO term. Null when the phenotype id is an HPO. */
  phenotypeEFO?: Maybe<Disease>;
  /** Resolved HPO term. Null when the phenotype id is not an HPO (e.g. MONDO). */
  phenotypeHPO?: Maybe<Hpo>;
};

/** The result of a paginated query, containing the total number of items and the items. */
export type DiseasePhenotypePage = {
  __typename?: 'DiseasePhenotypePage';
  count: Scalars['Int']['output'];
  rows: Array<DiseasePhenotype>;
};

/** Text fields that `search` can match against. */
export enum DiseaseSearchField {
  Description = 'DESCRIPTION',
  Id = 'ID',
  Name = 'NAME',
  /** Any synonym, of any relation type. */
  Synonyms = 'SYNONYMS'
}

/** Sort types. Contain the sort field and direction. */
export type DiseaseSort = {
  /** The direction to sort in. */
  direction?: SortDirection;
  /** The field to sort by. */
  key: DiseaseSortField;
};

/** Contains the fields available for sorting diseases. */
export enum DiseaseSortField {
  Id = 'ID',
  IsTherapeuticArea = 'IS_THERAPEUTIC_AREA',
  Name = 'NAME'
}

/** Filter for the disease's studies. */
export type DiseaseStudiesFilter = {
  /** Keep studies whose ID matches this filter, e.g. `{ ne: "GCST..." }` to exclude one. */
  studyId?: InputMaybe<StringFilter>;
};

/** Case-insensitive text search. */
export type DiseaseStudiesSearch = {
  /** Fields to search in. Defaults to all of them. */
  fields?: Array<DiseaseStudiesSearchField>;
  /** Text to look for. Matches if any of `fields` contains it. */
  text: Scalars['String']['input'];
};

/** Text fields that `search` can match against. */
export enum DiseaseStudiesSearchField {
  PublicationDate = 'PUBLICATION_DATE',
  PublicationFirstAuthor = 'PUBLICATION_FIRST_AUTHOR',
  PublicationJournal = 'PUBLICATION_JOURNAL',
  StudyId = 'STUDY_ID',
  TraitFromSource = 'TRAIT_FROM_SOURCE'
}

/** Sort types. Contain the sort field and direction. */
export type DiseaseStudiesSort = {
  /** The direction to sort in. */
  direction?: SortDirection;
  /** The field to sort by. */
  key: DiseaseStudiesSortField;
};

/** Fields available for sorting. */
export enum DiseaseStudiesSortField {
  /** Number of samples tested. */
  NSamples = 'N_SAMPLES',
  /** By publication date. */
  PublicationDate = 'PUBLICATION_DATE'
}

/**
 * A study linked to a disease, as shown in the disease page's GWAS studies table.
 *
 * Rows are decoded by position, so field order must match the column order of
 * `DiseaseStudy::NAME`. Update both together.
 */
export type DiseaseStudy = {
  __typename?: 'DiseaseStudy';
  /** List of cohort(s) represented in the discovery sample. */
  cohorts: Array<Scalars['String']['output']>;
  /** Number of credible sets identified in the study. */
  credibleSetsCount: Scalars['Int']['output'];
  /** Identifiers of the diseases or phenotypes the study's trait is mapped to. */
  diseaseIds: Array<Scalars['String']['output']>;
  /** Names of the diseases in `disease_ids`, in the same order. Empty when a name is missing. */
  diseaseNames: Array<Scalars['String']['output']>;
  /** The GWAS or molQTL study identifier (e.g. GCST004132). */
  id: Scalars['String']['output'];
  /** Collection of populations referenced by the study. */
  ldPopulationStructure: Array<LdPopulationStructure>;
  /** The number of samples tested in GWAS analysis. */
  nSamples?: Maybe<Scalars['Int']['output']>;
  /** Identifier of the source project collection that the study information is derived from. */
  projectId: Scalars['String']['output'];
  /** Date of the publication that references the study. */
  publicationDate?: Maybe<Scalars['String']['output']>;
  /** First name and initials of the author of the publication that references the study. */
  publicationFirstAuthor?: Maybe<Scalars['String']['output']>;
  /** Abbreviated journal name where the publication referencing study was published. */
  publicationJournal?: Maybe<Scalars['String']['output']>;
  /** PubMed identifier of the publication that references the study [bioregistry:pubmed]. */
  pubmedId?: Maybe<Scalars['String']['output']>;
  /** Molecular or phenotypic trait, derived from source, analysed in the study. */
  traitFromSource: Scalars['String']['output'];
};

/** The result of a paginated query, containing the total number of items and the items. */
export type DiseaseStudyPage = {
  __typename?: 'DiseaseStudyPage';
  count: Scalars['Int']['output'];
  rows: Array<DiseaseStudy>;
};

/** List of synonymous disease labels. */
export type DiseaseSynonym = {
  __typename?: 'DiseaseSynonym';
  relation: Scalars['String']['output'];
  terms: Array<Maybe<Scalars['String']['output']>>;
};

/** Case-insensitive text search. */
export type DiseasesSearch = {
  /** Fields to search in. Defaults to all of them. */
  fields?: Array<DiseaseSearchField>;
  /** Text to look for. Matches if any of `fields` contains it. */
  text: Scalars['String']['input'];
};

/**
 * Core annotation for drug or clinical candidate molecules. A drug in the platform is understood
 * as any bioactive molecule with drug-like properties included in the EMBL-EBI ChEMBL database.
 * All ChEMBL molecules fullfilling any of the next criteria are included in the database: a)
 * Molecules with a known indication. b) Molecules with a known mechanism of action c) ChEMBL
 * molecules included in the DrugBank database d) Molecules that are acknowledged as chemical
 * probes.
 */
export type Drug = {
  __typename?: 'Drug';
  /** Significant adverse events estimated from pharmacovigilance reports deposited in FAERS. */
  adverseEvents?: Maybe<AdverseEventPage>;
  /** List of molecules corresponding to derivative compounds. */
  childMolecules: Array<Drug>;
  /** Cross-reference information for this molecule from external databases. */
  crossReferences: Array<DrugReferences>;
  /** Summary of the drug's clinical development. */
  description?: Maybe<Scalars['String']['output']>;
  /** Classification of the molecule's therapeutic category or chemical class (e.g. Antibody). */
  drugType: Scalars['String']['output'];
  /** Warnings present on drug as identified by ChEMBL. */
  drugWarnings: DrugWarningPage;
  /** Drug or clinical candidate molecule identifier. */
  id: Scalars['String']['output'];
  /** Clinical indications for this drug as reported by clinical trial records. */
  indications: ClinicalIndicationPage;
  /**
   * Return the list of publications that mention the main entity, alone or in combination with
   * other entities.
   */
  literatureOcurrences: PublicationPage;
  /** Highest clinical stage reached by the drug or clinical candidate molecule. */
  maximumClinicalStage: Scalars['String']['output'];
  /**
   * Mechanisms of action to produce intended pharmacological effects. Curated from scientific
   * literature and post-marketing package inserts.
   */
  mechanismsOfAction?: Maybe<MechanismsOfAction>;
  /**
   * Mol Block is a chemical structure file format that serves as a connection table,
   * representing molecules through a list of atoms, bonds, and spatial coordinates.
   */
  molblock?: Maybe<Scalars['String']['output']>;
  /** Generic name of the drug molecule. */
  name: Scalars['String']['output'];
  /** Parent molecule for derivative compounds. */
  parentMolecule?: Maybe<Drug>;
  /**
   * Pharmacogenomics data linking genetic variants to responses to this drug. Data is integrated
   * from sources including ClinPGx and describes how genetic variants influence individual
   * responses to this drug.
   */
  pharmacogenomics: PharmacogenomicsPage;
  /** Semantically similar drugs based on a PubMed word embedding model. */
  similarEntities: SimilarEntityPage;
  /**
   * List of alternative names for the drug, each with its source (e.g. ChEMBL, or AACT for
   * names mined from clinical trials).
   */
  synonyms: Array<DrugLabelAndSource>;
  /** List of brand names for the drug, each with its source. */
  tradeNames: Array<DrugLabelAndSource>;
};


/**
 * Core annotation for drug or clinical candidate molecules. A drug in the platform is understood
 * as any bioactive molecule with drug-like properties included in the EMBL-EBI ChEMBL database.
 * All ChEMBL molecules fullfilling any of the next criteria are included in the database: a)
 * Molecules with a known indication. b) Molecules with a known mechanism of action c) ChEMBL
 * molecules included in the DrugBank database d) Molecules that are acknowledged as chemical
 * probes.
 */
export type DrugAdverseEventsArgs = {
  page?: Page;
};


/**
 * Core annotation for drug or clinical candidate molecules. A drug in the platform is understood
 * as any bioactive molecule with drug-like properties included in the EMBL-EBI ChEMBL database.
 * All ChEMBL molecules fullfilling any of the next criteria are included in the database: a)
 * Molecules with a known indication. b) Molecules with a known mechanism of action c) ChEMBL
 * molecules included in the DrugBank database d) Molecules that are acknowledged as chemical
 * probes.
 */
export type DrugDrugWarningsArgs = {
  page?: Page;
};


/**
 * Core annotation for drug or clinical candidate molecules. A drug in the platform is understood
 * as any bioactive molecule with drug-like properties included in the EMBL-EBI ChEMBL database.
 * All ChEMBL molecules fullfilling any of the next criteria are included in the database: a)
 * Molecules with a known indication. b) Molecules with a known mechanism of action c) ChEMBL
 * molecules included in the DrugBank database d) Molecules that are acknowledged as chemical
 * probes.
 */
export type DrugIndicationsArgs = {
  page?: Page;
  search?: InputMaybe<DrugIndicationSearch>;
  sort?: Array<DrugIndicationSort>;
};


/**
 * Core annotation for drug or clinical candidate molecules. A drug in the platform is understood
 * as any bioactive molecule with drug-like properties included in the EMBL-EBI ChEMBL database.
 * All ChEMBL molecules fullfilling any of the next criteria are included in the database: a)
 * Molecules with a known indication. b) Molecules with a known mechanism of action c) ChEMBL
 * molecules included in the DrugBank database d) Molecules that are acknowledged as chemical
 * probes.
 */
export type DrugLiteratureOcurrencesArgs = {
  additionalIds?: InputMaybe<Array<Scalars['String']['input']>>;
  endMonth?: InputMaybe<Scalars['Int']['input']>;
  endYear?: InputMaybe<Scalars['Int']['input']>;
  page?: Page;
  startMonth?: InputMaybe<Scalars['Int']['input']>;
  startYear?: InputMaybe<Scalars['Int']['input']>;
};


/**
 * Core annotation for drug or clinical candidate molecules. A drug in the platform is understood
 * as any bioactive molecule with drug-like properties included in the EMBL-EBI ChEMBL database.
 * All ChEMBL molecules fullfilling any of the next criteria are included in the database: a)
 * Molecules with a known indication. b) Molecules with a known mechanism of action c) ChEMBL
 * molecules included in the DrugBank database d) Molecules that are acknowledged as chemical
 * probes.
 */
export type DrugPharmacogenomicsArgs = {
  page?: Page;
  search?: InputMaybe<PharmacogenomicsSearch>;
  sort?: Array<PharmacogenomicsSort>;
};


/**
 * Core annotation for drug or clinical candidate molecules. A drug in the platform is understood
 * as any bioactive molecule with drug-like properties included in the EMBL-EBI ChEMBL database.
 * All ChEMBL molecules fullfilling any of the next criteria are included in the database: a)
 * Molecules with a known indication. b) Molecules with a known mechanism of action c) ChEMBL
 * molecules included in the DrugBank database d) Molecules that are acknowledged as chemical
 * probes.
 */
export type DrugSimilarEntitiesArgs = {
  additionalIds?: InputMaybe<Array<Scalars['String']['input']>>;
  entityNames?: InputMaybe<Array<Scalars['String']['input']>>;
  page?: Page;
  threshold?: InputMaybe<Scalars['Float']['input']>;
};

/** Case-insensitive text search. */
export type DrugIndicationSearch = {
  /** Fields to search in. Defaults to all of them. */
  fields?: Array<DrugIndicationSearchField>;
  /** Text to look for. Matches if any of `fields` contains it. */
  text: Scalars['String']['input'];
};

/** Text fields that `search` can match against. */
export enum DrugIndicationSearchField {
  DiseaseName = 'DISEASE_NAME'
}

/** Sort types. Contain the sort field and direction. */
export type DrugIndicationSort = {
  /** The direction to sort in. */
  direction?: SortDirection;
  /** The field to sort by. */
  key: DrugIndicationSortField;
};

/** Fields available for sorting. */
export enum DrugIndicationSortField {
  /** Number of clinical reports. */
  ClinicalReportCount = 'CLINICAL_REPORT_COUNT',
  /** Alphabetically by disease name. */
  DiseaseName = 'DISEASE_NAME',
  /** By stage, from unknown and withdrawn up to approved and phase IV. */
  MaxClinicalStage = 'MAX_CLINICAL_STAGE'
}

/** Drug label with source information. */
export type DrugLabelAndSource = {
  __typename?: 'DrugLabelAndSource';
  /** Label value (e.g., synonym, symbol). */
  label: Scalars['String']['output'];
  /** Source database of the label. */
  source: Scalars['String']['output'];
};

/** The result of a paginated query, containing the total number of items and the items. */
export type DrugPage = {
  __typename?: 'DrugPage';
  count: Scalars['Int']['output'];
  rows: Array<Drug>;
};

/** Cross-reference information for a drug molecule. */
export type DrugReferences = {
  __typename?: 'DrugReferences';
  /** List of identifiers from the source database. */
  ids: Array<Scalars['String']['output']>;
  /** Source database providing the cross-reference. */
  source: Scalars['String']['output'];
};

/** Blackbox and withdrawn information for drugs molecules included in ChEMBL database. */
export type DrugWarning = {
  __typename?: 'DrugWarning';
  /** List of molecule identifiers associated with the warning. */
  chemblIds: Array<Scalars['String']['output']>;
  /** Country where the warning was issued. */
  country?: Maybe<Scalars['String']['output']>;
  /** Description of the drug adverse effect. */
  description?: Maybe<Scalars['String']['output']>;
  /** List of disease identifiers associated with the warning [bioregistry:efo]. */
  efoId?: Maybe<Scalars['String']['output']>;
  /** Disease identifier categorising the type of warning [bioregistry:efo] */
  efoIdForWarningClass?: Maybe<Scalars['String']['output']>;
  /** List of disease labels associated with the warning. */
  efoTerm?: Maybe<Scalars['String']['output']>;
  /** Internal identifier for the drug warning record. */
  id?: Maybe<Scalars['Int']['output']>;
  /** List of sources supporting the warning information. */
  references: Array<DrugWarningReference>;
  /** Classification of toxicity type associated with the drug. */
  toxicityClass?: Maybe<Scalars['String']['output']>;
  /** Classification of action taken (drug is withdrawn or has a black box warning). */
  warningType: Scalars['String']['output'];
  /** Year when the warning was issued. */
  year?: Maybe<Scalars['Int']['output']>;
};

/** The result of a paginated query, containing the total number of items and the items. */
export type DrugWarningPage = {
  __typename?: 'DrugWarningPage';
  count: Scalars['Int']['output'];
  rows: Array<DrugWarning>;
};

export type DrugWarningReference = {
  __typename?: 'DrugWarningReference';
  id: Scalars['String']['output'];
  source: Scalars['String']['output'];
  url: Scalars['String']['output'];
};

/** Drug with drug identifiers. */
export type DrugWithIdentifiers = {
  __typename?: 'DrugWithIdentifiers';
  /** Drug or clinical candidate entity. */
  drug?: Maybe<Drug>;
  /** Drug identifier from the original data source. */
  drugFromSource: Scalars['String']['output'];
  /** Drug or clinical candidate identifier. */
  drugId: Scalars['String']['output'];
};

/**
 * Regulatory enhancer/promoter regions to gene (target) predictions for
 * a specific tissue/cell type based on the integration of experimental sources.
 *
 * Field order must match the column list in `enhancer_to_gene.sql`.
 */
export type EnhancerToGene = {
  __typename?: 'EnhancerToGene';
  /** Cell type or tissue where the regulatory region to gene prediction was identified. */
  biosample?: Maybe<Biosample>;
  /** Identifier of the biosample defined by the datasource provider. */
  biosampleFromSourceId?: Maybe<Scalars['String']['output']>;
  /** Chromosome containing the regulatory region. */
  chromosome: Chromosome;
  /** Identifier of the data source providing the regulatory region to gene prediction. */
  datasourceId: Scalars['String']['output'];
  /** Distance from the regulatory region to the transcription start site. */
  distanceToTss: Scalars['Int']['output'];
  /** Genomic end position of the regulatory region. */
  end: Scalars['Int']['output'];
  /** Type of regulatory region (e.g., enhancer, promoter). */
  intervalType: Scalars['String']['output'];
  /** PubMed identifier for the study providing the evidence [bioregistry:pubmed]. */
  pmid: Scalars['String']['output'];
  /** Quality control flags for this interval. */
  qualityControls: Array<Scalars['String']['output']>;
  /** Scores from individual resources used in prediction. */
  resourceScore: Array<ResourceScore>;
  /** Combined score for the enhancer/promoter region to gene prediction. */
  score: Scalars['Float']['output'];
  /** Genomic start position of the regulatory region. */
  start: Scalars['Int']['output'];
  /** Identifier of the study providing the experimental data. */
  studyId: Scalars['String']['output'];
  /** Predicted gene (target). */
  target?: Maybe<Target>;
};

/** The result of a paginated query, containing the total number of items and the items. */
export type EnhancerToGenePage = {
  __typename?: 'EnhancerToGenePage';
  count: Scalars['Int']['output'];
  rows: Array<EnhancerToGene>;
};

/** Case-insensitive text search. */
export type EnhancerToGeneSearch = {
  /** Fields to search in. Defaults to all of them. */
  fields?: Array<EnhancerToGeneSearchField>;
  /** Text to look for. Matches if any of `fields` contains it. */
  text: Scalars['String']['input'];
};

/** Text fields that `search` can match against. */
export enum EnhancerToGeneSearchField {
  BiosampleId = 'BIOSAMPLE_ID',
  BiosampleName = 'BIOSAMPLE_NAME',
  IntervalType = 'INTERVAL_TYPE',
  StudyId = 'STUDY_ID',
  TargetApprovedSymbol = 'TARGET_APPROVED_SYMBOL'
}

/** Sort types. Contain the sort field and direction. */
export type EnhancerToGeneSort = {
  /** The direction to sort in. */
  direction?: SortDirection;
  /** The field to sort by. */
  key: EnhancerToGeneSortField;
};

/** Fields available for sorting enhancer-to-gene predictions. */
export enum EnhancerToGeneSortField {
  /** Distance from the regulatory region to the transcription start site. */
  DistanceToTss = 'DISTANCE_TO_TSS',
  /** Length of the regulatory region in base pairs. */
  IntervalSize = 'INTERVAL_SIZE',
  /** Type of regulatory region, alphabetically. */
  IntervalType = 'INTERVAL_TYPE',
  /** Combined prediction score. */
  Score = 'SCORE'
}

/** Union of core Platform entities (target, disease, drug, variant, study). */
export type EntityObject = Disease | Drug | Study | Target | Variant;

/** Kind of core Platform entity; used to select the search index to query. */
export enum EntityType {
  Disease = 'disease',
  Drug = 'drug',
  Study = 'study',
  Target = 'target',
  Variant = 'variant'
}

export type Evidence = {
  __typename?: 'Evidence';
  /** Origin of the variant allele. */
  alleleOrigins: Array<Scalars['String']['output']>;
  /** Inheritance patterns. */
  allelicRequirements: Array<Scalars['String']['output']>;
  /** Genetic origin of a population. */
  ancestry?: Maybe<Scalars['String']['output']>;
  /** Identifier of the ancestry in the HANCESTRO ontology [bioregistry:hancestro]. */
  ancestryId?: Maybe<Scalars['String']['output']>;
  /** Assays used in the study. */
  assays: Array<Assay>;
  /** Short name of the assay. */
  assessments: Array<Scalars['String']['output']>;
  /** Effect size of numeric traits. */
  beta?: Maybe<Scalars['Float']['output']>;
  /** Lower value of the confidence interval. */
  betaConfidenceIntervalLower?: Maybe<Scalars['Float']['output']>;
  /** Upper value of the confidence interval. */
  betaConfidenceIntervalUpper?: Maybe<Scalars['Float']['output']>;
  /** Allelic composition of the model organism. */
  biologicalModelAllelicComposition?: Maybe<Scalars['String']['output']>;
  /** Genetic background of the model organism. */
  biologicalModelGeneticBackground?: Maybe<Scalars['String']['output']>;
  /** Identifier of the biological model (eg. in MGI). */
  biologicalModelId?: Maybe<Scalars['String']['output']>;
  /** List of biomarkers associated with the biological model. */
  biomarkerList: Array<NameDescription>;
  /** Altered characteristics that influences the disease process. */
  biomarkerName?: Maybe<Scalars['String']['output']>;
  /** List of biomarkers. */
  biomarkers: Biomarkers;
  /** Identifier of the referenced biological material. */
  biosamplesFromSource: Array<Scalars['String']['output']>;
  /** Background of the derived cell lines. */
  cellLineBackground?: Maybe<Scalars['String']['output']>;
  /** The studied cell type. Preferably the cell line ontology label. */
  cellType?: Maybe<Scalars['String']['output']>;
  /** Identifier of the clinical report. */
  clinicalReportId?: Maybe<Scalars['String']['output']>;
  /** Standard terms to define clinical significance. */
  clinicalSignificances: Array<Scalars['String']['output']>;
  /** Clinical stage of the drug-disease pair. */
  clinicalStage?: Maybe<Scalars['String']['output']>;
  /** Description of the studied cohort. */
  cohortDescription?: Maybe<Scalars['String']['output']>;
  /** Identifier of the studied cohort */
  cohortId?: Maybe<Scalars['String']['output']>;
  /** Clinical features/phenotypes observed in studied individuals. */
  cohortPhenotypes: Array<Scalars['String']['output']>;
  /** Short name of the studied cohort. */
  cohortShortName?: Maybe<Scalars['String']['output']>;
  /** Confidence qualifier on the reported evidence. */
  confidence?: Maybe<Scalars['String']['output']>;
  /** Experiment contrast. */
  contrast?: Maybe<Scalars['String']['output']>;
  /** Credible set supporting this evidence. */
  credibleSet?: Maybe<CredibleSet>;
  /** Applied screening library in the CRISPR/Cas9 project. */
  crisprScreenLibrary?: Maybe<Scalars['String']['output']>;
  /** Identifer of the evidence source. */
  datasourceId: Scalars['String']['output'];
  /** Datatype of the evidence. */
  datatypeId: Scalars['String']['output'];
  /**
   * Gain or loss of function effect of the evidence on the target resulting from genetic
   * variants, pharmacological modulation, or other perturbations.
   */
  directionOnTarget?: Maybe<Scalars['String']['output']>;
  /** Predicted direction of effect on the trait. */
  directionOnTrait?: Maybe<Scalars['String']['output']>;
  /** Disease for which the target is associated in this evidence. */
  disease?: Maybe<Disease>;
  /** Cancer cell lines used to generate evidence. */
  diseaseCellLines: Array<DiseaseCellLine>;
  /** Disease label from the original source. */
  diseaseFromSource?: Maybe<Scalars['String']['output']>;
  /** Disease identifier from the original source. */
  diseaseFromSourceId?: Maybe<Scalars['String']['output']>;
  /** Mapped Open Targets disease identifier. */
  diseaseFromSourceMappedId?: Maybe<Scalars['String']['output']>;
  /** Human phenotypes equivalent to those observed in animal models. */
  diseaseModelAssociatedHumanPhenotypes: Array<LabelledElement>;
  /** Phenotypes observed in genetically modified animal models. */
  diseaseModelAssociatedModelPhenotypes: Array<LabelledElement>;
  /**
   * Drug or clinical candidate targeting the target and studied/approved for the specific
   * disease as potential indication [bioregistry:chembl].
   */
  drug?: Maybe<Drug>;
  /** Drug name/family in resource of origin. */
  drugFromSource?: Maybe<Scalars['String']['output']>;
  /** Observed patterns of drug response. */
  drugResponse?: Maybe<Drug>;
  /** Earliest data for the evidence. */
  evidenceDate?: Maybe<Scalars['String']['output']>;
  /**
   * The strength of the genetic interaction. Directionality is captured as well: antagonistics
   * < 0 < cooperative.
   */
  geneticInteractionScore?: Maybe<Scalars['Float']['output']>;
  /** Description of the interaction between the two genes. */
  geneticInteractionType?: Maybe<Scalars['String']['output']>;
  /** Identifer of the disease/target evidence. */
  id: Scalars['String']['output'];
  /** Identifer of the interacting target. */
  interactingTargetFromSourceId?: Maybe<Scalars['String']['output']>;
  /** Role of a target in the genetic interaction test. */
  interactingTargetRole?: Maybe<Scalars['String']['output']>;
  /** List of PubMed or preprint reference identifiers. */
  literature: Array<Scalars['String']['output']>;
  /** Percentile of top differentially regulated genes (transcripts) within experiment. */
  log2FoldChangePercentileRank?: Maybe<Scalars['Int']['output']>;
  /** Samples with a given mutation tested. */
  mutatedSamples: Array<EvidenceVariation>;
  /** Size of effect captured as odds ratio. */
  oddsRatio?: Maybe<Scalars['Float']['output']>;
  /** Lower value of the confidence interval for odds ratio. */
  oddsRatioConfidenceIntervalLower?: Maybe<Scalars['Float']['output']>;
  /** Upper value of the confidence interval for odds ratio. */
  oddsRatioConfidenceIntervalUpper?: Maybe<Scalars['Float']['output']>;
  /** Exponent of the p-value. */
  pValueExponent?: Maybe<Scalars['Int']['output']>;
  /** Mantissa of the p-value. */
  pValueMantissa?: Maybe<Scalars['Float']['output']>;
  /** List of pooled pathways. */
  pathways: Array<Pathway>;
  /** Log 2 fold change of the cell survival. */
  phenotypicConsequenceLogFoldChange?: Maybe<Scalars['Float']['output']>;
  /** P-value of the the cell survival test. */
  phenotypicConsequencePValue?: Maybe<Scalars['Float']['output']>;
  /** Score of the phenotypic consequence of the target perturbation in the CRISPR screen. */
  phenotypicConsequenceScore?: Maybe<Scalars['Float']['output']>;
  /** If a given target was found to be a hit in the primary project. */
  primaryProjectHit?: Maybe<Scalars['Boolean']['output']>;
  /** Open Targets project identifier of the primary project. */
  primaryProjectId?: Maybe<Scalars['String']['output']>;
  /** Description of the project that generated the data. */
  projectDescription?: Maybe<Scalars['String']['output']>;
  /** The identifer of the project that generated the data. */
  projectId?: Maybe<Scalars['String']['output']>;
  /** Date of the earliest publication supporting the evidence. */
  publicationDate?: Maybe<Scalars['String']['output']>;
  /** Last name and initials of the author of the publication that references the study. */
  publicationFirstAuthor?: Maybe<Scalars['String']['output']>;
  /** Year of publication. */
  publicationYear?: Maybe<Scalars['Int']['output']>;
  /** Evidence quality flags. */
  qualityControls: Array<Scalars['String']['output']>;
  /** Pathway, gene set or reaction identifier in Reactome. */
  reactionId?: Maybe<Scalars['String']['output']>;
  /** Name of the reaction, patway or gene set in Reactome. */
  reactionName?: Maybe<Scalars['String']['output']>;
  /** Date of the release of the data in a 'YYYY-MM-DD' format. */
  releaseDate?: Maybe<Scalars['String']['output']>;
  /** Open Targets data release version */
  releaseVersion?: Maybe<Scalars['String']['output']>;
  /** Score provided by datasource indicating strength of target-disease association. */
  resourceScore?: Maybe<Scalars['Float']['output']>;
  /** Score of the evidence reflecting the strength of the disease/target relationship. */
  score: Scalars['Float']['output'];
  /** Methods to detect cancer driver genes producing significant results. */
  significantDriverMethods: Array<Scalars['String']['output']>;
  /** Statistical method used to calculate the association. */
  statisticalMethod?: Maybe<Scalars['String']['output']>;
  /** Overview of the statistical method used to calculate the association. */
  statisticalMethodOverview?: Maybe<Scalars['String']['output']>;
  /** End of the distribution the target was picked from. */
  statisticalTestTail?: Maybe<Scalars['String']['output']>;
  /** Number of cases in case-control study. */
  studyCases?: Maybe<Scalars['Int']['output']>;
  /**
   * Number of cases in case-control study that carry at least one allele of the qualifying
   * variant.
   */
  studyCasesWithQualifyingVariants?: Maybe<Scalars['Int']['output']>;
  /** Identifier of the study generating the data. */
  studyId?: Maybe<Scalars['String']['output']>;
  /** Description of the study. */
  studyOverview?: Maybe<Scalars['String']['output']>;
  /** Sample size of study. */
  studySampleSize?: Maybe<Scalars['Int']['output']>;
  /** Start date of study in a YYYY-MM-DD format. */
  studyStartDate?: Maybe<Scalars['String']['output']>;
  /** Target for which the disease is associated in this evidence. */
  target?: Maybe<Target>;
  /** Target name/synonym or non HGNC symbol in resource of origin. */
  targetFromSource?: Maybe<Scalars['String']['output']>;
  /**
   * Target ID in resource of origin (accepted sources include Ensembl gene ID, Uniprot ID, gene
   * symbol), only capital letters are accepted.
   */
  targetFromSourceId?: Maybe<Scalars['String']['output']>;
  /** Target name/synonym in animal model. */
  targetInModel?: Maybe<Scalars['String']['output']>;
  /** Description of target modulation event. */
  targetModulation?: Maybe<Scalars['String']['output']>;
  /** Role of a target in the genetic interaction test. */
  targetRole?: Maybe<Scalars['String']['output']>;
  /** Sentences of a publication supporting the disease/target relationship. */
  textMiningSentences: Array<EvidenceTextMiningSentence>;
  /** Categorised reason(s) why the trial was stopped. */
  trialStopReasonCategories: Array<Scalars['String']['output']>;
  /** Reason why the trial was stopped, as reported. */
  trialWhyStopped?: Maybe<Scalars['String']['output']>;
  /**
   * Reference to linked external resource (e.g. clinical trials, studies, package inserts,
   * reports, etc.).
   */
  urls: Array<LabelledUri>;
  /** Variant supporting the relationship between the target and the disease. */
  variant?: Maybe<Variant>;
  /** Descriptions of variant consequences at protein level. */
  variantAminoacidDescriptions: Array<Scalars['String']['output']>;
  /** Sequence ontology (SO) term of the functional consequence of the variant. */
  variantFunctionalConsequence?: Maybe<SequenceOntologyTerm>;
  /** Sequence ontology (SO) term of the functional consequence of the variant from QTL. */
  variantFunctionalConsequenceFromQtl?: Maybe<SequenceOntologyTerm>;
  /** Variant reference SNP cluster ID (Rsid). */
  variantRsId?: Maybe<Scalars['String']['output']>;
  /** @deprecated empty */
  warningMessage?: Maybe<Scalars['String']['output']>;
};

/**
 * A cancer biomarkers evidence, as shown in the evidence page's cancer biomarkers table.
 *
 * Rows are decoded by position, so field order must match the column order of
 * `src/sql/evidence/cancer_biomarkers.sql`. Update both together.
 */
export type EvidenceCancerBiomarkers = {
  __typename?: 'EvidenceCancerBiomarkers';
  /** Gene expression biomarkers. */
  biomarkerGeneExpressions: Array<EvidenceCancerBiomarkersGeneExpression>;
  /** Genetic variation biomarkers. */
  biomarkerGeneticVariations: Array<EvidenceCancerBiomarkersGeneticVariation>;
  /** Name of the biomarker, e.g. `BRCA1 oncogenic mutation`. */
  biomarkerName?: Maybe<Scalars['String']['output']>;
  /** Source: the level of evidence, e.g. `FDA guidelines` or `Early trials`. */
  confidence?: Maybe<Scalars['String']['output']>;
  /** Disease label from the original source. */
  diseaseFromSource?: Maybe<Scalars['String']['output']>;
  /** Identifier of the disease for which the target is associated in this evidence. */
  diseaseId: Scalars['String']['output'];
  /** Name of the disease. Empty if the disease isn't found. */
  diseaseName: Scalars['String']['output'];
  /** Reported drug: the drug label from the original source. */
  drugFromSource?: Maybe<Scalars['String']['output']>;
  /** Identifier of the drug. Null if the source's drug isn't mapped. */
  drugId?: Maybe<Scalars['String']['output']>;
  /** Name of the drug. Null if the drug isn't found. */
  drugName?: Maybe<Scalars['String']['output']>;
  /** Identifier of the drug response term (a disease or Gene Ontology term). */
  drugResponseId?: Maybe<Scalars['String']['output']>;
  /** Name of the drug response, e.g. `drug resistance`. Null if the term isn't found. */
  drugResponseName?: Maybe<Scalars['String']['output']>;
  /** Identifier of the disease/target evidence. */
  id: Scalars['String']['output'];
  /** List of PubMed or preprint reference identifiers. */
  literature: Array<Scalars['String']['output']>;
  /** Score of the evidence reflecting the strength of the disease/target relationship. */
  score: Scalars['Float']['output'];
  /** Approved symbol of the target. Empty if the target isn't found. */
  targetApprovedSymbol: Scalars['String']['output'];
  /** Identifier of the target for which the disease is associated in this evidence. */
  targetId: Scalars['String']['output'];
  /** Links to external resources, e.g. conference abstracts. */
  urls: Array<LabelledUri>;
};

/** A gene expression biomarker. */
export type EvidenceCancerBiomarkersGeneExpression = {
  __typename?: 'EvidenceCancerBiomarkersGeneExpression';
  /** Gene Ontology identifier of the expression process. */
  id?: Maybe<Scalars['String']['output']>;
  /** Gene Ontology label of the expression process. */
  label?: Maybe<Scalars['String']['output']>;
  /** Raw gene expression annotation from the source, e.g. `ESR1:over`. */
  name?: Maybe<Scalars['String']['output']>;
};

/** A genetic variation biomarker. */
export type EvidenceCancerBiomarkersGeneticVariation = {
  __typename?: 'EvidenceCancerBiomarkersGeneticVariation';
  /** Sequence Ontology identifier of the functional consequence. */
  functionalConsequenceId?: Maybe<Scalars['String']['output']>;
  /** Sequence Ontology label of the functional consequence, e.g. `somatic_variant`. */
  functionalConsequenceLabel?: Maybe<Scalars['String']['output']>;
  /** Variant identifier. */
  id?: Maybe<Scalars['String']['output']>;
  /** Name of the variant biomarker, e.g. `NF1:D1644A`. */
  name?: Maybe<Scalars['String']['output']>;
};

/** The result of a paginated query, containing the total number of items and the items. */
export type EvidenceCancerBiomarkersPage = {
  __typename?: 'EvidenceCancerBiomarkersPage';
  count: Scalars['Int']['output'];
  rows: Array<EvidenceCancerBiomarkers>;
};

/** Case-insensitive text search. */
export type EvidenceCancerBiomarkersSearch = {
  /** Fields to search in. Defaults to all of them. */
  fields?: Array<EvidenceCancerBiomarkersSearchField>;
  /** Text to look for. Matches if any of `fields` contains it. */
  text: Scalars['String']['input'];
};

/** Text fields that `search` can match against: the text shown in the table. */
export enum EvidenceCancerBiomarkersSearchField {
  BiomarkerName = 'BIOMARKER_NAME',
  Confidence = 'CONFIDENCE',
  DiseaseName = 'DISEASE_NAME',
  DrugFromSource = 'DRUG_FROM_SOURCE',
  DrugName = 'DRUG_NAME',
  DrugResponseName = 'DRUG_RESPONSE_NAME'
}

/**
 * A Cancer Gene Census evidence, as shown in the evidence page's Cancer Gene Census table.
 *
 * Rows are decoded by position, so field order must match the column order of
 * `src/sql/evidence/cancer_gene_census.sql`. Update both together.
 */
export type EvidenceCancerGeneCensus = {
  __typename?: 'EvidenceCancerGeneCensus';
  /** Identifier of the disease for which the target is associated in this evidence. */
  diseaseId: Scalars['String']['output'];
  /** Name of the disease. Empty if the disease isn't found. */
  diseaseName: Scalars['String']['output'];
  /** Identifier of the disease/target evidence. */
  id: Scalars['String']['output'];
  /** List of PubMed or preprint reference identifiers. */
  literature: Array<Scalars['String']['output']>;
  /** Mutation types with their sample counts. */
  mutatedSamples: Array<EvidenceCancerGeneCensusMutation>;
  /** Fraction of tested samples that are mutated, 0 to 1. 0 if the totals are unknown. */
  mutatedSamplesRatio: Scalars['Float']['output'];
  /** Score of the evidence reflecting the strength of the disease/target relationship. */
  score: Scalars['Float']['output'];
  /** Approved symbol of the target. Empty if the target isn't found. */
  targetApprovedSymbol: Scalars['String']['output'];
  /** Identifier of the target for which the disease is associated in this evidence. */
  targetId: Scalars['String']['output'];
};

/** One mutation type observed for a disease/target pair, with its sample counts. */
export type EvidenceCancerGeneCensusMutation = {
  __typename?: 'EvidenceCancerGeneCensusMutation';
  /** Sequence Ontology identifier of the functional consequence. */
  functionalConsequenceId?: Maybe<Scalars['String']['output']>;
  /** Label of the functional consequence, the mutation type. */
  functionalConsequenceLabel?: Maybe<Scalars['String']['output']>;
  /** Number of samples with a mutation in the target. */
  numberMutatedSamples?: Maybe<Scalars['Int']['output']>;
  /** Number of samples tested. */
  numberSamplesTested?: Maybe<Scalars['Int']['output']>;
  /** Number of mutated samples with this mutation type. */
  numberSamplesWithMutationType?: Maybe<Scalars['Int']['output']>;
};

/** The result of a paginated query, containing the total number of items and the items. */
export type EvidenceCancerGeneCensusPage = {
  __typename?: 'EvidenceCancerGeneCensusPage';
  count: Scalars['Int']['output'];
  rows: Array<EvidenceCancerGeneCensus>;
};

/** Case-insensitive text search. */
export type EvidenceCancerGeneCensusSearch = {
  /** Fields to search in. Defaults to all of them. */
  fields?: Array<EvidenceCancerGeneCensusSearchField>;
  /** Text to look for. Matches if any of `fields` contains it. */
  text: Scalars['String']['input'];
};

/**
 * Text fields that `search` can match against: the disease/phenotype, mutation type and
 * literature columns of the table.
 */
export enum EvidenceCancerGeneCensusSearchField {
  DiseaseName = 'DISEASE_NAME',
  Literature = 'LITERATURE',
  MutationTypes = 'MUTATION_TYPES'
}

/** Sort types. Contain the sort field and direction. */
export type EvidenceCancerGeneCensusSort = {
  /** The direction to sort in. */
  direction?: SortDirection;
  /** The field to sort by. */
  key: EvidenceCancerGeneCensusSortField;
};

/** Fields available for sorting. The table only sorts by the mutated over total samples. */
export enum EvidenceCancerGeneCensusSortField {
  /** Mutated over total samples. */
  MutatedSamples = 'MUTATED_SAMPLES'
}

/**
 * An ClinGen evidence, as shown in the evidence page's ClinGen table.
 *
 * Rows are decoded by position, so field order must match the column order of
 * `src/sql/evidence/clingen.sql`. Update both together.
 */
export type EvidenceClinGen = {
  __typename?: 'EvidenceClinGen';
  /** Allelic requirements, e.g. AD (autosomal dominant) or AR (autosomal recessive). */
  allelicRequirements: Array<Scalars['String']['output']>;
  /** ClinGen classification of the gene-disease validity, e.g. Definitive or Limited. */
  confidence?: Maybe<Scalars['String']['output']>;
  /** Disease/phenotype label from ClinGen. */
  diseaseFromSource?: Maybe<Scalars['String']['output']>;
  /** Identifier of the disease for which the target is associated in this evidence. */
  diseaseId: Scalars['String']['output'];
  /** Name of the disease. Empty if the disease isn't found. */
  diseaseName: Scalars['String']['output'];
  /** Identifier of the disease/target evidence. */
  id: Scalars['String']['output'];
  /** Score of the evidence reflecting the strength of the disease/target relationship. */
  score: Scalars['Float']['output'];
  /** Identifier of the target for which the disease is associated in this evidence. */
  targetId: Scalars['String']['output'];
};

/** The result of a paginated query, containing the total number of items and the items. */
export type EvidenceClinGenPage = {
  __typename?: 'EvidenceClinGenPage';
  count: Scalars['Int']['output'];
  rows: Array<EvidenceClinGen>;
};

/** Case-insensitive text search. */
export type EvidenceClinGenSearch = {
  /** Fields to search in. Defaults to all of them. */
  fields?: Array<EvidenceClinGenSearchField>;
  /** Text to look for. Matches if any of `fields` contains it. */
  text: Scalars['String']['input'];
};

/**
 * Text fields that `search` can match against: the disease/phenotype, allelic requirement
 * and classification columns of the table.
 */
export enum EvidenceClinGenSearchField {
  AllelicRequirements = 'ALLELIC_REQUIREMENTS',
  Confidence = 'CONFIDENCE',
  DiseaseFromSource = 'DISEASE_FROM_SOURCE'
}

/** Sort types. Contain the sort field and direction. */
export type EvidenceClinGenSort = {
  /** The direction to sort in. */
  direction?: SortDirection;
  /** The field to sort by. */
  key: EvidenceClinGenSortField;
};

/** Fields available for sorting. The table isn't sortable in the UI, so only the score. */
export enum EvidenceClinGenSortField {
  /** Evidence score. */
  Score = 'SCORE'
}

/**
 * A clinical precedence evidence, as shown in the evidence page's clinical precedence table.
 *
 * Rows are decoded by position, so field order must match the column order of
 * `src/sql/evidence/clinical_precedence.sql`. Update both together.
 */
export type EvidenceClinicalPrecedence = {
  __typename?: 'EvidenceClinicalPrecedence';
  /** Identifier of the clinical report. */
  clinicalReportId?: Maybe<Scalars['String']['output']>;
  /** Clinical stage of the drug-disease pair. */
  clinicalStage?: Maybe<Scalars['String']['output']>;
  /**
   * Gain or loss of function effect of the evidence on the target resulting from genetic
   * variants, pharmacological modulation, or other perturbations.
   */
  directionOnTarget?: Maybe<Scalars['String']['output']>;
  /** Predicted direction of effect on the trait. */
  directionOnTrait?: Maybe<Scalars['String']['output']>;
  /** Identifier of the disease for which the target is associated in this evidence. */
  diseaseId: Scalars['String']['output'];
  /** Name of the disease. Empty if the disease isn't found. */
  diseaseName: Scalars['String']['output'];
  /** Identifier of the drug or clinical candidate [bioregistry:chembl]. */
  drugId?: Maybe<Scalars['String']['output']>;
  /** Name of the drug or clinical candidate. */
  drugName?: Maybe<Scalars['String']['output']>;
  /** Identifiers of all the targets in the drug's mechanisms of action. */
  drugTargetIds: Array<Scalars['String']['output']>;
  /** Approved symbols of `drugTargetIds`, in the same order. Empty when a symbol is missing. */
  drugTargetSymbols: Array<Scalars['String']['output']>;
  /** Identifier of the disease/target evidence. */
  id: Scalars['String']['output'];
  /** Score of the evidence reflecting the strength of the disease/target relationship. */
  score: Scalars['Float']['output'];
  /** Start date of study in a YYYY-MM-DD format. */
  studyStartDate?: Maybe<Scalars['String']['output']>;
  /** Approved symbol of the target. Empty if the target isn't found. */
  targetApprovedSymbol: Scalars['String']['output'];
  /** Identifier of the target for which the disease is associated in this evidence. */
  targetId: Scalars['String']['output'];
};

/** The result of a paginated query, containing the total number of items and the items. */
export type EvidenceClinicalPrecedencePage = {
  __typename?: 'EvidenceClinicalPrecedencePage';
  count: Scalars['Int']['output'];
  rows: Array<EvidenceClinicalPrecedence>;
};

/** Case-insensitive text search. */
export type EvidenceClinicalPrecedenceSearch = {
  /** Fields to search in. Defaults to all of them. */
  fields?: Array<EvidenceClinicalPrecedenceSearchField>;
  /** Text to look for. Matches if any of `fields` contains it. */
  text: Scalars['String']['input'];
};

/** Text fields that `search` can match against: the text shown in the table. */
export enum EvidenceClinicalPrecedenceSearchField {
  ClinicalReportId = 'CLINICAL_REPORT_ID',
  ClinicalStage = 'CLINICAL_STAGE',
  DirectionOnTarget = 'DIRECTION_ON_TARGET',
  DirectionOnTrait = 'DIRECTION_ON_TRAIT',
  DiseaseName = 'DISEASE_NAME',
  DrugName = 'DRUG_NAME',
  DrugTargetSymbols = 'DRUG_TARGET_SYMBOLS',
  StudyStartDate = 'STUDY_START_DATE',
  TargetApprovedSymbol = 'TARGET_APPROVED_SYMBOL'
}

/** Sort types. Contain the sort field and direction. */
export type EvidenceClinicalPrecedenceSort = {
  /** The direction to sort in. */
  direction?: SortDirection;
  /** The field to sort by. */
  key: EvidenceClinicalPrecedenceSortField;
};

/** Fields available for sorting. */
export enum EvidenceClinicalPrecedenceSortField {
  /** Clinical stage, from unknown up to approval. */
  ClinicalStage = 'CLINICAL_STAGE',
  /** Evidence score. */
  Score = 'SCORE',
  /** Study start date. */
  StudyStartDate = 'STUDY_START_DATE'
}

/**
 * A Project Score (CRISPR screen) evidence, as shown in the evidence page's Project Score table.
 *
 * Rows are decoded by position, so field order must match the column order of
 * `src/sql/evidence/crispr.sql`. Update both together.
 */
export type EvidenceCrispr = {
  __typename?: 'EvidenceCrispr';
  /** Cancer cell lines used to generate evidence. */
  diseaseCellLines: Array<DiseaseCellLine>;
  /** Reported disease/phenotype: the disease label from the original source. */
  diseaseFromSource?: Maybe<Scalars['String']['output']>;
  /** Identifier of the disease for which the target is associated in this evidence. */
  diseaseId: Scalars['String']['output'];
  /** Name of the disease. Empty if the disease isn't found. */
  diseaseName: Scalars['String']['output'];
  /** Identifier of the disease/target evidence. */
  id: Scalars['String']['output'];
  /** List of PubMed or preprint reference identifiers. */
  literature: Array<Scalars['String']['output']>;
  /** Project Score priority score. */
  resourceScore?: Maybe<Scalars['Float']['output']>;
  /** Score of the evidence reflecting the strength of the disease/target relationship. */
  score: Scalars['Float']['output'];
  /** Approved symbol of the target. Empty if the target isn't found. */
  targetApprovedSymbol: Scalars['String']['output'];
  /** Identifier of the target for which the disease is associated in this evidence. */
  targetId: Scalars['String']['output'];
};

/** The result of a paginated query, containing the total number of items and the items. */
export type EvidenceCrisprPage = {
  __typename?: 'EvidenceCrisprPage';
  count: Scalars['Int']['output'];
  rows: Array<EvidenceCrispr>;
};

/**
 * A CRISPR screen evidence, as shown in the evidence page's CRISPR screen table.
 *
 * Rows are decoded by position, so field order must match the column order of
 * `src/sql/evidence/crispr_screen.sql`. Update both together.
 */
export type EvidenceCrisprScreen = {
  __typename?: 'EvidenceCrisprScreen';
  /** Cell type screened. */
  cellType?: Maybe<Scalars['String']['output']>;
  /** Phenotype the screen compares. */
  contrast?: Maybe<Scalars['String']['output']>;
  /** CRISPR library used in the screen. */
  crisprScreenLibrary?: Maybe<Scalars['String']['output']>;
  /** Identifier of the data source. */
  datasourceId: Scalars['String']['output'];
  /** Identifier of the data type. */
  datatypeId: Scalars['String']['output'];
  /** Reported disease: the disease label from the original source. */
  diseaseFromSource?: Maybe<Scalars['String']['output']>;
  /** Identifier the source's disease label was mapped to. */
  diseaseFromSourceMappedId?: Maybe<Scalars['String']['output']>;
  /** Identifier of the disease for which the target is associated in this evidence. */
  diseaseId: Scalars['String']['output'];
  /** Name of the disease. Empty if the disease isn't found. */
  diseaseName: Scalars['String']['output'];
  /** Identifier of the disease/target evidence. */
  id: Scalars['String']['output'];
  /** List of PubMed or preprint reference identifiers. */
  literature: Array<Scalars['String']['output']>;
  /** Score of the phenotypic consequence of the target perturbation in the CRISPR screen. */
  phenotypicConsequenceScore?: Maybe<Scalars['Float']['output']>;
  /** Source of the screen, e.g. `crispr_brain`. */
  projectId?: Maybe<Scalars['String']['output']>;
  /** Significance: the screen's p-value or FDR for the target. */
  resourceScore?: Maybe<Scalars['Float']['output']>;
  /** Score of the evidence reflecting the strength of the disease/target relationship. */
  score: Scalars['Float']['output'];
  /** Tail of the statistical test, e.g. `lower tail`. */
  statisticalTestTail?: Maybe<Scalars['String']['output']>;
  /** Identifier of the screen. */
  studyId?: Maybe<Scalars['String']['output']>;
  /** Description of the screen. */
  studyOverview?: Maybe<Scalars['String']['output']>;
  /** Approved symbol of the target. Empty if the target isn't found. */
  targetApprovedSymbol: Scalars['String']['output'];
  /** Target label from the original source. */
  targetFromSourceId?: Maybe<Scalars['String']['output']>;
  /** Identifier of the target for which the disease is associated in this evidence. */
  targetId: Scalars['String']['output'];
};

/** The result of a paginated query, containing the total number of items and the items. */
export type EvidenceCrisprScreenPage = {
  __typename?: 'EvidenceCrisprScreenPage';
  count: Scalars['Int']['output'];
  rows: Array<EvidenceCrisprScreen>;
};

/** Case-insensitive text search. */
export type EvidenceCrisprScreenSearch = {
  /** Fields to search in. Defaults to all of them. */
  fields?: Array<EvidenceCrisprScreenSearchField>;
  /** Text to look for. Matches if any of `fields` contains it. */
  text: Scalars['String']['input'];
};

/** Text fields that `search` can match against: the text shown in the table. */
export enum EvidenceCrisprScreenSearchField {
  CellType = 'CELL_TYPE',
  Contrast = 'CONTRAST',
  DiseaseFromSource = 'DISEASE_FROM_SOURCE',
  Source = 'SOURCE',
  StudyId = 'STUDY_ID',
  StudyOverview = 'STUDY_OVERVIEW'
}

/** Sort types. Contain the sort field and direction. */
export type EvidenceCrisprScreenSort = {
  /** The direction to sort in. */
  direction?: SortDirection;
  /** The field to sort by. */
  key: EvidenceCrisprScreenSortField;
};

/** Fields available for sorting. */
export enum EvidenceCrisprScreenSortField {
  /** Evidence score. */
  Score = 'SCORE',
  /** Significance (p-value or FDR). */
  Significance = 'SIGNIFICANCE'
}

/** Case-insensitive text search. */
export type EvidenceCrisprSearch = {
  /** Fields to search in. Defaults to all of them. */
  fields?: Array<EvidenceCrisprSearchField>;
  /** Text to look for. Matches if any of `fields` contains it. */
  text: Scalars['String']['input'];
};

/** Text fields that `search` can match against: the text shown in the table. */
export enum EvidenceCrisprSearchField {
  DiseaseFromSource = 'DISEASE_FROM_SOURCE',
  DiseaseName = 'DISEASE_NAME'
}

/** Sort types. Contain the sort field and direction. */
export type EvidenceCrisprSort = {
  /** The direction to sort in. */
  direction?: SortDirection;
  /** The field to sort by. */
  key: EvidenceCrisprSortField;
};

/** Fields available for sorting. */
export enum EvidenceCrisprSortField {
  /** Evidence score. */
  Score = 'SCORE'
}

/**
 * An ENCORE evidence, as shown in the evidence page's ENCORE table.
 *
 * Rows are decoded by position, so field order must match the column order of
 * `src/sql/evidence/encore.sql`. Update both together.
 */
export type EvidenceEncore = {
  __typename?: 'EvidenceEncore';
  /** Biomarkers of the cell lines. */
  biomarkerList: Array<NameDescription>;
  /** Cancer cell lines screened. */
  diseaseCellLines: Array<DiseaseCellLine>;
  /** Identifier of the disease for which the target is associated in this evidence. */
  diseaseId: Scalars['String']['output'];
  /** Name of the disease. Empty if the disease isn't found. */
  diseaseName: Scalars['String']['output'];
  /** Z-normalised HSA score of the synergy between the gene pair. */
  geneticInteractionScore?: Maybe<Scalars['Float']['output']>;
  /** Type of the genetic interaction, e.g. `antagonistic`. */
  geneticInteractionType?: Maybe<Scalars['String']['output']>;
  /** Identifier of the disease/target evidence. */
  id: Scalars['String']['output'];
  /** Symbol of the target's interaction partner in the gene pair, as reported by the source. */
  interactingTargetFromSourceId?: Maybe<Scalars['String']['output']>;
  /**
   * Role of the interacting target in the screen: `Library`, `Anchor`, `Paralog` or
   * `GIControl`.
   */
  interactingTargetRole?: Maybe<Scalars['String']['output']>;
  /** Log fold change of the cell count. Negative means an excess of cell death. */
  phenotypicConsequenceLogFoldChange?: Maybe<Scalars['Float']['output']>;
  /** P-value of the cell count log fold change. */
  phenotypicConsequencePValue?: Maybe<Scalars['Float']['output']>;
  /** OTAR project code, e.g. `OTAR2062`. */
  projectId?: Maybe<Scalars['String']['output']>;
  /** Release version of the ENCORE data. */
  releaseVersion?: Maybe<Scalars['String']['output']>;
  /** Score of the evidence reflecting the strength of the disease/target relationship. */
  score: Scalars['Float']['output'];
  /** Statistical method of the genetic interaction score, e.g. `HSA_Z`. */
  statisticalMethod?: Maybe<Scalars['String']['output']>;
  /** Approved symbol of the target. Empty if the target isn't found. */
  targetApprovedSymbol: Scalars['String']['output'];
  /** Identifier of the target for which the disease is associated in this evidence. */
  targetId: Scalars['String']['output'];
  /** Role of the target in the screen: `Library`, `Anchor`, `Paralog` or `GIControl`. */
  targetRole?: Maybe<Scalars['String']['output']>;
  /** Validation lab readouts of the gene pair. Empty if it wasn't screened. */
  validationReadouts: Array<EvidenceValidationReadout>;
};

/** The result of a paginated query, containing the total number of items and the items. */
export type EvidenceEncorePage = {
  __typename?: 'EvidenceEncorePage';
  count: Scalars['Int']['output'];
  rows: Array<EvidenceEncore>;
};

/** Case-insensitive text search. */
export type EvidenceEncoreSearch = {
  /** Fields to search in. Defaults to all of them. */
  fields?: Array<EvidenceEncoreSearchField>;
  /** Text to look for. Matches if any of `fields` contains it. */
  text: Scalars['String']['input'];
};

/** Text fields that `search` can match against: the text shown in the table. */
export enum EvidenceEncoreSearchField {
  Biomarkers = 'BIOMARKERS',
  CellLines = 'CELL_LINES',
  DiseaseName = 'DISEASE_NAME',
  GeneticInteractionType = 'GENETIC_INTERACTION_TYPE',
  InteractingTarget = 'INTERACTING_TARGET',
  ReleaseVersion = 'RELEASE_VERSION',
  TargetApprovedSymbol = 'TARGET_APPROVED_SYMBOL',
  ValidationReadouts = 'VALIDATION_READOUTS'
}

/** Sort types. Contain the sort field and direction. */
export type EvidenceEncoreSort = {
  /** The direction to sort in. */
  direction?: SortDirection;
  /** The field to sort by. */
  key: EvidenceEncoreSortField;
};

/** Fields available for sorting: the sortable columns of the PPP ENCORE table. */
export enum EvidenceEncoreSortField {
  /** Symbol of the interacting target. */
  InteractingTarget = 'INTERACTING_TARGET',
  /** Validation lab assessment: 1 per validated readout plus 0.1 per other readout. */
  ValidationLabAssessment = 'VALIDATION_LAB_ASSESSMENT'
}

/**
 * A Europe PMC evidence, as shown in the evidence page's Europe PMC table.
 *
 * Rows are decoded by position, so field order must match the column order of
 * `src/sql/evidence/europe_pmc.sql`. Update both together.
 */
export type EvidenceEuropePmc = {
  __typename?: 'EvidenceEuropePmc';
  /** Identifier of the disease for which the target is associated in this evidence. */
  diseaseId: Scalars['String']['output'];
  /** Name of the disease. Empty if the disease isn't found. */
  diseaseName: Scalars['String']['output'];
  /** Identifier of the disease/target evidence. */
  id: Scalars['String']['output'];
  /** PubMed or preprint identifiers of the publication. */
  literature: Array<Scalars['String']['output']>;
  /** PubMed Central identifiers of the publication. */
  pmcIds: Array<Scalars['String']['output']>;
  /** Year the publication was published. */
  publicationYear?: Maybe<Scalars['Int']['output']>;
  /** Score from Europe PMC: the text-mining confidence of the target/disease co-occurrence. */
  resourceScore?: Maybe<Scalars['Float']['output']>;
  /** Score of the evidence reflecting the strength of the disease/target relationship. */
  score: Scalars['Float']['output'];
  /** Approved symbol of the target. Empty if the target isn't found. */
  targetApprovedSymbol: Scalars['String']['output'];
  /** Identifier of the target for which the disease is associated in this evidence. */
  targetId: Scalars['String']['output'];
  /** Sentences of the publication in which the target and the disease were found. */
  textMiningSentences: Array<EvidenceTextMiningSentence>;
};

/** The result of a paginated query, containing the total number of items and the items. */
export type EvidenceEuropePmcPage = {
  __typename?: 'EvidenceEuropePmcPage';
  count: Scalars['Int']['output'];
  rows: Array<EvidenceEuropePmc>;
};

/**
 * A `ClinVar` evidence, as shown in the evidence page's `ClinVar` table.
 *
 * Rows are decoded by position, so field order must match the column order of
 * `src/sql/evidence/eva.sql`. Update both together.
 */
export type EvidenceEva = {
  __typename?: 'EvidenceEva';
  /** Origins of the variant allele. */
  alleleOrigins: Array<Scalars['String']['output']>;
  /** Inheritance patterns. */
  allelicRequirements: Array<Scalars['String']['output']>;
  /** Clinical significances of the variant. */
  clinicalSignificances: Array<Scalars['String']['output']>;
  /** Phenotypes of the cohort, from the source. */
  cohortPhenotypes: Array<Scalars['String']['output']>;
  /** `ClinVar` review status. */
  confidence?: Maybe<Scalars['String']['output']>;
  /** Gain or loss of function effect of the evidence on the target. */
  directionOnTarget?: Maybe<Scalars['String']['output']>;
  /** Predicted direction of effect on the trait. */
  directionOnTrait?: Maybe<Scalars['String']['output']>;
  /** Disease label from the original source. */
  diseaseFromSource?: Maybe<Scalars['String']['output']>;
  /** Identifier of the disease for which the target is associated in this evidence. */
  diseaseId: Scalars['String']['output'];
  /** Name of the disease. Empty if the disease isn't found. */
  diseaseName: Scalars['String']['output'];
  /** Identifier of the disease/target evidence. */
  id: Scalars['String']['output'];
  /** List of PubMed or preprint reference identifiers. */
  literature: Array<Scalars['String']['output']>;
  /** Score of the evidence reflecting the strength of the disease/target relationship. */
  score: Scalars['Float']['output'];
  /** `ClinVar` record (RCV) identifier. */
  studyId?: Maybe<Scalars['String']['output']>;
  /** Identifier of the target for which the disease is associated in this evidence. */
  targetId: Scalars['String']['output'];
  /** Alternate allele of the variant. Null if the variant isn't found. */
  variantAlternateAllele?: Maybe<Scalars['String']['output']>;
  /** Chromosome of the variant. Null if the variant isn't found. */
  variantChromosome?: Maybe<Chromosome>;
  /** Sequence Ontology identifier of the variant's functional consequence. */
  variantFunctionalConsequenceId?: Maybe<Scalars['String']['output']>;
  /** Sequence Ontology label of the variant's functional consequence. */
  variantFunctionalConsequenceLabel?: Maybe<Scalars['String']['output']>;
  /** HGVS identifier of the variant. */
  variantHgvsId?: Maybe<Scalars['String']['output']>;
  /** Identifier of the variant, as `chromosome_position_ref_alt`. */
  variantId?: Maybe<Scalars['String']['output']>;
  /** Position of the variant (`GRCh38`). Null if the variant isn't found. */
  variantPosition?: Maybe<Scalars['Int']['output']>;
  /** Reference allele of the variant. Null if the variant isn't found. */
  variantReferenceAllele?: Maybe<Scalars['String']['output']>;
  /** dbSNP rsID of the variant. */
  variantRsId?: Maybe<Scalars['String']['output']>;
};

/** The result of a paginated query, containing the total number of items and the items. */
export type EvidenceEvaPage = {
  __typename?: 'EvidenceEvaPage';
  count: Scalars['Int']['output'];
  rows: Array<EvidenceEva>;
};

/**
 * A `ClinVar` somatic evidence, as shown in the evidence page's `ClinVar` (somatic) table.
 *
 * Rows are decoded by position, so field order must match the column order of
 * `src/sql/evidence/eva.sql`, which this view shares with [`super::eva`]. Update both together.
 */
export type EvidenceEvaSomatic = {
  __typename?: 'EvidenceEvaSomatic';
  /** Origins of the variant allele. */
  alleleOrigins: Array<Scalars['String']['output']>;
  /** Inheritance patterns. */
  allelicRequirements: Array<Scalars['String']['output']>;
  /** Clinical significances of the variant. */
  clinicalSignificances: Array<Scalars['String']['output']>;
  /** Phenotypes of the cohort, from the source. */
  cohortPhenotypes: Array<Scalars['String']['output']>;
  /** `ClinVar` review status. */
  confidence?: Maybe<Scalars['String']['output']>;
  /** Gain or loss of function effect of the evidence on the target. */
  directionOnTarget?: Maybe<Scalars['String']['output']>;
  /** Predicted direction of effect on the trait. */
  directionOnTrait?: Maybe<Scalars['String']['output']>;
  /** Disease label from the original source. */
  diseaseFromSource?: Maybe<Scalars['String']['output']>;
  /** Identifier of the disease for which the target is associated in this evidence. */
  diseaseId: Scalars['String']['output'];
  /** Name of the disease. Empty if the disease isn't found. */
  diseaseName: Scalars['String']['output'];
  /** Identifier of the disease/target evidence. */
  id: Scalars['String']['output'];
  /** List of PubMed or preprint reference identifiers. */
  literature: Array<Scalars['String']['output']>;
  /** Score of the evidence reflecting the strength of the disease/target relationship. */
  score: Scalars['Float']['output'];
  /** `ClinVar` record (RCV) identifier. */
  studyId?: Maybe<Scalars['String']['output']>;
  /** Identifier of the target for which the disease is associated in this evidence. */
  targetId: Scalars['String']['output'];
  /** Alternate allele of the variant. Null if the variant isn't found. */
  variantAlternateAllele?: Maybe<Scalars['String']['output']>;
  /** Chromosome of the variant. Null if the variant isn't found. */
  variantChromosome?: Maybe<Chromosome>;
  /** Sequence Ontology identifier of the variant's functional consequence. */
  variantFunctionalConsequenceId?: Maybe<Scalars['String']['output']>;
  /** Sequence Ontology label of the variant's functional consequence. */
  variantFunctionalConsequenceLabel?: Maybe<Scalars['String']['output']>;
  /** HGVS identifier of the variant. */
  variantHgvsId?: Maybe<Scalars['String']['output']>;
  /** Identifier of the variant, as `chromosome_position_ref_alt`. */
  variantId?: Maybe<Scalars['String']['output']>;
  /** Position of the variant (`GRCh38`). Null if the variant isn't found. */
  variantPosition?: Maybe<Scalars['Int']['output']>;
  /** Reference allele of the variant. Null if the variant isn't found. */
  variantReferenceAllele?: Maybe<Scalars['String']['output']>;
  /** dbSNP rsID of the variant. */
  variantRsId?: Maybe<Scalars['String']['output']>;
};

/** The result of a paginated query, containing the total number of items and the items. */
export type EvidenceEvaSomaticPage = {
  __typename?: 'EvidenceEvaSomaticPage';
  count: Scalars['Int']['output'];
  rows: Array<EvidenceEvaSomatic>;
};

/** Sort types. Contain the sort field and direction. */
export type EvidenceEvaSort = {
  /** The direction to sort in. */
  direction?: SortDirection;
  /** The field to sort by. */
  key: EvidenceEvaSortField;
};

/** Fields available for sorting. */
export enum EvidenceEvaSortField {
  /** Evidence score. */
  Score = 'SCORE'
}

/**
 * An Expression Atlas evidence, as shown in the evidence page's Expression Atlas table.
 *
 * Rows are decoded by position, so field order must match the column order of
 * `src/sql/evidence/expression_atlas.sql`. Update both together.
 */
export type EvidenceExpressionAtlas = {
  __typename?: 'EvidenceExpressionAtlas';
  /** Experiment confidence: low, medium or high. */
  confidence?: Maybe<Scalars['String']['output']>;
  /** Experiment details: the conditions compared, e.g. `'disease' vs 'normal' in 'tissue'`. */
  contrast?: Maybe<Scalars['String']['output']>;
  /** Disease label from the original source. */
  diseaseFromSource?: Maybe<Scalars['String']['output']>;
  /** Identifier of the disease for which the target is associated in this evidence. */
  diseaseId: Scalars['String']['output'];
  /** Name of the disease. Empty if the disease isn't found. */
  diseaseName: Scalars['String']['output'];
  /** Identifier of the disease/target evidence. */
  id: Scalars['String']['output'];
  /** Percentile rank of the fold change among the experiment's genes. */
  log2FoldChangePercentileRank?: Maybe<Scalars['Int']['output']>;
  /** Log2 fold change of the target's expression between the compared conditions. */
  log2FoldChangeValue?: Maybe<Scalars['Float']['output']>;
  /** P-value of the differential expression. */
  resourceScore?: Maybe<Scalars['Float']['output']>;
  /** Score of the evidence reflecting the strength of the disease/target relationship. */
  score: Scalars['Float']['output'];
  /** Identifier of the Expression Atlas experiment. */
  studyId?: Maybe<Scalars['String']['output']>;
  /** Description of the experiment. */
  studyOverview?: Maybe<Scalars['String']['output']>;
  /** Approved symbol of the target. Empty if the target isn't found. */
  targetApprovedSymbol: Scalars['String']['output'];
  /** Identifier of the target for which the disease is associated in this evidence. */
  targetId: Scalars['String']['output'];
};

/** The result of a paginated query, containing the total number of items and the items. */
export type EvidenceExpressionAtlasPage = {
  __typename?: 'EvidenceExpressionAtlasPage';
  count: Scalars['Int']['output'];
  rows: Array<EvidenceExpressionAtlas>;
};

/** Case-insensitive text search. */
export type EvidenceExpressionAtlasSearch = {
  /** Fields to search in. Defaults to all of them. */
  fields?: Array<EvidenceExpressionAtlasSearchField>;
  /** Text to look for. Matches if any of `fields` contains it. */
  text: Scalars['String']['input'];
};

/** Text fields that `search` can match against: the text shown in the table. */
export enum EvidenceExpressionAtlasSearchField {
  Confidence = 'CONFIDENCE',
  Contrast = 'CONTRAST',
  DiseaseName = 'DISEASE_NAME',
  StudyId = 'STUDY_ID'
}

/** Sort types. Contain the sort field and direction. */
export type EvidenceExpressionAtlasSort = {
  /** The direction to sort in. */
  direction?: SortDirection;
  /** The field to sort by. */
  key: EvidenceExpressionAtlasSortField;
};

/** Fields available for sorting. */
export enum EvidenceExpressionAtlasSortField {
  /** Log2 fold change. */
  Log2FoldChange = 'LOG2_FOLD_CHANGE',
  /** Percentile rank of the fold change. */
  Percentile = 'PERCENTILE',
  /** P-value. */
  PValue = 'P_VALUE',
  /** Evidence score. */
  Score = 'SCORE'
}

/**
 * A Gene2Phenotype evidence, as shown in the evidence page's Gene2Phenotype table.
 *
 * Rows are decoded by position, so field order must match the column order of
 * `src/sql/evidence/gene2phenotype.sql`. Update both together.
 */
export type EvidenceGene2Phenotype = {
  __typename?: 'EvidenceGene2Phenotype';
  /** Inheritance patterns. */
  allelicRequirements: Array<Scalars['String']['output']>;
  /** Gene2Phenotype confidence category: limited, moderate, strong or definitive. */
  confidence?: Maybe<Scalars['String']['output']>;
  /** Gain or loss of function effect of the evidence on the target. */
  directionOnTarget?: Maybe<Scalars['String']['output']>;
  /** Predicted direction of effect on the trait. */
  directionOnTrait?: Maybe<Scalars['String']['output']>;
  /** Disease label from the original source. */
  diseaseFromSource?: Maybe<Scalars['String']['output']>;
  /** Identifier of the disease for which the target is associated in this evidence. */
  diseaseId: Scalars['String']['output'];
  /** Name of the disease. Empty if the disease isn't found. */
  diseaseName: Scalars['String']['output'];
  /** Identifier of the disease/target evidence. */
  id: Scalars['String']['output'];
  /** List of PubMed or preprint reference identifiers. */
  literature: Array<Scalars['String']['output']>;
  /** Score of the evidence reflecting the strength of the disease/target relationship. */
  score: Scalars['Float']['output'];
  /** Gene2Phenotype panels the relationship is curated in, e.g. `DD; Ear`. */
  studyId?: Maybe<Scalars['String']['output']>;
  /** Approved symbol of the target. Empty if the target isn't found. */
  targetApprovedSymbol: Scalars['String']['output'];
  /** Target ID in resource of origin. */
  targetFromSourceId?: Maybe<Scalars['String']['output']>;
  /** Identifier of the target for which the disease is associated in this evidence. */
  targetId: Scalars['String']['output'];
  /** Sequence Ontology identifier of the functional consequence. */
  variantFunctionalConsequenceId?: Maybe<Scalars['String']['output']>;
  /** Sequence Ontology label of the functional consequence. */
  variantFunctionalConsequenceLabel?: Maybe<Scalars['String']['output']>;
};

/** The result of a paginated query, containing the total number of items and the items. */
export type EvidenceGene2PhenotypePage = {
  __typename?: 'EvidenceGene2PhenotypePage';
  count: Scalars['Int']['output'];
  rows: Array<EvidenceGene2Phenotype>;
};

/** Case-insensitive text search. */
export type EvidenceGene2PhenotypeSearch = {
  /** Fields to search in. Defaults to all of them. */
  fields?: Array<EvidenceGene2PhenotypeSearchField>;
  /** Text to look for. Matches if any of `fields` contains it. */
  text: Scalars['String']['input'];
};

/**
 * Text fields that `search` can match against: the disease/phenotype, functional
 * consequence, allelic requirement, panel and confidence category columns of the table.
 */
export enum EvidenceGene2PhenotypeSearchField {
  AllelicRequirements = 'ALLELIC_REQUIREMENTS',
  Confidence = 'CONFIDENCE',
  DiseaseFromSource = 'DISEASE_FROM_SOURCE',
  DiseaseName = 'DISEASE_NAME',
  StudyId = 'STUDY_ID',
  VariantFunctionalConsequenceLabel = 'VARIANT_FUNCTIONAL_CONSEQUENCE_LABEL'
}

/** Sort types. Contain the sort field and direction. */
export type EvidenceGene2PhenotypeSort = {
  /** The direction to sort in. */
  direction?: SortDirection;
  /** The field to sort by. */
  key: EvidenceGene2PhenotypeSortField;
};

/** Fields available for sorting. */
export enum EvidenceGene2PhenotypeSortField {
  /** Evidence score. */
  Score = 'SCORE'
}

/**
 * A gene burden evidence, as shown in the evidence page's gene burden table.
 *
 * Rows are decoded by position, so field order must match the column order of
 * `src/sql/evidence/gene_burden.sql`. Update both together.
 */
export type EvidenceGeneBurden = {
  __typename?: 'EvidenceGeneBurden';
  /** Inheritance patterns. */
  allelicRequirements: Array<Scalars['String']['output']>;
  /** Genetic origin of the population. */
  ancestry?: Maybe<Scalars['String']['output']>;
  /** Identifier of the ancestry in the HANCESTRO ontology [bioregistry:hancestro]. */
  ancestryId?: Maybe<Scalars['String']['output']>;
  /** Effect size of numeric traits. */
  beta?: Maybe<Scalars['Float']['output']>;
  /** Lower value of the confidence interval for beta. */
  betaConfidenceIntervalLower?: Maybe<Scalars['Float']['output']>;
  /** Upper value of the confidence interval for beta. */
  betaConfidenceIntervalUpper?: Maybe<Scalars['Float']['output']>;
  /** Identifier of the studied cohort. */
  cohortId?: Maybe<Scalars['String']['output']>;
  /** Gain or loss of function effect of the evidence on the target. */
  directionOnTarget?: Maybe<Scalars['String']['output']>;
  /** Predicted direction of effect on the trait. */
  directionOnTrait?: Maybe<Scalars['String']['output']>;
  /** Disease label from the original source. */
  diseaseFromSource?: Maybe<Scalars['String']['output']>;
  /** Identifier of the disease for which the target is associated in this evidence. */
  diseaseId: Scalars['String']['output'];
  /** Name of the disease. Empty if the disease isn't found. */
  diseaseName: Scalars['String']['output'];
  /** Identifier of the disease/target evidence. */
  id: Scalars['String']['output'];
  /** List of PubMed or preprint reference identifiers. */
  literature: Array<Scalars['String']['output']>;
  /** Size of effect captured as odds ratio. */
  oddsRatio?: Maybe<Scalars['Float']['output']>;
  /** Lower value of the confidence interval for the odds ratio. */
  oddsRatioConfidenceIntervalLower?: Maybe<Scalars['Float']['output']>;
  /** Upper value of the confidence interval for the odds ratio. */
  oddsRatioConfidenceIntervalUpper?: Maybe<Scalars['Float']['output']>;
  /** Exponent of the p-value. */
  pValueExponent?: Maybe<Scalars['Int']['output']>;
  /** Mantissa of the p-value. */
  pValueMantissa?: Maybe<Scalars['Float']['output']>;
  /** Identifier of the project that generated the data. */
  projectId?: Maybe<Scalars['String']['output']>;
  /** Release version of the source data. */
  releaseVersion?: Maybe<Scalars['String']['output']>;
  /** Score provided by the datasource indicating the strength of the association. */
  resourceScore?: Maybe<Scalars['Float']['output']>;
  /** Score of the evidence reflecting the strength of the disease/target relationship. */
  score: Scalars['Float']['output'];
  /** Statistical method (model) used to calculate the association. */
  statisticalMethod?: Maybe<Scalars['String']['output']>;
  /** Overview of the statistical method used to calculate the association. */
  statisticalMethodOverview?: Maybe<Scalars['String']['output']>;
  /** Number of cases in the case-control study. */
  studyCases?: Maybe<Scalars['Int']['output']>;
  /** Number of cases that carry at least one allele of the qualifying variant. */
  studyCasesWithQualifyingVariants?: Maybe<Scalars['Int']['output']>;
  /** Identifier of the study generating the data. */
  studyId?: Maybe<Scalars['String']['output']>;
  /** Sample size of the study. */
  studySampleSize?: Maybe<Scalars['Int']['output']>;
  /** Approved symbol of the target. Empty if the target isn't found. */
  targetApprovedSymbol: Scalars['String']['output'];
  /** Target ID in resource of origin. */
  targetFromSourceId?: Maybe<Scalars['String']['output']>;
  /** Identifier of the target for which the disease is associated in this evidence. */
  targetId: Scalars['String']['output'];
  /** URLs of linked external resources. */
  urls: Array<Scalars['String']['output']>;
};

/** The result of a paginated query, containing the total number of items and the items. */
export type EvidenceGeneBurdenPage = {
  __typename?: 'EvidenceGeneBurdenPage';
  count: Scalars['Int']['output'];
  rows: Array<EvidenceGeneBurden>;
};

/** Case-insensitive text search. */
export type EvidenceGeneBurdenSearch = {
  /** Fields to search in. Defaults to all of them. */
  fields?: Array<EvidenceGeneBurdenSearchField>;
  /** Text to look for. Matches if any of `fields` contains it. */
  text: Scalars['String']['input'];
};

/**
 * Text fields that `search` can match against: the disease/phenotype, cohort/project,
 * ancestry, model and allelic requirement columns of the table.
 */
export enum EvidenceGeneBurdenSearchField {
  AllelicRequirements = 'ALLELIC_REQUIREMENTS',
  Ancestry = 'ANCESTRY',
  AncestryId = 'ANCESTRY_ID',
  CohortId = 'COHORT_ID',
  DiseaseFromSource = 'DISEASE_FROM_SOURCE',
  DiseaseName = 'DISEASE_NAME',
  ProjectId = 'PROJECT_ID',
  StatisticalMethod = 'STATISTICAL_METHOD'
}

/** Sort types. Contain the sort field and direction. */
export type EvidenceGeneBurdenSort = {
  /** The direction to sort in. */
  direction?: SortDirection;
  /** The field to sort by. */
  key: EvidenceGeneBurdenSortField;
};

/** Fields available for sorting. */
export enum EvidenceGeneBurdenSortField {
  /** Effect size of numeric traits. */
  Beta = 'BETA',
  /** Number of cases. */
  Cases = 'CASES',
  /** Number of cases carrying a qualifying variant. */
  CasesWithQualifyingVariants = 'CASES_WITH_QUALIFYING_VARIANTS',
  /** Odds ratio. */
  OddsRatio = 'ODDS_RATIO',
  /** P-value. */
  PValue = 'P_VALUE',
  /** Sample size of the study. */
  SampleSize = 'SAMPLE_SIZE',
  /** Evidence score. */
  Score = 'SCORE'
}

/**
 * A Genomics England `PanelApp` evidence, as shown in the evidence page's `PanelApp` table.
 *
 * Rows are decoded by position, so field order must match the column order of
 * `src/sql/evidence/genomics_england_panel_app.sql`. Update both together.
 */
export type EvidenceGenomicsEnglandPanelApp = {
  __typename?: 'EvidenceGenomicsEnglandPanelApp';
  /** Allelic requirements of the gene-disease relationship. */
  allelicRequirements: Array<Scalars['String']['output']>;
  /** `PanelApp` gene rating: green, amber or red. */
  confidence?: Maybe<Scalars['String']['output']>;
  /** Identifier of the disease for which the target is associated in this evidence. */
  diseaseId: Scalars['String']['output'];
  /** Name of the disease. Empty if the disease isn't found. */
  diseaseName: Scalars['String']['output'];
  /** Identifier of the disease/target evidence. */
  id: Scalars['String']['output'];
  /** List of PubMed or preprint reference identifiers. */
  literature: Array<Scalars['String']['output']>;
  /** Identifier of the Genomics England panel, used to link to `PanelApp`. */
  panelId?: Maybe<Scalars['String']['output']>;
  /** Name of the Genomics England panel. */
  panelName?: Maybe<Scalars['String']['output']>;
  /** Score of the evidence reflecting the strength of the disease/target relationship. */
  score: Scalars['Float']['output'];
  /** Approved symbol of the target, used to link to `PanelApp`. Empty if the target isn't found. */
  targetApprovedSymbol: Scalars['String']['output'];
  /** Identifier of the target for which the disease is associated in this evidence. */
  targetId: Scalars['String']['output'];
};

/** The result of a paginated query, containing the total number of items and the items. */
export type EvidenceGenomicsEnglandPanelAppPage = {
  __typename?: 'EvidenceGenomicsEnglandPanelAppPage';
  count: Scalars['Int']['output'];
  rows: Array<EvidenceGenomicsEnglandPanelApp>;
};

/** Case-insensitive text search. */
export type EvidenceGenomicsEnglandPanelAppSearch = {
  /** Fields to search in. Defaults to all of them. */
  fields?: Array<EvidenceGenomicsEnglandPanelAppSearchField>;
  /** Text to look for. Matches if any of `fields` contains it. */
  text: Scalars['String']['input'];
};

/** Text fields that `search` can match against: the text shown in the table. */
export enum EvidenceGenomicsEnglandPanelAppSearchField {
  AllelicRequirements = 'ALLELIC_REQUIREMENTS',
  DiseaseName = 'DISEASE_NAME',
  PanelName = 'PANEL_NAME',
  TargetApprovedSymbol = 'TARGET_APPROVED_SYMBOL'
}

/** Sort types. Contain the sort field and direction. */
export type EvidenceGenomicsEnglandPanelAppSort = {
  /** The direction to sort in. */
  direction?: SortDirection;
  /** The field to sort by. */
  key: EvidenceGenomicsEnglandPanelAppSortField;
};

/** Fields available for sorting. */
export enum EvidenceGenomicsEnglandPanelAppSortField {
  /** Gene rating, from red up to green. */
  Confidence = 'CONFIDENCE',
  /** Evidence score. */
  Score = 'SCORE'
}

/**
 * A GWAS credible sets evidence, as shown in the evidence page's GWAS associations table.
 *
 * Rows are decoded by position, so field order must match the column order of
 * `src/sql/evidence/gwas_credible_sets.sql`. Update both together.
 */
export type EvidenceGwasCredibleSets = {
  __typename?: 'EvidenceGwasCredibleSets';
  /** Effect size of the lead variant. */
  beta?: Maybe<Scalars['Float']['output']>;
  /**
   * Confidence level of the credible set, from 1 (PICS on a reported top hit) to 4 (`SuSiE`
   * with in-sample LD); 0 means unknown.
   */
  confidence: Scalars['Int']['output'];
  /** Identifier of the credible set supporting this evidence. */
  credibleSetId?: Maybe<Scalars['String']['output']>;
  /** Identifier of the disease the study's trait is mapped to. */
  diseaseId: Scalars['String']['output'];
  /** Name of the disease. Empty if the disease isn't found. */
  diseaseName: Scalars['String']['output'];
  /** Fine-mapping method used to derive the credible set. */
  fineMappingMethod: FineMappingMethod;
  /** Identifier of the disease/target evidence. */
  id: Scalars['String']['output'];
  /** Alternate allele of the lead variant. */
  leadAlternateAllele: Scalars['String']['output'];
  /** Chromosome of the lead variant. */
  leadChromosome: Chromosome;
  /** Position of the lead variant (`GRCh38`). */
  leadPosition: Scalars['Int']['output'];
  /** Reference allele of the lead variant. */
  leadReferenceAllele: Scalars['String']['output'];
  /** Identifier of the credible set's lead variant. */
  leadVariantId: Scalars['String']['output'];
  /** Number of samples tested in the study. */
  nSamples?: Maybe<Scalars['Int']['output']>;
  /** Exponent of the lead variant's p-value. */
  pValueExponent?: Maybe<Scalars['Int']['output']>;
  /** Mantissa of the lead variant's p-value. */
  pValueMantissa?: Maybe<Scalars['Float']['output']>;
  /** Identifier of the project the study comes from. */
  projectId: Scalars['String']['output'];
  /** Date of the publication that references the study. */
  publicationDate?: Maybe<Scalars['String']['output']>;
  /** First author of the publication that references the study. */
  publicationFirstAuthor?: Maybe<Scalars['String']['output']>;
  /** PubMed identifier of the publication that references the study [bioregistry:pubmed]. */
  pubmedId?: Maybe<Scalars['String']['output']>;
  /** Locus-to-gene (L2G) score of the target for the credible set. */
  score: Scalars['Float']['output'];
  /** Identifier of the GWAS study. */
  studyId: Scalars['String']['output'];
  /** Identifier of the target prioritised by L2G. */
  targetId: Scalars['String']['output'];
  /** Trait, derived from source, analysed in the study. */
  traitFromSource: Scalars['String']['output'];
};

/** The result of a paginated query, containing the total number of items and the items. */
export type EvidenceGwasCredibleSetsPage = {
  __typename?: 'EvidenceGwasCredibleSetsPage';
  count: Scalars['Int']['output'];
  rows: Array<EvidenceGwasCredibleSets>;
};

/** Case-insensitive text search. */
export type EvidenceGwasCredibleSetsSearch = {
  /** Fields to search in. Defaults to all of them. */
  fields?: Array<EvidenceGwasCredibleSetsSearchField>;
  /** Text to look for. Matches if any of `fields` contains it. */
  text: Scalars['String']['input'];
};

/** Text fields that `search` can match against: the text shown in the table. */
export enum EvidenceGwasCredibleSetsSearchField {
  DiseaseName = 'DISEASE_NAME',
  FineMappingMethod = 'FINE_MAPPING_METHOD',
  LeadVariantId = 'LEAD_VARIANT_ID',
  PublicationDate = 'PUBLICATION_DATE',
  PublicationFirstAuthor = 'PUBLICATION_FIRST_AUTHOR',
  StudyId = 'STUDY_ID',
  TraitFromSource = 'TRAIT_FROM_SOURCE'
}

/** Sort types. Contain the sort field and direction. */
export type EvidenceGwasCredibleSetsSort = {
  /** The direction to sort in. */
  direction?: SortDirection;
  /** The field to sort by. */
  key: EvidenceGwasCredibleSetsSortField;
};

/** Fields available for sorting. */
export enum EvidenceGwasCredibleSetsSortField {
  /** Effect size of the lead variant. */
  Beta = 'BETA',
  /** By confidence level, from PICS on a reported top hit up to `SuSiE` with in-sample LD. */
  Confidence = 'CONFIDENCE',
  /** Lead variant, by genomic position. */
  LeadVariant = 'LEAD_VARIANT',
  /** P-value of the lead variant. */
  PValue = 'P_VALUE',
  /** Number of samples in the study. */
  SampleSize = 'SAMPLE_SIZE',
  /** Evidence score, which is the target's locus-to-gene (L2G) score. */
  Score = 'SCORE'
}

/**
 * An IMPC evidence, as shown in the evidence page's IMPC table.
 *
 * Rows are decoded by position, so field order must match the column order of
 * `src/sql/evidence/impc.sql`. Update both together.
 */
export type EvidenceImpc = {
  __typename?: 'EvidenceImpc';
  /** Allelic composition of the animal model. */
  biologicalModelAllelicComposition?: Maybe<Scalars['String']['output']>;
  /** Genetic background of the animal model (e.g. a mouse strain). */
  biologicalModelGeneticBackground?: Maybe<Scalars['String']['output']>;
  /** Identifier of the animal model (e.g. an MGI model ID). */
  biologicalModelId?: Maybe<Scalars['String']['output']>;
  /** Gain or loss of function effect of the evidence on the target. */
  directionOnTarget?: Maybe<Scalars['String']['output']>;
  /** Predicted direction of effect on the trait. */
  directionOnTrait?: Maybe<Scalars['String']['output']>;
  /** Disease label from the original source. */
  diseaseFromSource?: Maybe<Scalars['String']['output']>;
  /** Identifier of the disease for which the target is associated in this evidence. */
  diseaseId: Scalars['String']['output'];
  /** Human phenotypes of the disease that match the animal model's phenotypes. */
  diseaseModelAssociatedHumanPhenotypes: Array<LabelledElement>;
  /** Phenotypes observed in the animal model. */
  diseaseModelAssociatedModelPhenotypes: Array<LabelledElement>;
  /** Name of the disease. Empty if the disease isn't found. */
  diseaseName: Scalars['String']['output'];
  /** Identifier of the disease/target evidence. */
  id: Scalars['String']['output'];
  /** Score of the evidence reflecting the strength of the disease/target relationship. */
  score: Scalars['Float']['output'];
  /** Approved symbol of the target. Empty if the target isn't found. */
  targetApprovedSymbol: Scalars['String']['output'];
  /** Identifier of the target for which the disease is associated in this evidence. */
  targetId: Scalars['String']['output'];
  /** Symbol of the target orthologue in the animal model. */
  targetInModel?: Maybe<Scalars['String']['output']>;
};

/** The result of a paginated query, containing the total number of items and the items. */
export type EvidenceImpcPage = {
  __typename?: 'EvidenceImpcPage';
  count: Scalars['Int']['output'];
  rows: Array<EvidenceImpc>;
};

/**
 * An intOGen evidence, as shown in the evidence page's intOGen table.
 *
 * Rows are decoded by position, so field order must match the column order of
 * `src/sql/evidence/intogen.sql`. Update both together.
 */
export type EvidenceIntogen = {
  __typename?: 'EvidenceIntogen';
  /** Description of the cohort. */
  cohortDescription?: Maybe<Scalars['String']['output']>;
  /** Identifier of the cohort. */
  cohortId?: Maybe<Scalars['String']['output']>;
  /** Short name of the cohort. */
  cohortShortName?: Maybe<Scalars['String']['output']>;
  /** Disease label from the original source. */
  diseaseFromSource?: Maybe<Scalars['String']['output']>;
  /** Identifier of the disease for which the target is associated in this evidence. */
  diseaseId: Scalars['String']['output'];
  /** Name of the disease. Empty if the disease isn't found. */
  diseaseName: Scalars['String']['output'];
  /** Identifier of the disease/target evidence. */
  id: Scalars['String']['output'];
  /** Mutated and tested samples in the cohort. */
  mutatedSamples: Array<EvidenceIntogenMutatedSamples>;
  /** Combined p-value of the cancer driver methods. */
  resourceScore?: Maybe<Scalars['Float']['output']>;
  /** Score of the evidence reflecting the strength of the disease/target relationship. */
  score: Scalars['Float']['output'];
  /** Cancer driver methods that found the target significant. */
  significantDriverMethods: Array<Scalars['String']['output']>;
  /** Approved symbol of the target. Empty if the target isn't found. */
  targetApprovedSymbol: Scalars['String']['output'];
  /** Identifier of the target for which the disease is associated in this evidence. */
  targetId: Scalars['String']['output'];
};

/** Mutation counts for one functional consequence, across the cohort's samples. */
export type EvidenceIntogenMutatedSamples = {
  __typename?: 'EvidenceIntogenMutatedSamples';
  /** Sequence Ontology identifier of the functional consequence. */
  functionalConsequenceId?: Maybe<Scalars['String']['output']>;
  /** Sequence Ontology label of the functional consequence. */
  functionalConsequenceLabel?: Maybe<Scalars['String']['output']>;
  /** Number of cohort samples in which the target is mutated. */
  numberMutatedSamples?: Maybe<Scalars['Int']['output']>;
  /** Number of cohort samples tested. */
  numberSamplesTested?: Maybe<Scalars['Int']['output']>;
  /** Number of cohort samples with this type of mutation. */
  numberSamplesWithMutationType?: Maybe<Scalars['Int']['output']>;
};

/** The result of a paginated query, containing the total number of items and the items. */
export type EvidenceIntogenPage = {
  __typename?: 'EvidenceIntogenPage';
  count: Scalars['Int']['output'];
  rows: Array<EvidenceIntogen>;
};

/** Case-insensitive text search. */
export type EvidenceIntogenSearch = {
  /** Fields to search in. Defaults to all of them. */
  fields?: Array<EvidenceIntogenSearchField>;
  /** Text to look for. Matches if any of `fields` contains it. */
  text: Scalars['String']['input'];
};

/** Text fields that `search` can match against: the text shown in the table. */
export enum EvidenceIntogenSearchField {
  CohortDescription = 'COHORT_DESCRIPTION',
  CohortShortName = 'COHORT_SHORT_NAME',
  DiseaseName = 'DISEASE_NAME'
}

/** Sort types. Contain the sort field and direction. */
export type EvidenceIntogenSort = {
  /** The direction to sort in. */
  direction?: SortDirection;
  /** The field to sort by. */
  key: EvidenceIntogenSortField;
};

/** Fields available for sorting. */
export enum EvidenceIntogenSortField {
  /** Combined p-value. */
  PValue = 'P_VALUE',
  /** Evidence score. */
  Score = 'SCORE'
}

/**
 * An Orphanet evidence, as shown in the evidence page's Orphanet table.
 *
 * Rows are decoded by position, so field order must match the column order of
 * `src/sql/evidence/orphanet.sql`. Update both together.
 */
export type EvidenceOrphanet = {
  __typename?: 'EvidenceOrphanet';
  /** Allele origins, e.g. germline or somatic. */
  alleleOrigins: Array<Scalars['String']['output']>;
  /** Whether Orphanet has assessed the association. */
  confidence?: Maybe<Scalars['String']['output']>;
  /** Gain or loss of function effect of the evidence on the target. */
  directionOnTarget?: Maybe<Scalars['String']['output']>;
  /** Predicted direction of effect on the trait. */
  directionOnTrait?: Maybe<Scalars['String']['output']>;
  /** Disease/phenotype label from Orphanet. */
  diseaseFromSource?: Maybe<Scalars['String']['output']>;
  /** Identifier of the disease for which the target is associated in this evidence. */
  diseaseId: Scalars['String']['output'];
  /** Name of the disease. Empty if the disease isn't found. */
  diseaseName: Scalars['String']['output'];
  /** Identifier of the disease/target evidence. */
  id: Scalars['String']['output'];
  /** List of PubMed or preprint reference identifiers. */
  literature: Array<Scalars['String']['output']>;
  /** Score of the evidence reflecting the strength of the disease/target relationship. */
  score: Scalars['Float']['output'];
  /** Approved name of the target, the reported protein. Empty if the target isn't found. */
  targetApprovedName: Scalars['String']['output'];
  /** Approved symbol of the target. Empty if the target isn't found. */
  targetApprovedSymbol: Scalars['String']['output'];
  /** Identifier of the target for which the disease is associated in this evidence. */
  targetId: Scalars['String']['output'];
  /** Sequence Ontology identifier of the variant functional consequence. */
  variantFunctionalConsequenceId?: Maybe<Scalars['String']['output']>;
  /** Label of the variant functional consequence. */
  variantFunctionalConsequenceLabel?: Maybe<Scalars['String']['output']>;
};

/** The result of a paginated query, containing the total number of items and the items. */
export type EvidenceOrphanetPage = {
  __typename?: 'EvidenceOrphanetPage';
  count: Scalars['Int']['output'];
  rows: Array<EvidenceOrphanet>;
};

/** Case-insensitive text search. */
export type EvidenceOrphanetSearch = {
  /** Fields to search in. Defaults to all of them. */
  fields?: Array<EvidenceOrphanetSearchField>;
  /** Text to look for. Matches if any of `fields` contains it. */
  text: Scalars['String']['input'];
};

/**
 * Text fields that `search` can match against: the disease/phenotype, reported protein,
 * functional consequence and allele origin columns of the table.
 */
export enum EvidenceOrphanetSearchField {
  AlleleOrigins = 'ALLELE_ORIGINS',
  DiseaseFromSource = 'DISEASE_FROM_SOURCE',
  TargetApprovedName = 'TARGET_APPROVED_NAME',
  VariantFunctionalConsequenceLabel = 'VARIANT_FUNCTIONAL_CONSEQUENCE_LABEL'
}

/** Sort types. Contain the sort field and direction. */
export type EvidenceOrphanetSort = {
  /** The direction to sort in. */
  direction?: SortDirection;
  /** The field to sort by. */
  key: EvidenceOrphanetSortField;
};

/** Fields available for sorting. The table isn't sortable in the UI, so only the score. */
export enum EvidenceOrphanetSortField {
  /** Evidence score. */
  Score = 'SCORE'
}

/**
 * An OT CRISPR evidence, as shown in the evidence page's OT CRISPR table.
 *
 * Rows are decoded by position, so field order must match the column order of
 * `src/sql/evidence/ot_crispr.sql`. Update both together.
 */
export type EvidenceOtCrispr = {
  __typename?: 'EvidenceOtCrispr';
  /** Background of the cell line screened. */
  cellLineBackground?: Maybe<Scalars['String']['output']>;
  /** Cell type screened. */
  cellType?: Maybe<Scalars['String']['output']>;
  /** Phenotype the screen compares. */
  contrast?: Maybe<Scalars['String']['output']>;
  /** CRISPR library used in the screen. */
  crisprScreenLibrary?: Maybe<Scalars['String']['output']>;
  /** Identifier of the disease for which the target is associated in this evidence. */
  diseaseId: Scalars['String']['output'];
  /** Name of the disease. Empty if the disease isn't found. */
  diseaseName: Scalars['String']['output'];
  /** Identifier of the disease/target evidence. */
  id: Scalars['String']['output'];
  /** Log2 fold change of the target perturbation in the screen. */
  log2FoldChangeValue?: Maybe<Scalars['Float']['output']>;
  /** Description of the OTAR project. */
  projectDescription?: Maybe<Scalars['String']['output']>;
  /** OTAR project code, e.g. `OTAR2061`. */
  projectId?: Maybe<Scalars['String']['output']>;
  /** Release version of the OTAR project data. */
  releaseVersion?: Maybe<Scalars['String']['output']>;
  /** Significance: the screen's p-value or FDR for the target. */
  resourceScore?: Maybe<Scalars['Float']['output']>;
  /** Score of the evidence reflecting the strength of the disease/target relationship. */
  score: Scalars['Float']['output'];
  /** Tail of the statistical test, e.g. `upper tail`. */
  statisticalTestTail?: Maybe<Scalars['String']['output']>;
  /** Identifier of the screen. */
  studyId?: Maybe<Scalars['String']['output']>;
  /** Description of the screen. */
  studyOverview?: Maybe<Scalars['String']['output']>;
  /** Approved symbol of the target. Empty if the target isn't found. */
  targetApprovedSymbol: Scalars['String']['output'];
  /** Identifier of the target for which the disease is associated in this evidence. */
  targetId: Scalars['String']['output'];
};

/** The result of a paginated query, containing the total number of items and the items. */
export type EvidenceOtCrisprPage = {
  __typename?: 'EvidenceOtCrisprPage';
  count: Scalars['Int']['output'];
  rows: Array<EvidenceOtCrispr>;
};

/** Case-insensitive text search. */
export type EvidenceOtCrisprSearch = {
  /** Fields to search in. Defaults to all of them. */
  fields?: Array<EvidenceOtCrisprSearchField>;
  /** Text to look for. Matches if any of `fields` contains it. */
  text: Scalars['String']['input'];
};

/** Text fields that `search` can match against: the text shown in the table. */
export enum EvidenceOtCrisprSearchField {
  CellLineBackground = 'CELL_LINE_BACKGROUND',
  CellType = 'CELL_TYPE',
  Contrast = 'CONTRAST',
  DiseaseName = 'DISEASE_NAME',
  ProjectId = 'PROJECT_ID',
  ReleaseVersion = 'RELEASE_VERSION',
  StatisticalTestTail = 'STATISTICAL_TEST_TAIL',
  StudyOverview = 'STUDY_OVERVIEW'
}

/** Sort types. Contain the sort field and direction. */
export type EvidenceOtCrisprSort = {
  /** The direction to sort in. */
  direction?: SortDirection;
  /** The field to sort by. */
  key: EvidenceOtCrisprSortField;
};

/**
 * Fields available for sorting: the PPP OT CRISPR table's default sort. It has no sortable
 * columns.
 */
export enum EvidenceOtCrisprSortField {
  /** Significance (p-value or FDR). */
  Significance = 'SIGNIFICANCE'
}

/**
 * An OT CRISPR validation evidence, as shown in the evidence page's OT validation table.
 *
 * Rows are decoded by position, so field order must match the column order of
 * `src/sql/evidence/ot_crispr_validation.sql`. Update both together.
 */
export type EvidenceOtCrisprValidation = {
  __typename?: 'EvidenceOtCrisprValidation';
  /** Validation lab assays and whether the target was a hit in each. */
  assays: Array<Assay>;
  /** Validation lab assessments, e.g. `No evidence of toxicity`. */
  assessments: Array<Scalars['String']['output']>;
  /** Biomarkers of the cell lines. */
  biomarkerList: Array<NameDescription>;
  /** Cancer cell lines the target was validated in. */
  diseaseCellLines: Array<DiseaseCellLine>;
  /** Identifier of the disease for which the target is associated in this evidence. */
  diseaseId: Scalars['String']['output'];
  /** Name of the disease. Empty if the disease isn't found. */
  diseaseName: Scalars['String']['output'];
  /** Identifier of the disease/target evidence. */
  id: Scalars['String']['output'];
  /** Whether the target was a hit in the primary project's screen. */
  primaryProjectHit?: Maybe<Scalars['Boolean']['output']>;
  /** OTAR project code of the primary project the target comes from. */
  primaryProjectId?: Maybe<Scalars['String']['output']>;
  /** OTAR project code of the validation project, e.g. `OTAR2059`. */
  projectId?: Maybe<Scalars['String']['output']>;
  /** Release version of the validation data. */
  releaseVersion?: Maybe<Scalars['String']['output']>;
  /** Effect size of the target perturbation. */
  resourceScore?: Maybe<Scalars['Float']['output']>;
  /** Score of the evidence reflecting the strength of the disease/target relationship. */
  score: Scalars['Float']['output'];
  /** Description of the validation experiment. */
  studyOverview?: Maybe<Scalars['String']['output']>;
  /** Approved symbol of the target. Empty if the target isn't found. */
  targetApprovedSymbol: Scalars['String']['output'];
  /** Identifier of the target for which the disease is associated in this evidence. */
  targetId: Scalars['String']['output'];
};

/** The result of a paginated query, containing the total number of items and the items. */
export type EvidenceOtCrisprValidationPage = {
  __typename?: 'EvidenceOtCrisprValidationPage';
  count: Scalars['Int']['output'];
  rows: Array<EvidenceOtCrisprValidation>;
};

/** Case-insensitive text search. */
export type EvidenceOtCrisprValidationSearch = {
  /** Fields to search in. Defaults to all of them. */
  fields?: Array<EvidenceOtCrisprValidationSearchField>;
  /** Text to look for. Matches if any of `fields` contains it. */
  text: Scalars['String']['input'];
};

/** Text fields that `search` can match against: the text shown in the table. */
export enum EvidenceOtCrisprValidationSearchField {
  Assays = 'ASSAYS',
  Assessments = 'ASSESSMENTS',
  Biomarkers = 'BIOMARKERS',
  CellLines = 'CELL_LINES',
  DiseaseName = 'DISEASE_NAME',
  PrimaryProjectId = 'PRIMARY_PROJECT_ID',
  ReleaseVersion = 'RELEASE_VERSION'
}

/** Sort types. Contain the sort field and direction. */
export type EvidenceOtCrisprValidationSort = {
  /** The direction to sort in. */
  direction?: SortDirection;
  /** The field to sort by. */
  key: EvidenceOtCrisprValidationSortField;
};

/**
 * Fields available for sorting: the sortable columns of the PPP OT validation table, plus the
 * score it is ordered by by default.
 */
export enum EvidenceOtCrisprValidationSortField {
  /** Disease name. */
  Disease = 'DISEASE',
  /** Whether the target was a hit in the primary project. */
  PrimaryProjectHit = 'PRIMARY_PROJECT_HIT',
  /** Evidence score. */
  Score = 'SCORE'
}

/** The result of a paginated query, containing the total number of items and the items. */
export type EvidencePage = {
  __typename?: 'EvidencePage';
  count: Scalars['Int']['output'];
  rows: Array<Evidence>;
};

/**
 * A Reactome evidence, as shown in the evidence page's Reactome table.
 *
 * Rows are decoded by position, so field order must match the column order of
 * `src/sql/evidence/reactome.sql`. Update both together.
 */
export type EvidenceReactome = {
  __typename?: 'EvidenceReactome';
  /** Disease label from the original source. */
  diseaseFromSource?: Maybe<Scalars['String']['output']>;
  /** Identifier of the disease for which the target is associated in this evidence. */
  diseaseId: Scalars['String']['output'];
  /** Name of the disease. Empty if the disease isn't found. */
  diseaseName: Scalars['String']['output'];
  /** Identifier of the disease/target evidence. */
  id: Scalars['String']['output'];
  /** List of PubMed or preprint reference identifiers. */
  literature: Array<Scalars['String']['output']>;
  /** Reactome pathways the reaction belongs to. */
  pathways: Array<Pathway>;
  /** Identifier of the Reactome reaction. */
  reactionId?: Maybe<Scalars['String']['output']>;
  /** Name of the Reactome reaction. */
  reactionName?: Maybe<Scalars['String']['output']>;
  /** Score of the evidence reflecting the strength of the disease/target relationship. */
  score: Scalars['Float']['output'];
  /** Approved symbol of the target. Empty if the target isn't found. */
  targetApprovedSymbol: Scalars['String']['output'];
  /** Reported target: the `UniProt` accession from the source. */
  targetFromSourceId?: Maybe<Scalars['String']['output']>;
  /** Identifier of the target for which the disease is associated in this evidence. */
  targetId: Scalars['String']['output'];
  /** Effect of the variants on the target, e.g. `loss_of_function`. */
  targetModulation?: Maybe<Scalars['String']['output']>;
  /** Amino acid changes of the variants. */
  variantAminoacidDescriptions: Array<Scalars['String']['output']>;
};

/** The result of a paginated query, containing the total number of items and the items. */
export type EvidenceReactomePage = {
  __typename?: 'EvidenceReactomePage';
  count: Scalars['Int']['output'];
  rows: Array<EvidenceReactome>;
};

/** Case-insensitive text search. */
export type EvidenceReactomeSearch = {
  /** Fields to search in. Defaults to all of them. */
  fields?: Array<EvidenceReactomeSearchField>;
  /** Text to look for. Matches if any of `fields` contains it. */
  text: Scalars['String']['input'];
};

/** Text fields that `search` can match against: the text shown in the table. */
export enum EvidenceReactomeSearchField {
  DiseaseName = 'DISEASE_NAME',
  PathwayNames = 'PATHWAY_NAMES',
  ReactionName = 'REACTION_NAME',
  TargetFromSourceId = 'TARGET_FROM_SOURCE_ID',
  TargetModulation = 'TARGET_MODULATION'
}

/** Sort types. Contain the sort field and direction. */
export type EvidenceReactomeSort = {
  /** The direction to sort in. */
  direction?: SortDirection;
  /** The field to sort by. */
  key: EvidenceReactomeSortField;
};

/** Fields available for sorting. */
export enum EvidenceReactomeSortField {
  /** Evidence score. */
  Score = 'SCORE'
}

/** List of available evidence datasources and their datatypes. */
export type EvidenceSource = {
  __typename?: 'EvidenceSource';
  /** Name of the evidence datasource. */
  datasource: Scalars['String']['output'];
  /** Datatype/category of the evidence (e.g., Genetic association, Somatic, Literature). */
  datatype: Scalars['String']['output'];
};

/** Sentences of a publication supporting the disease/target relationship. */
export type EvidenceTextMiningSentence = {
  __typename?: 'EvidenceTextMiningSentence';
  /** End position of the disease label in sentence. */
  dEnd: Scalars['Int']['output'];
  /** Start position of the disease label in the sentence. */
  dStart: Scalars['Int']['output'];
  /** Section of the publication the sentence was extracted from. */
  section: Scalars['String']['output'];
  /** End position of the target label in the sentence. */
  tEnd: Scalars['Int']['output'];
  /** Start position of the target label in the sentence. */
  tStart: Scalars['Int']['output'];
  /** Text of the sentence with the disease/target relationship. */
  text: Scalars['String']['output'];
};

/**
 * A `UniProt` literature evidence, as shown in the evidence page's `UniProt` literature table.
 *
 * Rows are decoded by position, so field order must match the column order of
 * `src/sql/evidence/uniprot_literature.sql`. Update both together.
 */
export type EvidenceUniprotLiterature = {
  __typename?: 'EvidenceUniprotLiterature';
  /** Confidence of the disease/target relationship reported by `UniProt`. */
  confidence?: Maybe<Scalars['String']['output']>;
  /** Disease label from the original source. */
  diseaseFromSource?: Maybe<Scalars['String']['output']>;
  /** Identifier of the disease for which the target is associated in this evidence. */
  diseaseId: Scalars['String']['output'];
  /** Name of the disease. Empty if the disease isn't found. */
  diseaseName: Scalars['String']['output'];
  /** Identifier of the disease/target evidence. */
  id: Scalars['String']['output'];
  /** List of PubMed or preprint reference identifiers. */
  literature: Array<Scalars['String']['output']>;
  /** Score of the evidence reflecting the strength of the disease/target relationship. */
  score: Scalars['Float']['output'];
  /** Identifier of the study generating the data. */
  studyId?: Maybe<Scalars['String']['output']>;
  /** Approved symbol of the target. Empty if the target isn't found. */
  targetApprovedSymbol: Scalars['String']['output'];
  /** Reported protein: the `UniProt` accession of the target in the source. */
  targetFromSourceId?: Maybe<Scalars['String']['output']>;
  /** Identifier of the target for which the disease is associated in this evidence. */
  targetId: Scalars['String']['output'];
};

/** The result of a paginated query, containing the total number of items and the items. */
export type EvidenceUniprotLiteraturePage = {
  __typename?: 'EvidenceUniprotLiteraturePage';
  count: Scalars['Int']['output'];
  rows: Array<EvidenceUniprotLiterature>;
};

/** Case-insensitive text search. */
export type EvidenceUniprotLiteratureSearch = {
  /** Fields to search in. Defaults to all of them. */
  fields?: Array<EvidenceUniprotLiteratureSearchField>;
  /** Text to look for. Matches if any of `fields` contains it. */
  text: Scalars['String']['input'];
};

/**
 * Text fields that `search` can match against: the disease/phenotype and reported
 * protein columns of the table.
 */
export enum EvidenceUniprotLiteratureSearchField {
  DiseaseFromSource = 'DISEASE_FROM_SOURCE',
  DiseaseName = 'DISEASE_NAME',
  TargetFromSourceId = 'TARGET_FROM_SOURCE_ID'
}

/** Sort types. Contain the sort field and direction. */
export type EvidenceUniprotLiteratureSort = {
  /** The direction to sort in. */
  direction?: SortDirection;
  /** The field to sort by. */
  key: EvidenceUniprotLiteratureSortField;
};

/** Fields available for sorting. */
export enum EvidenceUniprotLiteratureSortField {
  /** Evidence score. */
  Score = 'SCORE'
}

/**
 * A `UniProt` curated variants evidence, as shown in the evidence page's `UniProt` curated
 * variants table.
 *
 * Rows are decoded by position, so field order must match the column order of
 * `src/sql/evidence/uniprot_variants.sql`. Update both together.
 */
export type EvidenceUniprotVariants = {
  __typename?: 'EvidenceUniprotVariants';
  /** Confidence of the disease/target relationship reported by `UniProt`. */
  confidence?: Maybe<Scalars['String']['output']>;
  /** Disease label from the original source. */
  diseaseFromSource?: Maybe<Scalars['String']['output']>;
  /** Identifier of the disease for which the target is associated in this evidence. */
  diseaseId: Scalars['String']['output'];
  /** Name of the disease. Empty if the disease isn't found. */
  diseaseName: Scalars['String']['output'];
  /** Identifier of the disease/target evidence. */
  id: Scalars['String']['output'];
  /** List of PubMed or preprint reference identifiers. */
  literature: Array<Scalars['String']['output']>;
  /** Score of the evidence reflecting the strength of the disease/target relationship. */
  score: Scalars['Float']['output'];
  /** Approved symbol of the target. Empty if the target isn't found. */
  targetApprovedSymbol: Scalars['String']['output'];
  /** Reported protein: the `UniProt` accession of the target in the source. */
  targetFromSourceId?: Maybe<Scalars['String']['output']>;
  /** Identifier of the target for which the disease is associated in this evidence. */
  targetId: Scalars['String']['output'];
  /** Amino acid change of the variant on the reported target, e.g. `V717L`. */
  variantAminoAcidChange?: Maybe<Scalars['String']['output']>;
  /** Sequence Ontology identifier of the variant's most severe consequence. */
  variantConsequenceId?: Maybe<Scalars['String']['output']>;
  /** Label of the variant's most severe consequence. */
  variantConsequenceLabel?: Maybe<Scalars['String']['output']>;
  /** HGVS identifier of the variant. */
  variantHgvsId?: Maybe<Scalars['String']['output']>;
  /** Identifier of the variant. */
  variantId?: Maybe<Scalars['String']['output']>;
  /** rsID of the variant. */
  variantRsId?: Maybe<Scalars['String']['output']>;
};

/** The result of a paginated query, containing the total number of items and the items. */
export type EvidenceUniprotVariantsPage = {
  __typename?: 'EvidenceUniprotVariantsPage';
  count: Scalars['Int']['output'];
  rows: Array<EvidenceUniprotVariants>;
};

/** Case-insensitive text search. */
export type EvidenceUniprotVariantsSearch = {
  /** Fields to search in. Defaults to all of them. */
  fields?: Array<EvidenceUniprotVariantsSearchField>;
  /** Text to look for. Matches if any of `fields` contains it. */
  text: Scalars['String']['input'];
};

/**
 * Text fields that `search` can match against: the disease/phenotype, reported protein,
 * variant, rsID, amino acid, consequence and confidence columns of the table.
 */
export enum EvidenceUniprotVariantsSearchField {
  Confidence = 'CONFIDENCE',
  DiseaseFromSource = 'DISEASE_FROM_SOURCE',
  DiseaseName = 'DISEASE_NAME',
  TargetFromSourceId = 'TARGET_FROM_SOURCE_ID',
  VariantAminoAcidChange = 'VARIANT_AMINO_ACID_CHANGE',
  VariantConsequenceLabel = 'VARIANT_CONSEQUENCE_LABEL',
  VariantId = 'VARIANT_ID',
  VariantRsId = 'VARIANT_RS_ID'
}

/** Sort types. Contain the sort field and direction. */
export type EvidenceUniprotVariantsSort = {
  /** The direction to sort in. */
  direction?: SortDirection;
  /** The field to sort by. */
  key: EvidenceUniprotVariantsSortField;
};

/** Fields available for sorting. */
export enum EvidenceUniprotVariantsSortField {
  /** Evidence score. */
  Score = 'SCORE',
  /** Variant identifier. */
  Variant = 'VARIANT'
}

/** A validation lab readout of an ENCORE gene pair. */
export type EvidenceValidationReadout = {
  __typename?: 'EvidenceValidationReadout';
  /** HSA value measured by the readout. */
  hsaValue?: Maybe<Scalars['Float']['output']>;
  /** Whether the readout validated the interaction. */
  isValidated?: Maybe<Scalars['Boolean']['output']>;
  /** Readout method, e.g. `CTG`, `CellTox` or `Confluence`. */
  readoutMethodName?: Maybe<Scalars['String']['output']>;
  /** Validation screen, e.g. `V2`. */
  screen?: Maybe<Scalars['String']['output']>;
};

/** Mutation counts for a single functional consequence, across a tested sample cohort. */
export type EvidenceVariation = {
  __typename?: 'EvidenceVariation';
  /** Functional consequene of the pooled mutations [bioregistry:so]. */
  functionalConsequence?: Maybe<SequenceOntologyTerm>;
  /** Number of cohort samples in which target is mutated with a mutation of any type. */
  numberMutatedSamples?: Maybe<Scalars['Int']['output']>;
  /** Number of cohort samples tested. */
  numberSamplesTested?: Maybe<Scalars['Int']['output']>;
  /** Number of cohort samples in which target is mutated with a specific mutation type. */
  numberSamplesWithMutationType?: Maybe<Scalars['Int']['output']>;
};

export type EvidenceViews = {
  __typename?: 'EvidenceViews';
  /**
   * Cancer biomarkers evidence: genomic biomarkers of drug response in cancer, from the
   * Cancer Genome Interpreter. Always sorted by score, highest first.
   */
  cancerBiomarkers: EvidenceCancerBiomarkersPage;
  /**
   * Cancer Gene Census evidence: somatic mutations in cancer genes, with the mutated and
   * tested sample counts per mutation type.
   */
  cancerGeneCensus: EvidenceCancerGeneCensusPage;
  /** ClinGen evidence: gene-disease validity classifications curated by ClinGen. */
  clingen: EvidenceClinGenPage;
  /**
   * Clinical precedence evidence: drugs that target the target and are in clinical
   * development or approved for the disease.
   */
  clinicalPrecedence: EvidenceClinicalPrecedencePage;
  /**
   * Project Score (CRISPR screen) evidence: cancer dependency genes prioritised from CRISPR
   * knockout screens of cancer cell lines.
   */
  crispr: EvidenceCrisprPage;
  /**
   * CRISPR screen evidence: genes whose perturbation changes a disease-relevant phenotype in
   * CRISPR screens (e.g. `CRISPRBrain`).
   */
  crisprScreen: EvidenceCrisprScreenPage;
  /**
   * ENCORE evidence (PPP only): genetic interactions between gene pairs from dual CRISPR
   * screens in cancer cell lines.
   */
  encore: EvidenceEncorePage;
  /**
   * Europe PMC evidence: publications in which text mining found the target and the disease
   * together. Always sorted by score, highest first, with no search, so it's paged from the
   * evidence index and only the page's rows are read in full.
   */
  europePmc: EvidenceEuropePmcPage;
  /**
   * `ClinVar` (EVA) evidence: germline variants in the target with a clinical significance
   * for the disease. Sorted by score only, with no search, so it's paged from the evidence
   * index and only the page's rows are read in full.
   */
  eva: EvidenceEvaPage;
  /**
   * `ClinVar` somatic (EVA somatic) evidence: somatic variants in the target with a clinical
   * significance for the disease. Always sorted by score, highest first, with no search, so
   * it's paged from the evidence index and only the page's rows are read in full.
   */
  evaSomatic: EvidenceEvaSomaticPage;
  /**
   * Expression Atlas evidence: genes differentially expressed between disease and normal
   * samples in Expression Atlas experiments.
   */
  expressionAtlas: EvidenceExpressionAtlasPage;
  /**
   * Gene2Phenotype evidence: curated gene-disease relationships from the Gene2Phenotype
   * panels.
   */
  gene2Phenotype: EvidenceGene2PhenotypePage;
  /** Gene burden evidence: rare-variant collapsing (burden) tests. */
  geneBurden: EvidenceGeneBurdenPage;
  /**
   * Genomics England `PanelApp` evidence: gene-disease relationships from expert-reviewed gene
   * panels.
   */
  genomicsEnglandPanelApp: EvidenceGenomicsEnglandPanelAppPage;
  /**
   * GWAS credible sets evidence: fine-mapped GWAS signals whose locus-to-gene (L2G) model
   * prioritises the target.
   */
  gwasCredibleSets: EvidenceGwasCredibleSetsPage;
  /**
   * IMPC evidence: mouse models with a disrupted orthologue of the target whose phenotypes
   * match the disease. Always sorted by score, highest first, with no search, so it's paged
   * from the evidence index and only the page's rows are read in full.
   */
  impc: EvidenceImpcPage;
  /**
   * intOGen evidence: genes found to be cancer drivers in tumour cohorts by intOGen's driver
   * detection methods.
   */
  intogen: EvidenceIntogenPage;
  /** Orphanet evidence: rare-disease gene associations curated by Orphanet. */
  orphanet: EvidenceOrphanetPage;
  /** OT CRISPR evidence (PPP only): pre-publication evidence from Open Targets CRISPR screens. */
  otCrispr: EvidenceOtCrisprPage;
  /**
   * OT CRISPR validation evidence (PPP only): targets from OTAR primary projects validated by
   * the Open Targets validation lab in cancer cell lines.
   */
  otCrisprValidation: EvidenceOtCrisprValidationPage;
  /**
   * Reactome evidence: reactions and pathways disrupted by variants in the target, linked to
   * the disease.
   */
  reactome: EvidenceReactomePage;
  /**
   * `UniProt` literature evidence: disease/target relationships curated by `UniProt` from the
   * literature.
   */
  uniprotLiterature: EvidenceUniprotLiteraturePage;
  /** `UniProt` curated variants evidence: disease-causing variants curated by `UniProt`. */
  uniprotVariants: EvidenceUniprotVariantsPage;
};


export type EvidenceViewsCancerBiomarkersArgs = {
  page?: Page;
  search?: InputMaybe<EvidenceCancerBiomarkersSearch>;
};


export type EvidenceViewsCancerGeneCensusArgs = {
  page?: Page;
  search?: InputMaybe<EvidenceCancerGeneCensusSearch>;
  sort?: Array<EvidenceCancerGeneCensusSort>;
};


export type EvidenceViewsClingenArgs = {
  page?: Page;
  search?: InputMaybe<EvidenceClinGenSearch>;
  sort?: Array<EvidenceClinGenSort>;
};


export type EvidenceViewsClinicalPrecedenceArgs = {
  page?: Page;
  search?: InputMaybe<EvidenceClinicalPrecedenceSearch>;
  sort?: Array<EvidenceClinicalPrecedenceSort>;
};


export type EvidenceViewsCrisprArgs = {
  page?: Page;
  search?: InputMaybe<EvidenceCrisprSearch>;
  sort?: Array<EvidenceCrisprSort>;
};


export type EvidenceViewsCrisprScreenArgs = {
  page?: Page;
  search?: InputMaybe<EvidenceCrisprScreenSearch>;
  sort?: Array<EvidenceCrisprScreenSort>;
};


export type EvidenceViewsEncoreArgs = {
  page?: Page;
  search?: InputMaybe<EvidenceEncoreSearch>;
  sort?: Array<EvidenceEncoreSort>;
};


export type EvidenceViewsEuropePmcArgs = {
  page?: Page;
};


export type EvidenceViewsEvaArgs = {
  page?: Page;
  sort?: Array<EvidenceEvaSort>;
};


export type EvidenceViewsEvaSomaticArgs = {
  page?: Page;
};


export type EvidenceViewsExpressionAtlasArgs = {
  page?: Page;
  search?: InputMaybe<EvidenceExpressionAtlasSearch>;
  sort?: Array<EvidenceExpressionAtlasSort>;
};


export type EvidenceViewsGene2PhenotypeArgs = {
  page?: Page;
  search?: InputMaybe<EvidenceGene2PhenotypeSearch>;
  sort?: Array<EvidenceGene2PhenotypeSort>;
};


export type EvidenceViewsGeneBurdenArgs = {
  page?: Page;
  search?: InputMaybe<EvidenceGeneBurdenSearch>;
  sort?: Array<EvidenceGeneBurdenSort>;
};


export type EvidenceViewsGenomicsEnglandPanelAppArgs = {
  page?: Page;
  search?: InputMaybe<EvidenceGenomicsEnglandPanelAppSearch>;
  sort?: Array<EvidenceGenomicsEnglandPanelAppSort>;
};


export type EvidenceViewsGwasCredibleSetsArgs = {
  page?: Page;
  search?: InputMaybe<EvidenceGwasCredibleSetsSearch>;
  sort?: Array<EvidenceGwasCredibleSetsSort>;
};


export type EvidenceViewsImpcArgs = {
  page?: Page;
};


export type EvidenceViewsIntogenArgs = {
  page?: Page;
  search?: InputMaybe<EvidenceIntogenSearch>;
  sort?: Array<EvidenceIntogenSort>;
};


export type EvidenceViewsOrphanetArgs = {
  page?: Page;
  search?: InputMaybe<EvidenceOrphanetSearch>;
  sort?: Array<EvidenceOrphanetSort>;
};


export type EvidenceViewsOtCrisprArgs = {
  page?: Page;
  search?: InputMaybe<EvidenceOtCrisprSearch>;
  sort?: Array<EvidenceOtCrisprSort>;
};


export type EvidenceViewsOtCrisprValidationArgs = {
  page?: Page;
  search?: InputMaybe<EvidenceOtCrisprValidationSearch>;
  sort?: Array<EvidenceOtCrisprValidationSort>;
};


export type EvidenceViewsReactomeArgs = {
  page?: Page;
  search?: InputMaybe<EvidenceReactomeSearch>;
  sort?: Array<EvidenceReactomeSort>;
};


export type EvidenceViewsUniprotLiteratureArgs = {
  page?: Page;
  search?: InputMaybe<EvidenceUniprotLiteratureSearch>;
  sort?: Array<EvidenceUniprotLiteratureSort>;
};


export type EvidenceViewsUniprotVariantsArgs = {
  page?: Page;
  search?: InputMaybe<EvidenceUniprotVariantsSearch>;
  sort?: Array<EvidenceUniprotVariantsSort>;
};

/** Exon of a transcript. */
export type Exon = {
  __typename?: 'Exon';
  /** Chromosome the exon is located on. */
  chromosome: Scalars['String']['output'];
  /** Genomic end position of the exon. */
  end: Scalars['Int']['output'];
  /** Ensembl exon identifier. */
  exonId: Scalars['String']['output'];
  /** Genomic start position of the exon. */
  start: Scalars['Int']['output'];
  /** Strand orientation of the exon. */
  strand: Strand;
};

/** Kind of entity that has a facet search index. */
export enum FacetEntity {
  Disease = 'disease',
  Target = 'target'
}

/** Fine-mapping method used to derive a credible set. */
export enum FineMappingMethod {
  /** Probabilistic Identification of Causal SNPs, from summary statistics or a reported top hit. */
  Pics = 'PICS',
  /** Sum of Single Effects regression (`SuSiE`). */
  SuSiE = 'SuSiE',
  /** `SuSiE` with an infinitesimal effects component. */
  SuSiEInf = 'SuSiE_inf'
}

/** Ensembl transcript flag, such as `mane` or `appris`. */
export type Flag = {
  __typename?: 'Flag';
  /** Flag name. */
  label?: Maybe<Scalars['String']['output']>;
  /** Flag value. */
  value?: Maybe<Scalars['String']['output']>;
};

/** The different product flavors served by the API (platform/ppp). */
export enum Flavor {
  /** Open Targets Platform Public version. */
  Platform = 'PLATFORM',
  /** Open Targets Partner Preview Platform version. */
  Ppp = 'PPP'
}

export type GeneEssentialityScreen = {
  __typename?: 'GeneEssentialityScreen';
  /** Name of the cancer cell line in which the gene essentiality was assessed. */
  cellLineName?: Maybe<Scalars['String']['output']>;
  /** Unique identifier of the assay in DepMap. */
  depmapId?: Maybe<Scalars['String']['output']>;
  /** Cell model passport identifier of a cell line modelling a disease. */
  diseaseCellLineId?: Maybe<Scalars['String']['output']>;
  /** Disease associated with the cell line as reported in the source data. */
  diseaseFromSource?: Maybe<Scalars['String']['output']>;
  /** Gene expression level in the corresponding cell line. */
  expression?: Maybe<Scalars['Float']['output']>;
  /** Gene effect score indicating the impact of gene knockout. */
  geneEffect?: Maybe<Scalars['Float']['output']>;
  /** Background mutation in the tested cell line. */
  mutation?: Maybe<Scalars['String']['output']>;
};

/** A term from the Gene Ontology (GO) TODO DESCRIPTION */
export type GeneOntology = {
  __typename?: 'GeneOntology';
  /** Gene Ontology term identifier [bioregistry:so]. */
  id: Scalars['String']['output'];
  /** Human-readable label for the term (e.g. `missense_variant`). */
  label: Scalars['String']['output'];
};

/** Gene Ontology (GO) annotations related to the target. */
export type GeneOntologyAnnotation = {
  __typename?: 'GeneOntologyAnnotation';
  /**
   * Type of the GO annotation: molecular function (F), biological process (P) and cellular
   * localisation (C).
   */
  aspect: Scalars['String']['output'];
  /** Evidence supporting the GO annotation. */
  evidence: Scalars['String']['output'];
  /** Gene product associated with the GO annotation [bioregistry:uniprot]. */
  geneProduct: Scalars['String']['output'];
  /** Source database and identifier where the ontology term was sourced from. */
  source: Scalars['String']['output'];
  /** Gene ontology term */
  term?: Maybe<GeneOntology>;
};

/** List of gene expression altering biomarkers. */
export type GeneticVariation = {
  __typename?: 'GeneticVariation';
  functionalConsequence?: Maybe<SequenceOntologyTerm>;
  /** Variant identifier. */
  id?: Maybe<Scalars['String']['output']>;
  /** Name of the variant biomarker. */
  name?: Maybe<Scalars['String']['output']>;
};

/** Genomic location information of the target gene. */
export type GenomicLocation = {
  __typename?: 'GenomicLocation';
  /** Chromosome on which the target is located. */
  chromosome: Scalars['String']['output'];
  /** Genomic end position of the target gene. */
  end: Scalars['Int']['output'];
  /** Genomic start position of the target gene. */
  start: Scalars['Int']['output'];
  /** Strand orientation of the canonical transcript. */
  strand: Strand;
};

/** Hallmarks related to the target gene sourced from COSMIC. */
export type Hallmark = {
  __typename?: 'Hallmark';
  /** Attributes of the hallmark annotation. */
  attributes: Array<Attributes>;
  /** Cancer hallmarks associated with the target gene. */
  cancerHallmarks: Array<CancerHallmarks>;
};

/** Homologues of the target gene in other species according to Ensembl Compara. */
export type Homologue = {
  __typename?: 'Homologue';
  /** Type of homology relationship. */
  homologyType: Scalars['String']['output'];
  /** Indicates if the homology is high confidence according to Ensembl Compara. */
  isHighConfidence?: Maybe<Scalars['String']['output']>;
  /** Percentage identity of the query gene in the homologue. */
  queryPercentageIdentity: Scalars['Float']['output'];
  /** Species ID for the homologue. */
  speciesId: Scalars['String']['output'];
  /** Species name for the homologue. */
  speciesName: Scalars['String']['output'];
  /** Gene ID of the homologue. */
  targetGeneId: Scalars['String']['output'];
  /** Gene symbol of the homologous target. */
  targetGeneSymbol: Scalars['String']['output'];
  /** Percentage identity of the homologue in the query gene. */
  targetPercentageIdentity: Scalars['Float']['output'];
};

/** Human Phenotype Ontology subset of information included in the Platform. */
export type Hpo = {
  __typename?: 'Hpo';
  /** Description of the disease. */
  description?: Maybe<Scalars['String']['output']>;
  /** Unique identifier for the disease in the Human Phenotype Ontology (HPO). */
  id: Scalars['String']['output'];
  /** Name of the disease (in HPO). */
  name: Scalars['String']['output'];
  /** @deprecated empty */
  namespace: Array<Scalars['String']['output']>;
};

/** Identifier with source information. */
export type IdAndSource = {
  __typename?: 'IdAndSource';
  /** Identifier value. */
  id: Scalars['String']['output'];
  /** Source database or organization providing the identifier. */
  source: Scalars['String']['output'];
};

/** Filter for an integer field. */
export type IntFilter = {
  eq?: InputMaybe<Scalars['Int']['input']>;
  gt?: InputMaybe<Scalars['Int']['input']>;
  gte?: InputMaybe<Scalars['Int']['input']>;
  in?: InputMaybe<Array<Scalars['Int']['input']>>;
  isNull?: InputMaybe<Scalars['Boolean']['input']>;
  lt?: InputMaybe<Scalars['Int']['input']>;
  lte?: InputMaybe<Scalars['Int']['input']>;
  ne?: InputMaybe<Scalars['Int']['input']>;
};

/**
 * Molecular interactions reporting experimental or functional interactions between this target and
 * other molecules. This dataset contains pair-wise interactions deposited in several databases
 * capturing: physical interactions (e.g. IntAct), directional interactions (e.g. Signor), pathway
 * relationships (e.g. Reactome) or functional interactions (e.g. STRINGdb).
 */
export type Interaction = {
  __typename?: 'Interaction';
  /** Number of interaction occurrences reported in the source databases. */
  count: Scalars['Int']['output'];
  /** Evidence supporting the molecular interaction. */
  evidences: Array<InteractionEvidence>;
  /** Identifier for target A in source. */
  intA: Scalars['String']['output'];
  /** Biological role of target A in the interaction. */
  intABiologicalRole: Scalars['String']['output'];
  /** Identifier for target B in source. */
  intB: Scalars['String']['output'];
  /** Biological role of target B in the interaction. */
  intBBiologicalRole: Scalars['String']['output'];
  /** Scoring or confidence value assigned to the interaction. */
  score?: Maybe<Scalars['Float']['output']>;
  /** Source database reporting the molecular interaction. */
  sourceDatabase: InteractionSourceDatabase;
  /** Taxonomic annotation of target A. */
  speciesA: InteractionSpeciesA;
  /** Taxonomic annotation of target B. */
  speciesB: InteractionSpeciesB;
  /** Target A of the interaction. */
  targetA?: Maybe<Target>;
  /** Target B of the interaction. Null if it isn't a known target. */
  targetB?: Maybe<Target>;
};

/**
 * Evidence supporting molecular interactions between targets. Contains detailed information about
 * how the interaction was detected, the experimental context, and supporting publications.
 */
export type InteractionEvidence = {
  __typename?: 'InteractionEvidence';
  /** Score indicating the confidence or strength of the interaction evidence. */
  evidenceScore?: Maybe<Scalars['Float']['output']>;
  /** Molecular Interactions (MI) identifier for the expansion method used [bioregistry:mi]. */
  expansionMethodMiIdentifier?: Maybe<Scalars['String']['output']>;
  /** Short name of the method used to expand the interaction dataset. */
  expansionMethodShortName?: Maybe<Scalars['String']['output']>;
  /** Scientific name of the host organism in which the interaction was observed. */
  hostOrganismScientificName?: Maybe<Scalars['String']['output']>;
  /** NCBI taxon ID of the host organism. */
  hostOrganismTaxId?: Maybe<Scalars['Int']['output']>;
  /**
   * Molecular Interactions (MI) identifier for the interaction detection method
   * [bioregistry:mi].
   */
  interactionDetectionMethodMiIdentifier: Scalars['String']['output'];
  /** Short name of the method used to detect the interaction. */
  interactionDetectionMethodShortName: Scalars['String']['output'];
  /** Unique identifier for the interaction evidence entry at the source. */
  interactionIdentifier?: Maybe<Scalars['String']['output']>;
  /** Molecular Interactions (MI) identifier for the type of interaction [bioregistry:mi]. */
  interactionTypeMiIdentifier?: Maybe<Scalars['String']['output']>;
  /** Short name of the interaction type. */
  interactionTypeShortName?: Maybe<Scalars['String']['output']>;
  /** Detection method used to identify participant A in the interaction. */
  participantDetectionMethodA: Array<ParticipantDetectionMethod>;
  /** Detection method used to identify participant B in the interaction. */
  participantDetectionMethodB: Array<ParticipantDetectionMethod>;
  /** PubMed ID of the publication supporting the interaction evidence. */
  pubmedId?: Maybe<Scalars['String']['output']>;
};

/** The result of a paginated query, containing the total number of items and the items. */
export type InteractionPage = {
  __typename?: 'InteractionPage';
  count: Scalars['Int']['output'];
  rows: Array<Interaction>;
};

/** Databases providing evidence for the interaction. */
export type InteractionResource = {
  __typename?: 'InteractionResource';
  /** Version of the source database providing interaction evidence. */
  databaseVersion: Scalars['String']['output'];
  /** Name of the source database reporting the interaction evidence. */
  sourceDatabase: Scalars['String']['output'];
};

/** Source database reporting the molecular interaction. */
export enum InteractionSourceDatabase {
  /** IntAct: <https://www.ebi.ac.uk/intact/>. */
  Intact = 'intact',
  /** Reactome: <https://reactome.org/>. */
  Reactome = 'reactome',
  /** Signor: <https://signor.uniroma2.it/>. */
  Signor = 'signor',
  /** String: <https://string-db.org/>. */
  String = 'string'
}

/** Taxonomic annotation of the first interaction participant. */
export type InteractionSpeciesA = {
  __typename?: 'InteractionSpeciesA';
  /** Short mnemonic name of the associated species. */
  mnemonic: Scalars['String']['output'];
  /** Scientific name of the associated species. */
  scientificName: Scalars['String']['output'];
  /** NCBI taxon ID of the associated species. */
  taxonId: Scalars['Int']['output'];
};

/** Taxonomic annotation of the second interaction participant. */
export type InteractionSpeciesB = {
  __typename?: 'InteractionSpeciesB';
  /** Short mnemonic name of the associated species. */
  mnemonic: Scalars['String']['output'];
  /** Scientific name of the associated species. */
  scientificName?: Maybe<Scalars['String']['output']>;
  /** NCBI taxon ID of the associated species. */
  taxonId?: Maybe<Scalars['Int']['output']>;
};

/** Relevance of a publication to one of the queried ids. */
export type KeywordRelevance = {
  __typename?: 'KeywordRelevance';
  /** Queried id. */
  id: Scalars['String']['output'];
  /** Relevance of the publication to this id. */
  relevance: Scalars['Float']['output'];
};

/** The result of a paginated query, containing the total number of items and the items. */
export type L2GPredictionPage = {
  __typename?: 'L2GPredictionPage';
  count: Scalars['Int']['output'];
  rows: Array<L2Gprediction>;
};

/** Feature used in Locus2gene model predictions. */
export type L2Gfeature = {
  __typename?: 'L2Gfeature';
  /** Name of the feature. */
  name: Scalars['String']['output'];
  /**
   * SHAP (Shapley Additive exPlanations) value indicating the feature's contribution to the
   * prediction.
   */
  shapValue: Scalars['Float']['output'];
  /** Value of the feature. */
  value: Scalars['Float']['output'];
};

/**
 * Predictions from Locus2gene gene assignment model. The dataset contains all predictions for
 * every combination of credible set and genes in the region as well as statistics to explain the
 * model interpretation of the predictions.
 */
export type L2Gprediction = {
  __typename?: 'L2Gprediction';
  /** Identifier of the credible set. */
  credibleSetId: Scalars['String']['output'];
  /** Features used in the Locus2gene model prediction. */
  features: Array<L2Gfeature>;
  /**
   * Locus2gene prediction score for the gene assignment. Higher scores indicate a stronger
   * association between the credible set and the gene. Scores range from 0 to 1.
   */
  score: Scalars['Float']['output'];
  /**
   * SHAP base value for the prediction. This value is common to all predictions for a given
   * credible set.
   */
  shapBaseValue: Scalars['Float']['output'];
  /** Target entity of the L2G predicted gene. */
  target?: Maybe<Target>;
};

/** Label with source information. */
export type LabelSource = {
  __typename?: 'LabelSource';
  /** Label value (e.g., synonym, symbol). */
  label: Scalars['String']['output'];
  /** Source database of the label. */
  source: Scalars['String']['output'];
};

/** An element with a label. */
export type LabelledElement = {
  __typename?: 'LabelledElement';
  /** The unique identifier of the element. */
  id: Scalars['String']['output'];
  /** The human-readable label of the element. */
  label: Scalars['String']['output'];
};

/**
 * Reference to linked external resource (e.g. clinical trials, studies, package inserts, reports,
 * etc.).
 */
export type LabelledUri = {
  __typename?: 'LabelledUri';
  /** Human readable label of the remote reference. */
  niceName?: Maybe<Scalars['String']['output']>;
  /** URL to remote resource. */
  url?: Maybe<Scalars['String']['output']>;
};

/** Collection of populations. */
export type LdPopulationStructure = {
  __typename?: 'LdPopulationStructure';
  /** Population identifier. */
  ldPopulation: Scalars['String']['output'];
  /** Fraction of the total sample represented by the population. */
  relativeSampleSize?: Maybe<Scalars['Float']['output']>;
};

/** Subcellular location information with source. */
export type LocationAndSource = {
  __typename?: 'LocationAndSource';
  /** Subcellular location category from SwissProt. */
  labelSL?: Maybe<Scalars['String']['output']>;
  /** Name of the subcellular compartment where the protein was found. */
  location: Scalars['String']['output'];
  /** Source database for the subcellular location. */
  source: Scalars['String']['output'];
  /** Protein isoform or modification that specific for the given subcellular location. */
  targetModifier?: Maybe<Scalars['String']['output']>;
  /** Subcellular location term identifier from SwissProt [bioregistry:sl]. */
  termSL?: Maybe<Scalars['String']['output']>;
};

/**
 * A variant in a credible set, with its fine-mapping statistics.
 *
 * Decoded by position from the `locus` tuple, so field order must match its element order.
 */
export type Locus = {
  __typename?: 'Locus';
  /** Effect of this variant from fine-mapping, conditional on the other signals in the locus. */
  conditionalBeta?: Maybe<Scalars['Float']['output']>;
  /** Standard error of the conditional beta. */
  conditionalStandardError?: Maybe<Scalars['Float']['output']>;
  /** Effect allele frequency of this variant. */
  effectAlleleFrequency?: Maybe<Scalars['Float']['output']>;
  /** Natural log Bayes factor for the variant from fine-mapping. */
  logBayesFactor?: Maybe<Scalars['Float']['output']>;
  /** Exponent of the P-value for this variant in the credible set. */
  pValueExponent?: Maybe<Scalars['Int']['output']>;
  /** Mantissa of the P-value for this variant in the credible set. */
  pValueMantissa?: Maybe<Scalars['Float']['output']>;
  /** Posterior inclusion probability for the variant within this credible set. */
  posteriorProbability: Scalars['Float']['output'];
  /** Quality control flags for this variant in the credible set. */
  qualityControls: Array<Scalars['String']['output']>;
  /** R-squared (LD) between this credible set variant and the lead variant. */
  r2Overall?: Maybe<Scalars['Float']['output']>;
  /** Beta coefficient of this variant, as reported by the source. Not comparable across studies. */
  reportedBeta?: Maybe<Scalars['Float']['output']>;
  /** Standard error of the reported beta. */
  reportedStandardError?: Maybe<Scalars['Float']['output']>;
  /** Absolute effect rescaled to be comparable across studies. */
  rescaledAbsBeta?: Maybe<Scalars['Float']['output']>;
  /** Direction of the rescaled effect (1 or -1). */
  rescaledDirection?: Maybe<Scalars['Int']['output']>;
  /** Standard error of the rescaled effect. */
  rescaledStandardError?: Maybe<Scalars['Float']['output']>;
  /** Sample size for this variant. */
  sampleSize?: Maybe<Scalars['Int']['output']>;
  /** Variant in the credible set. */
  variant?: Maybe<Variant>;
};

/** Filter for locus. */
export type LocusFilter = {
  /** Keep loci whose variant ID is one of these. */
  variantIds?: InputMaybe<Array<Scalars['String']['input']>>;
};

/** The result of a paginated query, containing the total number of items and the items. */
export type LocusPage = {
  __typename?: 'LocusPage';
  count: Scalars['Int']['output'];
  rows: Array<Locus>;
};

/** Mapping result for a single input term. */
export type MappingResult = {
  __typename?: 'MappingResult';
  /** Search hits that the term maps to, if any. */
  hits?: Maybe<Array<SearchResult>>;
  /** Input term submitted for mapping. */
  term: Scalars['String']['output'];
};

/** Mapping results for multiple terms with total hit count and aggregations. */
export type MappingResults = {
  __typename?: 'MappingResults';
  /** Facet aggregations over mapped entities and categories. */
  aggregations?: Maybe<SearchResultAggs>;
  /** Per-term mapping results. */
  mappings: Array<MappingResult>;
  /** Total number of mapped hits across all terms. */
  total: Scalars['Int']['output'];
};

/** Mechanism of action information for a drug. */
export type MechanismOfActionRow = {
  __typename?: 'MechanismOfActionRow';
  /** Classification of how the drug interacts with its target (e.g., ACTIVATOR, INHIBITOR). */
  actionType?: Maybe<Scalars['String']['output']>;
  /**
   * How the mechanism was curated, e.g. whether it was inferred from trial text or the
   * literature.
   */
  curation: Scalars['String']['output'];
  /** Description of the mechanism of action. */
  mechanismOfAction: Scalars['String']['output'];
  /** Reference information supporting the mechanism of action. */
  references: Array<Reference>;
  /** Name of the target molecule. */
  targetName?: Maybe<Scalars['String']['output']>;
  /**
   * List of on-target (genes or proteins) involved in the drug or clinical candidate
   * mechanism of action.
   */
  targets: Array<Target>;
};

/** Collection of mechanisms of action for a drug molecule. */
export type MechanismsOfAction = {
  __typename?: 'MechanismsOfAction';
  /** List of mechanism of action entries. */
  rows: Array<MechanismOfActionRow>;
  /** Unique list of action types across all mechanisms. */
  uniqueActionTypes: Array<Scalars['String']['output']>;
  /** Unique list of target types across all mechanisms. */
  uniqueTargetTypes: Array<Scalars['String']['output']>;
};

/** Metadata for the API and its underlying data sources. */
export type Meta = {
  __typename?: 'Meta';
  /** API version information. */
  apiVersion: Version;
  /** Data release namespace. */
  dataNamespace: Scalars['String']['output'];
  /** Data release version information. */
  dataVersion: Version;
  /** Platform datasets described following MLCroissant metadata format. */
  downloads?: Maybe<Scalars['String']['output']>;
  /** Name of the API. */
  name: Scalars['String']['output'];
  /** Open Targets platform API product name. */
  product: Flavor;
};

/** Container for phenotype class-related attributes. */
export type ModelPhenotypeClasses = {
  __typename?: 'ModelPhenotypeClasses';
  /** Unique identifier for the phenotype class [bioregistry:mp]. */
  id: Scalars['String']['output'];
  /** Descriptive label for the phenotype class. */
  label: Scalars['String']['output'];
};

/** Mouse phenotype information linking human targets to observed phenotypes in mouse models. */
export type MousePhenotype = {
  __typename?: 'MousePhenotype';
  /** Container for all biological model-related attributes. */
  biologicalModels: Array<BiologicalModels>;
  /** Container for phenotype class-related attributes. */
  modelPhenotypeClasses: Array<ModelPhenotypeClasses>;
  /** Identifier for the specific phenotype observed in the model [bioregistry:mp]. */
  modelPhenotypeId: Scalars['String']['output'];
  /** Human-readable label describing the observed phenotype. */
  modelPhenotypeLabel: Scalars['String']['output'];
  /** Name of the target gene as represented in the mouse model. */
  targetInModel: Scalars['String']['output'];
  /** Ensembl identifier for the target gene in the mouse model. */
  targetInModelEnsemblId?: Maybe<Scalars['String']['output']>;
  /** MGI identifier for the target gene in the mouse model [bioregistry:mgi]. */
  targetInModelMgiId: Scalars['String']['output'];
};

/** The result of a paginated query, containing the total number of items and the items. */
export type MousePhenotypePage = {
  __typename?: 'MousePhenotypePage';
  count: Scalars['Int']['output'];
  rows: Array<MousePhenotype>;
};

/** An element with name and description. */
export type NameDescription = {
  __typename?: 'NameDescription';
  /** Description of the element. */
  description: Scalars['String']['output'];
  /** Name of the element. */
  name: Scalars['String']['output'];
};

/** A bucket for a distribution of values. */
export type OptBoolBucket = {
  __typename?: 'OptBoolBucket';
  /** The number of occurrences of the value. */
  count: Scalars['Int']['output'];
  /** The value of the bucket. */
  value?: Maybe<Scalars['Boolean']['output']>;
};

/** Nature of the record the report originates from. */
export enum Origin {
  /** TODO DESCRIPTION: Clinical trial record. */
  ClinicalTrial = 'CLINICAL_TRIAL',
  /** TODO DESCRIPTION: Curated resource record. */
  CuratedResource = 'CURATED_RESOURCE',
  /** TODO DESCRIPTION: Drug label record. */
  DrugLabel = 'DRUG_LABEL',
  /** TODO DESCRIPTION: Regulatory agency record. */
  RegulatoryAgency = 'REGULATORY_AGENCY'
}

/**
 * Open Targets (OTAR) project information associated with a disease. Data only available in
 * Partner Platform Preview (PPP).
 */
export type OtarProject = {
  __typename?: 'OtarProject';
  /** Whether the project integrates data in the Open Targets Partner Preview (PPP). */
  integratesInPPP?: Maybe<Scalars['Boolean']['output']>;
  /** OTAR project code identifier. */
  otarCode: Scalars['String']['output'];
  /** Name of the OTAR project. */
  projectName?: Maybe<Scalars['String']['output']>;
  /** Reference or citation for the OTAR project. */
  reference: Scalars['String']['output'];
  /** Status of the OTAR project. */
  status?: Maybe<Scalars['String']['output']>;
};

/** Represents a paginated list of items. */
export type Page = {
  /** The index of the page to fetch, starting from 0. */
  index?: Scalars['Int']['input'];
  /** The number of items per page. */
  size?: Scalars['Int']['input'];
};

/** Detection method used to identify participants in the interaction. */
export type ParticipantDetectionMethod = {
  __typename?: 'ParticipantDetectionMethod';
  /**
   * Molecular Interactions (MI) identifier for participant B's detection method
   * [bioregistry:mi].
   */
  miIdentifier?: Maybe<Scalars['String']['output']>;
  /** Short name of participant A's detection method. */
  shortName?: Maybe<Scalars['String']['output']>;
};

/** Pathway annotations for a target. */
export type Pathway = {
  __typename?: 'Pathway';
  /** Unique identifier for the pathway. */
  id?: Maybe<Scalars['String']['output']>;
  /** Name of the pathway. */
  name?: Maybe<Scalars['String']['output']>;
};

/**
 * Pharmacogenomics data linking genetic variants to drug responses. Data is integrated from
 * sources including ClinPGx.
 */
export type Pharmacogenomics = {
  __typename?: 'Pharmacogenomics';
  /** Identifier for the data provider. */
  datasourceId: Scalars['String']['output'];
  /** Classification of the type of pharmacogenomic data (e.g., `clinical_annotation`). */
  datatypeId: Scalars['String']['output'];
  /** List of drugs or clinical candidates associated with the pharmacogenomic data. */
  drugs: Array<DrugWithIdentifiers>;
  /** Strength of the scientific support for the variant/drug response. */
  evidenceLevel: Scalars['String']['output'];
  /** Genetic variant configuration. */
  genotype?: Maybe<Scalars['String']['output']>;
  /** Explanation of the genotype's clinical significance. */
  genotypeAnnotationText?: Maybe<Scalars['String']['output']>;
  /** Identifier for the specific genetic variant combination (e.g., `1_1500_A_A,T`). */
  genotypeId?: Maybe<Scalars['String']['output']>;
  /** Haplotype ID in the ClinPGx dataset. */
  haplotypeFromSourceId?: Maybe<Scalars['String']['output']>;
  /**
   * Combination of genetic variants that constitute a particular allele of a gene (e.g.,
   * CYP2C9*3).
   */
  haplotypeId?: Maybe<Scalars['String']['output']>;
  /** Whether the target is directly affected by the variant. */
  isDirectTarget: Scalars['Boolean']['output'];
  /** PubMed identifier (PMID) of the literature entry [bioregistry:pubmed]. */
  literature: Array<Scalars['String']['output']>;
  /** Classification of the drug response type (e.g., Toxicity). */
  pgxCategory: Scalars['String']['output'];
  /** Phenotype identifier from the source. */
  phenotypeFromSourceId?: Maybe<Scalars['String']['output']>;
  /** Description of the phenotype associated with the variant. */
  phenotypeText?: Maybe<Scalars['String']['output']>;
  /** Identifier of the study providing the pharmacogenomic evidence. */
  studyId?: Maybe<Scalars['String']['output']>;
  /** Target entity. */
  target?: Maybe<Target>;
  /** Target (gene/protein) identifier as reported by the data source. */
  targetFromSourceId?: Maybe<Scalars['String']['output']>;
  /** Annotation details about the variant effect on drug response. */
  variantAnnotation: Array<VariantAnnotation>;
  /**
   * The sequence ontology identifier of the consequence of the variant based on Ensembl VEP in
   * the context of the transcript [bioregistry:so]
   */
  variantFunctionalConsequence?: Maybe<SequenceOntologyTerm>;
  /**
   * The sequence ontology identifier of the consequence of the variant based on Ensembl VEP in
   * the context of the transcript [bioregistry:so].
   */
  variantFunctionalConsequenceId?: Maybe<Scalars['String']['output']>;
  /** Variant identifier in CHROM_POS_REF_ALT notation. */
  variantId?: Maybe<Scalars['String']['output']>;
  /** dbSNP rsID identifier for the variant. */
  variantRsId?: Maybe<Scalars['String']['output']>;
};

/** The result of a paginated query, containing the total number of items and the items. */
export type PharmacogenomicsPage = {
  __typename?: 'PharmacogenomicsPage';
  count: Scalars['Int']['output'];
  rows: Array<Pharmacogenomics>;
};

/** Case-insensitive text search. */
export type PharmacogenomicsSearch = {
  /** Fields to search in. Defaults to all of them. */
  fields?: Array<PharmacogenomicsSearchField>;
  /** Text to look for. Matches if any of `fields` contains it. */
  text: Scalars['String']['input'];
};

/** Text fields that `search` can match against. */
export enum PharmacogenomicsSearchField {
  DrugFromSources = 'DRUG_FROM_SOURCES',
  DrugIds = 'DRUG_IDS',
  EvidenceLevel = 'EVIDENCE_LEVEL',
  GenotypeAnnotationText = 'GENOTYPE_ANNOTATION_TEXT',
  GenotypeId = 'GENOTYPE_ID',
  PgxCategory = 'PGX_CATEGORY',
  PhenotypeText = 'PHENOTYPE_TEXT',
  TargetApprovedSymbol = 'TARGET_APPROVED_SYMBOL'
}

/** Sort types. Contain the sort field and direction. */
export type PharmacogenomicsSort = {
  /** The direction to sort in. */
  direction?: SortDirection;
  /** The field to sort by. */
  key: PharmacogenomicsSortField;
};

/** Fields available for sorting pharmacogenomics records. */
export enum PharmacogenomicsSortField {
  /** Evidence level, strongest (1A) first when ascending. */
  EvidenceLevel = 'EVIDENCE_LEVEL'
}

/** A container for all evidence-related attributes supporting the disease-phenotype association. */
export type PhenotypeEvidence = {
  __typename?: 'PhenotypeEvidence';
  /** The category of biological information being provided (e.g., clinical, genetic, etc.). */
  aspect?: Maybe<Scalars['String']['output']>;
  /** Indicates whether the evidence has been manually curated. */
  bioCuration?: Maybe<Scalars['String']['output']>;
  /** The disease name as recorded in the original source. */
  diseaseFromSource: Scalars['String']['output'];
  /** Unique identifier for the disease from the original source. */
  diseaseFromSourceId: Scalars['String']['output'];
  /** Standardised disease name. */
  diseaseName: Scalars['String']['output'];
  /** The type of evidence supporting the disease-phenotype relationship. */
  evidenceType?: Maybe<Scalars['String']['output']>;
  /** The observed frequency of the phenotype in individuals with the disease. */
  frequency?: Maybe<Scalars['String']['output']>;
  /** HPO Entity */
  frequencyHPO?: Maybe<Hpo>;
  /** Additional characteristics or modifiers related to the phenotype. */
  modifiers: Array<Hpo>;
  /** Age or stage of disease onset for the phenotype. */
  onset: Array<Hpo>;
  /** Specifies if a phenotype is not observed in a given disease. */
  qualifierNot: Scalars['Boolean']['output'];
  /** References or citations supporting the evidence [bioregistry:pubmed]. */
  references: Array<Scalars['String']['output']>;
  /** The data source from which the evidence was obtained. */
  resource: Scalars['String']['output'];
  /** Indicates if the association is specific to a biological sex. */
  sex?: Maybe<Scalars['String']['output']>;
};

/** The result of a paginated query, containing the total number of items and the items. */
export type ProjectPage = {
  __typename?: 'ProjectPage';
  count: Scalars['Int']['output'];
  rows: Array<OtarProject>;
};

/** Data source information for protein coding coordinates. */
export type ProteinCodingCoordinateDatasource = {
  __typename?: 'ProteinCodingCoordinateDatasource';
  /** Count of evidence from this data source. */
  datasourceCount: Scalars['Int']['output'];
  /** Identifier of the data source. */
  datasourceId: Scalars['String']['output'];
  /** Human-readable name of the data source. */
  datasourceNiceName: Scalars['String']['output'];
};

/**
 * Protein coding coordinates linking this variant to its amino acid-level consequences in protein
 * products. Describes variant consequences at the protein level including amino acid changes and
 * their positions.
 */
export type ProteinCodingCoordinates = {
  __typename?: 'ProteinCodingCoordinates';
  /** Amino acid resulting from the variant. */
  alternateAminoAcid: Scalars['String']['output'];
  /** Position of the amino acid affected by the variant in the protein sequence. */
  aminoAcidPosition: Scalars['Int']['output'];
  /** Data sources providing evidence for the protein coding coordinate. */
  datasources: Array<ProteinCodingCoordinateDatasource>;
  /** Disease the protein coding variant has been associated with. */
  diseases: Array<Disease>;
  /** Reference amino acid at this position. */
  referenceAminoAcid: Scalars['String']['output'];
  /** Target (gene/protein) the protein coding variant has been associated with. */
  target?: Maybe<Target>;
  /** Therapeutic areas associated with the variant-consequence relationship. */
  therapeuticAreas: Array<Scalars['String']['output']>;
  /** UniProt protein accessions for the affected protein [bioregistry:uniprot]. */
  uniprotAccessions: Array<Scalars['String']['output']>;
  /** Protein coding variant */
  variant?: Maybe<Variant>;
  /**
   * The sequence ontology term capturing the consequence of the variant based on Ensembl VEP in
   * the context of the transcript [bioregistry:so].\
   */
  variantConsequences: Array<SequenceOntologyTerm>;
  /** Score indicating the predicted effect of the variant on the protein. */
  variantEffect?: Maybe<Scalars['Float']['output']>;
  variantFunctionalConsequenceIds: Array<Scalars['String']['output']>;
};

/** The result of a paginated query, containing the total number of items and the items. */
export type ProteinCodingCoordinatesPage = {
  __typename?: 'ProteinCodingCoordinatesPage';
  count: Scalars['Int']['output'];
  rows: Array<ProteinCodingCoordinates>;
};

/** Source that provided the clinical report. */
export enum Provider {
  /** Aggregate Analysis of ClinicalTrials.gov. */
  Aact = 'AACT',
  /** ChEMBL. */
  ChEmbl = 'ChEMBL',
  /** European Medicines Agency. */
  Ema = 'EMA',
  /** Food and Drug Administration. */
  Fda = 'FDA',
  /** Pharmaceuticals and Medical Devices Agency. */
  Pmda = 'PMDA',
  /** Therapeutic Target Database. */
  Ttd = 'TTD'
}

/** Referenced publication information. */
export type Publication = {
  __typename?: 'Publication';
  /** PubMed Central identifier (if available) [bioregistry:pmc]. */
  pmcid?: Maybe<Scalars['String']['output']>;
  /** PubMed identifier [bioregistry:pubmed]. */
  pmid: Scalars['String']['output'];
  /** Publication date. */
  publicationDate: Scalars['String']['output'];
  /** Relevance to each queried id. */
  relevances: Array<KeywordRelevance>;
};

/**
 * The result of a paginated query, containing the total number of items, the items, and statistics
 * about the query.
 */
export type PublicationPage = {
  __typename?: 'PublicationPage';
  count: Scalars['Int']['output'];
  rows: Array<Publication>;
  stats: PublicationStats;
};

/** Statistics for a set of publications. */
export type PublicationStats = {
  __typename?: 'PublicationStats';
  /** Earliest publication date for the target without considering the time range. */
  earliestPubDate: Scalars['Int']['output'];
};

/** The query root for the `PPP` product. */
export type Query = {
  __typename?: 'Query';
  /** List of available evidence datasources and their datatypes. */
  associationDatasources: Array<EvidenceSource>;
  /** Retrieve a clinical report by an identifier. */
  clinicalReport?: Maybe<ClinicalReport>;
  /** Retrieve a list of clinical reports by identifiers. */
  clinicalReports: Array<ClinicalReport>;
  /** Retrieve a credible set by its identifier. */
  credibleSet?: Maybe<CredibleSet>;
  /** Retrieve a list of credible sets by their identifier. */
  credibleSets: CredibleSetPage;
  disease?: Maybe<Disease>;
  /** Fetch diseases by EFO ID. */
  diseases: DiseasePage;
  /** Retrieve a drug or a clinical candidate by an identifier. */
  drug?: Maybe<Drug>;
  /** Retrieve multiple drugs or clinical candidates by identifiers. */
  drugs: DrugPage;
  /** Search sets of targets or diseases used to facet associations. */
  facets: SearchFacetsResults;
  /** List of molecular interaction resources and their versions. */
  interactionResources: Array<InteractionResource>;
  /**
   * Map terms to entities (targets, diseases, drugs, variants or studies) by exact keyword
   * match.
   */
  mapIds: MappingResults;
  meta: Meta;
  region: Region;
  /**
   * Full-text, multi-entity search across all types of entities (targets, diseases, drugs,
   * variants or studies).
   */
  search: SearchResults;
  studies: StudyPage;
  study?: Maybe<Study>;
  /** Retrieve a target (gene/protein) by target identifier (e.g. ENSG00000139618). */
  target?: Maybe<Target>;
  /** Retrieve multiple targets by target identifiers. */
  targets: TargetPage;
  /**
   * Retrieve a variant by identifier in the format of CHROM_POS_REF_ALT for SNPs and short
   * indels (e.g. 19_44908684_T_C).
   */
  variant?: Maybe<Variant>;
  /**
   * Retrieve a list of variants by their identifier in the format of CHROM_POS_REF_ALT for SNPs
   * and short indels (e.g. 19_44908684_T_C).
   */
  variants: VariantPage;
};


/** The query root for the `PPP` product. */
export type QueryClinicalReportArgs = {
  clinicalReportId: Scalars['String']['input'];
};


/** The query root for the `PPP` product. */
export type QueryClinicalReportsArgs = {
  clinicalReportsIds: Array<Scalars['String']['input']>;
};


/** The query root for the `PPP` product. */
export type QueryCredibleSetArgs = {
  credibleSetId: Scalars['String']['input'];
};


/** The query root for the `PPP` product. */
export type QueryCredibleSetsArgs = {
  credibleSetIds: Array<Scalars['String']['input']>;
  page?: Page;
};


/** The query root for the `PPP` product. */
export type QueryDiseaseArgs = {
  efoId: Scalars['String']['input'];
};


/** The query root for the `PPP` product. */
export type QueryDiseasesArgs = {
  efoIds: Array<Scalars['String']['input']>;
  page?: Page;
  search?: InputMaybe<DiseasesSearch>;
  sort?: Array<DiseaseSort>;
};


/** The query root for the `PPP` product. */
export type QueryDrugArgs = {
  chemblId: Scalars['String']['input'];
};


/** The query root for the `PPP` product. */
export type QueryDrugsArgs = {
  chemblIds: Array<Scalars['String']['input']>;
  page?: Page;
};


/** The query root for the `PPP` product. */
export type QueryFacetsArgs = {
  category?: InputMaybe<Scalars['String']['input']>;
  entityNames?: InputMaybe<Array<FacetEntity>>;
  page?: Page;
  queryString: Scalars['String']['input'];
};


/** The query root for the `PPP` product. */
export type QueryMapIdsArgs = {
  entityNames?: InputMaybe<Array<EntityType>>;
  queryTerms: Array<Scalars['String']['input']>;
};


/** The query root for the `PPP` product. */
export type QueryRegionArgs = {
  chromosome: Chromosome;
  end: Scalars['Int']['input'];
  start: Scalars['Int']['input'];
};


/** The query root for the `PPP` product. */
export type QuerySearchArgs = {
  entityNames?: InputMaybe<Array<EntityType>>;
  page?: Page;
  queryString: Scalars['String']['input'];
};


/** The query root for the `PPP` product. */
export type QueryStudiesArgs = {
  diseaseIds?: InputMaybe<Array<Scalars['String']['input']>>;
  enableIndirect?: Scalars['Boolean']['input'];
  filter?: InputMaybe<StudyFilter>;
  page?: Page;
  search?: InputMaybe<StudiesSearch>;
  sort?: Array<StudySort>;
  studyIds?: InputMaybe<Array<Scalars['String']['input']>>;
};


/** The query root for the `PPP` product. */
export type QueryStudyArgs = {
  studyId: Scalars['String']['input'];
};


/** The query root for the `PPP` product. */
export type QueryTargetArgs = {
  ensemblId: Scalars['String']['input'];
};


/** The query root for the `PPP` product. */
export type QueryTargetsArgs = {
  ensemblIds: Array<Scalars['String']['input']>;
  page?: Page;
};


/** The query root for the `PPP` product. */
export type QueryVariantArgs = {
  variantId: Scalars['String']['input'];
};


/** The query root for the `PPP` product. */
export type QueryVariantsArgs = {
  page?: Page;
  variantIds: Array<Scalars['String']['input']>;
};

/** Pathway metadata from Reactome pathway database. */
export type ReactomePathway = {
  __typename?: 'ReactomePathway';
  /** Reactome pathway name. */
  pathway: Scalars['String']['output'];
  /** Reactome pathway identifier [bioregistry:reactome]. */
  pathwayId: Scalars['String']['output'];
  topLevelTerm: Scalars['String']['output'];
};

/** Reference information supporting the drug mechanisms of action. */
export type Reference = {
  __typename?: 'Reference';
  /** List of reference identifiers. */
  ids: Array<Scalars['String']['output']>;
  /** Source of the reference (e.g., PubMed, FDA, package inserts). */
  source: Scalars['String']['output'];
  /** List of URLs linking to the reference. */
  urls: Array<Scalars['String']['output']>;
};

/** Region with chromosome, start and end positions. */
export type Region = {
  __typename?: 'Region';
  /** Chromosome the region is contained in. */
  chromosome: Chromosome;
  /** End position. */
  end: Scalars['Int']['output'];
  /** Start position. */
  start: Scalars['Int']['output'];
  targets: TargetPage;
};


/** Region with chromosome, start and end positions. */
export type RegionTargetsArgs = {
  page?: Page;
};

/** Score from a specific datasource. */
export type ResourceScore = {
  __typename?: 'ResourceScore';
  /** Name of the resource providing the score. */
  name: Scalars['String']['output'];
  /** Score value from the resource. */
  value: Scalars['Float']['output'];
};

/** Biosamples used in safety assessments. */
export type SafetyBiosamples = {
  __typename?: 'SafetyBiosamples';
  /** Format of the biosample cells. */
  cellFormat?: Maybe<Scalars['String']['output']>;
  /** Cell identifier for the biosample. */
  cellId?: Maybe<Scalars['String']['output']>;
  /** Label of the biosample cell. */
  cellLabel?: Maybe<Scalars['String']['output']>;
  /** Tissue ID for the biosample. */
  tissueId?: Maybe<Scalars['String']['output']>;
  /** Label of the biosample tissue. */
  tissueLabel?: Maybe<Scalars['String']['output']>;
};

/** Effects reported for safety events. */
export type SafetyEffects = {
  __typename?: 'SafetyEffects';
  /** Direction of the reported effect (e.g., increase or decrease). */
  direction: Scalars['String']['output'];
  /** Dosing conditions related to the reported effect. */
  dosing?: Maybe<Scalars['String']['output']>;
};

/** Safety liabilities associated with the target. */
export type SafetyLiability = {
  __typename?: 'SafetyLiability';
  /** Biosamples used in safety assessments. */
  biosamples: Array<SafetyBiosamples>;
  /** Data source reporting the safety liability. */
  datasource: Scalars['String']['output'];
  /** Effects reported for the safety event. */
  effects: Array<SafetyEffects>;
  /** Safety event associated with the target. */
  event?: Maybe<Scalars['String']['output']>;
  /** Unique identifier for the safety event. */
  eventId?: Maybe<Scalars['String']['output']>;
  /** Literature references for the safety liability. */
  literature?: Maybe<Scalars['String']['output']>;
  /** Studies related to safety assessments. */
  studies: Array<SafetyStudies>;
  /** URL linking to more details on safety liabilities. */
  url?: Maybe<Scalars['String']['output']>;
};

/** Studies related to safety assessments. */
export type SafetyStudies = {
  __typename?: 'SafetyStudies';
  /** Description of the safety study. */
  description?: Maybe<Scalars['String']['output']>;
  /** Name of the safety study. */
  name?: Maybe<Scalars['String']['output']>;
  /** Type of safety study. */
  type?: Maybe<Scalars['String']['output']>;
};

/** Represents a sample of biological material. */
export type Sample = {
  __typename?: 'Sample';
  /** Sample ancestry name. */
  ancestry: Scalars['String']['output'];
  /** Sample size. */
  sampleSize: Scalars['Int']['output'];
};

/** A score for a datasource or datatype, used in association scoring. */
export type Score = {
  __typename?: 'Score';
  /** Identifier of the datasource (e.g., `impc`, `chembl`) or datatype (e.g., `literature`). */
  id: Scalars['String']['output'];
  /**
   * Association score for the datasource or datatype. Scores are normalized to a range of 0-1.
   * The higher the score, the stronger the association.
   */
  score: Scalars['Float']['output'];
};

/** Facet search hit for a single category item. */
export type SearchFacetResult = {
  __typename?: 'SearchFacetResult';
  /** Facet category this item belongs to (e.g., target, disease). */
  category: Scalars['String']['output'];
  /** Identifier of the datasource contributing this facet. */
  datasourceId?: Maybe<Scalars['String']['output']>;
  /** Optional list of underlying entity identifiers represented by this facet. */
  entityIds: Array<Scalars['String']['output']>;
  /** Highlighted text snippets showing why this facet matched the query. */
  highlights: Array<Scalars['String']['output']>;
  /** Facet identifier. */
  id: Scalars['String']['output'];
  /** Human-readable facet label. */
  label: Scalars['String']['output'];
  /** Relevance score of the facet hit for the current query. */
  score: Scalars['Float']['output'];
};

/** Facet search category with result count. */
export type SearchFacetsCategory = {
  __typename?: 'SearchFacetsCategory';
  /** Facet category name. */
  name: Scalars['String']['output'];
  /** Total number of results in this category. */
  total: Scalars['Int']['output'];
};

/** Facet search results including hits and category counts. */
export type SearchFacetsResults = {
  __typename?: 'SearchFacetsResults';
  /** Facet categories with their result counts. */
  categories: Array<SearchFacetsCategory>;
  /** List of facetable hits matching the query. */
  hits: Array<SearchFacetResult>;
  /** Total number of facetable results for the current query. */
  total: Scalars['Int']['output'];
};

/**
 * Full-text search hit describing a single entity and its relevance to the
 * query.
 */
export type SearchResult = {
  __typename?: 'SearchResult';
  /** List of categories the hit belongs to. */
  category: Array<Scalars['String']['output']>;
  /** Short description or summary of the entity. */
  description?: Maybe<Scalars['String']['output']>;
  /** Entity type (target, disease, drug, variant, study). */
  entity: EntityType;
  /** Highlighted text snippets showing where the query matched. */
  highlights: Array<Scalars['String']['output']>;
  /** Entity identifier (e.g., Ensembl, EFO, ChEMBL, variant or study ID). */
  id: Scalars['String']['output'];
  /** Additional keywords associated with the entity. */
  keywords: Array<Scalars['String']['output']>;
  /** Score boosting multiplier applied to the hit during ranking. */
  multiplier: Scalars['Float']['output'];
  /** Primary display name for the entity. */
  name: Scalars['String']['output'];
  /** List of n-grams derived from the name used for fuzzy matching. */
  ngrams: Array<Scalars['String']['output']>;
  /** Resolved entity corresponding to the search hit. */
  object?: Maybe<EntityObject>;
  /** List of name prefixes used for prefix matching. */
  prefixes: Array<Scalars['String']['output']>;
  /** Relevance score returned from the search engine for this hit. */
  score: Scalars['Float']['output'];
};

/** Search result aggregation category with result count. */
export type SearchResultAggCategory = {
  __typename?: 'SearchResultAggCategory';
  /** Category name (e.g., target, disease, drug). */
  name: Scalars['String']['output'];
  /** Total number of search results in this category. */
  total: Scalars['Int']['output'];
};

/** Search result aggregation by entity type with category breakdown. */
export type SearchResultAggEntity = {
  __typename?: 'SearchResultAggEntity';
  /** List of category aggregations within this entity type. */
  categories: Array<SearchResultAggCategory>;
  /** Entity type name (e.g., target, disease, drug, variant, study). */
  name: Scalars['String']['output'];
  /** Total number of search results in this entity type. */
  total: Scalars['Int']['output'];
};

/** Search result aggregations grouped by entity type. */
export type SearchResultAggs = {
  __typename?: 'SearchResultAggs';
  /** List of entity type aggregations with category breakdowns. */
  entities: Array<SearchResultAggEntity>;
  /** Total number of search results across all entities. */
  total: Scalars['Int']['output'];
};

/** Search results including hits and facet aggregations. */
export type SearchResults = {
  __typename?: 'SearchResults';
  /** Facet aggregations by entity and category for the current query. */
  aggregations?: Maybe<SearchResultAggs>;
  /** Combined list of search hits across requested entities. */
  hits: Array<SearchResult>;
  /** Total number of results for the current query and entity filter. */
  total: Scalars['Int']['output'];
};

/**
 * A term from the Sequence Ontology (SO), a controlled vocabulary of sequence features and variant
 * consequences.
 */
export type SequenceOntologyTerm = {
  __typename?: 'SequenceOntologyTerm';
  /** Sequence Ontology term identifier [bioregistry:so]. */
  id: Scalars['String']['output'];
  /** Human-readable label for the term (e.g. `missense_variant`). */
  label: Scalars['String']['output'];
};

/** The result of a paginated query, containing the total number of items and the items. */
export type SimilarEntityPage = {
  __typename?: 'SimilarEntityPage';
  count: Scalars['Int']['output'];
  rows: Array<Similarity>;
};

/** Semantic similarity score between labels, used to suggest related entities. */
export type Similarity = {
  __typename?: 'Similarity';
  /** Entity category this similarity refers to (`Target`, `Disease` or `Drug`). */
  category: Category;
  /** Identifier of the similar entity (e.g., Ensembl, EFO, ChEMBL ID). */
  id: Scalars['String']['output'];
  /** Resolved Platform entity corresponding to this similar label. */
  object?: Maybe<SimilarityUnion>;
  /**
   * Similarity score between this entity and the query label. Scores are normalised between 0
   * and 1; higher scores indicate more similar entities.
   */
  score: Scalars['Float']['output'];
};

/** The union of `Target`, `Disease` and `Drug` entities. */
export type SimilarityUnion = Disease | Drug | Target;

/** Sort direction: ascending or descending. */
export enum SortDirection {
  /** Ascending order. */
  Ascending = 'ASCENDING',
  /** Descending order. */
  Descending = 'DESCENDING'
}

/** Strand orientation of a genomic feature. */
export enum Strand {
  /** Negative strand orientation. */
  Negative = 'NEGATIVE',
  /** Positive strand orientation. */
  Positive = 'POSITIVE',
  /** Unknown strand orientation. */
  Unknown = 'UNKNOWN'
}

/** Filter for a string field. */
export type StringFilter = {
  contains?: InputMaybe<Scalars['String']['input']>;
  eq?: InputMaybe<Scalars['String']['input']>;
  in?: InputMaybe<Array<Scalars['String']['input']>>;
  isNull?: InputMaybe<Scalars['Boolean']['input']>;
  ne?: InputMaybe<Scalars['String']['input']>;
  notContains?: InputMaybe<Scalars['String']['input']>;
};

/** Case-insensitive text search. */
export type StudiesSearch = {
  /** Fields to search in. Defaults to all of them. */
  fields?: Array<StudySearchField>;
  /** Text to look for. Matches if any of `fields` contains it. */
  text: Scalars['String']['input'];
};

/**
 * Metadata for all complex trait GWAS and molecular QTL studies in the Platform. The dataset
 * includes study metadata, phenotype information, sample sizes, publication information and more.
 * Molecular QTL studies are split by their target trait (e.g. gene, splice junction, etc),
 * biosample (tissue, cell type or cell line) and condition (e.g. stimulation, time period, etc),
 * potentially leading to tens of thousands of studies derived from the same publication.
 */
export type Study = {
  __typename?: 'Study';
  /** Mapping of quality control flags. */
  SumstatQCValues: Array<SumStatQc>;
  /** Collection of flags indicating the type of the analysis conducted in the association study. */
  analysisFlags: Array<Scalars['String']['output']>;
  /** Any background trait(s) shared by all individuals in the study. */
  backgroundTraits: Array<Disease>;
  /** Tissue or cell type in which the molQTL has been detected. */
  biosample?: Maybe<Biosample>;
  /** List of cohort(s) represented in the discovery sample. */
  cohorts: Array<Scalars['String']['output']>;
  /** Reported sample conditions. */
  condition?: Maybe<Scalars['String']['output']>;
  /**
   * 95% credible sets for GWAS and molQTL studies. Credible sets include all variants in the
   * credible set as well as the fine-mapping method and statistics used to estimate the credible
   * set.
   */
  credibleSets: CredibleSetPage;
  /**
   * Flat, sortable and searchable summary of this GWAS study's credible sets, for tables. Use
   * `credibleSets` for the full credible sets with locus, L2G, colocalisation, etc.
   */
  credibleSetsView: StudyCredibleSetPage;
  /** Collection of ancestries reported by the study discovery phase. */
  discoverySamples: Array<Sample>;
  /** Disease associated with a studied trait. */
  diseases: Array<Disease>;
  /** Indication whether the summary statistics exist in the source. */
  hasSumstats?: Maybe<Scalars['Boolean']['output']>;
  /** The GWAS or molQTL study identifier (e.g. GCST004132). */
  id: Scalars['String']['output'];
  /** Study initial sample size. */
  initialSampleSize?: Maybe<Scalars['String']['output']>;
  /** Collection of populations referenced by the study. */
  ldPopulationStructure: Array<LdPopulationStructure>;
  /** The number of cases in this broad ancestry group. */
  nCases?: Maybe<Scalars['Int']['output']>;
  /** The number of controls in this broad ancestry group. */
  nControls?: Maybe<Scalars['Int']['output']>;
  /** The number of samples tested in GWAS analysis. */
  nSamples?: Maybe<Scalars['Int']['output']>;
  /** Identifier of the source project collection that the study information is derived from. */
  projectId: Scalars['String']['output'];
  /** Publication in the narrative-in-text author-date style. */
  publicationAuthorDate?: Maybe<Scalars['String']['output']>;
  /** Date of the publication that references the study. */
  publicationDate?: Maybe<Scalars['String']['output']>;
  /** First name and initials of the author of the publication that references the study. */
  publicationFirstAuthor?: Maybe<Scalars['String']['output']>;
  /** Abbreviated journal name where the publication referencing study was published. */
  publicationJournal?: Maybe<Scalars['String']['output']>;
  /** Title of the publication that references the study. */
  publicationTitle?: Maybe<Scalars['String']['output']>;
  /** PubMed identifier of the publication that references the study [bioregistry:pubmed]. */
  pubmedId?: Maybe<Scalars['String']['output']>;
  /** Control metrics refining study validation. */
  qualityControls: Array<Scalars['String']['output']>;
  /** Collection of ancestries reported by the study replication phase. */
  replicationSamples: Array<Sample>;
  /** Field specifying if study contains phenotype/disease or molecular genetic associations. */
  studyType: StudyType;
  /** Path to the source study summary statistics (if exists at the source). */
  summarystatsLocation?: Maybe<Scalars['String']['output']>;
  /** In molQTL studies, the gene under study for changes in expression, abundance, etc. */
  target?: Maybe<Target>;
  /** Molecular or phenotypic trait, derived from source, analysed in the study. */
  traitFromSource: Scalars['String']['output'];
  /** Phenotypic trait IDs that map to the analysed trait reported by study. */
  traitFromSourceMappedIds: Array<Scalars['String']['output']>;
};


/**
 * Metadata for all complex trait GWAS and molecular QTL studies in the Platform. The dataset
 * includes study metadata, phenotype information, sample sizes, publication information and more.
 * Molecular QTL studies are split by their target trait (e.g. gene, splice junction, etc),
 * biosample (tissue, cell type or cell line) and condition (e.g. stimulation, time period, etc),
 * potentially leading to tens of thousands of studies derived from the same publication.
 */
export type StudyCredibleSetsArgs = {
  page?: Page;
};


/**
 * Metadata for all complex trait GWAS and molecular QTL studies in the Platform. The dataset
 * includes study metadata, phenotype information, sample sizes, publication information and more.
 * Molecular QTL studies are split by their target trait (e.g. gene, splice junction, etc),
 * biosample (tissue, cell type or cell line) and condition (e.g. stimulation, time period, etc),
 * potentially leading to tens of thousands of studies derived from the same publication.
 */
export type StudyCredibleSetsViewArgs = {
  page?: Page;
  search?: InputMaybe<StudyCredibleSetsSearch>;
  sort?: Array<StudyCredibleSetsSort>;
};

/**
 * A GWAS credible set, as shown in the study page's credible sets table.
 *
 * Rows are decoded by position, so field order must match the column order of the
 * `study_credible_sets` table. Update this struct if that table's columns change.
 */
export type StudyCredibleSet = {
  __typename?: 'StudyCredibleSet';
  beta?: Maybe<Scalars['Float']['output']>;
  /** Confidence level, from 0 (unknown) to 4 (highest). */
  confidence: Scalars['Int']['output'];
  credibleSetId: Scalars['String']['output'];
  fineMappingMethod: FineMappingMethod;
  leadAlternateAllele: Scalars['String']['output'];
  leadChromosome: Chromosome;
  leadPosition: Scalars['Int']['output'];
  leadReferenceAllele: Scalars['String']['output'];
  leadVariantId: Scalars['String']['output'];
  /** Number of variants in the credible set. */
  locusSize: Scalars['Int']['output'];
  pValueExponent?: Maybe<Scalars['Int']['output']>;
  pValueMantissa?: Maybe<Scalars['Float']['output']>;
  studyId: Scalars['String']['output'];
  topL2GApprovedSymbol?: Maybe<Scalars['String']['output']>;
  /** Null when the credible set has no L2G predictions. */
  topL2GGeneId?: Maybe<Scalars['String']['output']>;
  topL2GScore?: Maybe<Scalars['Float']['output']>;
};

/** The result of a paginated query, containing the total number of items and the items. */
export type StudyCredibleSetPage = {
  __typename?: 'StudyCredibleSetPage';
  count: Scalars['Int']['output'];
  rows: Array<StudyCredibleSet>;
};

/** Case-insensitive text search. */
export type StudyCredibleSetsSearch = {
  /** Fields to search in. Defaults to all of them. */
  fields?: Array<StudyCredibleSetsSearchField>;
  /** Text to look for. Matches if any of `fields` contains it. */
  text: Scalars['String']['input'];
};

/** Text fields that `search` can match against. */
export enum StudyCredibleSetsSearchField {
  FineMappingMethod = 'FINE_MAPPING_METHOD',
  LeadVariantId = 'LEAD_VARIANT_ID',
  TopL2GApprovedSymbol = 'TOP_L2G_APPROVED_SYMBOL'
}

/** Sort types. Contain the sort field and direction. */
export type StudyCredibleSetsSort = {
  /** The direction to sort in. */
  direction?: SortDirection;
  /** The field to sort by. */
  key: StudyCredibleSetsSortField;
};

/** Fields available for sorting. */
export enum StudyCredibleSetsSortField {
  Beta = 'BETA',
  /** By confidence level. */
  Confidence = 'CONFIDENCE',
  /** By chromosome, then position, then alleles. */
  LeadVariant = 'LEAD_VARIANT',
  /** Number of variants in the credible set. */
  LocusSize = 'LOCUS_SIZE',
  /** By exponent, then mantissa. */
  PValue = 'P_VALUE',
  /** By the top L2G gene's symbol. */
  TopL2GApprovedSymbol = 'TOP_L2G_APPROVED_SYMBOL',
  TopL2GScore = 'TOP_L2G_SCORE'
}

/** Filter for studies. */
export type StudyFilter = {
  /** Keep studies whose number of samples matches this filter. */
  nSamples?: InputMaybe<IntFilter>;
  /** Keep studies whose project ID matches this filter. */
  projectId?: InputMaybe<StringFilter>;
  /** Keep studies whose type is one of these. */
  studyType?: InputMaybe<Array<StudyType>>;
};

/**
 * The result of a paginated query, containing the total number of items, the items, and statistics
 * about the query.
 */
export type StudyPage = {
  __typename?: 'StudyPage';
  count: Scalars['Int']['output'];
  rows: Array<Study>;
  stats: StudyStats;
};

/** Text fields that `search` can match against. */
export enum StudySearchField {
  ProjectId = 'PROJECT_ID',
  StudyId = 'STUDY_ID',
  TraitFromSource = 'TRAIT_FROM_SOURCE'
}

/** Sort types. Contain the sort field and direction. */
export type StudySort = {
  /** The direction to sort in. */
  direction?: SortDirection;
  /** The field to sort by. */
  key: StudySortField;
};

/** Contains the fields available for sorting studies. */
export enum StudySortField {
  NCases = 'N_CASES',
  NControls = 'N_CONTROLS',
  NSamples = 'N_SAMPLES',
  PublicationAuthorDate = 'PUBLICATION_AUTHOR_DATE',
  StudyType = 'STUDY_TYPE',
  TraitFromSource = 'TRAIT_FROM_SOURCE'
}

/** Statistics for a set of studies. */
export type StudyStats = {
  __typename?: 'StudyStats';
  /** The distribution of studies with sumstats. */
  hasSumstats: Array<OptBoolBucket>;
  /** The summary statistics of sample sizes. */
  nSamples: Sumstats;
  /**
   * Summary statistics of cases divided by samples, excluding studies with missing counts or
   * zero samples. The count is the number of valid ratios.
   */
  samplesByCase: Sumstats;
  /** The distribution of study types. */
  studyType: Array<StudyTypeBucket>;
};

/** Field specifying if study contains phenotype/disease or molecular genetic associations. */
export enum StudyType {
  /** Bulk tissue expression quantitative trait locus (eQTL) study. */
  Eqtl = 'eqtl',
  /** Genome-wide association study (GWAS) of complex traits or diseases. */
  Gwas = 'gwas',
  /** Bulk tissue protein quantitative trait locus (pQTL) study. */
  Pqtl = 'pqtl',
  /** Single-cell expression quantitative trait locus (sc-eQTL) study. */
  Sceqtl = 'sceqtl',
  /** Single-cell protein quantitative trait locus (sc-pQTL) study. */
  Scpqtl = 'scpqtl',
  /** Single-cell splicing quantitative trait locus (sc-sQTL) study. */
  Scsqtl = 'scsqtl',
  /** Single-cell transcript uptake quantitative trait locus (sc-tuQTL) study. */
  Sctuqtl = 'sctuqtl',
  /** Bulk tissue splicing quantitative trait locus (sQTL) study. */
  Sqtl = 'sqtl',
  /** Bulk tissue transcript uptake quantitative trait locus (tuQTL) study. */
  Tuqtl = 'tuqtl'
}

/** A bucket for a distribution of values. */
export type StudyTypeBucket = {
  __typename?: 'StudyTypeBucket';
  /** The number of occurrences of the value. */
  count: Scalars['Int']['output'];
  /** The value of the bucket. */
  value: StudyType;
};

/** Mapping of quality control flags. */
export type SumStatQc = {
  __typename?: 'SumStatQC';
  /** Quality control metric identifier. */
  QCCheckName: Scalars['String']['output'];
  /** Quality control metric value. */
  QCCheckValue: Scalars['Float']['output'];
};

/** Summary statistics for a set of values. */
export type Sumstats = {
  __typename?: 'Sumstats';
  /** The 25th percentile value. */
  _25: Scalars['Float']['output'];
  /** The 50th percentile value. */
  _50: Scalars['Float']['output'];
  /** The 75th percentile value. */
  _75: Scalars['Float']['output'];
  /** The number of values. */
  count: Scalars['Int']['output'];
  /** The maximum value. */
  max: Scalars['Float']['output'];
  /** The mean of the values. */
  mean: Scalars['Float']['output'];
  /** The minimum value. */
  min: Scalars['Float']['output'];
  /** The standard deviation of the values. */
  std: Scalars['Float']['output'];
};

/**
 * Core annotation for drug targets (gene/proteins). Targets are defined based on EMBL-EBI Ensembl
 * database and uses the Ensembl gene ID as the primary identifier. An Ensembl gene ID is
 * considered potential drug target if included in the canonical assembly or if present alternative
 * assemblies but encoding for a reviewed protein product according to the UniProt database.
 */
export type Target = {
  __typename?: 'Target';
  /** List of alternative Ensembl gene identifiers mapped to non-canonical chromosomes. */
  alternativeGenes: Array<Scalars['String']['output']>;
  /** Approved full name of the target gene. */
  approvedName: Scalars['String']['output'];
  /** Approved gene symbol of the target. */
  approvedSymbol: Scalars['String']['output'];
  /**
   * Target-disease associations calculated on-the-fly using configurable data source weights and
   * evidence filters. Returns associations with aggregated scores and evidence counts supporting
   * the target-disease relationship.
   */
  associatedDiseases: DiseaseAssociationPage;
  /** Association time series. */
  associationTimeSeries: AssociationTimeseriesPage;
  /** Baseline expression */
  baselineExpression: BaselineExpressionPage;
  /** Biotype classification of the target gene, indicating if the gene is protein coding. */
  biotype: Scalars['String']['output'];
  /** The Ensembl canonical transcript of the target gene. */
  canonicalTranscript: CanonicalTranscript;
  /** Chemical probes with high selectivity and specificity for the target. */
  chemicalProbes: Array<ChemicalProbe>;
  /**
   * 95% credible sets for GWAS and molQTL studies. Credible sets include all variants in the
   * credible set as well as the fine-mapping method and statistics used to estimate the credible
   * set.
   */
  credibleSets: CredibleSetPage;
  /**
   * Flat, sortable and searchable summary of the molQTL credible sets linked to this target,
   * for tables. Use `credibleSets` for the full credible sets with locus, L2G, colocalisation,
   * etc.
   */
  credibleSetsView: TargetCredibleSetPage;
  /** Database cross-references for the target. */
  dbXrefs: Array<IdAndSource>;
  /**
   * Essentiality measurements extracted from DepMap, stratified by tissue or anatomical units.
   * Gene essentiality is assessed based on dependencies exhibited when knocking out genes in
   * cancer cellular models using CRISPR screenings from the Cancer Dependency Map (DepMap)
   * Project. Gene effects below -1 can be considered dependencies.
   */
  depMapEssentiality: DepMapEssentialityPage;
  /** Target-drug associations derived from clinical reports for this target. */
  drugAndClinicalCandidates: ClinicalTargetPage;
  /**
   * Sorted, searched and paged evidence tables for this target and the given diseases, one
   * field per datasource.
   */
  evidenceViews: EvidenceViews;
  /**
   * Target-disease evidence from all data sources supporting associations between this target
   * and diseases or phenotypes. Evidence entries are reported and scored according to confidence
   * in the association.
   */
  evidences: EvidencePage;
  /** Functional descriptions of the target gene sourced from UniProt. */
  functionDescriptions: Array<Scalars['String']['output']>;
  /** List of Gene Ontology (GO) annotations related to the target. */
  geneOntology: Array<GeneOntologyAnnotation>;
  /** Constraint scores for the target gene from GnomAD based on loss-of-function intolerance. */
  geneticConstraint: Array<Constraint>;
  /** Genomic location information of the target gene. */
  genomicLocation: GenomicLocation;
  /** Hallmarks related to the target gene sourced from COSMIC. */
  hallmarks: Hallmark;
  /** Homologues of the target gene in other species. */
  homologues: Array<Homologue>;
  /** Unique identifier for the target [bioregistry:ensembl]. */
  id: Scalars['String']['output'];
  /**
   * Molecular interactions reporting experimental or functional interactions between this target
   * and other molecules. This dataset contains pair-wise interactions deposited in several
   * databases capturing: physical interactions (e.g. IntAct), directional interactions (e.g.
   * Signor), pathway relationships (e.g. Reactome) or functional interactions (e.g.
   * STRINGdb).
   */
  interactions: InteractionPage;
  /**
   * Flag indicating whether this target is essential based on CRISPR screening data from cancer
   * cell line models. Essential genes are those that show dependency when knocked out in
   * cellular models.
   */
  isEssential?: Maybe<Scalars['Boolean']['output']>;
  /**
   * Return the list of publications that mention the main entity, alone or in combination with
   * other entities.
   */
  literatureOcurrences: PublicationPage;
  /**
   * Mouse phenotype information linking this human target to observed phenotypes in mouse
   * models. Provides data on phenotypes observed when the target gene is modified in mouse
   * models.
   */
  mousePhenotypes: MousePhenotypePage;
  /** List of name-based synonyms for the target gene. */
  nameSynonyms: Array<LabelSource>;
  /** List of obsolete names previously used for the target gene. */
  obsoleteNames: Array<LabelSource>;
  /** List of obsolete symbols previously used for the target gene. */
  obsoleteSymbols: Array<LabelSource>;
  /** Pathway annotations for the target. */
  pathways: Array<ReactomePathway>;
  /**
   * Pharmacogenomics data linking genetic variants affecting this target to drug responses. Data
   * is integrated from sources including ClinPGx and describes how genetic variants influence
   * individual drug responses when targeting this gene product.
   */
  pharmacogenomics: PharmacogenomicsPage;
  /**
   * Target-specific properties used to prioritise targets for further investigation.
   * Prioritisation factors cover several areas around clinical precedence, tractability,
   * do-ability, and safety of the target. Values range from -1 (unfavourable/deprioritised) to 1
   * (favourable/prioritised).
   */
  prioritisation: TargetPrioritisations;
  /** Protein identifiers associated with the target. */
  proteinIds: Array<IdAndSource>;
  /** Known target safety effects and target safety risk information. */
  safetyLiabilities: Array<SafetyLiability>;
  /** Return similar labels using a model Word2CVec trained with PubMed. */
  similarEntities: SimilarEntityPage;
  /** List of subcellular locations where the target protein is found. */
  subcellularLocations: Array<LocationAndSource>;
  /** List of symbol-based synonyms for the target gene. */
  symbolSynonyms: Array<LabelSource>;
  /** List of synonyms for the target gene. */
  synonyms: Array<LabelSource>;
  /** Target classification categories from ChEMBL. */
  targetClass: Array<TargetClass>;
  /** Tractability information for the target. */
  tractability: Array<Tractability>;
  /** List of Ensembl transcript identifiers associated with the target. */
  transcriptIds: Array<Scalars['String']['output']>;
  /** Ensembl transcripts of the target, with protein, structure and exon annotations. */
  transcripts: Transcripts;
};


/**
 * Core annotation for drug targets (gene/proteins). Targets are defined based on EMBL-EBI Ensembl
 * database and uses the Ensembl gene ID as the primary identifier. An Ensembl gene ID is
 * considered potential drug target if included in the canonical assembly or if present alternative
 * assemblies but encoding for a reviewed protein product according to the UniProt database.
 */
export type TargetAssociatedDiseasesArgs = {
  BFilter?: InputMaybe<Scalars['String']['input']>;
  Bs?: Array<Scalars['String']['input']>;
  datasourcePolicyOverrides?: Array<DatasourcePolicyOverride>;
  facetFilters?: Array<Scalars['String']['input']>;
  includeMeasurements?: Scalars['Boolean']['input'];
  indirectWeight?: Scalars['Float']['input'];
  page?: Page;
  sort?: AssociationSort;
};


/**
 * Core annotation for drug targets (gene/proteins). Targets are defined based on EMBL-EBI Ensembl
 * database and uses the Ensembl gene ID as the primary identifier. An Ensembl gene ID is
 * considered potential drug target if included in the canonical assembly or if present alternative
 * assemblies but encoding for a reviewed protein product according to the UniProt database.
 */
export type TargetAssociationTimeSeriesArgs = {
  aggregationTypes?: InputMaybe<Array<AggregationType>>;
  efoId: Scalars['String']['input'];
  endYear?: InputMaybe<Scalars['Int']['input']>;
  isDirect: Scalars['Boolean']['input'];
  page?: Page;
  startYear?: InputMaybe<Scalars['Int']['input']>;
};


/**
 * Core annotation for drug targets (gene/proteins). Targets are defined based on EMBL-EBI Ensembl
 * database and uses the Ensembl gene ID as the primary identifier. An Ensembl gene ID is
 * considered potential drug target if included in the canonical assembly or if present alternative
 * assemblies but encoding for a reviewed protein product according to the UniProt database.
 */
export type TargetBaselineExpressionArgs = {
  page?: Page;
};


/**
 * Core annotation for drug targets (gene/proteins). Targets are defined based on EMBL-EBI Ensembl
 * database and uses the Ensembl gene ID as the primary identifier. An Ensembl gene ID is
 * considered potential drug target if included in the canonical assembly or if present alternative
 * assemblies but encoding for a reviewed protein product according to the UniProt database.
 */
export type TargetCredibleSetsArgs = {
  page?: Page;
};


/**
 * Core annotation for drug targets (gene/proteins). Targets are defined based on EMBL-EBI Ensembl
 * database and uses the Ensembl gene ID as the primary identifier. An Ensembl gene ID is
 * considered potential drug target if included in the canonical assembly or if present alternative
 * assemblies but encoding for a reviewed protein product according to the UniProt database.
 */
export type TargetCredibleSetsViewArgs = {
  page?: Page;
  search?: InputMaybe<TargetCredibleSetsSearch>;
  sort?: Array<TargetCredibleSetsSort>;
  studyTypes?: Array<StudyType>;
};


/**
 * Core annotation for drug targets (gene/proteins). Targets are defined based on EMBL-EBI Ensembl
 * database and uses the Ensembl gene ID as the primary identifier. An Ensembl gene ID is
 * considered potential drug target if included in the canonical assembly or if present alternative
 * assemblies but encoding for a reviewed protein product according to the UniProt database.
 */
export type TargetDepMapEssentialityArgs = {
  page?: Page;
};


/**
 * Core annotation for drug targets (gene/proteins). Targets are defined based on EMBL-EBI Ensembl
 * database and uses the Ensembl gene ID as the primary identifier. An Ensembl gene ID is
 * considered potential drug target if included in the canonical assembly or if present alternative
 * assemblies but encoding for a reviewed protein product according to the UniProt database.
 */
export type TargetDrugAndClinicalCandidatesArgs = {
  page?: Page;
  search?: InputMaybe<ClinicalTargetSearch>;
  sort?: Array<ClinicalTargetSort>;
};


/**
 * Core annotation for drug targets (gene/proteins). Targets are defined based on EMBL-EBI Ensembl
 * database and uses the Ensembl gene ID as the primary identifier. An Ensembl gene ID is
 * considered potential drug target if included in the canonical assembly or if present alternative
 * assemblies but encoding for a reviewed protein product according to the UniProt database.
 */
export type TargetEvidenceViewsArgs = {
  efoIds: Array<Scalars['String']['input']>;
  enableIndirect?: Scalars['Boolean']['input'];
};


/**
 * Core annotation for drug targets (gene/proteins). Targets are defined based on EMBL-EBI Ensembl
 * database and uses the Ensembl gene ID as the primary identifier. An Ensembl gene ID is
 * considered potential drug target if included in the canonical assembly or if present alternative
 * assemblies but encoding for a reviewed protein product according to the UniProt database.
 */
export type TargetEvidencesArgs = {
  datasourceIds?: Array<Datasource>;
  efoIds: Array<Scalars['String']['input']>;
  page?: Page;
};


/**
 * Core annotation for drug targets (gene/proteins). Targets are defined based on EMBL-EBI Ensembl
 * database and uses the Ensembl gene ID as the primary identifier. An Ensembl gene ID is
 * considered potential drug target if included in the canonical assembly or if present alternative
 * assemblies but encoding for a reviewed protein product according to the UniProt database.
 */
export type TargetInteractionsArgs = {
  page?: Page;
  scoreThreshold?: InputMaybe<Scalars['Float']['input']>;
  sourceDatabase?: InputMaybe<InteractionSourceDatabase>;
};


/**
 * Core annotation for drug targets (gene/proteins). Targets are defined based on EMBL-EBI Ensembl
 * database and uses the Ensembl gene ID as the primary identifier. An Ensembl gene ID is
 * considered potential drug target if included in the canonical assembly or if present alternative
 * assemblies but encoding for a reviewed protein product according to the UniProt database.
 */
export type TargetLiteratureOcurrencesArgs = {
  additionalIds?: InputMaybe<Array<Scalars['String']['input']>>;
  endMonth?: InputMaybe<Scalars['Int']['input']>;
  endYear?: InputMaybe<Scalars['Int']['input']>;
  page?: Page;
  startMonth?: InputMaybe<Scalars['Int']['input']>;
  startYear?: InputMaybe<Scalars['Int']['input']>;
};


/**
 * Core annotation for drug targets (gene/proteins). Targets are defined based on EMBL-EBI Ensembl
 * database and uses the Ensembl gene ID as the primary identifier. An Ensembl gene ID is
 * considered potential drug target if included in the canonical assembly or if present alternative
 * assemblies but encoding for a reviewed protein product according to the UniProt database.
 */
export type TargetMousePhenotypesArgs = {
  page?: Page;
};


/**
 * Core annotation for drug targets (gene/proteins). Targets are defined based on EMBL-EBI Ensembl
 * database and uses the Ensembl gene ID as the primary identifier. An Ensembl gene ID is
 * considered potential drug target if included in the canonical assembly or if present alternative
 * assemblies but encoding for a reviewed protein product according to the UniProt database.
 */
export type TargetPharmacogenomicsArgs = {
  page?: Page;
  search?: InputMaybe<PharmacogenomicsSearch>;
  sort?: Array<PharmacogenomicsSort>;
};


/**
 * Core annotation for drug targets (gene/proteins). Targets are defined based on EMBL-EBI Ensembl
 * database and uses the Ensembl gene ID as the primary identifier. An Ensembl gene ID is
 * considered potential drug target if included in the canonical assembly or if present alternative
 * assemblies but encoding for a reviewed protein product according to the UniProt database.
 */
export type TargetSimilarEntitiesArgs = {
  additionalIds?: InputMaybe<Array<Scalars['String']['input']>>;
  entityNames?: InputMaybe<Array<Scalars['String']['input']>>;
  page?: Page;
  threshold?: InputMaybe<Scalars['Float']['input']>;
};


/**
 * Core annotation for drug targets (gene/proteins). Targets are defined based on EMBL-EBI Ensembl
 * database and uses the Ensembl gene ID as the primary identifier. An Ensembl gene ID is
 * considered potential drug target if included in the canonical assembly or if present alternative
 * assemblies but encoding for a reviewed protein product according to the UniProt database.
 */
export type TargetTranscriptsArgs = {
  canonical?: InputMaybe<Scalars['Boolean']['input']>;
  page?: Page;
};

/** A scored association between a disease and a target or vice versa. */
export type TargetAssociation = {
  __typename?: 'TargetAssociation';
  /** Association scores computed for every datasource (e.g., IMPC, ChEMBL, Gene2Phenotype). */
  datasourceScores: Array<Score>;
  /**
   * Association scores computed for every datatype (e.g., genetic association, literature),
   * combining the scores of the datasources in each datatype.
   */
  datatypeScores: Array<Score>;
  /**
   * A measure of how novel the target–disease association is, calculated based on the
   * accumulation of direct evidence over time.
   */
  novelty?: Maybe<Scalars['Float']['output']>;
  /**
   * Overall association score aggregated across all evidence types. A higher score indicates a
   * stronger association between target and disease. Scores are normalized to a range of 0-1.
   */
  score: Scalars['Float']['output'];
  /** Associated target entity. */
  target?: Maybe<Target>;
};

/** The result of a paginated query, containing the total number of items and the items. */
export type TargetAssociationPage = {
  __typename?: 'TargetAssociationPage';
  count: Scalars['Int']['output'];
  rows: Array<TargetAssociation>;
};

/** Target classification categories from ChEMBL. */
export type TargetClass = {
  __typename?: 'TargetClass';
  /** Unique identifier for the target class. */
  id: Scalars['Int']['output'];
  /** Label for the target class. */
  label: Scalars['String']['output'];
  /** Hierarchical level of the target class. */
  level: Scalars['String']['output'];
};

/**
 * A molQTL credible set, as shown in the target page's credible sets table.
 *
 * Rows are decoded by position, so field order must match the column order of the
 * `target_credible_sets` table. Update this struct if that table's columns change.
 */
export type TargetCredibleSet = {
  __typename?: 'TargetCredibleSet';
  beta?: Maybe<Scalars['Float']['output']>;
  biosampleId?: Maybe<Scalars['String']['output']>;
  /** Empty when the biosample is not in the biosample index. */
  biosampleName: Scalars['String']['output'];
  condition?: Maybe<Scalars['String']['output']>;
  /** Confidence level, from 0 (unknown) to 4 (highest). */
  confidence: Scalars['Int']['output'];
  credibleSetId: Scalars['String']['output'];
  fineMappingMethod: FineMappingMethod;
  isTransQtl: Scalars['Boolean']['output'];
  leadAlternateAllele: Scalars['String']['output'];
  leadChromosome: Chromosome;
  leadPosition: Scalars['Int']['output'];
  leadReferenceAllele: Scalars['String']['output'];
  leadVariantId: Scalars['String']['output'];
  /** Number of variants in the credible set. */
  locusSize: Scalars['Int']['output'];
  pValueExponent?: Maybe<Scalars['Int']['output']>;
  pValueMantissa?: Maybe<Scalars['Float']['output']>;
  studyId: Scalars['String']['output'];
  studyType: StudyType;
  targetId: Scalars['String']['output'];
};

/** The result of a paginated query, containing the total number of items and the items. */
export type TargetCredibleSetPage = {
  __typename?: 'TargetCredibleSetPage';
  count: Scalars['Int']['output'];
  rows: Array<TargetCredibleSet>;
};

/** Case-insensitive text search. */
export type TargetCredibleSetsSearch = {
  /** Fields to search in. Defaults to all of them. */
  fields?: Array<TargetCredibleSetsSearchField>;
  /** Text to look for. Matches if any of `fields` contains it. */
  text: Scalars['String']['input'];
};

/** Text fields that `search` can match against. */
export enum TargetCredibleSetsSearchField {
  BiosampleName = 'BIOSAMPLE_NAME',
  Condition = 'CONDITION',
  FineMappingMethod = 'FINE_MAPPING_METHOD',
  LeadVariantId = 'LEAD_VARIANT_ID',
  StudyId = 'STUDY_ID',
  StudyType = 'STUDY_TYPE'
}

/** Sort types. Contain the sort field and direction. */
export type TargetCredibleSetsSort = {
  /** The direction to sort in. */
  direction?: SortDirection;
  /** The field to sort by. */
  key: TargetCredibleSetsSortField;
};

/** Fields available for sorting. */
export enum TargetCredibleSetsSortField {
  Beta = 'BETA',
  /** Alphabetically by biosample (affected tissue/cell) name. */
  BiosampleName = 'BIOSAMPLE_NAME',
  /** Alphabetically. */
  Condition = 'CONDITION',
  /** By confidence level. */
  Confidence = 'CONFIDENCE',
  /** By fine-mapping method. */
  FineMappingMethod = 'FINE_MAPPING_METHOD',
  /** By chromosome, then position, then alleles. */
  LeadVariant = 'LEAD_VARIANT',
  /** Number of variants in the credible set. */
  LocusSize = 'LOCUS_SIZE',
  /** By exponent, then mantissa. */
  PValue = 'P_VALUE',
  /** Alphabetically by study ID. */
  Study = 'STUDY',
  /** Alphabetically by study type name. */
  StudyType = 'STUDY_TYPE'
}

/** The result of a paginated query, containing the total number of items and the items. */
export type TargetPage = {
  __typename?: 'TargetPage';
  count: Scalars['Int']['output'];
  rows: Array<Target>;
};

/** A target prioritisation factor. */
export type TargetPrioritisation = {
  __typename?: 'TargetPrioritisation';
  /** Key for the area of prioritisation. */
  key: Scalars['String']['output'];
  /** Score for the prioritisation factor. */
  value: Scalars['String']['output'];
};

/**
 * Target-specific properties used to prioritise targets for further investigation. Prioritisation
 * factors cover several areas around clinical precedence, tractability, do-ability, and safety of
 * the target. Values range from -1 (unfavourable/deprioritised) to 1 (favourable/prioritised).
 */
export type TargetPrioritisations = {
  __typename?: 'TargetPrioritisations';
  items: Array<TargetPrioritisation>;
};

/**
 * Tractability information for the target. Indicates the feasibility of targeting the gene/protein
 * with different therapeutic modalities.
 */
export type Tractability = {
  __typename?: 'Tractability';
  /** Tractability category label. */
  label: Scalars['String']['output'];
  /** Modality of the tractability assessment. */
  modality: Scalars['String']['output'];
  /** Tractability value assigned to the target (true indicates tractable). */
  value: Scalars['Boolean']['output'];
};

/** Ensembl transcript of a target gene, with protein, structure and exon annotations. */
export type Transcript = {
  __typename?: 'Transcript';
  /** AlphaFold structure prediction identifiers. */
  alphafoldIds: Array<Scalars['String']['output']>;
  /** Biotype classification of the transcript. */
  biotype: Scalars['String']['output'];
  /** Chromosome the transcript is located on. */
  chromosome: Scalars['String']['output'];
  /** Genomic end position of the transcript. */
  end: Scalars['Int']['output'];
  /** Exons of the transcript. */
  exons: Array<Exon>;
  /** Ensembl transcript flags, such as MANE select or APPRIS principal. */
  flags: Array<Flag>;
  /** Whether this is the Ensembl canonical transcript. */
  isEnsemblCanonical: Scalars['Boolean']['output'];
  /** Ensembl protein (translation) identifier. */
  proteinId?: Maybe<Scalars['String']['output']>;
  /** Genomic start position of the transcript. */
  start: Scalars['Int']['output'];
  /** Strand orientation of the transcript. */
  strand: Strand;
  /** Ensembl transcript identifier. */
  transcriptId: Scalars['String']['output'];
  /** Genomic position of the transcription start site. */
  transcriptionStartSite: Scalars['Int']['output'];
  /** UniProt isoform identifiers mapped to the transcript. */
  uniprotIsoformIds: Array<Scalars['String']['output']>;
  /** Reviewed (Swiss-Prot) UniProt accessions mapped to the transcript. */
  uniprotSwissprotIds: Array<Scalars['String']['output']>;
  /** Unreviewed (`TrEMBL`) UniProt accessions mapped to the transcript. */
  uniprotTremblIds: Array<Scalars['String']['output']>;
};

/** Predicted consequences on transcript context. */
export type TranscriptConsequence = {
  __typename?: 'TranscriptConsequence';
  /** Amino acid change caused by this variant on this gene. */
  aminoAcidChange?: Maybe<Scalars['String']['output']>;
  /** Affected codon in the transcript. */
  codons?: Maybe<Scalars['String']['output']>;
  /** Score assigned to transcript based on Ensembl VEP consequence. */
  consequenceScore: Scalars['Float']['output'];
  /** Distance of the variant from the transcript. */
  distanceFromFootprint: Scalars['Int']['output'];
  /** Distance of the variant from the transcription start site. */
  distanceFromTss: Scalars['Int']['output'];
  /** Ensembl VEP predicted impact of the variant on the transcript. */
  impact?: Maybe<Scalars['String']['output']>;
  /** Flagging if the transcript is the canonical transcript for the gene. */
  isEnsemblCanonical: Scalars['Boolean']['output'];
  /** Loss-of-function prediction based on LOFTEE. */
  lofteePrediction?: Maybe<Scalars['String']['output']>;
  /** The target (gene/protein) associated with the transcript. */
  target?: Maybe<Target>;
  /** Ensembl transcript identifier [bioregistry:ensembl]. */
  transcriptId?: Maybe<Scalars['String']['output']>;
  /** Index of the transcript in the list of transcripts around the gene. */
  transcriptIndex: Scalars['Int']['output'];
  /** Uniprot identifiers of the gene product [bioregistry:uniprot]. */
  uniprotAccessions: Array<Scalars['String']['output']>;
  /**
   * The sequence ontology term of the consequence of the variant based on Ensembl VEP in the
   * context of the transcript.
   */
  variantConsequences: Array<SequenceOntologyTerm>;
};

/** Sort types. Contain the sort field and direction. */
export type TranscriptConsequenceSort = {
  /** The direction to sort in. */
  direction?: SortDirection;
  /** The field to sort by. */
  key: TranscriptConsequenceSortField;
};

export enum TranscriptConsequenceSortField {
  /** Distance of the variant from the transcript. */
  DistanceFromFootprint = 'DISTANCE_FROM_FOOTPRINT',
  /** Distance of the variant from the transcription start site. */
  DistanceFromTss = 'DISTANCE_FROM_TSS',
  /** Approved gene symbol of the target (gene/protein) associated with the transcript. */
  TargetApprovedSymbol = 'TARGET_APPROVED_SYMBOL'
}

/** The result of a paginated query, containing the total number of items and the items. */
export type Transcripts = {
  __typename?: 'Transcripts';
  count: Scalars['Int']['output'];
  rows: Array<Transcript>;
};

/** Literature references associated with the clinical trial. */
export type TrialLiterature = {
  __typename?: 'TrialLiterature';
  /** PubMed identifier of the reference, when the source records one. */
  id: Scalars['String']['output'];
  /**
   * How the reference relates to the trial: RESULT and DERIVED report its outcome, BACKGROUND
   * is literature its authors cited.
   */
  referenceType: Scalars['String']['output'];
};

/** Lead sponsor associated with the clinical trial. */
export type TrialSponsor = {
  __typename?: 'TrialSponsor';
  /** Classification of the lead trial sponsor (e.g. INDUSTRY, NIH, OTHER). */
  agencyClass?: Maybe<Scalars['String']['output']>;
  /** Name of the lead sponsor associated with the clinical trial. */
  name?: Maybe<Scalars['String']['output']>;
};

/** Type of clinical study. */
export enum TrialStudyType {
  /** Expanded access. */
  ExpandedAccess = 'EXPANDED_ACCESS',
  /** Interventional. */
  Interventional = 'INTERVENTIONAL',
  /** Observational. */
  Observational = 'OBSERVATIONAL'
}

/** External resource link with an optional display name. */
export type Url = {
  __typename?: 'Url';
  /** Optional human-readable label for the URL. */
  niceName: Scalars['String']['output'];
  /** URL to the external resource. */
  url?: Maybe<Scalars['String']['output']>;
};

/**
 * Core variant information for all variants in the Platform.
 * Variants are included if any phenotypic information is available for the variant,
 * including GWAS or molQTL credible sets, ClinVar, Uniprot or ClinPGx.
 * The dataset includes variant metadata as well as variant effects derived from Ensembl VEP.
 */
export type Variant = {
  __typename?: 'Variant';
  /** Allele frequencies of the variant in different populations. */
  alleleFrequencies: Array<AlleleFrequency>;
  /** Alternate allele for the variant. */
  alternateAllele: Scalars['String']['output'];
  /** Chromosome on which the variant is located. */
  chromosome: Chromosome;
  /**
   * 95% credible sets for GWAS and molQTL studies that contain this variant. Credible sets
   * include all variants in the credible set (locus) as well as the fine-mapping method and
   * derived statistics.
   */
  credibleSets: CredibleSetPage;
  /**
   * Flat, sortable and searchable summary of the credible sets containing this variant, for
   * tables. Use `credibleSets` for the full credible sets with locus, L2G, colocalisation, etc.
   */
  credibleSetsView: VariantCredibleSetPage;
  /** Cross-references for the variant in different databases. */
  dbXrefs: Array<DbXref>;
  enhancerToGene: EnhancerToGenePage;
  /**
   * Target-disease evidence from all data sources where this variant supports the association.
   * Evidence entries report associations between targets (genes or proteins) and diseases or
   * phenotypes, scored according to confidence in the association.
   */
  evidences: EvidencePage;
  /** HGVS identifier of the variant. */
  hgvsId?: Maybe<Scalars['String']['output']>;
  /**
   * The sequence ontology term of the most severe consequence of the variant based on Ensembl
   * VEP.
   */
  mostSevereConsequence?: Maybe<SequenceOntologyTerm>;
  /**
   * Pharmacogenomics data linking this genetic variant to drug responses. Data is integrated
   * from sources including ClinPGx and describes how genetic variants influence individual drug
   * responses.
   */
  pharmacogenomics: PharmacogenomicsPage;
  /** Variant's position on the chromosome. */
  position: Scalars['Int']['output'];
  /**
   * Protein coding coordinates linking this variant to its amino acid-level consequences in
   * protein products. Describes variant consequences at the protein level including amino acid
   * changes and their positions.
   */
  proteinCodingCoordinates: ProteinCodingCoordinatesPage;
  /** Reference allele for the variant. */
  referenceAllele: Scalars['String']['output'];
  /** `RsIds` for the variant. */
  rsIds: Array<Scalars['String']['output']>;
  /** Predicted consequences on transcript context. */
  transcriptConsequences: Array<TranscriptConsequence>;
  /**
   * Paginated, sortable and searchable predicted consequences on transcript context, for
   * tables. Use `transcriptConsequences` for the full list as stored on the variant.
   */
  transcriptConsequencesView: VariantTranscriptConsequencePage;
  /** Short summary of the variant effect. */
  variantDescription: Scalars['String']['output'];
  /** List of predicted or measured effects of the variant based on various methods. */
  variantEffect: Array<VariantEffect>;
  /**
   * Unique identifier for the variant following schema:
   * {chromosome}-{position}-{referenceAllele}-{alternateAllele}.
   */
  variantId: Scalars['String']['output'];
};


/**
 * Core variant information for all variants in the Platform.
 * Variants are included if any phenotypic information is available for the variant,
 * including GWAS or molQTL credible sets, ClinVar, Uniprot or ClinPGx.
 * The dataset includes variant metadata as well as variant effects derived from Ensembl VEP.
 */
export type VariantCredibleSetsArgs = {
  filter?: InputMaybe<CredibleSetFilter>;
  page?: Page;
};


/**
 * Core variant information for all variants in the Platform.
 * Variants are included if any phenotypic information is available for the variant,
 * including GWAS or molQTL credible sets, ClinVar, Uniprot or ClinPGx.
 * The dataset includes variant metadata as well as variant effects derived from Ensembl VEP.
 */
export type VariantCredibleSetsViewArgs = {
  page?: Page;
  search?: InputMaybe<VariantCredibleSetsSearch>;
  sort?: Array<VariantCredibleSetsSort>;
  studyTypes: Array<StudyType>;
};


/**
 * Core variant information for all variants in the Platform.
 * Variants are included if any phenotypic information is available for the variant,
 * including GWAS or molQTL credible sets, ClinVar, Uniprot or ClinPGx.
 * The dataset includes variant metadata as well as variant effects derived from Ensembl VEP.
 */
export type VariantEnhancerToGeneArgs = {
  page?: Page;
  search?: InputMaybe<EnhancerToGeneSearch>;
  sort?: Array<EnhancerToGeneSort>;
};


/**
 * Core variant information for all variants in the Platform.
 * Variants are included if any phenotypic information is available for the variant,
 * including GWAS or molQTL credible sets, ClinVar, Uniprot or ClinPGx.
 * The dataset includes variant metadata as well as variant effects derived from Ensembl VEP.
 */
export type VariantEvidencesArgs = {
  datasourceIds?: Array<Datasource>;
  page?: Page;
};


/**
 * Core variant information for all variants in the Platform.
 * Variants are included if any phenotypic information is available for the variant,
 * including GWAS or molQTL credible sets, ClinVar, Uniprot or ClinPGx.
 * The dataset includes variant metadata as well as variant effects derived from Ensembl VEP.
 */
export type VariantPharmacogenomicsArgs = {
  page?: Page;
  search?: InputMaybe<PharmacogenomicsSearch>;
  sort?: Array<PharmacogenomicsSort>;
};


/**
 * Core variant information for all variants in the Platform.
 * Variants are included if any phenotypic information is available for the variant,
 * including GWAS or molQTL credible sets, ClinVar, Uniprot or ClinPGx.
 * The dataset includes variant metadata as well as variant effects derived from Ensembl VEP.
 */
export type VariantProteinCodingCoordinatesArgs = {
  page?: Page;
};


/**
 * Core variant information for all variants in the Platform.
 * Variants are included if any phenotypic information is available for the variant,
 * including GWAS or molQTL credible sets, ClinVar, Uniprot or ClinPGx.
 * The dataset includes variant metadata as well as variant effects derived from Ensembl VEP.
 */
export type VariantTranscriptConsequencesArgs = {
  sort?: Array<TranscriptConsequenceSort>;
};


/**
 * Core variant information for all variants in the Platform.
 * Variants are included if any phenotypic information is available for the variant,
 * including GWAS or molQTL credible sets, ClinVar, Uniprot or ClinPGx.
 * The dataset includes variant metadata as well as variant effects derived from Ensembl VEP.
 */
export type VariantTranscriptConsequencesViewArgs = {
  page?: Page;
  search?: InputMaybe<VariantTranscriptConsequencesSearch>;
  sort?: Array<VariantTranscriptConsequencesSort>;
};

/**
 * Genetic variants influencing individual drug responses. Pharmacogenetics data is integrated from
 * sources including Pharmacogenomics Knowledgebase (`PharmGKB`).
 */
export type VariantAnnotation = {
  __typename?: 'VariantAnnotation';
  /** Allele or genotype in the base case. */
  baseAlleleOrGenotype?: Maybe<Scalars['String']['output']>;
  /** Allele or genotype in the comparison case. */
  comparisonAlleleOrGenotype?: Maybe<Scalars['String']['output']>;
  /** Indicates in which direction the genetic variant increases or decreases drug response. */
  directionality?: Maybe<Scalars['String']['output']>;
  /** Allele observed effect. */
  effect?: Maybe<Scalars['String']['output']>;
  /** Summary of the impact of the allele on the drug response. */
  effectDescription?: Maybe<Scalars['String']['output']>;
  /** Type of effect. */
  effectType?: Maybe<Scalars['String']['output']>;
  /** Entity affected by the effect. */
  entity?: Maybe<Scalars['String']['output']>;
  /** PubMed identifier (PMID) of the literature entry. */
  literature?: Maybe<Scalars['String']['output']>;
};

/**
 * Rows are decoded by position, so field order must match the column order of the
 * `variant_credible_sets` table. Update this struct if that table's columns change.
 */
export type VariantCredibleSet = {
  __typename?: 'VariantCredibleSet';
  beta?: Maybe<Scalars['Float']['output']>;
  biosampleId?: Maybe<Scalars['String']['output']>;
  biosampleName?: Maybe<Scalars['String']['output']>;
  condition?: Maybe<Scalars['String']['output']>;
  /** Confidence level, from 0 (unknown) to 4 (highest). */
  confidence: Scalars['Int']['output'];
  credibleSetId: Scalars['String']['output'];
  diseaseTherapeuticAreas: Array<VariantCredibleSetDisease>;
  diseases: Array<VariantCredibleSetDisease>;
  fineMappingMethod: FineMappingMethod;
  isTransQtl: Scalars['Boolean']['output'];
  leadAlternateAllele: Scalars['String']['output'];
  leadChromosome: Chromosome;
  leadPosition: Scalars['Int']['output'];
  leadReferenceAllele: Scalars['String']['output'];
  leadVariantId: Scalars['String']['output'];
  locusSize: Scalars['Int']['output'];
  pValueExponent?: Maybe<Scalars['Int']['output']>;
  pValueMantissa?: Maybe<Scalars['Float']['output']>;
  posteriorProbability: Scalars['Float']['output'];
  studyId: Scalars['String']['output'];
  studyTargetApprovedSymbol?: Maybe<Scalars['String']['output']>;
  studyTargetId?: Maybe<Scalars['String']['output']>;
  studyType: StudyType;
  topL2GApprovedSymbol?: Maybe<Scalars['String']['output']>;
  topL2GGeneId?: Maybe<Scalars['String']['output']>;
  topL2GScore?: Maybe<Scalars['Float']['output']>;
  traitFromSource: Scalars['String']['output'];
  variantId: Scalars['String']['output'];
};

/** A disease (or therapeutic area) linked to a credible set. */
export type VariantCredibleSetDisease = {
  __typename?: 'VariantCredibleSetDisease';
  id: Scalars['String']['output'];
  name: Scalars['String']['output'];
};

/** The result of a paginated query, containing the total number of items and the items. */
export type VariantCredibleSetPage = {
  __typename?: 'VariantCredibleSetPage';
  count: Scalars['Int']['output'];
  rows: Array<VariantCredibleSet>;
};

/** Case-insensitive text search. */
export type VariantCredibleSetsSearch = {
  /** Fields to search in. Defaults to all of them. */
  fields?: Array<VariantCredibleSetsSearchField>;
  /** Text to look for. Matches if any of `fields` contains it. */
  text: Scalars['String']['input'];
};

/**
 * Text fields that `search` can match against.
 *
 * Leaves out `variantId` (the same on every row) and the alleles (single letters
 * that would match almost every search).
 */
export enum VariantCredibleSetsSearchField {
  BiosampleId = 'BIOSAMPLE_ID',
  BiosampleName = 'BIOSAMPLE_NAME',
  Condition = 'CONDITION',
  CredibleSetId = 'CREDIBLE_SET_ID',
  DiseaseIds = 'DISEASE_IDS',
  DiseaseNames = 'DISEASE_NAMES',
  FineMappingMethod = 'FINE_MAPPING_METHOD',
  LeadVariantId = 'LEAD_VARIANT_ID',
  StudyId = 'STUDY_ID',
  StudyTargetApprovedSymbol = 'STUDY_TARGET_APPROVED_SYMBOL',
  StudyTargetId = 'STUDY_TARGET_ID',
  TopL2GApprovedSymbol = 'TOP_L2G_APPROVED_SYMBOL',
  TraitFromSource = 'TRAIT_FROM_SOURCE'
}

/** Sort types. Contain the sort field and direction. */
export type VariantCredibleSetsSort = {
  /** The direction to sort in. */
  direction?: SortDirection;
  /** The field to sort by. */
  key: VariantCredibleSetsSortField;
};

/** Fields available for sorting. */
export enum VariantCredibleSetsSortField {
  Beta = 'BETA',
  CredibleSetSize = 'CREDIBLE_SET_SIZE',
  LeadVariant = 'LEAD_VARIANT',
  PosteriorProbability = 'POSTERIOR_PROBABILITY',
  PValue = 'P_VALUE',
  TopL2GScore = 'TOP_L2G_SCORE'
}

/** Predicted or measured effect of the variant based on various methods. */
export type VariantEffect = {
  __typename?: 'VariantEffect';
  /** Textual assessment of the variant effect. */
  assessment?: Maybe<Scalars['String']['output']>;
  /** Flagging if the variant effect is considered pathogenic. */
  assessmentFlag?: Maybe<Scalars['String']['output']>;
  /** Method name used to predict the effect of the variant. */
  method?: Maybe<Scalars['String']['output']>;
  /** Variant effect normalised between -1 and 1. */
  normalisedScore?: Maybe<Scalars['Float']['output']>;
  /** Score of the variant effect. */
  score?: Maybe<Scalars['Float']['output']>;
  /** The target (gene/protein) on which the variant effect is interpreted. */
  target?: Maybe<Target>;
};

/** The result of a paginated query, containing the total number of items and the items. */
export type VariantPage = {
  __typename?: 'VariantPage';
  count: Scalars['Int']['output'];
  rows: Array<Variant>;
};

/**
 * Predicted consequence of a variant on one transcript.
 *
 * Field order must match the column list in `variant_transcript_consequences.sql`.
 */
export type VariantTranscriptConsequence = {
  __typename?: 'VariantTranscriptConsequence';
  /** Amino acid change caused by this variant on this gene. */
  aminoAcidChange?: Maybe<Scalars['String']['output']>;
  /** Affected codon in the transcript. */
  codons?: Maybe<Scalars['String']['output']>;
  /** Score assigned to transcript based on Ensembl VEP consequence. */
  consequenceScore: Scalars['Float']['output'];
  /** Distance of the variant from the transcript. */
  distanceFromFootprint: Scalars['Int']['output'];
  /** Distance of the variant from the transcription start site. */
  distanceFromTss: Scalars['Int']['output'];
  /** Ensembl VEP predicted impact of the variant on the transcript. */
  impact?: Maybe<Scalars['String']['output']>;
  /** Flagging if the transcript is the canonical transcript for the gene. */
  isEnsemblCanonical: Scalars['Boolean']['output'];
  /** Loss-of-function prediction based on LOFTEE. */
  lofteePrediction?: Maybe<Scalars['String']['output']>;
  /** The target (gene/protein) associated with the transcript. */
  target?: Maybe<Target>;
  /** Ensembl transcript identifier [bioregistry:ensembl]. */
  transcriptId?: Maybe<Scalars['String']['output']>;
  /** Index of the transcript in the list of transcripts around the gene. */
  transcriptIndex: Scalars['Int']['output'];
  /** Uniprot identifiers of the gene product [bioregistry:uniprot]. */
  uniprotAccessions: Array<Scalars['String']['output']>;
  /**
   * The sequence ontology terms of the consequence of the variant based on Ensembl VEP in the
   * context of the transcript.
   */
  variantConsequences: Array<SequenceOntologyTerm>;
  /** Variant identifier in CHROM_POS_REF_ALT notation. */
  variantId: Scalars['String']['output'];
};

/** The result of a paginated query, containing the total number of items and the items. */
export type VariantTranscriptConsequencePage = {
  __typename?: 'VariantTranscriptConsequencePage';
  count: Scalars['Int']['output'];
  rows: Array<VariantTranscriptConsequence>;
};

/** Case-insensitive text search. */
export type VariantTranscriptConsequencesSearch = {
  /** Fields to search in. Defaults to all of them. */
  fields?: Array<VariantTranscriptConsequencesSearchField>;
  /** Text to look for. Matches if any of `fields` contains it. */
  text: Scalars['String']['input'];
};

/** Text fields that `search` can match against. */
export enum VariantTranscriptConsequencesSearchField {
  Impact = 'IMPACT',
  TargetApprovedSymbol = 'TARGET_APPROVED_SYMBOL',
  VariantConsequenceLabels = 'VARIANT_CONSEQUENCE_LABELS'
}

/** Sort types. Contain the sort field and direction. */
export type VariantTranscriptConsequencesSort = {
  /** The direction to sort in. */
  direction?: SortDirection;
  /** The field to sort by. */
  key: VariantTranscriptConsequencesSortField;
};

/** Fields available for sorting. */
export enum VariantTranscriptConsequencesSortField {
  /** Distance of the variant from the transcript. */
  DistanceFromFootprint = 'DISTANCE_FROM_FOOTPRINT',
  /** Distance of the variant from the transcription start site. */
  DistanceFromTss = 'DISTANCE_FROM_TSS',
  /** Approved gene symbol of the target. Rows without a target come last. */
  TargetApprovedSymbol = 'TARGET_APPROVED_SYMBOL',
  TranscriptIndex = 'TRANSCRIPT_INDEX'
}

/** Version information for the API and its underlying data sources. */
export type Version = {
  __typename?: 'Version';
  /** Month of the version, e.g. `06`. */
  month: Scalars['String']['output'];
  /**
   * Revision of the version, e.g. `0`. This field is optional for data releases and may be
   * omitted, but not for the API version, which always has a revision even if it is `0`.
   */
  revision: Scalars['String']['output'];
  /** Year of the version, e.g. `23`. */
  year: Scalars['String']['output'];
};

export type InteractionsSectionQueryVariables = Exact<{
  ensgId: Scalars['String']['input'];
  sourceDatabase?: InputMaybe<InteractionSourceDatabase>;
  index?: InputMaybe<Scalars['Int']['input']>;
  size?: InputMaybe<Scalars['Int']['input']>;
  scoreThreshold?: InputMaybe<Scalars['Float']['input']>;
}>;


export type InteractionsSectionQuery = { __typename?: 'Query', target?: { __typename?: 'Target', id: string, interactions: { __typename?: 'InteractionPage', count: number, rows: Array<{ __typename?: 'Interaction', score?: number | null, targetB?: { __typename?: 'Target', id: string } | null }> } } | null };

export type GeneEnrichmentAnalysisDiseaseAssociationsQueryVariables = Exact<{
  efoId: Scalars['String']['input'];
  index: Scalars['Int']['input'];
  size: Scalars['Int']['input'];
  sort: AssociationSort;
  datasourcePolicyOverrides: Array<DatasourcePolicyOverride> | DatasourcePolicyOverride;
  rowsFilter: Array<Scalars['String']['input']> | Scalars['String']['input'];
  facetFilters: Array<Scalars['String']['input']> | Scalars['String']['input'];
  entitySearch?: InputMaybe<Scalars['String']['input']>;
}>;


export type GeneEnrichmentAnalysisDiseaseAssociationsQuery = { __typename?: 'Query', disease?: { __typename?: 'Disease', id: string, name: string, associatedTargets: { __typename?: 'TargetAssociationPage', count: number, rows: Array<{ __typename?: 'TargetAssociation', score: number, target?: { __typename?: 'Target', id: string, approvedSymbol: string, approvedName: string, prioritisation: { __typename?: 'TargetPrioritisations', items: Array<{ __typename?: 'TargetPrioritisation', key: string, value: string }> } } | null, datasourceScores: Array<{ __typename?: 'Score', score: number, componentId: string }> }> } } | null };

export type CredibleSetPageQueryVariables = Exact<{
  credibleSetId: Scalars['String']['input'];
}>;


export type CredibleSetPageQuery = { __typename?: 'Query', credibleSet?: { __typename?: 'CredibleSet', credibleSetId: string, leadVariant?: { __typename?: 'Variant', variantId: string, referenceAllele: string, alternateAllele: string } | null, study?: { __typename?: 'Study', id: string, studyType: StudyType } | null } | null };

export type CredibleSetProfileHeaderFragment = { __typename?: 'CredibleSet', leadPValueMantissa?: number | null, leadPValueExponent?: number | null, leadBeta?: number | null, leadStandardError?: number | null, leadEffectAlleleFrequency?: number | null, qualityControls: Array<string>, fineMappingMethod: FineMappingMethod, purityMinR2?: number | null, locusStart: number, locusEnd: number, confidence: number, locus: { __typename?: 'LocusPage', count: number, rows: Array<{ __typename?: 'Locus', posteriorProbability: number, pValueMantissa?: number | null, pValueExponent?: number | null, reportedBeta?: number | null, reportedStandardError?: number | null }> }, leadVariant?: { __typename?: 'Variant', variantId: string, chromosome: Chromosome, position: number, rsIds: Array<string> } | null, study?: { __typename?: 'Study', id: string, projectId: string, publicationFirstAuthor?: string | null, publicationDate?: string | null, traitFromSource: string, publicationJournal?: string | null, pubmedId?: string | null, nSamples?: number | null, cohorts: Array<string>, initialSampleSize?: string | null, studyType: StudyType, hasSumstats?: boolean | null, analysisFlags: Array<string>, diseases: Array<{ __typename?: 'Disease', id: string, name: string }>, backgroundTraits: Array<{ __typename?: 'Disease', id: string, name: string }>, target?: { __typename?: 'Target', id: string, approvedSymbol: string } | null, biosample?: { __typename?: 'Biosample', biosampleId: string, biosampleName: string } | null, SumstatQCValues: Array<{ __typename?: 'SumStatQC', QCCheckName: string, QCCheckValue: number }>, ldPopulationStructure: Array<{ __typename?: 'LdPopulationStructure', ldPopulation: string, relativeSampleSize?: number | null }> } | null };

export type DiseaseAssociationsQueryVariables = Exact<{
  id: Scalars['String']['input'];
  index: Scalars['Int']['input'];
  size: Scalars['Int']['input'];
  sort: AssociationSort;
  datasourcePolicyOverrides: Array<DatasourcePolicyOverride> | DatasourcePolicyOverride;
  rowsFilter: Array<Scalars['String']['input']> | Scalars['String']['input'];
  facetFilters: Array<Scalars['String']['input']> | Scalars['String']['input'];
  entitySearch?: InputMaybe<Scalars['String']['input']>;
}>;


export type DiseaseAssociationsQuery = { __typename?: 'Query', disease?: { __typename?: 'Disease', id: string, name: string, associatedTargets: { __typename?: 'TargetAssociationPage', count: number, rows: Array<{ __typename?: 'TargetAssociation', score: number, target?: { __typename?: 'Target', id: string, approvedSymbol: string, approvedName: string, prioritisation: { __typename?: 'TargetPrioritisations', items: Array<{ __typename?: 'TargetPrioritisation', key: string, value: string }> } } | null, datasourceScores: Array<{ __typename?: 'Score', score: number, componentId: string }> }> } } | null };

export type DiseasePageQueryVariables = Exact<{
  efoId: Scalars['String']['input'];
}>;


export type DiseasePageQuery = { __typename?: 'Query', disease?: { __typename?: 'Disease', id: string, name: string, dbXRefs: Array<string> } | null };

export type DiseaseProfileHeaderFragment = { __typename?: 'Disease', description?: string | null, synonyms: Array<{ __typename?: 'DiseaseSynonym', relation: string, terms: Array<string | null> }> };

export type DrugPageQueryVariables = Exact<{
  chemblId: Scalars['String']['input'];
}>;


export type DrugPageQuery = { __typename?: 'Query', drug?: { __typename?: 'Drug', id: string, name: string, crossReferences: Array<{ __typename?: 'DrugReferences', source: string, ids: Array<string> }> } | null };

export type DrugProfileHeaderFragment = { __typename?: 'Drug', description?: string | null, drugType: string, maximumClinicalStage: string, synonyms: Array<{ __typename?: 'DrugLabelAndSource', label: string, source: string }>, parentMolecule?: { __typename?: 'Drug', id: string, name: string } | null, childMolecules: Array<{ __typename?: 'Drug', id: string, name: string }>, tradeNames: Array<{ __typename?: 'DrugLabelAndSource', label: string, source: string }> };

export type EvidencePageQueryVariables = Exact<{
  ensgId: Scalars['String']['input'];
  efoId: Scalars['String']['input'];
}>;


export type EvidencePageQuery = { __typename?: 'Query', target?: { __typename?: 'Target', id: string, approvedSymbol: string } | null, disease?: { __typename?: 'Disease', id: string, name: string } | null };

export type StudyPageQueryVariables = Exact<{
  studyId: Scalars['String']['input'];
}>;


export type StudyPageQuery = { __typename?: 'Query', study?: { __typename?: 'Study', id: string, studyType: StudyType, projectId: string, diseases: Array<{ __typename?: 'Disease', id: string, name: string }> } | null };

export type StudyProfileHeaderFragment = { __typename?: 'Study', studyType: StudyType, publicationFirstAuthor?: string | null, publicationDate?: string | null, publicationJournal?: string | null, pubmedId?: string | null, traitFromSource: string, projectId: string, nSamples?: number | null, initialSampleSize?: string | null, nCases?: number | null, nControls?: number | null, cohorts: Array<string>, hasSumstats?: boolean | null, qualityControls: Array<string>, analysisFlags: Array<string>, condition?: string | null, backgroundTraits: Array<{ __typename?: 'Disease', id: string, name: string }>, diseases: Array<{ __typename?: 'Disease', id: string, name: string }>, target?: { __typename?: 'Target', id: string, approvedSymbol: string } | null, ldPopulationStructure: Array<{ __typename?: 'LdPopulationStructure', ldPopulation: string, relativeSampleSize?: number | null }>, SumstatQCValues: Array<{ __typename?: 'SumStatQC', QCCheckName: string, QCCheckValue: number }>, biosample?: { __typename?: 'Biosample', biosampleId: string, biosampleName: string } | null };

export type TargetAssociationsQueryVariables = Exact<{
  id: Scalars['String']['input'];
  index: Scalars['Int']['input'];
  size: Scalars['Int']['input'];
  sort: AssociationSort;
  datasourcePolicyOverrides: Array<DatasourcePolicyOverride> | DatasourcePolicyOverride;
  rowsFilter: Array<Scalars['String']['input']> | Scalars['String']['input'];
  facetFilters: Array<Scalars['String']['input']> | Scalars['String']['input'];
  entitySearch?: InputMaybe<Scalars['String']['input']>;
  includeMeasurements: Scalars['Boolean']['input'];
}>;


export type TargetAssociationsQuery = { __typename?: 'Query', target?: { __typename?: 'Target', id: string, approvedSymbol: string, associatedDiseases: { __typename?: 'DiseaseAssociationPage', count: number, rows: Array<{ __typename?: 'DiseaseAssociation', score: number, disease?: { __typename?: 'Disease', id: string, name: string } | null, datasourceScores: Array<{ __typename?: 'Score', score: number, componentId: string }> }> } } | null };

export type TargetPageQueryVariables = Exact<{
  ensgId: Scalars['String']['input'];
}>;


export type TargetPageQuery = { __typename?: 'Query', target?: { __typename?: 'Target', id: string, approvedSymbol: string, approvedName: string, proteinIds: Array<{ __typename?: 'IdAndSource', id: string, source: string }>, dbXrefs: Array<{ __typename?: 'IdAndSource', id: string, source: string }> } | null };

export type TargetProfileHeaderFragment = { __typename?: 'Target', functionDescriptions: Array<string>, isEssential?: boolean | null, synonyms: Array<{ __typename?: 'LabelSource', label: string, source: string }>, genomicLocation: { __typename?: 'GenomicLocation', chromosome: string, start: number, end: number, strand: Strand }, canonicalTranscript: { __typename?: 'CanonicalTranscript', chromosome: string, start: number, end: number, strand: Strand } };

export type VariantProfileHeaderFragment = { __typename?: 'Variant', chromosome: Chromosome, position: number, referenceAllele: string, alternateAllele: string, variantDescription: string, alleleFrequencies: Array<{ __typename?: 'AlleleFrequency', populationName?: string | null, alleleFrequency?: number | null }>, mostSevereConsequence?: { __typename?: 'SequenceOntologyTerm', id: string, label: string } | null };

export type VariantPageQueryVariables = Exact<{
  variantId: Scalars['String']['input'];
}>;


export type VariantPageQuery = { __typename?: 'Query', variant?: { __typename?: 'Variant', chromosome: Chromosome, position: number, referenceAllele: string, alternateAllele: string, dbXrefs: Array<{ __typename?: 'DbXref', id?: string | null, source?: string | null }> } | null };

export type CredibleSetGenomicRegionQueryVariables = Exact<{
  credibleSetId: Scalars['String']['input'];
  size: Scalars['Int']['input'];
  index: Scalars['Int']['input'];
}>;


export type CredibleSetGenomicRegionQuery = { __typename?: 'Query', credibleSet?: { __typename?: 'CredibleSet', credibleSetId: string, leadVariant?: { __typename?: 'Variant', chromosome: Chromosome, position: number, referenceAllele: string, alternateAllele: string, id: string } | null, locus: { __typename?: 'LocusPage', count: number, rows: Array<{ __typename?: 'Locus', logBayesFactor?: number | null, posteriorProbability: number, pValueMantissa?: number | null, pValueExponent?: number | null, reportedBeta?: number | null, reportedStandardError?: number | null, r2Overall?: number | null, variant?: { __typename?: 'Variant', chromosome: Chromosome, position: number, referenceAllele: string, alternateAllele: string, id: string, mostSevereConsequence?: { __typename?: 'SequenceOntologyTerm', id: string, label: string } | null } | null }> }, l2GPredictions: { __typename?: 'L2GPredictionPage', count: number, rows: Array<{ __typename?: 'L2Gprediction', score: number, shapBaseValue: number, features: Array<{ __typename?: 'L2Gfeature', shapValue: number, value: number, name: string }>, target?: { __typename?: 'Target', id: string, approvedSymbol: string, genomicLocation: { __typename?: 'GenomicLocation', chromosome: string, start: number, end: number } } | null }> } } | null };

export type CredibleSetGenomicRegionRegionTargetsQueryVariables = Exact<{
  chromosome: Chromosome;
  start: Scalars['Int']['input'];
  end: Scalars['Int']['input'];
}>;


export type CredibleSetGenomicRegionRegionTargetsQuery = { __typename?: 'Query', region: { __typename?: 'Region', targets: { __typename?: 'TargetPage', count: number, rows: Array<{ __typename?: 'Target', id: string, approvedSymbol: string, biotype: string, genomicLocation: { __typename?: 'GenomicLocation', start: number, end: number, strand: Strand }, transcripts: { __typename?: 'Transcripts', rows: Array<{ __typename?: 'Transcript', start: number, end: number, isEnsemblCanonical: boolean, exons: Array<{ __typename?: 'Exon', start: number, end: number }> }> } }> } } };

export type CredibleSetGenomicRegionSummaryFragment = { __typename?: 'CredibleSet', l2GPredictions: { __typename?: 'L2GPredictionPage', count: number } };

export type CredibleSetEnhancerToGenePredictionsQueryVariables = Exact<{
  credibleSetId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
  sort?: Array<EnhancerToGeneSort> | EnhancerToGeneSort;
  search?: InputMaybe<EnhancerToGeneSearch>;
}>;


export type CredibleSetEnhancerToGenePredictionsQuery = { __typename?: 'Query', credibleSet?: { __typename?: 'CredibleSet', credibleSetId: string, leadVariant?: { __typename?: 'Variant', variantId: string, referenceAllele: string, alternateAllele: string, enhancerToGene: { __typename?: 'EnhancerToGenePage', count: number, rows: Array<{ __typename?: 'EnhancerToGene', chromosome: Chromosome, start: number, end: number, pmid: string, biosampleFromSourceId?: string | null, score: number, datasourceId: string, distanceToTss: number, studyId: string, intervalType: string, target?: { __typename?: 'Target', id: string, approvedSymbol: string, approvedName: string } | null, biosample?: { __typename?: 'Biosample', biosampleId: string, biosampleName: string } | null, resourceScore: Array<{ __typename?: 'ResourceScore', name: string, value: number }> }> } } | null } | null };

export type CredibleSetEnhancerToGenePredictionsSummaryFragment = { __typename?: 'CredibleSet', leadVariant?: { __typename?: 'Variant', enhancerToGene: { __typename?: 'EnhancerToGenePage', count: number } } | null };

export type GwasColocQueryVariables = Exact<{
  credibleSetId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
  sort?: Array<CredibleSetColocalisationsSort> | CredibleSetColocalisationsSort;
  search?: InputMaybe<CredibleSetColocalisationsSearch>;
}>;


export type GwasColocQuery = { __typename?: 'Query', credibleSet?: { __typename?: 'CredibleSet', credibleSetId: string, colocalisationView: { __typename?: 'CredibleSetColocalisationPage', count: number, rows: Array<{ __typename?: 'CredibleSetColocalisation', otherCredibleSetId: string, studyId: string, projectId: string, traitFromSource: string, publicationFirstAuthor?: string | null, leadVariantId: string, leadReferenceAllele?: string | null, leadAlternateAllele?: string | null, pValueMantissa?: number | null, pValueExponent?: number | null, numberColocalisingVariants: number, colocalisationMethod: string, h3: number, h4: number, clpp: number, betaRatioSignAverage?: number | null }> } } | null };

export type GwasColocSummaryFragment = { __typename?: 'CredibleSet', colocalisationView: { __typename?: 'CredibleSetColocalisationPage', count: number } };

export type Locus2GeneQueryVariables = Exact<{
  credibleSetId: Scalars['String']['input'];
  page?: InputMaybe<Page>;
}>;


export type Locus2GeneQuery = { __typename?: 'Query', credibleSet?: { __typename?: 'CredibleSet', credibleSetId: string, l2GPredictions: { __typename?: 'L2GPredictionPage', count: number, rows: Array<{ __typename?: 'L2Gprediction', shapBaseValue: number, score: number, features: Array<{ __typename?: 'L2Gfeature', shapValue: number, value: number, name: string }>, target?: { __typename?: 'Target', id: string, approvedSymbol: string } | null }> } } | null };

export type Locus2GeneQueryFragment = { __typename?: 'CredibleSet', l2GPredictions: { __typename?: 'L2GPredictionPage', count: number } };

export type MolQtlColocQueryVariables = Exact<{
  credibleSetId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
  sort?: Array<CredibleSetColocalisationsSort> | CredibleSetColocalisationsSort;
  search?: InputMaybe<CredibleSetColocalisationsSearch>;
}>;


export type MolQtlColocQuery = { __typename?: 'Query', credibleSet?: { __typename?: 'CredibleSet', credibleSetId: string, molqtlcolocalisation: { __typename?: 'CredibleSetColocalisationPage', count: number, rows: Array<{ __typename?: 'CredibleSetColocalisation', otherCredibleSetId: string, studyId: string, studyType: StudyType, isTransQtl: boolean, targetId?: string | null, targetApprovedSymbol?: string | null, biosampleId?: string | null, biosampleName?: string | null, condition?: string | null, leadVariantId: string, leadReferenceAllele?: string | null, leadAlternateAllele?: string | null, pValueMantissa?: number | null, pValueExponent?: number | null, numberColocalisingVariants: number, colocalisationMethod: string, h3: number, h4: number, clpp: number, betaRatioSignAverage?: number | null }> } } | null };

export type MolQtlColocSummaryFragment = { __typename?: 'CredibleSet', molqtlcolocalisation: { __typename?: 'CredibleSetColocalisationPage', count: number } };

export type VariantsQueryVariables = Exact<{
  credibleSetId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
  sort?: Array<CredibleSetVariantsSort> | CredibleSetVariantsSort;
  search?: InputMaybe<CredibleSetVariantsSearch>;
}>;


export type VariantsQuery = { __typename?: 'Query', credibleSet?: { __typename?: 'CredibleSet', credibleSetId: string, locusView: { __typename?: 'CredibleSetVariantPage', count: number, rows: Array<{ __typename?: 'CredibleSetVariant', variantId: string, referenceAllele: string, alternateAllele: string, mostSevereConsequenceId?: string | null, mostSevereConsequenceLabel?: string | null, logBayesFactor?: number | null, posteriorProbability: number, pValueMantissa?: number | null, pValueExponent?: number | null, reportedBeta?: number | null, reportedStandardError?: number | null, r2Overall?: number | null, sampleSize?: number | null, effectAlleleFrequency?: number | null, conditionalBeta?: number | null, conditionalStandardError?: number | null, rescaledAbsBeta?: number | null, rescaledStandardError?: number | null, rescaledDirection?: number | null }> } } | null };

export type VariantsSummaryFragment = { __typename?: 'CredibleSet', locusSize: number, locusView: { __typename?: 'CredibleSetVariantPage', count: number } };

export type DiseaseBibliographyQueryVariables = Exact<{
  id: Scalars['String']['input'];
  ids?: InputMaybe<Array<Scalars['String']['input']> | Scalars['String']['input']>;
  startYear?: InputMaybe<Scalars['Int']['input']>;
  startMonth?: InputMaybe<Scalars['Int']['input']>;
  endYear?: InputMaybe<Scalars['Int']['input']>;
  endMonth?: InputMaybe<Scalars['Int']['input']>;
  threshold?: InputMaybe<Scalars['Float']['input']>;
  size?: Scalars['Int']['input'];
  entityNames?: InputMaybe<Array<Scalars['String']['input']> | Scalars['String']['input']>;
  index?: Scalars['Int']['input'];
  pageSize?: Scalars['Int']['input'];
}>;


export type DiseaseBibliographyQuery = { __typename?: 'Query', disease?: { __typename?: 'Disease', id: string, name: string, similarEntities: { __typename?: 'SimilarEntityPage', count: number, rows: Array<{ __typename?: 'Similarity', score: number, id: string, object?: { __typename?: 'Disease', id: string, name: string } | { __typename?: 'Drug', id: string, name: string } | { __typename?: 'Target', id: string, approvedSymbol: string } | null }> }, literatureOcurrences: { __typename?: 'PublicationPage', count: number, stats: { __typename?: 'PublicationStats', earliestPubDate: number }, rows: Array<{ __typename?: 'Publication', pmid: string, pmcid?: string | null, publicationDate: string }> } } | null };

export type DiseaseBibliography = { __typename?: 'Disease', literatureOcurrences: { __typename?: 'PublicationPage', count: number } };

export type DrugsQueryVariables = Exact<{
  efoId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
  sort?: Array<ClinicalIndicationSort> | ClinicalIndicationSort;
  search?: InputMaybe<ClinicalIndicationSearch>;
}>;


export type DrugsQuery = { __typename?: 'Query', disease?: { __typename?: 'Disease', name: string, drugAndClinicalCandidates: { __typename?: 'ClinicalIndicationPage', count: number, rows: Array<{ __typename?: 'ClinicalIndication', id: string, maxClinicalStage: string, drug: { __typename?: 'Drug', id: string, name: string }, clinicalReports: Array<{ __typename?: 'ClinicalReport', id: string }> }> } } | null };

export type DrugsSummaryFragment = { __typename?: 'Disease', drugAndClinicalCandidates: { __typename?: 'ClinicalIndicationPage', count: number } };

export type GwasStudiesQueryVariables = Exact<{
  diseaseIds: Array<Scalars['String']['input']> | Scalars['String']['input'];
  size?: Scalars['Int']['input'];
  index?: Scalars['Int']['input'];
  sort?: Array<DiseaseStudiesSort> | DiseaseStudiesSort;
  search?: InputMaybe<DiseaseStudiesSearch>;
}>;


export type GwasStudiesQuery = { __typename?: 'Query', studies: { __typename?: 'DiseasePage', studiesView: { __typename?: 'DiseaseStudyPage', count: number, rows: Array<{ __typename?: 'DiseaseStudy', id: string, projectId: string, traitFromSource: string, publicationFirstAuthor?: string | null, publicationDate?: string | null, publicationJournal?: string | null, nSamples?: number | null, cohorts: Array<string>, pubmedId?: string | null, credibleSetsCount: number, ldPopulationStructure: Array<{ __typename?: 'LdPopulationStructure', ldPopulation: string, relativeSampleSize?: number | null }> }> } } };

export type OtProjectsQueryVariables = Exact<{
  efoId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
}>;


export type OtProjectsQuery = { __typename?: 'Query', disease?: { __typename?: 'Disease', id: string, otarProjects: { __typename?: 'ProjectPage', count: number, rows: Array<{ __typename?: 'OtarProject', otarCode: string, status?: string | null, projectName?: string | null, reference: string, integratesInPPP?: boolean | null }> } } | null };

export type OtProjectsSummaryFragment = { __typename?: 'Disease', otarProjects: { __typename?: 'ProjectPage', count: number } };

export type OntologyAncestorsQueryVariables = Exact<{
  ids: Array<Scalars['String']['input']> | Scalars['String']['input'];
  size: Scalars['Int']['input'];
}>;


export type OntologyAncestorsQuery = { __typename?: 'Query', diseases: { __typename?: 'DiseasePage', count: number, rows: Array<{ __typename?: 'Disease', id: string, name: string, isTherapeuticArea: boolean, parents: Array<{ __typename?: 'Disease', id: string }> }> } };

export type OntologyQueryVariables = Exact<{
  efoId: Scalars['String']['input'];
}>;


export type OntologyQuery = { __typename?: 'Query', disease?: { __typename?: 'Disease', id: string, name: string, isTherapeuticArea: boolean, ancestors: Array<string>, parents: Array<{ __typename?: 'Disease', id: string }>, children: Array<{ __typename?: 'Disease', id: string, name: string, isTherapeuticArea: boolean, parents: Array<{ __typename?: 'Disease', id: string }> }> } | null };

export type OntologySummaryFragment = { __typename?: 'Disease', id: string, name: string, isTherapeuticArea: boolean, therapeuticAreas: Array<{ __typename?: 'Disease', id: string }> };

export type PhenotypesQueryVariables = Exact<{
  efoId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
}>;


export type PhenotypesQuery = { __typename?: 'Query', disease?: { __typename?: 'Disease', id: string, phenotypes: { __typename?: 'DiseasePhenotypePage', count: number, rows: Array<{ __typename?: 'DiseasePhenotype', phenotypeHPO?: { __typename?: 'Hpo', id: string, name: string, description?: string | null, namespace: Array<string> } | null, phenotypeEFO?: { __typename?: 'Disease', id: string, name: string } | null, evidence: Array<{ __typename?: 'PhenotypeEvidence', aspect?: string | null, bioCuration?: string | null, diseaseFromSourceId: string, diseaseFromSource: string, evidenceType?: string | null, frequency?: string | null, qualifierNot: boolean, references: Array<string>, sex?: string | null, resource: string, onset: Array<{ __typename?: 'Hpo', name: string, id: string }>, modifiers: Array<{ __typename?: 'Hpo', name: string, id: string }> }> }> } } | null };

export type PhenotypesSummaryFragment = { __typename?: 'Disease', phenotypes: { __typename?: 'DiseasePhenotypePage', count: number } };

export type AdverseEventsQueryVariables = Exact<{
  chemblId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
}>;


export type AdverseEventsQuery = { __typename?: 'Query', drug?: { __typename?: 'Drug', id: string, maxLlr?: { __typename?: 'AdverseEventPage', rows: Array<{ __typename?: 'AdverseEvent', logLR: number }> } | null, adverseEvents?: { __typename?: 'AdverseEventPage', count: number, stats: { __typename?: 'AdverseEventStats', criticalValue: number }, rows: Array<{ __typename?: 'AdverseEvent', name: string, count: number, logLR: number, meddraCode: string }> } | null } | null };

export type AdverseEventsSummaryFragment = { __typename?: 'Drug', adverseEvents?: { __typename?: 'AdverseEventPage', count: number } | null };

export type DrugBibliographyQueryVariables = Exact<{
  id: Scalars['String']['input'];
  ids?: InputMaybe<Array<Scalars['String']['input']> | Scalars['String']['input']>;
  startYear?: InputMaybe<Scalars['Int']['input']>;
  startMonth?: InputMaybe<Scalars['Int']['input']>;
  endYear?: InputMaybe<Scalars['Int']['input']>;
  endMonth?: InputMaybe<Scalars['Int']['input']>;
  threshold?: InputMaybe<Scalars['Float']['input']>;
  size?: Scalars['Int']['input'];
  entityNames?: InputMaybe<Array<Scalars['String']['input']> | Scalars['String']['input']>;
  index?: Scalars['Int']['input'];
  pageSize?: Scalars['Int']['input'];
}>;


export type DrugBibliographyQuery = { __typename?: 'Query', drug?: { __typename?: 'Drug', id: string, name: string, similarEntities: { __typename?: 'SimilarEntityPage', count: number, rows: Array<{ __typename?: 'Similarity', score: number, id: string, object?: { __typename?: 'Disease', id: string, name: string } | { __typename?: 'Drug', id: string, name: string } | { __typename?: 'Target', id: string, approvedSymbol: string } | null }> }, literatureOcurrences: { __typename?: 'PublicationPage', count: number, stats: { __typename?: 'PublicationStats', earliestPubDate: number }, rows: Array<{ __typename?: 'Publication', pmid: string, pmcid?: string | null, publicationDate: string }> } } | null };

export type DrugBibliography = { __typename?: 'Drug', literatureOcurrences: { __typename?: 'PublicationPage', count: number } };

export type DrugWarningsQueryVariables = Exact<{
  chemblId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
}>;


export type DrugWarningsQuery = { __typename?: 'Query', drug?: { __typename?: 'Drug', id: string, drugWarnings: { __typename?: 'DrugWarningPage', count: number, rows: Array<{ __typename?: 'DrugWarning', id?: number | null, warningType: string, description?: string | null, toxicityClass?: string | null, country?: string | null, year?: number | null, efoTerm?: string | null, efoId?: string | null, efoIdForWarningClass?: string | null, references: Array<{ __typename?: 'DrugWarningReference', id: string, source: string, url: string }> }> } } | null };

export type DrugWarningsSummaryFragment = { __typename?: 'Drug', drugWarnings: { __typename?: 'DrugWarningPage', count: number } };

export type IndicationsQueryVariables = Exact<{
  chemblId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
  sort?: Array<DrugIndicationSort> | DrugIndicationSort;
  search?: InputMaybe<DrugIndicationSearch>;
}>;


export type IndicationsQuery = { __typename?: 'Query', drug?: { __typename?: 'Drug', id: string, indications: { __typename?: 'ClinicalIndicationPage', count: number, rows: Array<{ __typename?: 'ClinicalIndication', id: string, maxClinicalStage: string, disease: { __typename?: 'Disease', id: string, name: string }, clinicalReports: Array<{ __typename?: 'ClinicalReport', id: string }> }> } } | null };

export type IndicationsSummaryFragment = { __typename?: 'Drug', indications: { __typename?: 'ClinicalIndicationPage', count: number } };

export type MechanismsOfActionSectionQueryVariables = Exact<{
  chemblId: Scalars['String']['input'];
}>;


export type MechanismsOfActionSectionQuery = { __typename?: 'Query', drug?: { __typename?: 'Drug', id: string, mechanismsOfAction?: { __typename?: 'MechanismsOfAction', uniqueActionTypes: Array<string>, uniqueTargetTypes: Array<string>, rows: Array<{ __typename?: 'MechanismOfActionRow', mechanismOfAction: string, targetName?: string | null, curation: string, targets: Array<{ __typename?: 'Target', id: string, approvedSymbol: string }>, references: Array<{ __typename?: 'Reference', source: string, ids: Array<string>, urls: Array<string> }> }> } | null, parentMolecule?: { __typename?: 'Drug', id: string, name: string } | null, childMolecules: Array<{ __typename?: 'Drug', id: string, name: string }> } | null };

export type MechanismsOfActionSummaryFragment = { __typename?: 'Drug', mechanismsOfAction?: { __typename?: 'MechanismsOfAction', uniqueActionTypes: Array<string>, uniqueTargetTypes: Array<string> } | null, parentMolecule?: { __typename?: 'Drug', id: string, name: string } | null, childMolecules: Array<{ __typename?: 'Drug', id: string, name: string }> };

export type DrugPharmacogenomicsQueryVariables = Exact<{
  chemblId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
  sort?: Array<PharmacogenomicsSort> | PharmacogenomicsSort;
  search?: InputMaybe<PharmacogenomicsSearch>;
}>;


export type DrugPharmacogenomicsQuery = { __typename?: 'Query', drug?: { __typename?: 'Drug', id: string, pharmacogenomics: { __typename?: 'PharmacogenomicsPage', count: number, rows: Array<{ __typename?: 'Pharmacogenomics', variantId?: string | null, variantRsId?: string | null, genotypeId?: string | null, haplotypeId?: string | null, haplotypeFromSourceId?: string | null, isDirectTarget: boolean, phenotypeFromSourceId?: string | null, genotypeAnnotationText?: string | null, phenotypeText?: string | null, pgxCategory: string, evidenceLevel: string, studyId?: string | null, literature: Array<string>, variantAnnotation: Array<{ __typename?: 'VariantAnnotation', entity?: string | null, effect?: string | null, effectType?: string | null, effectDescription?: string | null, literature?: string | null, directionality?: string | null, baseAlleleOrGenotype?: string | null, comparisonAlleleOrGenotype?: string | null }>, variantFunctionalConsequence?: { __typename?: 'SequenceOntologyTerm', id: string, label: string } | null, target?: { __typename?: 'Target', id: string, approvedSymbol: string } | null }> } } | null };

export type DrugPharmacogenomicsSummaryFragment = { __typename?: 'Drug', pharmacogenomics: { __typename?: 'PharmacogenomicsPage', count: number } };

export type CrisprQueryVariables = Exact<{
  ensemblId: Scalars['String']['input'];
  efoId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
  sort?: Array<EvidenceCrisprSort> | EvidenceCrisprSort;
  search?: InputMaybe<EvidenceCrisprSearch>;
}>;


export type CrisprQuery = { __typename?: 'Query', disease?: { __typename?: 'Disease', id: string, evidenceViews: { __typename?: 'EvidenceViews', crispr: { __typename?: 'EvidenceCrisprPage', count: number, rows: Array<{ __typename?: 'EvidenceCrispr', diseaseId: string, diseaseName: string, diseaseFromSource?: string | null, resourceScore?: number | null, literature: Array<string>, diseaseCellLines: Array<{ __typename?: 'DiseaseCellLine', name?: string | null, id?: string | null }> }> } } } | null };

export type CrisprSummary = { __typename?: 'Disease', evidenceViews: { __typename?: 'EvidenceViews', crispr: { __typename?: 'EvidenceCrisprPage', count: number } } };

export type CrisprScreenQueryVariables = Exact<{
  ensemblId: Scalars['String']['input'];
  efoId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
  sort?: Array<EvidenceCrisprScreenSort> | EvidenceCrisprScreenSort;
  search?: InputMaybe<EvidenceCrisprScreenSearch>;
}>;


export type CrisprScreenQuery = { __typename?: 'Query', disease?: { __typename?: 'Disease', id: string, evidenceViews: { __typename?: 'EvidenceViews', crisprScreen: { __typename?: 'EvidenceCrisprScreenPage', count: number, rows: Array<{ __typename?: 'EvidenceCrisprScreen', studyId?: string | null, projectId?: string | null, crisprScreenLibrary?: string | null, studyOverview?: string | null, cellType?: string | null, literature: Array<string>, diseaseFromSource?: string | null, diseaseFromSourceMappedId?: string | null, contrast?: string | null, resourceScore?: number | null, statisticalTestTail?: string | null, phenotypicConsequenceScore?: number | null }> } } } | null };

export type CrisprScreenSummary = { __typename?: 'Disease', evidenceViews: { __typename?: 'EvidenceViews', crisprScreen: { __typename?: 'EvidenceCrisprScreenPage', count: number } } };

export type CancerBiomarkersQueryVariables = Exact<{
  ensemblId: Scalars['String']['input'];
  efoId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
  search?: InputMaybe<EvidenceCancerBiomarkersSearch>;
}>;


export type CancerBiomarkersQuery = { __typename?: 'Query', disease?: { __typename?: 'Disease', id: string, evidenceViews: { __typename?: 'EvidenceViews', cancerBiomarkers: { __typename?: 'EvidenceCancerBiomarkersPage', count: number, rows: Array<{ __typename?: 'EvidenceCancerBiomarkers', diseaseId: string, diseaseName: string, diseaseFromSource?: string | null, biomarkerName?: string | null, drugId?: string | null, drugName?: string | null, drugFromSource?: string | null, drugResponseId?: string | null, drugResponseName?: string | null, confidence?: string | null, literature: Array<string>, biomarkerGeneticVariations: Array<{ __typename?: 'EvidenceCancerBiomarkersGeneticVariation', id?: string | null, name?: string | null, functionalConsequenceId?: string | null, functionalConsequenceLabel?: string | null }>, biomarkerGeneExpressions: Array<{ __typename?: 'EvidenceCancerBiomarkersGeneExpression', id?: string | null, name?: string | null, label?: string | null }>, urls: Array<{ __typename?: 'LabelledUri', niceName?: string | null, url?: string | null }> }> } } } | null };

export type CancerBiomarkersEvidenceFragment = { __typename?: 'Disease', evidenceViews: { __typename?: 'EvidenceViews', cancerBiomarkers: { __typename?: 'EvidenceCancerBiomarkersPage', count: number } } };

export type CancerGeneCensusSummary = { __typename?: 'Disease', evidenceViews: { __typename?: 'EvidenceViews', cancerGeneCensus: { __typename?: 'EvidenceCancerGeneCensusPage', count: number } } };

export type CancerGeneCensusQueryVariables = Exact<{
  ensemblId: Scalars['String']['input'];
  efoId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
  sort?: Array<EvidenceCancerGeneCensusSort> | EvidenceCancerGeneCensusSort;
  search?: InputMaybe<EvidenceCancerGeneCensusSearch>;
}>;


export type CancerGeneCensusQuery = { __typename?: 'Query', disease?: { __typename?: 'Disease', id: string, evidenceViews: { __typename?: 'EvidenceViews', cancerGeneCensus: { __typename?: 'EvidenceCancerGeneCensusPage', count: number, rows: Array<{ __typename?: 'EvidenceCancerGeneCensus', diseaseId: string, diseaseName: string, literature: Array<string>, mutatedSamples: Array<{ __typename?: 'EvidenceCancerGeneCensusMutation', functionalConsequenceId?: string | null, functionalConsequenceLabel?: string | null, numberSamplesWithMutationType?: number | null, numberSamplesTested?: number | null }> }> } } } | null, target?: { __typename?: 'Target', id: string, hallmarks: { __typename?: 'Hallmark', attributes: Array<{ __typename?: 'Attributes', description: string, pmid?: number | null, name: string }> } } | null };

export type ClinGenSummaryFragment = { __typename?: 'Disease', evidenceViews: { __typename?: 'EvidenceViews', clingen: { __typename?: 'EvidenceClinGenPage', count: number } } };

export type ClingenQueryVariables = Exact<{
  ensemblId: Scalars['String']['input'];
  efoId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
}>;


export type ClingenQuery = { __typename?: 'Query', disease?: { __typename?: 'Disease', id: string, clingenSummary: { __typename?: 'EvidencePage', count: number, rows: Array<{ __typename?: 'Evidence', diseaseFromSource?: string | null, allelicRequirements: Array<string>, studyId?: string | null, confidence?: string | null, disease?: { __typename?: 'Disease', id: string, name: string } | null, urls: Array<{ __typename?: 'LabelledUri', url?: string | null }> }> } } | null };

export type ClinicalPrecedenceVariables = Exact<{
  ensemblId: Scalars['String']['input'];
  efoId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
  sort?: Array<EvidenceClinicalPrecedenceSort> | EvidenceClinicalPrecedenceSort;
  search?: InputMaybe<EvidenceClinicalPrecedenceSearch>;
}>;


export type ClinicalPrecedence = { __typename?: 'Query', disease?: { __typename?: 'Disease', id: string, evidenceViews: { __typename?: 'EvidenceViews', clinicalPrecedence: { __typename?: 'EvidenceClinicalPrecedencePage', count: number, rows: Array<{ __typename?: 'EvidenceClinicalPrecedence', diseaseId: string, diseaseName: string, targetId: string, targetApprovedSymbol: string, drugId?: string | null, drugName?: string | null, drugTargetIds: Array<string>, directionOnTarget?: string | null, directionOnTrait?: string | null, clinicalStage?: string | null, clinicalReportId?: string | null, studyStartDate?: string | null }> } } } | null };

export type ClinicalPrecedenceSummaryFragment = { __typename?: 'Disease', evidenceViews: { __typename?: 'EvidenceViews', clinicalPrecedence: { __typename?: 'EvidenceClinicalPrecedencePage', count: number } } };

export type ClinvarQueryVariables = Exact<{
  ensemblId: Scalars['String']['input'];
  efoId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
  sort?: Array<EvidenceEvaSort> | EvidenceEvaSort;
}>;


export type ClinvarQuery = { __typename?: 'Query', disease?: { __typename?: 'Disease', id: string, evidenceViews: { __typename?: 'EvidenceViews', eva: { __typename?: 'EvidenceEvaPage', count: number, rows: Array<{ __typename?: 'EvidenceEva', score: number, diseaseId: string, diseaseName: string, diseaseFromSource?: string | null, cohortPhenotypes: Array<string>, variantId?: string | null, variantHgvsId?: string | null, variantChromosome?: Chromosome | null, variantPosition?: number | null, variantReferenceAllele?: string | null, variantAlternateAllele?: string | null, variantRsId?: string | null, variantFunctionalConsequenceId?: string | null, variantFunctionalConsequenceLabel?: string | null, directionOnTarget?: string | null, directionOnTrait?: string | null, studyId?: string | null, clinicalSignificances: Array<string>, allelicRequirements: Array<string>, alleleOrigins: Array<string>, confidence?: string | null, literature: Array<string> }> } } } | null };

export type EvaSummary = { __typename?: 'Disease', evidenceViews: { __typename?: 'EvidenceViews', eva: { __typename?: 'EvidenceEvaPage', count: number } } };

export type EvaSomaticQueryVariables = Exact<{
  ensemblId: Scalars['String']['input'];
  efoId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
}>;


export type EvaSomaticQuery = { __typename?: 'Query', disease?: { __typename?: 'Disease', id: string, evidenceViews: { __typename?: 'EvidenceViews', evaSomatic: { __typename?: 'EvidenceEvaSomaticPage', count: number, rows: Array<{ __typename?: 'EvidenceEvaSomatic', diseaseId: string, diseaseName: string, diseaseFromSource?: string | null, cohortPhenotypes: Array<string>, variantId?: string | null, variantHgvsId?: string | null, variantReferenceAllele?: string | null, variantAlternateAllele?: string | null, variantRsId?: string | null, directionOnTarget?: string | null, directionOnTrait?: string | null, studyId?: string | null, clinicalSignificances: Array<string>, allelicRequirements: Array<string>, alleleOrigins: Array<string>, confidence?: string | null, literature: Array<string> }> } } } | null, target?: { __typename?: 'Target', id: string, hallmarks: { __typename?: 'Hallmark', attributes: Array<{ __typename?: 'Attributes', description: string, pmid?: number | null, name: string }> } } | null };

export type EvaSomaticSummary = { __typename?: 'Disease', evidenceViews: { __typename?: 'EvidenceViews', evaSomatic: { __typename?: 'EvidenceEvaSomaticPage', count: number } } };

export type EuropePmcSummaryFragment = { __typename?: 'Disease', evidenceViews: { __typename?: 'EvidenceViews', europePmc: { __typename?: 'EvidenceEuropePmcPage', count: number } } };

export type EuropePmcQueryVariables = Exact<{
  ensemblId: Scalars['String']['input'];
  efoId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
}>;


export type EuropePmcQuery = { __typename?: 'Query', disease?: { __typename?: 'Disease', id: string, evidenceViews: { __typename?: 'EvidenceViews', europePmc: { __typename?: 'EvidenceEuropePmcPage', count: number, rows: Array<{ __typename?: 'EvidenceEuropePmc', diseaseId: string, diseaseName: string, literature: Array<string>, pmcIds: Array<string>, publicationYear?: number | null, resourceScore?: number | null, textMiningSentences: Array<{ __typename?: 'EvidenceTextMiningSentence', tStart: number, tEnd: number, dStart: number, dEnd: number, section: string, text: string }> }> } } } | null };

export type ExpressionAtlasQueryVariables = Exact<{
  ensemblId: Scalars['String']['input'];
  efoId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
  sort?: Array<EvidenceExpressionAtlasSort> | EvidenceExpressionAtlasSort;
  search?: InputMaybe<EvidenceExpressionAtlasSearch>;
}>;


export type ExpressionAtlasQuery = { __typename?: 'Query', disease?: { __typename?: 'Disease', id: string, evidenceViews: { __typename?: 'EvidenceViews', expressionAtlas: { __typename?: 'EvidenceExpressionAtlasPage', count: number, rows: Array<{ __typename?: 'EvidenceExpressionAtlas', diseaseId: string, diseaseName: string, diseaseFromSource?: string | null, contrast?: string | null, confidence?: string | null, studyOverview?: string | null, log2FoldChangeValue?: number | null, resourceScore?: number | null, log2FoldChangePercentileRank?: number | null, studyId?: string | null }> } } } | null };

export type ExpressionAtlasSummary = { __typename?: 'Disease', evidenceViews: { __typename?: 'EvidenceViews', expressionAtlas: { __typename?: 'EvidenceExpressionAtlasPage', count: number } } };

export type EvidenceGwasCredibleSetsSummaryFragment = { __typename?: 'Disease', evidenceViews: { __typename?: 'EvidenceViews', gwasCredibleSets: { __typename?: 'EvidenceGwasCredibleSetsPage', count: number } } };

export type EvidenceGwasCredibleSetsQueryVariables = Exact<{
  ensemblId: Scalars['String']['input'];
  efoId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
  sort?: Array<EvidenceGwasCredibleSetsSort> | EvidenceGwasCredibleSetsSort;
  search?: InputMaybe<EvidenceGwasCredibleSetsSearch>;
}>;


export type EvidenceGwasCredibleSetsQuery = { __typename?: 'Query', disease?: { __typename?: 'Disease', id: string, evidenceViews: { __typename?: 'EvidenceViews', gwasCredibleSets: { __typename?: 'EvidenceGwasCredibleSetsPage', count: number, rows: Array<{ __typename?: 'EvidenceGwasCredibleSets', diseaseId: string, diseaseName: string, credibleSetId?: string | null, leadVariantId: string, leadReferenceAllele: string, leadAlternateAllele: string, pValueMantissa?: number | null, pValueExponent?: number | null, beta?: number | null, fineMappingMethod: FineMappingMethod, confidence: number, studyId: string, traitFromSource: string, publicationFirstAuthor?: string | null, publicationDate?: string | null, pubmedId?: string | null, nSamples?: number | null, score: number }> } } } | null };

export type Gene2PhenotypeSummaryFragment = { __typename?: 'Disease', evidenceViews: { __typename?: 'EvidenceViews', gene2Phenotype: { __typename?: 'EvidenceGene2PhenotypePage', count: number } } };

export type OpenTargetsGeneticsQueryVariables = Exact<{
  ensemblId: Scalars['String']['input'];
  efoId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
  sort?: Array<EvidenceGene2PhenotypeSort> | EvidenceGene2PhenotypeSort;
  search?: InputMaybe<EvidenceGene2PhenotypeSearch>;
}>;


export type OpenTargetsGeneticsQuery = { __typename?: 'Query', disease?: { __typename?: 'Disease', id: string, evidenceViews: { __typename?: 'EvidenceViews', gene2Phenotype: { __typename?: 'EvidenceGene2PhenotypePage', count: number, rows: Array<{ __typename?: 'EvidenceGene2Phenotype', score: number, diseaseId: string, diseaseName: string, diseaseFromSource?: string | null, allelicRequirements: Array<string>, confidence?: string | null, studyId?: string | null, targetFromSourceId?: string | null, variantFunctionalConsequenceId?: string | null, variantFunctionalConsequenceLabel?: string | null, literature: Array<string>, directionOnTarget?: string | null, directionOnTrait?: string | null }> } } } | null };

export type GeneBurdenQueryVariables = Exact<{
  ensemblId: Scalars['String']['input'];
  efoId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
  sort?: Array<EvidenceGeneBurdenSort> | EvidenceGeneBurdenSort;
  search?: InputMaybe<EvidenceGeneBurdenSearch>;
}>;


export type GeneBurdenQuery = { __typename?: 'Query', disease?: { __typename?: 'Disease', id: string, evidenceViews: { __typename?: 'EvidenceViews', geneBurden: { __typename?: 'EvidenceGeneBurdenPage', count: number, rows: Array<{ __typename?: 'EvidenceGeneBurden', diseaseId: string, diseaseName: string, diseaseFromSource?: string | null, targetId: string, targetFromSourceId?: string | null, urls: Array<string>, directionOnTarget?: string | null, directionOnTrait?: string | null, allelicRequirements: Array<string>, ancestry?: string | null, ancestryId?: string | null, cohortId?: string | null, projectId?: string | null, statisticalMethod?: string | null, statisticalMethodOverview?: string | null, studyCases?: number | null, studyCasesWithQualifyingVariants?: number | null, studySampleSize?: number | null, oddsRatio?: number | null, oddsRatioConfidenceIntervalLower?: number | null, oddsRatioConfidenceIntervalUpper?: number | null, beta?: number | null, betaConfidenceIntervalLower?: number | null, betaConfidenceIntervalUpper?: number | null, pValueMantissa?: number | null, pValueExponent?: number | null, literature: Array<string> }> } } } | null };

export type GeneBurdenSummary = { __typename?: 'Disease', evidenceViews: { __typename?: 'EvidenceViews', geneBurden: { __typename?: 'EvidenceGeneBurdenPage', count: number } } };

export type GenomicsEnglandSummaryFragment = { __typename?: 'Disease', evidenceViews: { __typename?: 'EvidenceViews', genomicsEnglandPanelApp: { __typename?: 'EvidenceGenomicsEnglandPanelAppPage', count: number } } };

export type GenomicsEnglandQueryVariables = Exact<{
  ensemblId: Scalars['String']['input'];
  efoId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
}>;


export type GenomicsEnglandQuery = { __typename?: 'Query', target?: { __typename?: 'Target', approvedSymbol: string } | null, disease?: { __typename?: 'Disease', id: string, name: string, genomicsEngland: { __typename?: 'EvidencePage', count: number, rows: Array<{ __typename?: 'Evidence', diseaseFromSource?: string | null, cohortPhenotypes: Array<string>, confidence?: string | null, allelicRequirements: Array<string>, studyOverview?: string | null, studyId?: string | null, literature: Array<string>, disease?: { __typename?: 'Disease', id: string, name: string } | null, target?: { __typename?: 'Target', approvedSymbol: string } | null }> } } | null };

export type ImcpSummaryFragment = { __typename?: 'Disease', evidenceViews: { __typename?: 'EvidenceViews', impc: { __typename?: 'EvidenceImpcPage', count: number } } };

export type ImpcQueryVariables = Exact<{
  ensemblId: Scalars['String']['input'];
  efoId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
}>;


export type ImpcQuery = { __typename?: 'Query', disease?: { __typename?: 'Disease', id: string, evidenceViews: { __typename?: 'EvidenceViews', impc: { __typename?: 'EvidenceImpcPage', count: number, rows: Array<{ __typename?: 'EvidenceImpc', diseaseId: string, diseaseName: string, directionOnTarget?: string | null, directionOnTrait?: string | null, diseaseFromSource?: string | null, biologicalModelGeneticBackground?: string | null, biologicalModelAllelicComposition?: string | null, biologicalModelId?: string | null, diseaseModelAssociatedModelPhenotypes: Array<{ __typename?: 'LabelledElement', id: string, label: string }>, diseaseModelAssociatedHumanPhenotypes: Array<{ __typename?: 'LabelledElement', id: string, label: string }> }> } } } | null };

export type IntOgenSummaryFragment = { __typename?: 'Disease', evidenceViews: { __typename?: 'EvidenceViews', intogen: { __typename?: 'EvidenceIntogenPage', count: number } } };

export type IntOgenQueryVariables = Exact<{
  ensemblId: Scalars['String']['input'];
  efoId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
  sort?: Array<EvidenceIntogenSort> | EvidenceIntogenSort;
  search?: InputMaybe<EvidenceIntogenSearch>;
}>;


export type IntOgenQuery = { __typename?: 'Query', disease?: { __typename?: 'Disease', id: string, evidenceViews: { __typename?: 'EvidenceViews', intogen: { __typename?: 'EvidenceIntogenPage', count: number, rows: Array<{ __typename?: 'EvidenceIntogen', diseaseId: string, diseaseName: string, diseaseFromSource?: string | null, targetApprovedSymbol: string, resourceScore?: number | null, significantDriverMethods: Array<string>, cohortId?: string | null, cohortShortName?: string | null, cohortDescription?: string | null, mutatedSamples: Array<{ __typename?: 'EvidenceIntogenMutatedSamples', numberSamplesTested?: number | null, numberMutatedSamples?: number | null }> }> } } } | null, target?: { __typename?: 'Target', id: string, hallmarks: { __typename?: 'Hallmark', attributes: Array<{ __typename?: 'Attributes', description: string, pmid?: number | null, name: string }> } } | null };

export type OtCrisprProjectsQueryVariables = Exact<{
  ensemblId: Scalars['String']['input'];
  efoId: Scalars['String']['input'];
  size: Scalars['Int']['input'];
}>;


export type OtCrisprProjectsQuery = { __typename?: 'Query', disease?: { __typename?: 'Disease', id: string, evidenceViews: { __typename?: 'EvidenceViews', otCrispr: { __typename?: 'EvidenceOtCrisprPage', rows: Array<{ __typename?: 'EvidenceOtCrispr', projectId?: string | null }> } } } | null };

export type OtCrisprQueryVariables = Exact<{
  ensemblId: Scalars['String']['input'];
  efoId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
  search?: InputMaybe<EvidenceOtCrisprSearch>;
}>;


export type OtCrisprQuery = { __typename?: 'Query', disease?: { __typename?: 'Disease', id: string, evidenceViews: { __typename?: 'EvidenceViews', otCrispr: { __typename?: 'EvidenceOtCrisprPage', count: number, rows: Array<{ __typename?: 'EvidenceOtCrispr', diseaseId: string, diseaseName: string, projectId?: string | null, contrast?: string | null, studyOverview?: string | null, cellType?: string | null, cellLineBackground?: string | null, crisprScreenLibrary?: string | null, statisticalTestTail?: string | null, resourceScore?: number | null, log2FoldChangeValue?: number | null, releaseVersion?: string | null }> } } } | null };

export type OtCrisprSummary = { __typename?: 'Disease', evidenceViews: { __typename?: 'EvidenceViews', otCrispr: { __typename?: 'EvidenceOtCrisprPage', count: number } } };

export type EncoreQueryVariables = Exact<{
  ensemblId: Scalars['String']['input'];
  efoId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
  sort?: Array<EvidenceEncoreSort> | EvidenceEncoreSort;
  search?: InputMaybe<EvidenceEncoreSearch>;
}>;


export type EncoreQuery = { __typename?: 'Query', disease?: { __typename?: 'Disease', id: string, evidenceViews: { __typename?: 'EvidenceViews', encore: { __typename?: 'EvidenceEncorePage', count: number, rows: Array<{ __typename?: 'EvidenceEncore', diseaseId: string, diseaseName: string, targetId: string, targetApprovedSymbol: string, targetRole?: string | null, interactingTargetRole?: string | null, interactingTargetFromSourceId?: string | null, phenotypicConsequenceLogFoldChange?: number | null, phenotypicConsequencePValue?: number | null, geneticInteractionScore?: number | null, geneticInteractionType?: string | null, releaseVersion?: string | null, diseaseCellLines: Array<{ __typename?: 'DiseaseCellLine', name?: string | null, id?: string | null, tissue?: string | null, tissueId?: string | null }>, biomarkerList: Array<{ __typename?: 'NameDescription', name: string, description: string }>, validationReadouts: Array<{ __typename?: 'EvidenceValidationReadout', isValidated?: boolean | null, readoutMethodName?: string | null, screen?: string | null }> }> } } } | null };

export type OtEncoreSummary = { __typename?: 'Disease', evidenceViews: { __typename?: 'EvidenceViews', encore: { __typename?: 'EvidenceEncorePage', count: number } } };

export type ValidationQueryVariables = Exact<{
  ensemblId: Scalars['String']['input'];
  efoId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
  sort?: Array<EvidenceOtCrisprValidationSort> | EvidenceOtCrisprValidationSort;
  search?: InputMaybe<EvidenceOtCrisprValidationSearch>;
}>;


export type ValidationQuery = { __typename?: 'Query', disease?: { __typename?: 'Disease', id: string, evidenceViews: { __typename?: 'EvidenceViews', otCrisprValidation: { __typename?: 'EvidenceOtCrisprValidationPage', count: number, rows: Array<{ __typename?: 'EvidenceOtCrisprValidation', diseaseId: string, diseaseName: string, projectId?: string | null, studyOverview?: string | null, resourceScore?: number | null, releaseVersion?: string | null, primaryProjectId?: string | null, primaryProjectHit?: boolean | null, assessments: Array<string>, diseaseCellLines: Array<{ __typename?: 'DiseaseCellLine', id?: string | null, name?: string | null, tissue?: string | null, tissueId?: string | null }>, biomarkerList: Array<{ __typename?: 'NameDescription', name: string, description: string }>, assays: Array<{ __typename?: 'Assay', description?: string | null, isHit?: boolean | null, shortName?: string | null }> }> } } } | null };

export type OtValidationSummary = { __typename?: 'Disease', evidenceViews: { __typename?: 'EvidenceViews', otCrisprValidation: { __typename?: 'EvidenceOtCrisprValidationPage', count: number } } };

export type OrphanetQueryVariables = Exact<{
  ensemblId: Scalars['String']['input'];
  efoId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
}>;


export type OrphanetQuery = { __typename?: 'Query', target?: { __typename?: 'Target', approvedSymbol: string } | null, disease?: { __typename?: 'Disease', id: string, orphanetSummary: { __typename?: 'EvidencePage', count: number, rows: Array<{ __typename?: 'Evidence', directionOnTarget?: string | null, directionOnTrait?: string | null, diseaseFromSource?: string | null, diseaseFromSourceId?: string | null, diseaseFromSourceMappedId?: string | null, targetFromSource?: string | null, targetFromSourceId?: string | null, alleleOrigins: Array<string>, confidence?: string | null, literature: Array<string>, target?: { __typename?: 'Target', id: string, approvedSymbol: string } | null, disease?: { __typename?: 'Disease', id: string, name: string } | null, variantFunctionalConsequence?: { __typename?: 'SequenceOntologyTerm', id: string, label: string } | null }> } } | null };

export type OrphanetSummaryFragment = { __typename?: 'Disease', evidenceViews: { __typename?: 'EvidenceViews', orphanet: { __typename?: 'EvidenceOrphanetPage', count: number } } };

export type ReactomeSummary = { __typename?: 'Disease', evidenceViews: { __typename?: 'EvidenceViews', reactome: { __typename?: 'EvidenceReactomePage', count: number } } };

export type ReactomeQueryVariables = Exact<{
  ensemblId: Scalars['String']['input'];
  efoId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
  sort?: Array<EvidenceReactomeSort> | EvidenceReactomeSort;
  search?: InputMaybe<EvidenceReactomeSearch>;
}>;


export type ReactomeQuery = { __typename?: 'Query', disease?: { __typename?: 'Disease', id: string, evidenceViews: { __typename?: 'EvidenceViews', reactome: { __typename?: 'EvidenceReactomePage', count: number, rows: Array<{ __typename?: 'EvidenceReactome', score: number, diseaseId: string, diseaseName: string, diseaseFromSource?: string | null, reactionName?: string | null, reactionId?: string | null, targetFromSourceId?: string | null, targetModulation?: string | null, variantAminoacidDescriptions: Array<string>, literature: Array<string>, pathways: Array<{ __typename?: 'Pathway', id?: string | null, name?: string | null }> }> } } } | null };

export type UniprotLiteratureQueryVariables = Exact<{
  ensemblId: Scalars['String']['input'];
  efoId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
  sort?: Array<EvidenceUniprotLiteratureSort> | EvidenceUniprotLiteratureSort;
  search?: InputMaybe<EvidenceUniprotLiteratureSearch>;
}>;


export type UniprotLiteratureQuery = { __typename?: 'Query', disease?: { __typename?: 'Disease', id: string, evidenceViews: { __typename?: 'EvidenceViews', uniprotLiterature: { __typename?: 'EvidenceUniprotLiteraturePage', count: number, rows: Array<{ __typename?: 'EvidenceUniprotLiterature', score: number, diseaseId: string, diseaseName: string, diseaseFromSource?: string | null, targetFromSourceId?: string | null, literature: Array<string>, confidence?: string | null }> } } } | null };

export type UniprotLiteratureSummary = { __typename?: 'Disease', evidenceViews: { __typename?: 'EvidenceViews', uniprotLiterature: { __typename?: 'EvidenceUniprotLiteraturePage', count: number } } };

export type UniprotVariantsQueryVariables = Exact<{
  ensemblId: Scalars['String']['input'];
  efoId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
}>;


export type UniprotVariantsQuery = { __typename?: 'Query', target?: { __typename?: 'Target', approvedSymbol: string } | null, disease?: { __typename?: 'Disease', id: string, uniprotVariantsSummary: { __typename?: 'EvidencePage', count: number, rows: Array<{ __typename?: 'Evidence', diseaseFromSource?: string | null, targetFromSourceId?: string | null, variantRsId?: string | null, confidence?: string | null, literature: Array<string>, disease?: { __typename?: 'Disease', id: string, name: string } | null, variant?: { __typename?: 'Variant', chromosome: Chromosome, position: number, referenceAllele: string, alternateAllele: string, id: string, transcriptConsequences: Array<{ __typename?: 'TranscriptConsequence', aminoAcidChange?: string | null }> } | null }> } } | null };

export type UniprotVariantsSummary = { __typename?: 'Disease', evidenceViews: { __typename?: 'EvidenceViews', uniprotVariants: { __typename?: 'EvidenceUniprotVariantsPage', count: number } } };

export type StudyGwasCredibleSetsPlotQueryVariables = Exact<{
  studyId: Scalars['String']['input'];
}>;


export type StudyGwasCredibleSetsPlotQuery = { __typename?: 'Query', study?: { __typename?: 'Study', credibleSetsView: { __typename?: 'StudyCredibleSetPage', rows: Array<{ __typename?: 'StudyCredibleSet', credibleSetId: string, leadChromosome: Chromosome, leadPosition: number, pValueMantissa?: number | null, pValueExponent?: number | null }> } } | null };

export type StudyGwasCredibleSetsQueryVariables = Exact<{
  studyId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
  sort?: Array<StudyCredibleSetsSort> | StudyCredibleSetsSort;
  search?: InputMaybe<StudyCredibleSetsSearch>;
}>;


export type StudyGwasCredibleSetsQuery = { __typename?: 'Query', study?: { __typename?: 'Study', id: string, credibleSetsView: { __typename?: 'StudyCredibleSetPage', count: number, rows: Array<{ __typename?: 'StudyCredibleSet', credibleSetId: string, leadVariantId: string, leadReferenceAllele: string, leadAlternateAllele: string, pValueMantissa?: number | null, pValueExponent?: number | null, beta?: number | null, locusSize: number, fineMappingMethod: FineMappingMethod, confidence: number, topL2GGeneId?: string | null, topL2GApprovedSymbol?: string | null, topL2GScore?: number | null }> } } | null };

export type StudyGwasCredibleSetsSummaryFragment = { __typename?: 'Study', credibleSetsView: { __typename?: 'StudyCredibleSetPage', count: number } };

export type StudyGwasCredibleSetsTooltipQueryVariables = Exact<{
  credibleSetId: Scalars['String']['input'];
}>;


export type StudyGwasCredibleSetsTooltipQuery = { __typename?: 'Query', credibleSet?: { __typename?: 'CredibleSet', credibleSetId: string, leadPValueMantissa?: number | null, leadPValueExponent?: number | null, leadBeta?: number | null, fineMappingMethod: FineMappingMethod, confidence: number, locusSize: number, leadVariant?: { __typename?: 'Variant', variantId: string, referenceAllele: string, alternateAllele: string } | null, l2GPredictions: { __typename?: 'L2GPredictionPage', rows: Array<{ __typename?: 'L2Gprediction', score: number, target?: { __typename?: 'Target', id: string, approvedSymbol: string } | null }> } } | null };

export type StudyQtlCredibleSetsQueryVariables = Exact<{
  studyId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
  sort?: Array<StudyCredibleSetsSort> | StudyCredibleSetsSort;
  search?: InputMaybe<StudyCredibleSetsSearch>;
}>;


export type StudyQtlCredibleSetsQuery = { __typename?: 'Query', study?: { __typename?: 'Study', id: string, credibleSetsView: { __typename?: 'StudyCredibleSetPage', count: number, rows: Array<{ __typename?: 'StudyCredibleSet', credibleSetId: string, leadVariantId: string, leadReferenceAllele: string, leadAlternateAllele: string, pValueMantissa?: number | null, pValueExponent?: number | null, beta?: number | null, locusSize: number, fineMappingMethod: FineMappingMethod, confidence: number }> } } | null };

export type StudyQtlCredibleSetsSummaryFragment = { __typename?: 'Study', qtlCredibleSets: { __typename?: 'StudyCredibleSetPage', count: number } };

export type SharedTraitStudiesQueryVariables = Exact<{
  studyId: Scalars['String']['input'];
  diseaseIds: Array<Scalars['String']['input']> | Scalars['String']['input'];
  size?: Scalars['Int']['input'];
  index?: Scalars['Int']['input'];
  sort?: Array<DiseaseStudiesSort> | DiseaseStudiesSort;
  search?: InputMaybe<DiseaseStudiesSearch>;
}>;


export type SharedTraitStudiesQuery = { __typename?: 'Query', sharedTraitStudies: { __typename?: 'DiseasePage', studiesView: { __typename?: 'DiseaseStudyPage', count: number, rows: Array<{ __typename?: 'DiseaseStudy', id: string, traitFromSource: string, projectId: string, diseaseIds: Array<string>, diseaseNames: Array<string>, publicationFirstAuthor?: string | null, publicationDate?: string | null, nSamples?: number | null, cohorts: Array<string>, pubmedId?: string | null, ldPopulationStructure: Array<{ __typename?: 'LdPopulationStructure', ldPopulation: string, relativeSampleSize?: number | null }> }> } } };

export type TargetExpressionQueryVariables = Exact<{
  ensemblId: Scalars['String']['input'];
}>;


export type TargetExpressionQuery = { __typename?: 'Query', target?: { __typename?: 'Target', id: string, baselineExpression: { __typename?: 'BaselineExpressionPage', count: number, rows: Array<{ __typename?: 'BaselineExpression', tissueBiosampleFromSource?: string | null, celltypeBiosampleFromSource?: string | null, median?: number | null, datasourceId: string, datatypeId: string, unit: string, specificity_score?: number | null, distribution_score: number, tissueBiosample?: { __typename?: 'Biosample', biosampleId: string, biosampleName: string } | null, tissueBiosampleParent?: { __typename?: 'Biosample', biosampleId: string, biosampleName: string } | null, celltypeBiosample?: { __typename?: 'Biosample', biosampleId: string, biosampleName: string } | null, celltypeBiosampleParent?: { __typename?: 'Biosample', biosampleId: string, biosampleName: string } | null }> } } | null };

export type ExpressionSummaryFragment = { __typename?: 'Target', baselineExpression: { __typename?: 'BaselineExpressionPage', count: number } };

export type TargetBibliographyQueryVariables = Exact<{
  id: Scalars['String']['input'];
  ids?: InputMaybe<Array<Scalars['String']['input']> | Scalars['String']['input']>;
  startYear?: InputMaybe<Scalars['Int']['input']>;
  startMonth?: InputMaybe<Scalars['Int']['input']>;
  endYear?: InputMaybe<Scalars['Int']['input']>;
  endMonth?: InputMaybe<Scalars['Int']['input']>;
  threshold?: InputMaybe<Scalars['Float']['input']>;
  size?: Scalars['Int']['input'];
  entityNames?: InputMaybe<Array<Scalars['String']['input']> | Scalars['String']['input']>;
  index?: Scalars['Int']['input'];
  pageSize?: Scalars['Int']['input'];
}>;


export type TargetBibliographyQuery = { __typename?: 'Query', target?: { __typename?: 'Target', id: string, approvedName: string, similarEntities: { __typename?: 'SimilarEntityPage', count: number, rows: Array<{ __typename?: 'Similarity', score: number, id: string, object?: { __typename?: 'Disease', id: string, name: string } | { __typename?: 'Drug', id: string, name: string } | { __typename?: 'Target', id: string, approvedSymbol: string } | null }> }, literatureOcurrences: { __typename?: 'PublicationPage', count: number, stats: { __typename?: 'PublicationStats', earliestPubDate: number }, rows: Array<{ __typename?: 'Publication', pmid: string, pmcid?: string | null, publicationDate: string }> } } | null };

export type EntitiesSummaryFragment = { __typename?: 'Target', literatureOcurrences: { __typename?: 'PublicationPage', count: number } };

export type TargetHallmarksQueryVariables = Exact<{
  ensemblId: Scalars['String']['input'];
}>;


export type TargetHallmarksQuery = { __typename?: 'Query', target?: { __typename?: 'Target', id: string, hallmarks: { __typename?: 'Hallmark', attributes: Array<{ __typename?: 'Attributes', name: string, pmid?: number | null, description: string }>, cancerHallmarks: Array<{ __typename?: 'CancerHallmarks', pmid: number, impact?: string | null, description: string, label: string }> } } | null };

export type CancerHallmarksSummaryFragment = { __typename?: 'Target', hallmarks: { __typename?: 'Hallmark', cancerHallmarks: Array<{ __typename?: 'CancerHallmarks', impact?: string | null, label: string }> } };

export type TargetChemicalProbesQueryVariables = Exact<{
  ensemblId: Scalars['String']['input'];
}>;


export type TargetChemicalProbesQuery = { __typename?: 'Query', target?: { __typename?: 'Target', id: string, chemicalProbes: Array<{ __typename?: 'ChemicalProbe', id: string, control?: string | null, drugId?: string | null, isHighQuality: boolean, mechanismOfAction: Array<string>, origin: Array<string>, probesDrugsScore?: number | null, scoreInCells?: number | null, scoreInOrganisms?: number | null, targetFromSourceId: string, urls: Array<{ __typename?: 'Url', niceName: string, url?: string | null }> }> } | null };

export type ChemicalProbesSummaryFragment = { __typename?: 'Target', chemicalProbes: Array<{ __typename?: 'ChemicalProbe', id: string }> };

export type TargetHomologuesQueryVariables = Exact<{
  ensemblId: Scalars['String']['input'];
}>;


export type TargetHomologuesQuery = { __typename?: 'Query', target?: { __typename?: 'Target', id: string, homologues: Array<{ __typename?: 'Homologue', speciesId: string, speciesName: string, homologyType: string, isHighConfidence?: string | null, targetGeneId: string, targetGeneSymbol: string, queryPercentageIdentity: number, targetPercentageIdentity: number }> } | null };

export type CompGenomicsSummaryFragment = { __typename?: 'Target', homologues: Array<{ __typename?: 'Homologue', homologyType: string }> };

export type TargetDepMapQueryVariables = Exact<{
  ensemblId: Scalars['String']['input'];
}>;


export type TargetDepMapQuery = { __typename?: 'Query', target?: { __typename?: 'Target', id: string, depMapEssentiality: { __typename?: 'DepMapEssentialityPage', count: number, rows: Array<{ __typename?: 'DepMapEssentiality', tissueName?: string | null, screens: Array<{ __typename?: 'GeneEssentialityScreen', depmapId?: string | null, cellLineName?: string | null, diseaseFromSource?: string | null, geneEffect?: number | null, expression?: number | null }> }> } } | null };

export type DepmapSummaryFragment = { __typename?: 'Target', depMapEssentiality: { __typename?: 'DepMapEssentialityPage', count: number } };

export type TargetDrugsQueryVariables = Exact<{
  ensemblId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
  sort?: Array<ClinicalTargetSort> | ClinicalTargetSort;
  search?: InputMaybe<ClinicalTargetSearch>;
}>;


export type TargetDrugsQuery = { __typename?: 'Query', target?: { __typename?: 'Target', id: string, drugAndClinicalCandidates: { __typename?: 'ClinicalTargetPage', count: number, rows: Array<{ __typename?: 'ClinicalTargetFromTarget', id: string, maxClinicalStage: string, drug: { __typename?: 'Drug', id: string, name: string }, clinicalReports: Array<{ __typename?: 'ClinicalReport', id: string }> }> } } | null };

export type TargetDrugsSummaryFragment = { __typename?: 'Target', drugAndClinicalCandidates: { __typename?: 'ClinicalTargetPage', count: number } };

export type TargetGeneOntologyQueryVariables = Exact<{
  ensemblId: Scalars['String']['input'];
}>;


export type TargetGeneOntologyQuery = { __typename?: 'Query', target?: { __typename?: 'Target', id: string, geneOntology: Array<{ __typename?: 'GeneOntologyAnnotation', aspect: string, evidence: string, geneProduct: string, source: string, term?: { __typename?: 'GeneOntology', id: string, label: string } | null }> } | null };

export type GeneOntologySummaryFragment = { __typename?: 'Target', id: string, geneOntology: Array<{ __typename?: 'GeneOntologyAnnotation', aspect: string }> };

export type TargetGeneticConstraintQueryVariables = Exact<{
  ensemblId: Scalars['String']['input'];
}>;


export type TargetGeneticConstraintQuery = { __typename?: 'Query', target?: { __typename?: 'Target', id: string, geneticConstraint: Array<{ __typename?: 'Constraint', constraintType: string, exp?: number | null, obs?: number | null, score?: number | null, oe?: number | null, oeLower?: number | null, oeUpper?: number | null, upperBin6?: number | null }> } | null };

export type GeneticConstraintFragment = { __typename?: 'Target', geneticConstraint: Array<{ __typename?: 'Constraint', constraintType: string, upperBin6?: number | null }> };

export type TargetInteractionsQueryVariables = Exact<{
  ensgId: Scalars['String']['input'];
  sourceDatabase?: InputMaybe<InteractionSourceDatabase>;
  index?: InputMaybe<Scalars['Int']['input']>;
  size?: InputMaybe<Scalars['Int']['input']>;
}>;


export type TargetInteractionsQuery = { __typename?: 'Query', target?: { __typename?: 'Target', id: string, approvedName: string, approvedSymbol: string, interactions: { __typename?: 'InteractionPage', count: number, rows: Array<{ __typename?: 'Interaction', intA: string, intABiologicalRole: string, intB: string, intBBiologicalRole: string, score?: number | null, count: number, sourceDatabase: InteractionSourceDatabase, targetA?: { __typename?: 'Target', id: string, approvedSymbol: string } | null, speciesA: { __typename?: 'InteractionSpeciesA', mnemonic: string }, targetB?: { __typename?: 'Target', id: string, approvedSymbol: string } | null, speciesB: { __typename?: 'InteractionSpeciesB', mnemonic: string }, evidences: Array<{ __typename?: 'InteractionEvidence', evidenceScore?: number | null, hostOrganismScientificName?: string | null, interactionDetectionMethodMiIdentifier: string, interactionDetectionMethodShortName: string, interactionIdentifier?: string | null, interactionTypeShortName?: string | null, expansionMethodShortName?: string | null, pubmedId?: string | null, participantDetectionMethodA: Array<{ __typename?: 'ParticipantDetectionMethod', miIdentifier?: string | null, shortName?: string | null }>, participantDetectionMethodB: Array<{ __typename?: 'ParticipantDetectionMethod', miIdentifier?: string | null, shortName?: string | null }> }> }> } } | null };

export type TargetInteractionsStatsQueryVariables = Exact<{
  ensgId: Scalars['String']['input'];
}>;


export type TargetInteractionsStatsQuery = { __typename?: 'Query', interactionResources: Array<{ __typename?: 'InteractionResource', sourceDatabase: string, databaseVersion: string }>, target?: { __typename?: 'Target', id: string, intact: { __typename?: 'InteractionPage', count: number }, signor: { __typename?: 'InteractionPage', count: number }, reactome: { __typename?: 'InteractionPage', count: number }, string: { __typename?: 'InteractionPage', count: number } } | null };

export type TargetInteractionsStringQueryVariables = Exact<{
  ensgId: Scalars['String']['input'];
  sourceDatabase?: InputMaybe<InteractionSourceDatabase>;
  index?: InputMaybe<Scalars['Int']['input']>;
  size?: InputMaybe<Scalars['Int']['input']>;
}>;


export type TargetInteractionsStringQuery = { __typename?: 'Query', target?: { __typename?: 'Target', id: string, interactions: { __typename?: 'InteractionPage', count: number, rows: Array<{ __typename?: 'Interaction', intA: string, intB: string, score?: number | null, targetB?: { __typename?: 'Target', approvedSymbol: string, id: string } | null, evidences: Array<{ __typename?: 'InteractionEvidence', evidenceScore?: number | null, interactionDetectionMethodShortName: string }> }> } } | null };

export type TargetMolecularInteractionsSummaryFragment = { __typename?: 'Target', interactions: { __typename?: 'InteractionPage', count: number } };

export type TargetMolecularStructureQueryVariables = Exact<{
  ensemblId: Scalars['String']['input'];
}>;


export type TargetMolecularStructureQuery = { __typename?: 'Query', target?: { __typename?: 'Target', proteinIds: Array<{ __typename?: 'IdAndSource', id: string, source: string }> } | null };

export type TargetMolecularStructureSummaryFragment = { __typename?: 'Target', proteinIds: Array<{ __typename?: 'IdAndSource', id: string, source: string }> };

export type TargetMousePhenotypesQueryVariables = Exact<{
  ensemblId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
}>;


export type TargetMousePhenotypesQuery = { __typename?: 'Query', target?: { __typename?: 'Target', id: string, mousePhenotypes: { __typename?: 'MousePhenotypePage', count: number, rows: Array<{ __typename?: 'MousePhenotype', targetInModel: string, targetInModelMgiId: string, modelPhenotypeId: string, modelPhenotypeLabel: string, modelPhenotypeClasses: Array<{ __typename?: 'ModelPhenotypeClasses', id: string, label: string }>, biologicalModels: Array<{ __typename?: 'BiologicalModels', id?: string | null, allelicComposition: string, geneticBackground: string, literature: Array<string> }> }> } } | null };

export type MousePhenotypesSummaryFragment = { __typename?: 'Target', mousePhenotypes: { __typename?: 'MousePhenotypePage', count: number } };

export type TargetPathwaysQueryVariables = Exact<{
  ensemblId: Scalars['String']['input'];
}>;


export type TargetPathwaysQuery = { __typename?: 'Query', target?: { __typename?: 'Target', id: string, approvedSymbol: string, pathways: Array<{ __typename?: 'ReactomePathway', pathwayId: string, pathway: string, topLevelTerm: string }> } | null };

export type PathwaysSummaryFragment = { __typename?: 'Target', pathways: Array<{ __typename?: 'ReactomePathway', pathwayId: string }> };

export type TargetPharmacogenomicsQueryVariables = Exact<{
  ensemblId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
  sort?: Array<PharmacogenomicsSort> | PharmacogenomicsSort;
  search?: InputMaybe<PharmacogenomicsSearch>;
}>;


export type TargetPharmacogenomicsQuery = { __typename?: 'Query', target?: { __typename?: 'Target', id: string, pharmacogenomics: { __typename?: 'PharmacogenomicsPage', count: number, rows: Array<{ __typename?: 'Pharmacogenomics', variantId?: string | null, variantRsId?: string | null, genotypeId?: string | null, haplotypeId?: string | null, haplotypeFromSourceId?: string | null, isDirectTarget: boolean, phenotypeFromSourceId?: string | null, genotypeAnnotationText?: string | null, phenotypeText?: string | null, pgxCategory: string, evidenceLevel: string, studyId?: string | null, literature: Array<string>, variantAnnotation: Array<{ __typename?: 'VariantAnnotation', entity?: string | null, effect?: string | null, effectType?: string | null, effectDescription?: string | null, literature?: string | null, directionality?: string | null, baseAlleleOrGenotype?: string | null, comparisonAlleleOrGenotype?: string | null }>, variantFunctionalConsequence?: { __typename?: 'SequenceOntologyTerm', id: string, label: string } | null, drugs: Array<{ __typename?: 'DrugWithIdentifiers', drugId: string, drugFromSource: string }> }> } } | null };

export type TargetPharmacogenomicsSummaryFragment = { __typename?: 'Target', pharmacogenomics: { __typename?: 'PharmacogenomicsPage', count: number } };

export type TargetQtlCredibleSetsQueryVariables = Exact<{
  ensemblId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
  sort?: Array<TargetCredibleSetsSort> | TargetCredibleSetsSort;
  search?: InputMaybe<TargetCredibleSetsSearch>;
}>;


export type TargetQtlCredibleSetsQuery = { __typename?: 'Query', target?: { __typename?: 'Target', id: string, approvedSymbol: string, credibleSets: { __typename?: 'TargetCredibleSetPage', count: number, rows: Array<{ __typename?: 'TargetCredibleSet', credibleSetId: string, pValueMantissa?: number | null, pValueExponent?: number | null, beta?: number | null, fineMappingMethod: FineMappingMethod, confidence: number, isTransQtl: boolean, leadVariantId: string, leadReferenceAllele: string, leadAlternateAllele: string, studyId: string, studyType: StudyType, condition?: string | null, locusSize: number }> } } | null };

export type TargetQtlCredibleSetsSummaryFragment = { __typename?: 'Target', credibleSets: { __typename?: 'TargetCredibleSetPage', count: number } };

export type TargetSafetyQueryVariables = Exact<{
  ensemblId: Scalars['String']['input'];
}>;


export type TargetSafetyQuery = { __typename?: 'Query', target?: { __typename?: 'Target', id: string, safetyLiabilities: Array<{ __typename?: 'SafetyLiability', event?: string | null, eventId?: string | null, datasource: string, url?: string | null, literature?: string | null, biosamples: Array<{ __typename?: 'SafetyBiosamples', cellFormat?: string | null, cellLabel?: string | null, tissueLabel?: string | null, tissueId?: string | null }>, effects: Array<{ __typename?: 'SafetyEffects', dosing?: string | null, direction: string }>, studies: Array<{ __typename?: 'SafetyStudies', name?: string | null, type?: string | null, description?: string | null }> }> } | null };

export type SafetySummaryFragment = { __typename?: 'Target', safetyLiabilities: Array<{ __typename?: 'SafetyLiability', event?: string | null }> };

export type TargetSubcellularLocationQueryVariables = Exact<{
  ensemblId: Scalars['String']['input'];
}>;


export type TargetSubcellularLocationQuery = { __typename?: 'Query', target?: { __typename?: 'Target', id: string, subcellularLocations: Array<{ __typename?: 'LocationAndSource', source: string, location: string, termSL?: string | null, targetModifier?: string | null }>, proteinIds: Array<{ __typename?: 'IdAndSource', id: string, source: string }> } | null };

export type SubcellularLocationFragment = { __typename?: 'Target', subcellularLocations: Array<{ __typename?: 'LocationAndSource', source: string }> };

export type TargetGenomicRegionRegionTargetsQueryVariables = Exact<{
  chromosome: Chromosome;
  start: Scalars['Int']['input'];
  end: Scalars['Int']['input'];
}>;


export type TargetGenomicRegionRegionTargetsQuery = { __typename?: 'Query', region: { __typename?: 'Region', targets: { __typename?: 'TargetPage', count: number, rows: Array<{ __typename?: 'Target', id: string, approvedSymbol: string, biotype: string, genomicLocation: { __typename?: 'GenomicLocation', start: number, end: number, strand: Strand }, transcripts: { __typename?: 'Transcripts', rows: Array<{ __typename?: 'Transcript', start: number, end: number, isEnsemblCanonical: boolean, exons: Array<{ __typename?: 'Exon', start: number, end: number }> }> } }> } } };

export type TargetGenomicRegionSummaryFragment = { __typename?: 'Target', id: string, approvedSymbol: string, canonicalTranscript: { __typename?: 'CanonicalTranscript', chromosome: string, start: number, end: number } };

export type TargetTractabilityQueryVariables = Exact<{
  ensemblId: Scalars['String']['input'];
}>;


export type TargetTractabilityQuery = { __typename?: 'Query', target?: { __typename?: 'Target', id: string, tractability: Array<{ __typename?: 'Tractability', value: boolean, modality: string, label: string }> } | null };

export type TractabilitySummaryFragment = { __typename?: 'Target', id: string, tractability: Array<{ __typename?: 'Tractability', modality: string }> };

export type EvaQueryVariables = Exact<{
  variantId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
}>;


export type EvaQuery = { __typename?: 'Query', variant?: { __typename?: 'Variant', variantId: string, referenceAllele: string, alternateAllele: string, evaEvidences: { __typename?: 'EvidencePage', count: number, rows: Array<{ __typename?: 'Evidence', alleleOrigins: Array<string>, allelicRequirements: Array<string>, clinicalSignificances: Array<string>, cohortPhenotypes: Array<string>, confidence?: string | null, diseaseFromSource?: string | null, studyId?: string | null, literature: Array<string>, disease?: { __typename?: 'Disease', id: string, name: string } | null }> } } | null };

export type EvaSummaryFragment = { __typename?: 'Variant', evaEvidences: { __typename?: 'EvidencePage', count: number } };

export type VariantEnhancerToGenePredictionsQueryVariables = Exact<{
  variantId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
  sort?: Array<EnhancerToGeneSort> | EnhancerToGeneSort;
  search?: InputMaybe<EnhancerToGeneSearch>;
}>;


export type VariantEnhancerToGenePredictionsQuery = { __typename?: 'Query', variant?: { __typename?: 'Variant', referenceAllele: string, alternateAllele: string, enhancerToGene: { __typename?: 'EnhancerToGenePage', count: number, rows: Array<{ __typename?: 'EnhancerToGene', chromosome: Chromosome, start: number, end: number, pmid: string, biosampleFromSourceId?: string | null, score: number, datasourceId: string, distanceToTss: number, studyId: string, intervalType: string, target?: { __typename?: 'Target', id: string, approvedSymbol: string, approvedName: string } | null, biosample?: { __typename?: 'Biosample', biosampleId: string, biosampleName: string } | null, resourceScore: Array<{ __typename?: 'ResourceScore', name: string, value: number }> }> } } | null };

export type VariantEnhancerToGenePredictionsSummaryFragment = { __typename?: 'Variant', enhancerToGene: { __typename?: 'EnhancerToGenePage', count: number } };

export type VariantGwasCredibleSetsPlotQueryVariables = Exact<{
  variantId: Scalars['String']['input'];
}>;


export type VariantGwasCredibleSetsPlotQuery = { __typename?: 'Query', variant?: { __typename?: 'Variant', referenceAllele: string, alternateAllele: string, credibleSetsView: { __typename?: 'VariantCredibleSetPage', rows: Array<{ __typename?: 'VariantCredibleSet', credibleSetId: string, pValueMantissa?: number | null, pValueExponent?: number | null, beta?: number | null, leadVariantId: string, diseaseTherapeuticAreas: Array<{ __typename?: 'VariantCredibleSetDisease', id: string }> }> } } | null };

export type VariantGwasCredibleSetsSummaryFragment = { __typename?: 'Variant', gwasCredibleSets: { __typename?: 'CredibleSetPage', count: number } };

export type GwasCredibleSetsTableQueryVariables = Exact<{
  variantId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
  sort?: Array<VariantCredibleSetsSort> | VariantCredibleSetsSort;
  search?: InputMaybe<VariantCredibleSetsSearch>;
}>;


export type GwasCredibleSetsTableQuery = { __typename?: 'Query', variant?: { __typename?: 'Variant', variantId: string, referenceAllele: string, alternateAllele: string, gwasCredibleSets: { __typename?: 'CredibleSetPage', count: number }, credibleSetsView: { __typename?: 'VariantCredibleSetPage', count: number, rows: Array<{ __typename?: 'VariantCredibleSet', credibleSetId: string, leadVariantId: string, leadReferenceAllele: string, leadAlternateAllele: string, traitFromSource: string, studyId: string, pValueMantissa?: number | null, pValueExponent?: number | null, beta?: number | null, posteriorProbability: number, fineMappingMethod: FineMappingMethod, confidence: number, topL2GGeneId?: string | null, topL2GApprovedSymbol?: string | null, topL2GScore?: number | null, locusSize: number, diseases: Array<{ __typename?: 'VariantCredibleSetDisease', id: string, name: string }> }> } } | null };

export type VariantGwasCredibleSetsTooltipQueryVariables = Exact<{
  credibleSetId: Scalars['String']['input'];
  variantId: Scalars['String']['input'];
}>;


export type VariantGwasCredibleSetsTooltipQuery = { __typename?: 'Query', credibleSet?: { __typename?: 'CredibleSet', credibleSetId: string, leadPValueMantissa?: number | null, leadPValueExponent?: number | null, leadBeta?: number | null, fineMappingMethod: FineMappingMethod, confidence: number, locusSize: number, leadVariant?: { __typename?: 'Variant', variantId: string, referenceAllele: string, alternateAllele: string } | null, study?: { __typename?: 'Study', id: string, traitFromSource: string, diseases: Array<{ __typename?: 'Disease', id: string, name: string }> } | null, locus: { __typename?: 'LocusPage', rows: Array<{ __typename?: 'Locus', posteriorProbability: number }> }, l2GPredictions: { __typename?: 'L2GPredictionPage', rows: Array<{ __typename?: 'L2Gprediction', score: number, target?: { __typename?: 'Target', id: string, approvedSymbol: string } | null }> } } | null };

export type MolecularStructureQueryVariables = Exact<{
  variantId: Scalars['String']['input'];
}>;


export type MolecularStructureQuery = { __typename?: 'Query', variant?: { __typename?: 'Variant', referenceAllele: string, alternateAllele: string, proteinCodingCoordinates: { __typename?: 'ProteinCodingCoordinatesPage', count: number, rows: Array<{ __typename?: 'ProteinCodingCoordinates', uniprotAccessions: Array<string>, referenceAminoAcid: string, alternateAminoAcid: string, aminoAcidPosition: number, target?: { __typename?: 'Target', id: string, approvedSymbol: string } | null }> } } | null };

export type VariantMolecularStructureSummaryFragment = { __typename?: 'Variant', proteinCodingCoordinates: { __typename?: 'ProteinCodingCoordinatesPage', count: number, rows: Array<{ __typename?: 'ProteinCodingCoordinates', referenceAminoAcid: string }> } };

export type PharmacogenomicsQueryVariables = Exact<{
  variantId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
  sort?: Array<PharmacogenomicsSort> | PharmacogenomicsSort;
  search?: InputMaybe<PharmacogenomicsSearch>;
}>;


export type PharmacogenomicsQuery = { __typename?: 'Query', variant?: { __typename?: 'Variant', referenceAllele: string, alternateAllele: string, pharmacogenomics: { __typename?: 'PharmacogenomicsPage', count: number, rows: Array<{ __typename?: 'Pharmacogenomics', genotypeId?: string | null, isDirectTarget: boolean, phenotypeFromSourceId?: string | null, genotypeAnnotationText?: string | null, phenotypeText?: string | null, pgxCategory: string, evidenceLevel: string, studyId?: string | null, literature: Array<string>, variantAnnotation: Array<{ __typename?: 'VariantAnnotation', entity?: string | null, effect?: string | null, effectType?: string | null, effectDescription?: string | null, literature?: string | null, directionality?: string | null, baseAlleleOrGenotype?: string | null, comparisonAlleleOrGenotype?: string | null }>, target?: { __typename?: 'Target', id: string, approvedSymbol: string } | null, drugs: Array<{ __typename?: 'DrugWithIdentifiers', drugFromSource: string, drugId: string }> }> } } | null };

export type VariantPharmacogenomicsSummaryFragment = { __typename?: 'Variant', pharmacogenomics: { __typename?: 'PharmacogenomicsPage', count: number } };

export type VariantQtlCredibleSetsQueryVariables = Exact<{
  variantId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
  sort?: Array<VariantCredibleSetsSort> | VariantCredibleSetsSort;
  search?: InputMaybe<VariantCredibleSetsSearch>;
}>;


export type VariantQtlCredibleSetsQuery = { __typename?: 'Query', variant?: { __typename?: 'Variant', referenceAllele: string, alternateAllele: string, qtlCredibleSets: { __typename?: 'VariantCredibleSetPage', count: number, rows: Array<{ __typename?: 'VariantCredibleSet', credibleSetId: string, pValueMantissa?: number | null, pValueExponent?: number | null, beta?: number | null, fineMappingMethod: FineMappingMethod, confidence: number, isTransQtl: boolean, leadVariantId: string, leadReferenceAllele: string, leadAlternateAllele: string, studyId: string, studyType: StudyType, condition?: string | null, studyTargetId?: string | null, studyTargetApprovedSymbol?: string | null, biosampleId?: string | null, biosampleName?: string | null, posteriorProbability: number, locusSize: number }> } } | null };

export type VariantQtlCredibleSetsSummaryFragment = { __typename?: 'Variant', qtlCredibleSets: { __typename?: 'VariantCredibleSetPage', count: number } };

export type UniProtVariantsQueryVariables = Exact<{
  variantId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
}>;


export type UniProtVariantsQuery = { __typename?: 'Query', variant?: { __typename?: 'Variant', variantId: string, referenceAllele: string, alternateAllele: string, uniProtEvidences: { __typename?: 'EvidencePage', count: number, rows: Array<{ __typename?: 'Evidence', targetFromSourceId?: string | null, confidence?: string | null, diseaseFromSource?: string | null, literature: Array<string>, disease?: { __typename?: 'Disease', id: string, name: string } | null }> } } | null };

export type UniProtVariantsSummaryFragment = { __typename?: 'Variant', uniProtEvidences: { __typename?: 'EvidencePage', count: number } };

export type VariantEffectQueryVariables = Exact<{
  variantId: Scalars['String']['input'];
}>;


export type VariantEffectQuery = { __typename?: 'Query', variant?: { __typename?: 'Variant', referenceAllele: string, alternateAllele: string, variantEffect: Array<{ __typename?: 'VariantEffect', method?: string | null, assessment?: string | null, score?: number | null, assessmentFlag?: string | null, normalisedScore?: number | null }> } | null };

export type VariantEffectSummaryFragment = { __typename?: 'Variant', variantEffect: Array<{ __typename?: 'VariantEffect', method?: string | null }> };

export type VariantEffectPredictorQueryVariables = Exact<{
  variantId: Scalars['String']['input'];
  index?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
  sort?: Array<VariantTranscriptConsequencesSort> | VariantTranscriptConsequencesSort;
  search?: InputMaybe<VariantTranscriptConsequencesSearch>;
}>;


export type VariantEffectPredictorQuery = { __typename?: 'Query', variant?: { __typename?: 'Variant', referenceAllele: string, alternateAllele: string, transcriptConsequencesView: { __typename?: 'VariantTranscriptConsequencePage', count: number, rows: Array<{ __typename?: 'VariantTranscriptConsequence', aminoAcidChange?: string | null, uniprotAccessions: Array<string>, codons?: string | null, distanceFromFootprint: number, distanceFromTss: number, impact?: string | null, transcriptId?: string | null, variantConsequences: Array<{ __typename?: 'SequenceOntologyTerm', id: string, label: string }>, target?: { __typename?: 'Target', id: string, approvedSymbol: string, biotype: string } | null }> } } | null };

export type VariantEffectPredictorSummaryFragment = { __typename?: 'Variant', transcriptConsequencesView: { __typename?: 'VariantTranscriptConsequencePage', count: number } };

export type VariantGenomicRegionRegionTargetsQueryVariables = Exact<{
  chromosome: Chromosome;
  start: Scalars['Int']['input'];
  end: Scalars['Int']['input'];
}>;


export type VariantGenomicRegionRegionTargetsQuery = { __typename?: 'Query', region: { __typename?: 'Region', targets: { __typename?: 'TargetPage', count: number, rows: Array<{ __typename?: 'Target', id: string, approvedSymbol: string, biotype: string, genomicLocation: { __typename?: 'GenomicLocation', start: number, end: number, strand: Strand }, transcripts: { __typename?: 'Transcripts', rows: Array<{ __typename?: 'Transcript', start: number, end: number, isEnsemblCanonical: boolean, exons: Array<{ __typename?: 'Exon', start: number, end: number }> }> } }> } } };

export type VariantGenomicRegionSummaryFragment = { __typename?: 'Variant', chromosome: Chromosome, position: number, referenceAllele: string, alternateAllele: string };

export type ClinicalRecordsQueryVariables = Exact<{
  clinicalReportsIds: Array<Scalars['String']['input']> | Scalars['String']['input'];
}>;


export type ClinicalRecordsQuery = { __typename?: 'Query', clinicalReports: Array<{ __typename?: 'ClinicalReport', clinicalStage: ClinicalStage, id: string, origin: Origin, source: string, title?: string | null, trialOverallStatus?: string | null, trialStartDate?: any | null, year?: number | null }> };

export type RecordDetailQueryVariables = Exact<{
  clinicalReportId: Scalars['String']['input'];
}>;


export type RecordDetailQuery = { __typename?: 'Query', clinicalReport?: { __typename?: 'ClinicalReport', clinicalStage: ClinicalStage, countries: Array<string>, id: string, origin: Origin, phaseFromSource?: string | null, provider: Provider, source: string, trialDescription?: string | null, title?: string | null, trialNumberOfArms?: number | null, trialOverallStatus?: string | null, trialPrimaryPurpose?: string | null, trialStartDate?: any | null, trialWhyStopped?: string | null, trialStopReasonCategories: Array<string>, trialStudyType?: TrialStudyType | null, url?: string | null, year?: number | null, diseases: Array<{ __typename?: 'ClinicalDiseaseListItem', diseaseFromSource: string, disease?: { __typename?: 'Disease', id: string, name: string } | null }>, drugs: Array<{ __typename?: 'ClinicalReportDrugListItem', drugFromSource: string }>, sideEffects: Array<{ __typename?: 'ClinicalSideEffectListItem', diseaseFromSource?: string | null, disease?: { __typename?: 'Disease', name: string } | null }>, trialLiterature: Array<{ __typename?: 'TrialLiterature', id: string, referenceType: string }>, trialSponsor: { __typename?: 'TrialSponsor', agencyClass?: string | null, name?: string | null } } | null };

export const CredibleSetProfileHeaderFragment = gql`
    fragment CredibleSetProfileHeaderFragment on CredibleSet {
  leadPValueMantissa
  leadPValueExponent
  leadBeta
  leadStandardError
  leadEffectAlleleFrequency
  qualityControls
  locus(filter: {variantIds: $variantIds}) {
    count
    rows {
      posteriorProbability
      pValueMantissa
      pValueExponent
      reportedBeta
      reportedStandardError
    }
  }
  leadVariant {
    variantId
    chromosome
    position
    rsIds
  }
  fineMappingMethod
  purityMinR2
  locusStart
  locusEnd
  confidence
  study {
    id
    projectId
    publicationFirstAuthor
    publicationDate
    traitFromSource
    diseases {
      id
      name
    }
    backgroundTraits {
      id
      name
    }
    target {
      id
      approvedSymbol
    }
    biosample {
      biosampleId
      biosampleName
    }
    publicationJournal
    pubmedId
    nSamples
    cohorts
    initialSampleSize
    studyType
    hasSumstats
    analysisFlags
    SumstatQCValues {
      QCCheckName
      QCCheckValue
    }
    ldPopulationStructure {
      ldPopulation
      relativeSampleSize
    }
  }
}
    `;
export const DiseaseProfileHeaderFragment = gql`
    fragment DiseaseProfileHeaderFragment on Disease {
  description
  synonyms {
    relation
    terms
  }
}
    `;
export const DrugProfileHeaderFragment = gql`
    fragment DrugProfileHeaderFragment on Drug {
  description
  drugType
  synonyms {
    label
    source
  }
  parentMolecule {
    id
    name
  }
  childMolecules {
    id
    name
  }
  maximumClinicalStage
  tradeNames {
    label
    source
  }
}
    `;
export const StudyProfileHeaderFragment = gql`
    fragment StudyProfileHeaderFragment on Study {
  studyType
  publicationFirstAuthor
  publicationDate
  publicationJournal
  pubmedId
  traitFromSource
  projectId
  backgroundTraits {
    id
    name
  }
  diseases {
    id
    name
  }
  target {
    id
    approvedSymbol
  }
  nSamples
  initialSampleSize
  nCases
  nControls
  cohorts
  ldPopulationStructure {
    ldPopulation
    relativeSampleSize
  }
  hasSumstats
  SumstatQCValues {
    QCCheckName
    QCCheckValue
  }
  qualityControls
  analysisFlags
  biosample {
    biosampleId
    biosampleName
  }
  condition
}
    `;
export const TargetProfileHeaderFragment = gql`
    fragment TargetProfileHeaderFragment on Target {
  synonyms {
    label
    source
  }
  functionDescriptions
  isEssential
  genomicLocation {
    chromosome
    start
    end
    strand
  }
  canonicalTranscript {
    chromosome
    start
    end
    strand
  }
}
    `;
export const VariantProfileHeaderFragment = gql`
    fragment VariantProfileHeaderFragment on Variant {
  chromosome
  position
  referenceAllele
  alternateAllele
  variantDescription
  alleleFrequencies {
    populationName
    alleleFrequency
  }
  mostSevereConsequence {
    id
    label
  }
}
    `;
export const CredibleSetGenomicRegionSummaryFragment = gql`
    fragment CredibleSetGenomicRegionSummaryFragment on CredibleSet {
  l2GPredictions {
    count
  }
}
    `;
export const CredibleSetEnhancerToGenePredictionsSummaryFragment = gql`
    fragment CredibleSetEnhancerToGenePredictionsSummaryFragment on CredibleSet {
  leadVariant {
    enhancerToGene {
      count
    }
  }
}
    `;
export const GwasColocSummaryFragment = gql`
    fragment GWASColocSummaryFragment on CredibleSet {
  colocalisationView(studyTypes: [gwas], page: {size: 1, index: 0}) {
    count
  }
}
    `;
export const Locus2GeneQueryFragment = gql`
    fragment Locus2GeneQueryFragment on CredibleSet {
  l2GPredictions {
    count
  }
}
    `;
export const MolQtlColocSummaryFragment = gql`
    fragment MolQTLColocSummaryFragment on CredibleSet {
  molqtlcolocalisation: colocalisationView(
    studyTypes: [scsqtl, sceqtl, scpqtl, sctuqtl, sqtl, eqtl, pqtl, tuqtl]
    page: {size: 1, index: 0}
  ) {
    count
  }
}
    `;
export const VariantsSummaryFragment = gql`
    fragment VariantsSummaryFragment on CredibleSet {
  locusView(page: {index: 0, size: 1}) {
    count
  }
  locusSize
}
    `;
export const DiseaseBibliography = gql`
    fragment DiseaseBibliography on Disease {
  literatureOcurrences(page: {index: 0, size: 1}) {
    count
  }
}
    `;
export const DrugsSummaryFragment = gql`
    fragment DrugsSummaryFragment on Disease {
  drugAndClinicalCandidates {
    count
  }
}
    `;
export const OtProjectsSummaryFragment = gql`
    fragment OTProjectsSummaryFragment on Disease {
  otarProjects(page: {index: 0, size: 1}) {
    count
  }
}
    `;
export const OntologySummaryFragment = gql`
    fragment OntologySummaryFragment on Disease {
  id
  name
  isTherapeuticArea
  therapeuticAreas {
    id
  }
}
    `;
export const PhenotypesSummaryFragment = gql`
    fragment PhenotypesSummaryFragment on Disease {
  phenotypes(page: {index: 0, size: 1}) {
    count
  }
}
    `;
export const AdverseEventsSummaryFragment = gql`
    fragment AdverseEventsSummaryFragment on Drug {
  adverseEvents(page: {index: 0, size: 1}) {
    count
  }
}
    `;
export const DrugBibliography = gql`
    fragment DrugBibliography on Drug {
  literatureOcurrences(page: {index: 0, size: 1}) {
    count
  }
}
    `;
export const DrugWarningsSummaryFragment = gql`
    fragment DrugWarningsSummaryFragment on Drug {
  drugWarnings(page: {index: 0, size: 1}) {
    count
  }
}
    `;
export const IndicationsSummaryFragment = gql`
    fragment IndicationsSummaryFragment on Drug {
  indications(page: {index: 0, size: 1}) {
    count
  }
}
    `;
export const MechanismsOfActionSummaryFragment = gql`
    fragment MechanismsOfActionSummaryFragment on Drug {
  mechanismsOfAction {
    uniqueActionTypes
    uniqueTargetTypes
  }
  parentMolecule {
    id
    name
  }
  childMolecules {
    id
    name
  }
}
    `;
export const DrugPharmacogenomicsSummaryFragment = gql`
    fragment DrugPharmacogenomicsSummaryFragment on Drug {
  pharmacogenomics(page: {index: 0, size: 1}) {
    count
  }
}
    `;
export const CrisprSummary = gql`
    fragment crisprSummary on Disease {
  evidenceViews(ensemblIds: [$ensgId]) {
    crispr(page: {index: 0, size: 1}) {
      count
    }
  }
}
    `;
export const CrisprScreenSummary = gql`
    fragment CrisprScreenSummary on Disease {
  evidenceViews(ensemblIds: [$ensgId]) {
    crisprScreen(page: {index: 0, size: 1}) {
      count
    }
  }
}
    `;
export const CancerBiomarkersEvidenceFragment = gql`
    fragment CancerBiomarkersEvidenceFragment on Disease {
  evidenceViews(ensemblIds: [$ensgId]) {
    cancerBiomarkers(page: {index: 0, size: 1}) {
      count
    }
  }
}
    `;
export const CancerGeneCensusSummary = gql`
    fragment CancerGeneCensusSummary on Disease {
  evidenceViews(ensemblIds: [$ensgId]) {
    cancerGeneCensus(page: {index: 0, size: 1}) {
      count
    }
  }
}
    `;
export const ClinGenSummaryFragment = gql`
    fragment ClinGenSummaryFragment on Disease {
  evidenceViews(ensemblIds: [$ensgId]) {
    clingen(page: {index: 0, size: 1}) {
      count
    }
  }
}
    `;
export const ClinicalPrecedenceSummaryFragment = gql`
    fragment ClinicalPrecedenceSummaryFragment on Disease {
  evidenceViews(ensemblIds: [$ensgId]) {
    clinicalPrecedence(page: {index: 0, size: 1}) {
      count
    }
  }
}
    `;
export const EvaSummary = gql`
    fragment evaSummary on Disease {
  evidenceViews(ensemblIds: [$ensgId]) {
    eva(page: {index: 0, size: 1}) {
      count
    }
  }
}
    `;
export const EvaSomaticSummary = gql`
    fragment evaSomaticSummary on Disease {
  evidenceViews(ensemblIds: [$ensgId]) {
    evaSomatic(page: {index: 0, size: 1}) {
      count
    }
  }
}
    `;
export const EuropePmcSummaryFragment = gql`
    fragment EuropePmcSummaryFragment on Disease {
  evidenceViews(ensemblIds: [$ensgId]) {
    europePmc(page: {index: 0, size: 1}) {
      count
    }
  }
}
    `;
export const ExpressionAtlasSummary = gql`
    fragment expressionAtlasSummary on Disease {
  evidenceViews(ensemblIds: [$ensgId]) {
    expressionAtlas(page: {index: 0, size: 1}) {
      count
    }
  }
}
    `;
export const EvidenceGwasCredibleSetsSummaryFragment = gql`
    fragment EvidenceGWASCredibleSetsSummaryFragment on Disease {
  evidenceViews(ensemblIds: [$ensgId]) {
    gwasCredibleSets(page: {index: 0, size: 1}) {
      count
    }
  }
}
    `;
export const Gene2PhenotypeSummaryFragment = gql`
    fragment Gene2PhenotypeSummaryFragment on Disease {
  evidenceViews(ensemblIds: [$ensgId]) {
    gene2Phenotype(page: {index: 0, size: 1}) {
      count
    }
  }
}
    `;
export const GeneBurdenSummary = gql`
    fragment geneBurdenSummary on Disease {
  evidenceViews(ensemblIds: [$ensgId]) {
    geneBurden(page: {index: 0, size: 1}) {
      count
    }
  }
}
    `;
export const GenomicsEnglandSummaryFragment = gql`
    fragment GenomicsEnglandSummaryFragment on Disease {
  evidenceViews(ensemblIds: [$ensgId]) {
    genomicsEnglandPanelApp(page: {index: 0, size: 1}) {
      count
    }
  }
}
    `;
export const ImcpSummaryFragment = gql`
    fragment IMCPSummaryFragment on Disease {
  evidenceViews(ensemblIds: [$ensgId]) {
    impc(page: {index: 0, size: 1}) {
      count
    }
  }
}
    `;
export const IntOgenSummaryFragment = gql`
    fragment IntOgenSummaryFragment on Disease {
  evidenceViews(ensemblIds: [$ensgId]) {
    intogen(page: {index: 0, size: 1}) {
      count
    }
  }
}
    `;
export const OtCrisprSummary = gql`
    fragment OtCrisprSummary on Disease {
  evidenceViews(ensemblIds: [$ensgId]) {
    otCrispr(page: {index: 0, size: 1}) {
      count
    }
  }
}
    `;
export const OtEncoreSummary = gql`
    fragment otEncoreSummary on Disease {
  evidenceViews(ensemblIds: [$ensgId]) {
    encore(page: {index: 0, size: 1}) {
      count
    }
  }
}
    `;
export const OtValidationSummary = gql`
    fragment otValidationSummary on Disease {
  evidenceViews(ensemblIds: [$ensgId]) {
    otCrisprValidation(page: {index: 0, size: 1}) {
      count
    }
  }
}
    `;
export const OrphanetSummaryFragment = gql`
    fragment OrphanetSummaryFragment on Disease {
  evidenceViews(ensemblIds: [$ensgId]) {
    orphanet(page: {index: 0, size: 1}) {
      count
    }
  }
}
    `;
export const ReactomeSummary = gql`
    fragment reactomeSummary on Disease {
  evidenceViews(ensemblIds: [$ensgId]) {
    reactome(page: {index: 0, size: 1}) {
      count
    }
  }
}
    `;
export const UniprotLiteratureSummary = gql`
    fragment UniprotLiteratureSummary on Disease {
  evidenceViews(ensemblIds: [$ensgId]) {
    uniprotLiterature(page: {index: 0, size: 1}) {
      count
    }
  }
}
    `;
export const UniprotVariantsSummary = gql`
    fragment UniprotVariantsSummary on Disease {
  evidenceViews(ensemblIds: [$ensgId]) {
    uniprotVariants(page: {index: 0, size: 1}) {
      count
    }
  }
}
    `;
export const StudyGwasCredibleSetsSummaryFragment = gql`
    fragment StudyGWASCredibleSetsSummaryFragment on Study {
  credibleSetsView(page: {size: 1, index: 0}) {
    count
  }
}
    `;
export const StudyQtlCredibleSetsSummaryFragment = gql`
    fragment StudyQTLCredibleSetsSummaryFragment on Study {
  qtlCredibleSets: credibleSetsView(page: {size: 1, index: 0}) {
    count
  }
}
    `;
export const ExpressionSummaryFragment = gql`
    fragment ExpressionSummaryFragment on Target {
  baselineExpression(page: {index: 0, size: 1}) {
    count
  }
}
    `;
export const EntitiesSummaryFragment = gql`
    fragment EntitiesSummaryFragment on Target {
  literatureOcurrences(page: {index: 0, size: 1}) {
    count
  }
}
    `;
export const CancerHallmarksSummaryFragment = gql`
    fragment CancerHallmarksSummaryFragment on Target {
  hallmarks {
    cancerHallmarks {
      impact
      label
    }
  }
}
    `;
export const ChemicalProbesSummaryFragment = gql`
    fragment ChemicalProbesSummaryFragment on Target {
  chemicalProbes {
    id
  }
}
    `;
export const CompGenomicsSummaryFragment = gql`
    fragment CompGenomicsSummaryFragment on Target {
  homologues {
    homologyType
  }
}
    `;
export const DepmapSummaryFragment = gql`
    fragment DepmapSummaryFragment on Target {
  depMapEssentiality(page: {index: 0, size: 1}) {
    count
  }
}
    `;
export const TargetDrugsSummaryFragment = gql`
    fragment TargetDrugsSummaryFragment on Target {
  drugAndClinicalCandidates {
    count
  }
}
    `;
export const GeneOntologySummaryFragment = gql`
    fragment GeneOntologySummaryFragment on Target {
  id
  geneOntology {
    aspect
  }
}
    `;
export const GeneticConstraintFragment = gql`
    fragment GeneticConstraintFragment on Target {
  geneticConstraint {
    constraintType
    upperBin6
  }
}
    `;
export const TargetMolecularInteractionsSummaryFragment = gql`
    fragment TargetMolecularInteractionsSummaryFragment on Target {
  interactions {
    count
  }
}
    `;
export const TargetMolecularStructureSummaryFragment = gql`
    fragment TargetMolecularStructureSummaryFragment on Target {
  proteinIds {
    id
    source
  }
}
    `;
export const MousePhenotypesSummaryFragment = gql`
    fragment MousePhenotypesSummaryFragment on Target {
  mousePhenotypes(page: {index: 0, size: 1}) {
    count
  }
}
    `;
export const PathwaysSummaryFragment = gql`
    fragment PathwaysSummaryFragment on Target {
  pathways {
    pathwayId
  }
}
    `;
export const TargetPharmacogenomicsSummaryFragment = gql`
    fragment TargetPharmacogenomicsSummaryFragment on Target {
  pharmacogenomics(page: {index: 0, size: 1}) {
    count
  }
}
    `;
export const TargetQtlCredibleSetsSummaryFragment = gql`
    fragment TargetQTLCredibleSetsSummaryFragment on Target {
  credibleSets: credibleSetsView(
    studyTypes: [scsqtl, sceqtl, scpqtl, sctuqtl, sqtl, eqtl, pqtl, tuqtl]
    page: {size: 1, index: 0}
  ) {
    count
  }
}
    `;
export const SafetySummaryFragment = gql`
    fragment SafetySummaryFragment on Target {
  safetyLiabilities {
    event
  }
}
    `;
export const SubcellularLocationFragment = gql`
    fragment SubcellularLocationFragment on Target {
  subcellularLocations {
    source
  }
}
    `;
export const TargetGenomicRegionSummaryFragment = gql`
    fragment TargetGenomicRegionSummaryFragment on Target {
  id
  approvedSymbol
  canonicalTranscript {
    chromosome
    start
    end
  }
}
    `;
export const TractabilitySummaryFragment = gql`
    fragment TractabilitySummaryFragment on Target {
  id
  tractability {
    modality
  }
}
    `;
export const EvaSummaryFragment = gql`
    fragment EVASummaryFragment on Variant {
  evaEvidences: evidences(datasourceIds: [eva]) {
    count
  }
}
    `;
export const VariantEnhancerToGenePredictionsSummaryFragment = gql`
    fragment VariantEnhancerToGenePredictionsSummaryFragment on Variant {
  enhancerToGene {
    count
  }
}
    `;
export const VariantGwasCredibleSetsSummaryFragment = gql`
    fragment VariantGWASCredibleSetsSummaryFragment on Variant {
  gwasCredibleSets: credibleSets(
    filter: {studyTypes: [gwas]}
    page: {size: 1, index: 0}
  ) {
    count
  }
}
    `;
export const VariantMolecularStructureSummaryFragment = gql`
    fragment VariantMolecularStructureSummaryFragment on Variant {
  proteinCodingCoordinates(page: {index: 0, size: 1}) {
    count
    rows {
      referenceAminoAcid
    }
  }
}
    `;
export const VariantPharmacogenomicsSummaryFragment = gql`
    fragment VariantPharmacogenomicsSummaryFragment on Variant {
  pharmacogenomics {
    count
  }
}
    `;
export const VariantQtlCredibleSetsSummaryFragment = gql`
    fragment VariantQTLCredibleSetsSummaryFragment on Variant {
  qtlCredibleSets: credibleSetsView(
    studyTypes: [scsqtl, sceqtl, scpqtl, sctuqtl, sqtl, eqtl, pqtl, tuqtl]
    page: {size: 1, index: 0}
  ) {
    count
  }
}
    `;
export const UniProtVariantsSummaryFragment = gql`
    fragment UniProtVariantsSummaryFragment on Variant {
  uniProtEvidences: evidences(datasourceIds: [uniprot_variants]) {
    count
  }
}
    `;
export const VariantEffectSummaryFragment = gql`
    fragment VariantEffectSummaryFragment on Variant {
  variantEffect {
    method
  }
}
    `;
export const VariantEffectPredictorSummaryFragment = gql`
    fragment VariantEffectPredictorSummaryFragment on Variant {
  transcriptConsequencesView(page: {index: 0, size: 1}) {
    count
  }
}
    `;
export const VariantGenomicRegionSummaryFragment = gql`
    fragment VariantGenomicRegionSummaryFragment on Variant {
  chromosome
  position
  referenceAllele
  alternateAllele
}
    `;
export const InteractionsSectionQueryDocument = gql`
    query InteractionsSectionQuery($ensgId: String!, $sourceDatabase: InteractionSourceDatabase, $index: Int = 0, $size: Int = 10, $scoreThreshold: Float) {
  target(ensemblId: $ensgId) {
    id
    interactions(
      sourceDatabase: $sourceDatabase
      scoreThreshold: $scoreThreshold
      page: {index: $index, size: $size}
    ) {
      count
      rows {
        targetB {
          id
        }
        score
      }
    }
  }
}
    `;
export const GeneEnrichmentAnalysisDiseaseAssociationsQueryDocument = gql`
    query GeneEnrichmentAnalysisDiseaseAssociationsQuery($efoId: String!, $index: Int!, $size: Int!, $sort: AssociationSort!, $datasourcePolicyOverrides: [DatasourcePolicyOverride!]!, $rowsFilter: [String!]!, $facetFilters: [String!]!, $entitySearch: String) {
  disease(efoId: $efoId) {
    id
    name
    associatedTargets(
      page: {index: $index, size: $size}
      sort: $sort
      datasourcePolicyOverrides: $datasourcePolicyOverrides
      Bs: $rowsFilter
      facetFilters: $facetFilters
      BFilter: $entitySearch
    ) {
      count
      rows {
        target {
          id
          approvedSymbol
          approvedName
          prioritisation {
            items {
              key
              value
            }
          }
        }
        score
        datasourceScores {
          componentId: id
          score
        }
      }
    }
  }
}
    `;
export const CredibleSetPageQueryDocument = gql`
    query CredibleSetPageQuery($credibleSetId: String!) {
  credibleSet(credibleSetId: $credibleSetId) {
    credibleSetId
    leadVariant {
      variantId
      referenceAllele
      alternateAllele
    }
    study {
      id
      studyType
    }
  }
}
    `;
export const DiseaseAssociationsQueryDocument = gql`
    query DiseaseAssociationsQuery($id: String!, $index: Int!, $size: Int!, $sort: AssociationSort!, $datasourcePolicyOverrides: [DatasourcePolicyOverride!]!, $rowsFilter: [String!]!, $facetFilters: [String!]!, $entitySearch: String) {
  disease(efoId: $id) {
    id
    name
    associatedTargets(
      page: {index: $index, size: $size}
      sort: $sort
      datasourcePolicyOverrides: $datasourcePolicyOverrides
      Bs: $rowsFilter
      facetFilters: $facetFilters
      BFilter: $entitySearch
    ) {
      count
      rows {
        target {
          id
          approvedSymbol
          approvedName
          prioritisation {
            items {
              key
              value
            }
          }
        }
        score
        datasourceScores {
          componentId: id
          score
        }
      }
    }
  }
}
    `;
export const DiseasePageQueryDocument = gql`
    query DiseasePageQuery($efoId: String!) {
  disease(efoId: $efoId) {
    id
    name
    dbXRefs
  }
}
    `;
export const DrugPageQueryDocument = gql`
    query DrugPageQuery($chemblId: String!) {
  drug(chemblId: $chemblId) {
    id
    name
    crossReferences {
      source
      ids
    }
  }
}
    `;
export const EvidencePageQueryDocument = gql`
    query EvidencePageQuery($ensgId: String!, $efoId: String!) {
  target(ensemblId: $ensgId) {
    id
    approvedSymbol
  }
  disease(efoId: $efoId) {
    id
    name
  }
}
    `;
export const StudyPageQueryDocument = gql`
    query StudyPageQuery($studyId: String!) {
  study(studyId: $studyId) {
    id
    studyType
    projectId
    diseases {
      id
      name
    }
  }
}
    `;
export const TargetAssociationsQueryDocument = gql`
    query TargetAssociationsQuery($id: String!, $index: Int!, $size: Int!, $sort: AssociationSort!, $datasourcePolicyOverrides: [DatasourcePolicyOverride!]!, $rowsFilter: [String!]!, $facetFilters: [String!]!, $entitySearch: String, $includeMeasurements: Boolean!) {
  target(ensemblId: $id) {
    id
    approvedSymbol
    associatedDiseases(
      page: {index: $index, size: $size}
      sort: $sort
      datasourcePolicyOverrides: $datasourcePolicyOverrides
      Bs: $rowsFilter
      facetFilters: $facetFilters
      BFilter: $entitySearch
      includeMeasurements: $includeMeasurements
    ) {
      count
      rows {
        disease {
          id
          name
        }
        score
        datasourceScores {
          componentId: id
          score
        }
      }
    }
  }
}
    `;
export const TargetPageQueryDocument = gql`
    query TargetPageQuery($ensgId: String!) {
  target(ensemblId: $ensgId) {
    id
    approvedSymbol
    approvedName
    proteinIds {
      id
      source
    }
    dbXrefs {
      id
      source
    }
  }
}
    `;
export const VariantPageQueryDocument = gql`
    query VariantPageQuery($variantId: String!) {
  variant(variantId: $variantId) {
    dbXrefs {
      id
      source
    }
    chromosome
    position
    referenceAllele
    alternateAllele
  }
}
    `;
export const CredibleSetGenomicRegionQueryDocument = gql`
    query CredibleSetGenomicRegionQuery($credibleSetId: String!, $size: Int!, $index: Int!) {
  credibleSet(credibleSetId: $credibleSetId) {
    leadVariant {
      id: variantId
      chromosome
      position
      referenceAllele
      alternateAllele
    }
    credibleSetId
    locus(page: {size: $size, index: $index}) {
      count
      rows {
        logBayesFactor
        posteriorProbability
        variant {
          id: variantId
          chromosome
          position
          referenceAllele
          alternateAllele
          mostSevereConsequence {
            id
            label
          }
        }
        pValueMantissa
        pValueExponent
        reportedBeta
        reportedStandardError
        r2Overall
      }
    }
    l2GPredictions {
      count
      rows {
        score
        shapBaseValue
        features {
          shapValue
          value
          name
        }
        target {
          id
          approvedSymbol
          genomicLocation {
            chromosome
            start
            end
          }
        }
      }
    }
  }
}
    `;
export const CredibleSetGenomicRegionRegionTargetsQueryDocument = gql`
    query CredibleSetGenomicRegionRegionTargetsQuery($chromosome: Chromosome!, $start: Int!, $end: Int!) {
  region(chromosome: $chromosome, start: $start, end: $end) {
    targets(page: {index: 0, size: 700}) {
      count
      rows {
        id
        approvedSymbol
        biotype
        genomicLocation {
          start
          end
          strand
        }
        transcripts(canonical: true) {
          rows {
            start
            end
            isEnsemblCanonical
            exons {
              start
              end
            }
          }
        }
      }
    }
  }
}
    `;
export const CredibleSetEnhancerToGenePredictionsQueryDocument = gql`
    query CredibleSetEnhancerToGenePredictionsQuery($credibleSetId: String!, $index: Int! = 0, $size: Int! = 10, $sort: [EnhancerToGeneSort!]! = [], $search: EnhancerToGeneSearch) {
  credibleSet(credibleSetId: $credibleSetId) {
    credibleSetId
    leadVariant {
      variantId
      referenceAllele
      alternateAllele
      enhancerToGene(page: {index: $index, size: $size}, sort: $sort, search: $search) {
        count
        rows {
          chromosome
          start
          end
          target {
            id
            approvedSymbol
            approvedName
          }
          pmid
          biosample {
            biosampleId
            biosampleName
          }
          biosampleFromSourceId
          score
          resourceScore {
            name
            value
          }
          datasourceId
          distanceToTss
          studyId
          intervalType
        }
      }
    }
  }
}
    `;
export const GwasColocQueryDocument = gql`
    query GWASColocQuery($credibleSetId: String!, $index: Int! = 0, $size: Int! = 10, $sort: [CredibleSetColocalisationsSort!]! = [], $search: CredibleSetColocalisationsSearch) {
  credibleSet(credibleSetId: $credibleSetId) {
    credibleSetId
    colocalisationView(
      studyTypes: [gwas]
      page: {index: $index, size: $size}
      sort: $sort
      search: $search
    ) {
      count
      rows {
        otherCredibleSetId
        studyId
        projectId
        traitFromSource
        publicationFirstAuthor
        leadVariantId
        leadReferenceAllele
        leadAlternateAllele
        pValueMantissa
        pValueExponent
        numberColocalisingVariants
        colocalisationMethod
        h3
        h4
        clpp
        betaRatioSignAverage
      }
    }
  }
}
    `;
export const Locus2GeneQueryDocument = gql`
    query Locus2GeneQuery($credibleSetId: String!, $page: Page) {
  credibleSet(credibleSetId: $credibleSetId) {
    credibleSetId
    l2GPredictions(page: $page) {
      count
      rows {
        shapBaseValue
        features {
          shapValue
          value
          name
        }
        score
        target {
          id
          approvedSymbol
        }
      }
    }
  }
}
    `;
export const MolQtlColocQueryDocument = gql`
    query MolQTLColocQuery($credibleSetId: String!, $index: Int! = 0, $size: Int! = 10, $sort: [CredibleSetColocalisationsSort!]! = [], $search: CredibleSetColocalisationsSearch) {
  credibleSet(credibleSetId: $credibleSetId) {
    credibleSetId
    molqtlcolocalisation: colocalisationView(
      studyTypes: [scsqtl, sceqtl, scpqtl, sctuqtl, sqtl, eqtl, pqtl, tuqtl]
      page: {index: $index, size: $size}
      sort: $sort
      search: $search
    ) {
      count
      rows {
        otherCredibleSetId
        studyId
        studyType
        isTransQtl
        targetId
        targetApprovedSymbol
        biosampleId
        biosampleName
        condition
        leadVariantId
        leadReferenceAllele
        leadAlternateAllele
        pValueMantissa
        pValueExponent
        numberColocalisingVariants
        colocalisationMethod
        h3
        h4
        clpp
        betaRatioSignAverage
      }
    }
  }
}
    `;
export const VariantsQueryDocument = gql`
    query VariantsQuery($credibleSetId: String!, $index: Int! = 0, $size: Int! = 10, $sort: [CredibleSetVariantsSort!]! = [], $search: CredibleSetVariantsSearch) {
  credibleSet(credibleSetId: $credibleSetId) {
    credibleSetId
    locusView(page: {index: $index, size: $size}, sort: $sort, search: $search) {
      count
      rows {
        variantId
        referenceAllele
        alternateAllele
        mostSevereConsequenceId
        mostSevereConsequenceLabel
        logBayesFactor
        posteriorProbability
        pValueMantissa
        pValueExponent
        reportedBeta
        reportedStandardError
        r2Overall
        sampleSize
        effectAlleleFrequency
        conditionalBeta
        conditionalStandardError
        rescaledAbsBeta
        rescaledStandardError
        rescaledDirection
      }
    }
  }
}
    `;
export const DiseaseBibliographyQueryDocument = gql`
    query DiseaseBibliographyQuery($id: String!, $ids: [String!] = [], $startYear: Int = null, $startMonth: Int = null, $endYear: Int = null, $endMonth: Int = null, $threshold: Float = 0.5, $size: Int! = 15, $entityNames: [String!] = [], $index: Int! = 0, $pageSize: Int! = 5) {
  disease(efoId: $id) {
    id
    name
    similarEntities(
      additionalIds: $ids
      threshold: $threshold
      page: {index: 0, size: $size}
      entityNames: $entityNames
    ) {
      count
      rows {
        score
        id
        object {
          ... on Target {
            id
            approvedSymbol
          }
          ... on Drug {
            id
            name
          }
          ... on Disease {
            id
            name
          }
        }
      }
    }
    literatureOcurrences(
      additionalIds: $ids
      page: {index: $index, size: $pageSize}
      startYear: $startYear
      startMonth: $startMonth
      endYear: $endYear
      endMonth: $endMonth
    ) {
      count
      stats {
        earliestPubDate
      }
      rows {
        pmid
        pmcid
        publicationDate
      }
    }
  }
}
    `;
export const DrugsQueryDocument = gql`
    query drugsQuery($efoId: String!, $index: Int! = 0, $size: Int! = 10, $sort: [ClinicalIndicationSort!]! = [{key: MAX_CLINICAL_STAGE, direction: DESCENDING}, {key: CLINICAL_REPORT_COUNT, direction: DESCENDING}], $search: ClinicalIndicationSearch) {
  disease(efoId: $efoId) {
    name
    drugAndClinicalCandidates(
      page: {index: $index, size: $size}
      sort: $sort
      search: $search
    ) {
      count
      rows {
        id
        maxClinicalStage
        drug {
          id
          name
        }
        clinicalReports {
          id
        }
      }
    }
  }
}
    `;
export const GwasStudiesQueryDocument = gql`
    query GWASStudiesQuery($diseaseIds: [String!]!, $size: Int! = 10, $index: Int! = 0, $sort: [DiseaseStudiesSort!]! = [], $search: DiseaseStudiesSearch) {
  studies: diseases(efoIds: $diseaseIds) {
    studiesView(sort: $sort, search: $search, page: {size: $size, index: $index}) {
      count
      rows {
        id
        projectId
        traitFromSource
        publicationFirstAuthor
        publicationDate
        publicationJournal
        nSamples
        cohorts
        pubmedId
        ldPopulationStructure {
          ldPopulation
          relativeSampleSize
        }
        credibleSetsCount
      }
    }
  }
}
    `;
export const OtProjectsQueryDocument = gql`
    query OTProjectsQuery($efoId: String!, $index: Int! = 0, $size: Int! = 10) {
  disease(efoId: $efoId) {
    id
    otarProjects(page: {index: $index, size: $size}) {
      count
      rows {
        otarCode
        status
        projectName
        reference
        integratesInPPP
      }
    }
  }
}
    `;
export const OntologyAncestorsQueryDocument = gql`
    query OntologyAncestorsQuery($ids: [String!]!, $size: Int!) {
  diseases(efoIds: $ids, page: {index: 0, size: $size}, sort: []) {
    count
    rows {
      id
      name
      isTherapeuticArea
      parents {
        id
      }
    }
  }
}
    `;
export const OntologyQueryDocument = gql`
    query OntologyQuery($efoId: String!) {
  disease(efoId: $efoId) {
    id
    name
    isTherapeuticArea
    ancestors
    parents {
      id
    }
    children {
      id
      name
      isTherapeuticArea
      parents {
        id
      }
    }
  }
}
    `;
export const PhenotypesQueryDocument = gql`
    query PhenotypesQuery($efoId: String!, $index: Int! = 0, $size: Int! = 10) {
  disease(efoId: $efoId) {
    id
    phenotypes(page: {index: $index, size: $size}) {
      count
      rows {
        phenotypeHPO {
          id
          name
          description
          namespace
        }
        phenotypeEFO {
          id
          name
        }
        evidence {
          aspect
          bioCuration
          diseaseFromSourceId
          diseaseFromSource
          evidenceType
          frequency
          qualifierNot
          onset {
            name
            id
          }
          modifiers {
            name
            id
          }
          references
          sex
          resource
        }
      }
    }
  }
}
    `;
export const AdverseEventsQueryDocument = gql`
    query AdverseEventsQuery($chemblId: String!, $index: Int! = 0, $size: Int! = 10) {
  drug(chemblId: $chemblId) {
    id
    maxLlr: adverseEvents(page: {index: 0, size: 1}) {
      rows {
        logLR
      }
    }
    adverseEvents(page: {index: $index, size: $size}) {
      count
      stats {
        criticalValue
      }
      rows {
        name
        count
        logLR
        meddraCode
      }
    }
  }
}
    `;
export const DrugBibliographyQueryDocument = gql`
    query DrugBibliographyQuery($id: String!, $ids: [String!] = [], $startYear: Int = null, $startMonth: Int = null, $endYear: Int = null, $endMonth: Int = null, $threshold: Float = 0.5, $size: Int! = 15, $entityNames: [String!] = [], $index: Int! = 0, $pageSize: Int! = 5) {
  drug(chemblId: $id) {
    id
    name
    similarEntities(
      additionalIds: $ids
      threshold: $threshold
      page: {index: 0, size: $size}
      entityNames: $entityNames
    ) {
      count
      rows {
        score
        id
        object {
          ... on Target {
            id
            approvedSymbol
          }
          ... on Drug {
            id
            name
          }
          ... on Disease {
            id
            name
          }
        }
      }
    }
    literatureOcurrences(
      additionalIds: $ids
      page: {index: $index, size: $pageSize}
      startYear: $startYear
      startMonth: $startMonth
      endYear: $endYear
      endMonth: $endMonth
    ) {
      count
      stats {
        earliestPubDate
      }
      rows {
        pmid
        pmcid
        publicationDate
      }
    }
  }
}
    `;
export const DrugWarningsQueryDocument = gql`
    query DrugWarningsQuery($chemblId: String!, $index: Int! = 0, $size: Int! = 10) {
  drug(chemblId: $chemblId) {
    id
    drugWarnings(page: {index: $index, size: $size}) {
      count
      rows {
        id
        warningType
        description
        toxicityClass
        country
        year
        efoTerm
        efoId
        efoIdForWarningClass
        references {
          id
          source
          url
        }
      }
    }
  }
}
    `;
export const IndicationsQueryDocument = gql`
    query IndicationsQuery($chemblId: String!, $index: Int! = 0, $size: Int! = 10, $sort: [DrugIndicationSort!]! = [{key: MAX_CLINICAL_STAGE, direction: DESCENDING}, {key: CLINICAL_REPORT_COUNT, direction: DESCENDING}], $search: DrugIndicationSearch) {
  drug(chemblId: $chemblId) {
    id
    indications(page: {index: $index, size: $size}, sort: $sort, search: $search) {
      count
      rows {
        id
        maxClinicalStage
        disease {
          id
          name
        }
        clinicalReports {
          id
        }
      }
    }
  }
}
    `;
export const MechanismsOfActionSectionQueryDocument = gql`
    query MechanismsOfActionSectionQuery($chemblId: String!) {
  drug(chemblId: $chemblId) {
    id
    mechanismsOfAction {
      rows {
        mechanismOfAction
        targetName
        curation
        targets {
          id
          approvedSymbol
        }
        references {
          source
          ids
          urls
        }
      }
      uniqueActionTypes
      uniqueTargetTypes
    }
    parentMolecule {
      id
      name
    }
    childMolecules {
      id
      name
    }
  }
}
    `;
export const DrugPharmacogenomicsQueryDocument = gql`
    query DrugPharmacogenomicsQuery($chemblId: String!, $index: Int! = 0, $size: Int! = 10, $sort: [PharmacogenomicsSort!]! = [], $search: PharmacogenomicsSearch) {
  drug(chemblId: $chemblId) {
    id
    pharmacogenomics(
      page: {index: $index, size: $size}
      sort: $sort
      search: $search
    ) {
      count
      rows {
        variantAnnotation {
          entity
          effect
          effectType
          effectDescription
          literature
          directionality
          baseAlleleOrGenotype
          comparisonAlleleOrGenotype
        }
        variantId
        variantRsId
        genotypeId
        variantId
        variantFunctionalConsequence {
          id
          label
        }
        target {
          id
          approvedSymbol
        }
        haplotypeId
        haplotypeFromSourceId
        isDirectTarget
        phenotypeFromSourceId
        genotypeAnnotationText
        phenotypeText
        pgxCategory
        evidenceLevel
        studyId
        literature
      }
    }
  }
}
    `;
export const CrisprQueryDocument = gql`
    query CrisprQuery($ensemblId: String!, $efoId: String!, $index: Int! = 0, $size: Int! = 10, $sort: [EvidenceCrisprSort!]! = [], $search: EvidenceCrisprSearch) {
  disease(efoId: $efoId) {
    id
    evidenceViews(ensemblIds: [$ensemblId]) {
      crispr(page: {index: $index, size: $size}, sort: $sort, search: $search) {
        count
        rows {
          diseaseId
          diseaseName
          diseaseCellLines {
            name
            id
          }
          diseaseFromSource
          resourceScore
          literature
        }
      }
    }
  }
}
    `;
export const CrisprScreenQueryDocument = gql`
    query CrisprScreenQuery($ensemblId: String!, $efoId: String!, $index: Int! = 0, $size: Int! = 10, $sort: [EvidenceCrisprScreenSort!]! = [], $search: EvidenceCrisprScreenSearch) {
  disease(efoId: $efoId) {
    id
    evidenceViews(ensemblIds: [$ensemblId]) {
      crisprScreen(page: {index: $index, size: $size}, sort: $sort, search: $search) {
        count
        rows {
          studyId
          projectId
          crisprScreenLibrary
          studyOverview
          cellType
          literature
          diseaseFromSource
          diseaseFromSourceMappedId
          contrast
          resourceScore
          statisticalTestTail
          phenotypicConsequenceScore
        }
      }
    }
  }
}
    `;
export const CancerBiomarkersQueryDocument = gql`
    query CancerBiomarkersQuery($ensemblId: String!, $efoId: String!, $index: Int! = 0, $size: Int! = 10, $search: EvidenceCancerBiomarkersSearch) {
  disease(efoId: $efoId) {
    id
    evidenceViews(ensemblIds: [$ensemblId]) {
      cancerBiomarkers(page: {index: $index, size: $size}, search: $search) {
        count
        rows {
          diseaseId
          diseaseName
          diseaseFromSource
          biomarkerName
          biomarkerGeneticVariations {
            id
            name
            functionalConsequenceId
            functionalConsequenceLabel
          }
          biomarkerGeneExpressions {
            id
            name
            label
          }
          drugId
          drugName
          drugFromSource
          drugResponseId
          drugResponseName
          confidence
          literature
          urls {
            niceName
            url
          }
        }
      }
    }
  }
}
    `;
export const CancerGeneCensusQueryDocument = gql`
    query CancerGeneCensusQuery($ensemblId: String!, $efoId: String!, $index: Int! = 0, $size: Int! = 10, $sort: [EvidenceCancerGeneCensusSort!]! = [], $search: EvidenceCancerGeneCensusSearch) {
  disease(efoId: $efoId) {
    id
    evidenceViews(ensemblIds: [$ensemblId]) {
      cancerGeneCensus(
        page: {index: $index, size: $size}
        sort: $sort
        search: $search
      ) {
        count
        rows {
          diseaseId
          diseaseName
          mutatedSamples {
            functionalConsequenceId
            functionalConsequenceLabel
            numberSamplesWithMutationType
            numberSamplesTested
          }
          literature
        }
      }
    }
  }
  target(ensemblId: $ensemblId) {
    id
    hallmarks {
      attributes {
        description
        pmid
        name
      }
    }
  }
}
    `;
export const ClingenQueryDocument = gql`
    query ClingenQuery($ensemblId: String!, $efoId: String!, $index: Int! = 0, $size: Int! = 10) {
  disease(efoId: $efoId) {
    id
    clingenSummary: evidences(
      ensemblIds: [$ensemblId]
      datasourceIds: [clingen]
      page: {index: $index, size: $size}
    ) {
      count
      rows {
        disease {
          id
          name
        }
        diseaseFromSource
        allelicRequirements
        studyId
        confidence
        urls {
          url
        }
      }
    }
  }
}
    `;
export const ClinicalPrecedenceDocument = gql`
    query ClinicalPrecedence($ensemblId: String!, $efoId: String!, $index: Int! = 0, $size: Int! = 10, $sort: [EvidenceClinicalPrecedenceSort!]! = [], $search: EvidenceClinicalPrecedenceSearch) {
  disease(efoId: $efoId) {
    id
    evidenceViews(ensemblIds: [$ensemblId]) {
      clinicalPrecedence(
        page: {index: $index, size: $size}
        sort: $sort
        search: $search
      ) {
        count
        rows {
          diseaseId
          diseaseName
          targetId
          targetApprovedSymbol
          drugId
          drugName
          drugTargetIds
          directionOnTarget
          directionOnTrait
          clinicalStage
          clinicalReportId
          studyStartDate
        }
      }
    }
  }
}
    `;
export const ClinvarQueryDocument = gql`
    query ClinvarQuery($ensemblId: String!, $efoId: String!, $index: Int! = 0, $size: Int! = 10, $sort: [EvidenceEvaSort!]! = []) {
  disease(efoId: $efoId) {
    id
    evidenceViews(ensemblIds: [$ensemblId]) {
      eva(page: {index: $index, size: $size}, sort: $sort) {
        count
        rows {
          score
          diseaseId
          diseaseName
          diseaseFromSource
          cohortPhenotypes
          variantId
          variantHgvsId
          variantChromosome
          variantPosition
          variantReferenceAllele
          variantAlternateAllele
          variantRsId
          variantFunctionalConsequenceId
          variantFunctionalConsequenceLabel
          directionOnTarget
          directionOnTrait
          studyId
          clinicalSignificances
          allelicRequirements
          alleleOrigins
          confidence
          literature
        }
      }
    }
  }
}
    `;
export const EvaSomaticQueryDocument = gql`
    query EvaSomaticQuery($ensemblId: String!, $efoId: String!, $index: Int! = 0, $size: Int! = 10) {
  disease(efoId: $efoId) {
    id
    evidenceViews(ensemblIds: [$ensemblId]) {
      evaSomatic(page: {index: $index, size: $size}) {
        count
        rows {
          diseaseId
          diseaseName
          diseaseFromSource
          cohortPhenotypes
          variantId
          variantHgvsId
          variantReferenceAllele
          variantAlternateAllele
          variantRsId
          directionOnTarget
          directionOnTrait
          studyId
          clinicalSignificances
          allelicRequirements
          alleleOrigins
          confidence
          literature
        }
      }
    }
  }
  target(ensemblId: $ensemblId) {
    id
    hallmarks {
      attributes {
        description
        pmid
        name
      }
    }
  }
}
    `;
export const EuropePmcQueryDocument = gql`
    query EuropePMCQuery($ensemblId: String!, $efoId: String!, $index: Int! = 0, $size: Int! = 10) {
  disease(efoId: $efoId) {
    id
    evidenceViews(ensemblIds: [$ensemblId]) {
      europePmc(page: {index: $index, size: $size}) {
        count
        rows {
          diseaseId
          diseaseName
          literature
          pmcIds
          publicationYear
          textMiningSentences {
            tStart
            tEnd
            dStart
            dEnd
            section
            text
          }
          resourceScore
        }
      }
    }
  }
}
    `;
export const ExpressionAtlasQueryDocument = gql`
    query ExpressionAtlasQuery($ensemblId: String!, $efoId: String!, $index: Int! = 0, $size: Int! = 10, $sort: [EvidenceExpressionAtlasSort!]! = [], $search: EvidenceExpressionAtlasSearch) {
  disease(efoId: $efoId) {
    id
    evidenceViews(ensemblIds: [$ensemblId]) {
      expressionAtlas(
        page: {index: $index, size: $size}
        sort: $sort
        search: $search
      ) {
        count
        rows {
          diseaseId
          diseaseName
          diseaseFromSource
          contrast
          confidence
          studyOverview
          log2FoldChangeValue
          resourceScore
          log2FoldChangePercentileRank
          studyId
        }
      }
    }
  }
}
    `;
export const EvidenceGwasCredibleSetsQueryDocument = gql`
    query EvidenceGWASCredibleSetsQuery($ensemblId: String!, $efoId: String!, $index: Int! = 0, $size: Int! = 10, $sort: [EvidenceGwasCredibleSetsSort!]! = [], $search: EvidenceGwasCredibleSetsSearch) {
  disease(efoId: $efoId) {
    id
    evidenceViews(ensemblIds: [$ensemblId]) {
      gwasCredibleSets(
        page: {index: $index, size: $size}
        sort: $sort
        search: $search
      ) {
        count
        rows {
          diseaseId
          diseaseName
          credibleSetId
          leadVariantId
          leadReferenceAllele
          leadAlternateAllele
          pValueMantissa
          pValueExponent
          beta
          fineMappingMethod
          confidence
          studyId
          traitFromSource
          publicationFirstAuthor
          publicationDate
          pubmedId
          nSamples
          score
        }
      }
    }
  }
}
    `;
export const OpenTargetsGeneticsQueryDocument = gql`
    query OpenTargetsGeneticsQuery($ensemblId: String!, $efoId: String!, $index: Int! = 0, $size: Int! = 10, $sort: [EvidenceGene2PhenotypeSort!]! = [], $search: EvidenceGene2PhenotypeSearch) {
  disease(efoId: $efoId) {
    id
    evidenceViews(ensemblIds: [$ensemblId]) {
      gene2Phenotype(page: {index: $index, size: $size}, sort: $sort, search: $search) {
        count
        rows {
          score
          diseaseId
          diseaseName
          diseaseFromSource
          allelicRequirements
          confidence
          studyId
          targetFromSourceId
          variantFunctionalConsequenceId
          variantFunctionalConsequenceLabel
          literature
          directionOnTarget
          directionOnTrait
        }
      }
    }
  }
}
    `;
export const GeneBurdenQueryDocument = gql`
    query GeneBurdenQuery($ensemblId: String!, $efoId: String!, $index: Int! = 0, $size: Int! = 10, $sort: [EvidenceGeneBurdenSort!]! = [], $search: EvidenceGeneBurdenSearch) {
  disease(efoId: $efoId) {
    id
    evidenceViews(ensemblIds: [$ensemblId]) {
      geneBurden(page: {index: $index, size: $size}, sort: $sort, search: $search) {
        count
        rows {
          diseaseId
          diseaseName
          diseaseFromSource
          targetId
          targetFromSourceId
          urls
          directionOnTarget
          directionOnTrait
          allelicRequirements
          ancestry
          ancestryId
          cohortId
          projectId
          statisticalMethod
          statisticalMethodOverview
          studyCases
          studyCasesWithQualifyingVariants
          studySampleSize
          oddsRatio
          oddsRatioConfidenceIntervalLower
          oddsRatioConfidenceIntervalUpper
          beta
          betaConfidenceIntervalLower
          betaConfidenceIntervalUpper
          pValueMantissa
          pValueExponent
          literature
        }
      }
    }
  }
}
    `;
export const GenomicsEnglandQueryDocument = gql`
    query GenomicsEnglandQuery($ensemblId: String!, $efoId: String!, $index: Int! = 0, $size: Int! = 10) {
  target(ensemblId: $ensemblId) {
    approvedSymbol
  }
  disease(efoId: $efoId) {
    id
    name
    genomicsEngland: evidences(
      ensemblIds: [$ensemblId]
      datasourceIds: [genomics_england]
      page: {index: $index, size: $size}
    ) {
      count
      rows {
        disease {
          id
          name
        }
        target {
          approvedSymbol
        }
        diseaseFromSource
        cohortPhenotypes
        confidence
        allelicRequirements
        studyOverview
        studyId
        confidence
        literature
      }
    }
  }
}
    `;
export const ImpcQueryDocument = gql`
    query impcQuery($ensemblId: String!, $efoId: String!, $index: Int! = 0, $size: Int! = 10) {
  disease(efoId: $efoId) {
    id
    evidenceViews(ensemblIds: [$ensemblId]) {
      impc(page: {index: $index, size: $size}) {
        count
        rows {
          diseaseId
          diseaseName
          directionOnTarget
          directionOnTrait
          diseaseFromSource
          biologicalModelGeneticBackground
          biologicalModelAllelicComposition
          biologicalModelId
          diseaseModelAssociatedModelPhenotypes {
            id
            label
          }
          diseaseModelAssociatedHumanPhenotypes {
            id
            label
          }
        }
      }
    }
  }
}
    `;
export const IntOgenQueryDocument = gql`
    query IntOgenQuery($ensemblId: String!, $efoId: String!, $index: Int! = 0, $size: Int! = 10, $sort: [EvidenceIntogenSort!]! = [], $search: EvidenceIntogenSearch) {
  disease(efoId: $efoId) {
    id
    evidenceViews(ensemblIds: [$ensemblId]) {
      intogen(page: {index: $index, size: $size}, sort: $sort, search: $search) {
        count
        rows {
          diseaseId
          diseaseName
          diseaseFromSource
          targetApprovedSymbol
          mutatedSamples {
            numberSamplesTested
            numberMutatedSamples
          }
          resourceScore
          significantDriverMethods
          cohortId
          cohortShortName
          cohortDescription
        }
      }
    }
  }
  target(ensemblId: $ensemblId) {
    id
    hallmarks {
      attributes {
        description
        pmid
        name
      }
    }
  }
}
    `;
export const OtCrisprProjectsQueryDocument = gql`
    query OtCrisprProjectsQuery($ensemblId: String!, $efoId: String!, $size: Int!) {
  disease(efoId: $efoId) {
    id
    evidenceViews(ensemblIds: [$ensemblId]) {
      otCrispr(page: {index: 0, size: $size}) {
        rows {
          projectId
        }
      }
    }
  }
}
    `;
export const OtCrisprQueryDocument = gql`
    query OtCrisprQuery($ensemblId: String!, $efoId: String!, $index: Int! = 0, $size: Int! = 10, $search: EvidenceOtCrisprSearch) {
  disease(efoId: $efoId) {
    id
    evidenceViews(ensemblIds: [$ensemblId]) {
      otCrispr(page: {index: $index, size: $size}, search: $search) {
        count
        rows {
          diseaseId
          diseaseName
          projectId
          contrast
          studyOverview
          cellType
          cellLineBackground
          crisprScreenLibrary
          statisticalTestTail
          resourceScore
          log2FoldChangeValue
          releaseVersion
        }
      }
    }
  }
}
    `;
export const EncoreQueryDocument = gql`
    query EncoreQuery($ensemblId: String!, $efoId: String!, $index: Int! = 0, $size: Int! = 10, $sort: [EvidenceEncoreSort!]! = [{key: VALIDATION_LAB_ASSESSMENT, direction: DESCENDING}], $search: EvidenceEncoreSearch) {
  disease(efoId: $efoId) {
    id
    evidenceViews(ensemblIds: [$ensemblId]) {
      encore(page: {index: $index, size: $size}, sort: $sort, search: $search) {
        count
        rows {
          diseaseId
          diseaseName
          targetId
          targetApprovedSymbol
          diseaseCellLines {
            name
            id
            tissue
            tissueId
          }
          biomarkerList {
            name
            description
          }
          targetRole
          interactingTargetRole
          interactingTargetFromSourceId
          phenotypicConsequenceLogFoldChange
          phenotypicConsequencePValue
          geneticInteractionScore
          geneticInteractionType
          releaseVersion
          validationReadouts {
            isValidated
            readoutMethodName
            screen
          }
        }
      }
    }
  }
}
    `;
export const ValidationQueryDocument = gql`
    query ValidationQuery($ensemblId: String!, $efoId: String!, $index: Int! = 0, $size: Int! = 10, $sort: [EvidenceOtCrisprValidationSort!]! = [{key: SCORE, direction: DESCENDING}], $search: EvidenceOtCrisprValidationSearch) {
  disease(efoId: $efoId) {
    id
    evidenceViews(ensemblIds: [$ensemblId]) {
      otCrisprValidation(
        page: {index: $index, size: $size}
        sort: $sort
        search: $search
      ) {
        count
        rows {
          diseaseId
          diseaseName
          projectId
          studyOverview
          diseaseCellLines {
            id
            name
            tissue
            tissueId
          }
          resourceScore
          biomarkerList {
            name
            description
          }
          releaseVersion
          primaryProjectId
          primaryProjectHit
          assessments
          assays {
            description
            isHit
            shortName
          }
        }
      }
    }
  }
}
    `;
export const OrphanetQueryDocument = gql`
    query OrphanetQuery($ensemblId: String!, $efoId: String!, $index: Int! = 0, $size: Int! = 10) {
  target(ensemblId: $ensemblId) {
    approvedSymbol
  }
  disease(efoId: $efoId) {
    id
    orphanetSummary: evidences(
      ensemblIds: [$ensemblId]
      datasourceIds: [orphanet]
      page: {index: $index, size: $size}
    ) {
      count
      rows {
        target {
          id
          approvedSymbol
        }
        disease {
          id
          name
        }
        directionOnTarget
        directionOnTrait
        diseaseFromSource
        diseaseFromSourceId
        diseaseFromSourceMappedId
        targetFromSource
        targetFromSourceId
        alleleOrigins
        confidence
        literature
        variantFunctionalConsequence {
          id
          label
        }
      }
    }
  }
}
    `;
export const ReactomeQueryDocument = gql`
    query reactomeQuery($ensemblId: String!, $efoId: String!, $index: Int! = 0, $size: Int! = 10, $sort: [EvidenceReactomeSort!]! = [], $search: EvidenceReactomeSearch) {
  disease(efoId: $efoId) {
    id
    evidenceViews(ensemblIds: [$ensemblId]) {
      reactome(page: {index: $index, size: $size}, sort: $sort, search: $search) {
        count
        rows {
          score
          diseaseId
          diseaseName
          diseaseFromSource
          reactionName
          reactionId
          targetFromSourceId
          pathways {
            id
            name
          }
          targetModulation
          variantAminoacidDescriptions
          literature
        }
      }
    }
  }
}
    `;
export const UniprotLiteratureQueryDocument = gql`
    query UniprotLiteratureQuery($ensemblId: String!, $efoId: String!, $index: Int! = 0, $size: Int! = 10, $sort: [EvidenceUniprotLiteratureSort!]! = [], $search: EvidenceUniprotLiteratureSearch) {
  disease(efoId: $efoId) {
    id
    evidenceViews(ensemblIds: [$ensemblId]) {
      uniprotLiterature(
        page: {index: $index, size: $size}
        sort: $sort
        search: $search
      ) {
        count
        rows {
          score
          diseaseId
          diseaseName
          diseaseFromSource
          targetFromSourceId
          literature
          confidence
        }
      }
    }
  }
}
    `;
export const UniprotVariantsQueryDocument = gql`
    query UniprotVariantsQuery($ensemblId: String!, $efoId: String!, $index: Int! = 0, $size: Int! = 10) {
  target(ensemblId: $ensemblId) {
    approvedSymbol
  }
  disease(efoId: $efoId) {
    id
    uniprotVariantsSummary: evidences(
      ensemblIds: [$ensemblId]
      datasourceIds: [uniprot_variants]
      page: {index: $index, size: $size}
    ) {
      count
      rows {
        disease {
          id
          name
        }
        diseaseFromSource
        targetFromSourceId
        variant {
          id: variantId
          chromosome
          position
          referenceAllele
          alternateAllele
          transcriptConsequences {
            aminoAcidChange
          }
        }
        variantRsId
        confidence
        literature
      }
    }
  }
}
    `;
export const StudyGwasCredibleSetsPlotQueryDocument = gql`
    query StudyGWASCredibleSetsPlotQuery($studyId: String!) {
  study(studyId: $studyId) {
    credibleSetsView(page: {index: 0, size: 10000}) {
      rows {
        credibleSetId
        leadChromosome
        leadPosition
        pValueMantissa
        pValueExponent
      }
    }
  }
}
    `;
export const StudyGwasCredibleSetsQueryDocument = gql`
    query StudyGWASCredibleSetsQuery($studyId: String!, $index: Int! = 0, $size: Int! = 10, $sort: [StudyCredibleSetsSort!]! = [], $search: StudyCredibleSetsSearch) {
  study(studyId: $studyId) {
    id
    credibleSetsView(
      page: {index: $index, size: $size}
      sort: $sort
      search: $search
    ) {
      count
      rows {
        credibleSetId
        leadVariantId
        leadReferenceAllele
        leadAlternateAllele
        pValueMantissa
        pValueExponent
        beta
        locusSize
        fineMappingMethod
        confidence
        topL2GGeneId
        topL2GApprovedSymbol
        topL2GScore
      }
    }
  }
}
    `;
export const StudyGwasCredibleSetsTooltipQueryDocument = gql`
    query StudyGWASCredibleSetsTooltipQuery($credibleSetId: String!) {
  credibleSet(credibleSetId: $credibleSetId) {
    credibleSetId
    leadVariant {
      variantId
      referenceAllele
      alternateAllele
    }
    leadPValueMantissa
    leadPValueExponent
    leadBeta
    fineMappingMethod
    confidence
    l2GPredictions(page: {index: 0, size: 1}) {
      rows {
        score
        target {
          id
          approvedSymbol
        }
      }
    }
    locusSize
  }
}
    `;
export const StudyQtlCredibleSetsQueryDocument = gql`
    query StudyQTLCredibleSetsQuery($studyId: String!, $index: Int! = 0, $size: Int! = 10, $sort: [StudyCredibleSetsSort!]! = [], $search: StudyCredibleSetsSearch) {
  study(studyId: $studyId) {
    id
    credibleSetsView(
      page: {index: $index, size: $size}
      sort: $sort
      search: $search
    ) {
      count
      rows {
        credibleSetId
        leadVariantId
        leadReferenceAllele
        leadAlternateAllele
        pValueMantissa
        pValueExponent
        beta
        locusSize
        fineMappingMethod
        confidence
      }
    }
  }
}
    `;
export const SharedTraitStudiesQueryDocument = gql`
    query SharedTraitStudiesQuery($studyId: String!, $diseaseIds: [String!]!, $size: Int! = 10, $index: Int! = 0, $sort: [DiseaseStudiesSort!]! = [], $search: DiseaseStudiesSearch) {
  sharedTraitStudies: diseases(efoIds: $diseaseIds) {
    studiesView(
      enableIndirect: false
      filter: {studyId: {ne: $studyId}}
      sort: $sort
      search: $search
      page: {size: $size, index: $index}
    ) {
      count
      rows {
        id
        traitFromSource
        projectId
        diseaseIds
        diseaseNames
        publicationFirstAuthor
        publicationDate
        nSamples
        cohorts
        ldPopulationStructure {
          ldPopulation
          relativeSampleSize
        }
        pubmedId
      }
    }
  }
}
    `;
export const TargetExpressionQueryDocument = gql`
    query TargetExpressionQuery($ensemblId: String!) {
  target(ensemblId: $ensemblId) {
    id
    baselineExpression(page: {index: 0, size: 1500}) {
      count
      rows {
        tissueBiosample {
          biosampleId
          biosampleName
        }
        tissueBiosampleParent {
          biosampleId
          biosampleName
        }
        tissueBiosampleFromSource
        celltypeBiosample {
          biosampleId
          biosampleName
        }
        celltypeBiosampleParent {
          biosampleId
          biosampleName
        }
        celltypeBiosampleFromSource
        median
        datasourceId
        datatypeId
        specificity_score: specificityScore
        distribution_score: distributionScore
        unit
      }
    }
  }
}
    `;
export const TargetBibliographyQueryDocument = gql`
    query TargetBibliographyQuery($id: String!, $ids: [String!] = [], $startYear: Int = null, $startMonth: Int = null, $endYear: Int = null, $endMonth: Int = null, $threshold: Float = 0.5, $size: Int! = 15, $entityNames: [String!] = [], $index: Int! = 0, $pageSize: Int! = 5) {
  target(ensemblId: $id) {
    id
    approvedName
    similarEntities(
      additionalIds: $ids
      threshold: $threshold
      page: {index: 0, size: $size}
      entityNames: $entityNames
    ) {
      count
      rows {
        score
        id
        object {
          ... on Target {
            id
            approvedSymbol
          }
          ... on Drug {
            id
            name
          }
          ... on Disease {
            id
            name
          }
        }
      }
    }
    literatureOcurrences(
      additionalIds: $ids
      page: {index: $index, size: $pageSize}
      startYear: $startYear
      startMonth: $startMonth
      endYear: $endYear
      endMonth: $endMonth
    ) {
      count
      stats {
        earliestPubDate
      }
      rows {
        pmid
        pmcid
        publicationDate
      }
    }
  }
}
    `;
export const TargetHallmarksQueryDocument = gql`
    query TargetHallmarksQuery($ensemblId: String!) {
  target(ensemblId: $ensemblId) {
    id
    hallmarks {
      attributes {
        name
        pmid
        description
      }
      cancerHallmarks {
        pmid
        impact
        description
        label
      }
    }
  }
}
    `;
export const TargetChemicalProbesQueryDocument = gql`
    query TargetChemicalProbesQuery($ensemblId: String!) {
  target(ensemblId: $ensemblId) {
    id
    chemicalProbes {
      id
      control
      drugId
      isHighQuality
      mechanismOfAction
      origin
      probesDrugsScore
      scoreInCells
      scoreInOrganisms
      targetFromSourceId
      urls {
        niceName
        url
      }
    }
  }
}
    `;
export const TargetHomologuesQueryDocument = gql`
    query TargetHomologuesQuery($ensemblId: String!) {
  target(ensemblId: $ensemblId) {
    id
    homologues {
      speciesId
      speciesName
      homologyType
      isHighConfidence
      targetGeneId
      targetGeneSymbol
      queryPercentageIdentity
      targetPercentageIdentity
    }
  }
}
    `;
export const TargetDepMapQueryDocument = gql`
    query TargetDepMapQuery($ensemblId: String!) {
  target(ensemblId: $ensemblId) {
    id
    depMapEssentiality(page: {index: 0, size: 10000}) {
      count
      rows {
        tissueName
        screens {
          depmapId
          cellLineName
          diseaseFromSource
          geneEffect
          expression
        }
      }
    }
  }
}
    `;
export const TargetDrugsQueryDocument = gql`
    query TargetDrugsQuery($ensemblId: String!, $index: Int! = 0, $size: Int! = 10, $sort: [ClinicalTargetSort!]! = [{key: MAX_CLINICAL_STAGE, direction: DESCENDING}, {key: CLINICAL_REPORT_COUNT, direction: DESCENDING}], $search: ClinicalTargetSearch) {
  target(ensemblId: $ensemblId) {
    id
    drugAndClinicalCandidates(
      page: {index: $index, size: $size}
      sort: $sort
      search: $search
    ) {
      count
      rows {
        id
        maxClinicalStage
        drug {
          id
          name
        }
        clinicalReports {
          id
        }
      }
    }
  }
}
    `;
export const TargetGeneOntologyQueryDocument = gql`
    query TargetGeneOntologyQuery($ensemblId: String!) {
  target(ensemblId: $ensemblId) {
    id
    geneOntology {
      term {
        id
        label
      }
      aspect
      evidence
      geneProduct
      source
    }
  }
}
    `;
export const TargetGeneticConstraintQueryDocument = gql`
    query TargetGeneticConstraintQuery($ensemblId: String!) {
  target(ensemblId: $ensemblId) {
    id
    geneticConstraint {
      constraintType
      exp
      obs
      score
      oe
      oeLower
      oeUpper
      upperBin6
    }
  }
}
    `;
export const TargetInteractionsQueryDocument = gql`
    query TargetInteractionsQuery($ensgId: String!, $sourceDatabase: InteractionSourceDatabase, $index: Int = 0, $size: Int = 10) {
  target(ensemblId: $ensgId) {
    id
    approvedName
    approvedSymbol
    interactions(
      sourceDatabase: $sourceDatabase
      page: {index: $index, size: $size}
    ) {
      count
      rows {
        intA
        intABiologicalRole
        targetA {
          id
          approvedSymbol
        }
        speciesA {
          mnemonic
        }
        intB
        intBBiologicalRole
        targetB {
          id
          approvedSymbol
        }
        speciesB {
          mnemonic
        }
        score
        count
        sourceDatabase
        evidences {
          evidenceScore
          hostOrganismScientificName
          interactionDetectionMethodMiIdentifier
          interactionDetectionMethodShortName
          interactionIdentifier
          interactionTypeShortName
          participantDetectionMethodA {
            miIdentifier
            shortName
          }
          participantDetectionMethodB {
            miIdentifier
            shortName
          }
          interactionDetectionMethodShortName
          expansionMethodShortName
          pubmedId
        }
      }
    }
  }
}
    `;
export const TargetInteractionsStatsQueryDocument = gql`
    query TargetInteractionsStatsQuery($ensgId: String!) {
  interactionResources {
    sourceDatabase
    databaseVersion
  }
  target(ensemblId: $ensgId) {
    id
    intact: interactions(sourceDatabase: intact) {
      count
    }
    signor: interactions(sourceDatabase: signor) {
      count
    }
    reactome: interactions(sourceDatabase: reactome) {
      count
    }
    string: interactions(sourceDatabase: string) {
      count
    }
  }
}
    `;
export const TargetInteractionsStringQueryDocument = gql`
    query TargetInteractionsStringQuery($ensgId: String!, $sourceDatabase: InteractionSourceDatabase, $index: Int = 0, $size: Int = 10) {
  target(ensemblId: $ensgId) {
    id
    interactions(
      sourceDatabase: $sourceDatabase
      page: {index: $index, size: $size}
    ) {
      count
      rows {
        intA
        intB
        targetB {
          approvedSymbol
          id
        }
        score
        evidences {
          evidenceScore
          interactionDetectionMethodShortName
        }
      }
    }
  }
}
    `;
export const TargetMolecularStructureQueryDocument = gql`
    query TargetMolecularStructureQuery($ensemblId: String!) {
  target(ensemblId: $ensemblId) {
    proteinIds {
      id
      source
    }
  }
}
    `;
export const TargetMousePhenotypesQueryDocument = gql`
    query TargetMousePhenotypesQuery($ensemblId: String!, $index: Int! = 0, $size: Int! = 10) {
  target(ensemblId: $ensemblId) {
    id
    mousePhenotypes(page: {index: $index, size: $size}) {
      count
      rows {
        targetInModel
        targetInModelMgiId
        modelPhenotypeId
        modelPhenotypeLabel
        modelPhenotypeClasses {
          id
          label
        }
        biologicalModels {
          id
          allelicComposition
          geneticBackground
          literature
        }
      }
    }
  }
}
    `;
export const TargetPathwaysQueryDocument = gql`
    query TargetPathwaysQuery($ensemblId: String!) {
  target(ensemblId: $ensemblId) {
    id
    approvedSymbol
    pathways {
      pathwayId
      pathway
      topLevelTerm
    }
  }
}
    `;
export const TargetPharmacogenomicsQueryDocument = gql`
    query TargetPharmacogenomicsQuery($ensemblId: String!, $index: Int! = 0, $size: Int! = 10, $sort: [PharmacogenomicsSort!]! = [], $search: PharmacogenomicsSearch) {
  target(ensemblId: $ensemblId) {
    id
    pharmacogenomics(
      page: {index: $index, size: $size}
      sort: $sort
      search: $search
    ) {
      count
      rows {
        variantAnnotation {
          entity
          effect
          effectType
          effectDescription
          literature
          directionality
          baseAlleleOrGenotype
          comparisonAlleleOrGenotype
        }
        variantId
        variantRsId
        genotypeId
        variantId
        variantFunctionalConsequence {
          id
          label
        }
        haplotypeId
        haplotypeFromSourceId
        isDirectTarget
        drugs {
          drugId
          drugFromSource
        }
        phenotypeFromSourceId
        genotypeAnnotationText
        phenotypeText
        pgxCategory
        evidenceLevel
        studyId
        literature
      }
    }
  }
}
    `;
export const TargetQtlCredibleSetsQueryDocument = gql`
    query TargetQTLCredibleSetsQuery($ensemblId: String!, $index: Int! = 0, $size: Int! = 10, $sort: [TargetCredibleSetsSort!]! = [], $search: TargetCredibleSetsSearch) {
  target(ensemblId: $ensemblId) {
    id
    approvedSymbol
    credibleSets: credibleSetsView(
      studyTypes: [scsqtl, sceqtl, scpqtl, sctuqtl, sqtl, eqtl, pqtl, tuqtl]
      sort: $sort
      search: $search
      page: {index: $index, size: $size}
    ) {
      count
      rows {
        credibleSetId
        pValueMantissa
        pValueExponent
        beta
        fineMappingMethod
        confidence
        isTransQtl
        leadVariantId
        leadReferenceAllele
        leadAlternateAllele
        studyId
        studyType
        condition
        locusSize
      }
    }
  }
}
    `;
export const TargetSafetyQueryDocument = gql`
    query TargetSafetyQuery($ensemblId: String!) {
  target(ensemblId: $ensemblId) {
    id
    safetyLiabilities {
      event
      eventId
      biosamples {
        cellFormat
        cellLabel
        tissueLabel
        tissueId
      }
      effects {
        dosing
        direction
      }
      studies {
        name
        type
        description
      }
      datasource
      url
      literature
    }
  }
}
    `;
export const TargetSubcellularLocationQueryDocument = gql`
    query TargetSubcellularLocationQuery($ensemblId: String!) {
  target(ensemblId: $ensemblId) {
    id
    subcellularLocations {
      source
      location
      termSL
      targetModifier
    }
    proteinIds {
      id
      source
    }
  }
}
    `;
export const TargetGenomicRegionRegionTargetsQueryDocument = gql`
    query TargetGenomicRegionRegionTargetsQuery($chromosome: Chromosome!, $start: Int!, $end: Int!) {
  region(chromosome: $chromosome, start: $start, end: $end) {
    targets(page: {index: 0, size: 700}) {
      count
      rows {
        id
        approvedSymbol
        biotype
        genomicLocation {
          start
          end
          strand
        }
        transcripts(canonical: true) {
          rows {
            start
            end
            isEnsemblCanonical
            exons {
              start
              end
            }
          }
        }
      }
    }
  }
}
    `;
export const TargetTractabilityQueryDocument = gql`
    query TargetTractabilityQuery($ensemblId: String!) {
  target(ensemblId: $ensemblId) {
    id
    tractability {
      value
      modality
      label
    }
  }
}
    `;
export const EvaQueryDocument = gql`
    query EVAQuery($variantId: String!, $index: Int! = 0, $size: Int! = 10) {
  variant(variantId: $variantId) {
    variantId
    referenceAllele
    alternateAllele
    evaEvidences: evidences(
      datasourceIds: [eva]
      page: {index: $index, size: $size}
    ) {
      count
      rows {
        alleleOrigins
        allelicRequirements
        clinicalSignificances
        cohortPhenotypes
        confidence
        disease {
          id
          name
        }
        diseaseFromSource
        studyId
        literature
      }
    }
  }
}
    `;
export const VariantEnhancerToGenePredictionsQueryDocument = gql`
    query VariantEnhancerToGenePredictionsQuery($variantId: String!, $index: Int! = 0, $size: Int! = 10, $sort: [EnhancerToGeneSort!]! = [], $search: EnhancerToGeneSearch) {
  variant(variantId: $variantId) {
    referenceAllele
    alternateAllele
    enhancerToGene(page: {index: $index, size: $size}, sort: $sort, search: $search) {
      count
      rows {
        chromosome
        start
        end
        target {
          id
          approvedSymbol
          approvedName
        }
        pmid
        biosample {
          biosampleId
          biosampleName
        }
        biosampleFromSourceId
        score
        resourceScore {
          name
          value
        }
        datasourceId
        distanceToTss
        studyId
        intervalType
      }
    }
  }
}
    `;
export const VariantGwasCredibleSetsPlotQueryDocument = gql`
    query VariantGWASCredibleSetsPlotQuery($variantId: String!) {
  variant(variantId: $variantId) {
    referenceAllele
    alternateAllele
    credibleSetsView(studyTypes: [gwas], page: {index: 0, size: 10000}) {
      rows {
        credibleSetId
        pValueMantissa
        pValueExponent
        beta
        leadVariantId
        diseaseTherapeuticAreas {
          id
        }
      }
    }
  }
}
    `;
export const GwasCredibleSetsTableQueryDocument = gql`
    query GWASCredibleSetsTableQuery($variantId: String!, $index: Int! = 0, $size: Int! = 10, $sort: [VariantCredibleSetsSort!]! = [], $search: VariantCredibleSetsSearch) {
  variant(variantId: $variantId) {
    variantId
    referenceAllele
    alternateAllele
    gwasCredibleSets: credibleSets(
      filter: {studyTypes: [gwas]}
      page: {size: 1, index: 0}
    ) {
      count
    }
    credibleSetsView(
      page: {index: $index, size: $size}
      sort: $sort
      search: $search
      studyTypes: [gwas]
    ) {
      count
      rows {
        credibleSetId
        leadVariantId
        leadReferenceAllele
        leadAlternateAllele
        traitFromSource
        diseases {
          id
          name
        }
        studyId
        pValueMantissa
        pValueExponent
        beta
        posteriorProbability
        fineMappingMethod
        confidence
        topL2GGeneId
        topL2GApprovedSymbol
        topL2GScore
        locusSize
      }
    }
  }
}
    `;
export const VariantGwasCredibleSetsTooltipQueryDocument = gql`
    query VariantGWASCredibleSetsTooltipQuery($credibleSetId: String!, $variantId: String!) {
  credibleSet(credibleSetId: $credibleSetId) {
    credibleSetId
    leadVariant {
      variantId
      referenceAllele
      alternateAllele
    }
    leadPValueMantissa
    leadPValueExponent
    leadBeta
    study {
      id
      traitFromSource
      diseases {
        id
        name
      }
    }
    locus(filter: {variantIds: [$variantId]}, page: {index: 0, size: 1}) {
      rows {
        posteriorProbability
      }
    }
    fineMappingMethod
    confidence
    l2GPredictions(page: {index: 0, size: 1}) {
      rows {
        score
        target {
          id
          approvedSymbol
        }
      }
    }
    locusSize
  }
}
    `;
export const MolecularStructureQueryDocument = gql`
    query MolecularStructureQuery($variantId: String!) {
  variant(variantId: $variantId) {
    referenceAllele
    alternateAllele
    proteinCodingCoordinates(page: {index: 0, size: 1}) {
      count
      rows {
        uniprotAccessions
        target {
          id
          approvedSymbol
        }
        referenceAminoAcid
        alternateAminoAcid
        aminoAcidPosition
      }
    }
  }
}
    `;
export const PharmacogenomicsQueryDocument = gql`
    query PharmacogenomicsQuery($variantId: String!, $index: Int! = 0, $size: Int! = 10, $sort: [PharmacogenomicsSort!]! = [], $search: PharmacogenomicsSearch) {
  variant(variantId: $variantId) {
    referenceAllele
    alternateAllele
    pharmacogenomics(
      page: {index: $index, size: $size}
      sort: $sort
      search: $search
    ) {
      count
      rows {
        variantAnnotation {
          entity
          effect
          effectType
          effectDescription
          literature
          directionality
          baseAlleleOrGenotype
          comparisonAlleleOrGenotype
        }
        genotypeId
        isDirectTarget
        target {
          id
          approvedSymbol
        }
        drugs {
          drugFromSource
          drugId
        }
        phenotypeFromSourceId
        genotypeAnnotationText
        phenotypeText
        pgxCategory
        evidenceLevel
        studyId
        literature
      }
    }
  }
}
    `;
export const VariantQtlCredibleSetsQueryDocument = gql`
    query VariantQTLCredibleSetsQuery($variantId: String!, $index: Int! = 0, $size: Int! = 10, $sort: [VariantCredibleSetsSort!]! = [], $search: VariantCredibleSetsSearch) {
  variant(variantId: $variantId) {
    referenceAllele
    alternateAllele
    qtlCredibleSets: credibleSetsView(
      studyTypes: [scsqtl, sceqtl, scpqtl, sctuqtl, sqtl, eqtl, pqtl, tuqtl]
      sort: $sort
      search: $search
      page: {index: $index, size: $size}
    ) {
      count
      rows {
        credibleSetId
        pValueMantissa
        pValueExponent
        beta
        fineMappingMethod
        confidence
        isTransQtl
        leadVariantId
        leadReferenceAllele
        leadAlternateAllele
        studyId
        studyType
        condition
        studyTargetId
        studyTargetApprovedSymbol
        biosampleId
        biosampleName
        posteriorProbability
        locusSize
      }
    }
  }
}
    `;
export const UniProtVariantsQueryDocument = gql`
    query UniProtVariantsQuery($variantId: String!, $index: Int! = 0, $size: Int! = 10) {
  variant(variantId: $variantId) {
    variantId
    referenceAllele
    alternateAllele
    uniProtEvidences: evidences(
      datasourceIds: [uniprot_variants]
      page: {index: $index, size: $size}
    ) {
      count
      rows {
        targetFromSourceId
        confidence
        diseaseFromSource
        disease {
          id
          name
        }
        literature
      }
    }
  }
}
    `;
export const VariantEffectQueryDocument = gql`
    query VariantEffectQuery($variantId: String!) {
  variant(variantId: $variantId) {
    variantEffect {
      method
      assessment
      score
      assessmentFlag
      normalisedScore
    }
    referenceAllele
    alternateAllele
  }
}
    `;
export const VariantEffectPredictorQueryDocument = gql`
    query VariantEffectPredictorQuery($variantId: String!, $index: Int! = 0, $size: Int! = 10, $sort: [VariantTranscriptConsequencesSort!]! = [], $search: VariantTranscriptConsequencesSearch) {
  variant(variantId: $variantId) {
    referenceAllele
    alternateAllele
    transcriptConsequencesView(
      page: {index: $index, size: $size}
      sort: $sort
      search: $search
    ) {
      count
      rows {
        variantConsequences {
          id
          label
        }
        aminoAcidChange
        uniprotAccessions
        codons
        distanceFromFootprint
        distanceFromTss
        target {
          id
          approvedSymbol
          biotype
        }
        impact
        transcriptId
      }
    }
  }
}
    `;
export const VariantGenomicRegionRegionTargetsQueryDocument = gql`
    query VariantGenomicRegionRegionTargetsQuery($chromosome: Chromosome!, $start: Int!, $end: Int!) {
  region(chromosome: $chromosome, start: $start, end: $end) {
    targets(page: {index: 0, size: 700}) {
      count
      rows {
        id
        approvedSymbol
        biotype
        genomicLocation {
          start
          end
          strand
        }
        transcripts(canonical: true) {
          rows {
            start
            end
            isEnsemblCanonical
            exons {
              start
              end
            }
          }
        }
      }
    }
  }
}
    `;
export const ClinicalRecordsQueryDocument = gql`
    query ClinicalRecordsQuery($clinicalReportsIds: [String!]!) {
  clinicalReports(clinicalReportsIds: $clinicalReportsIds) {
    clinicalStage
    id
    origin
    source
    title
    trialOverallStatus
    trialStartDate
    year
  }
}
    `;
export const RecordDetailQueryDocument = gql`
    query RecordDetailQuery($clinicalReportId: String!) {
  clinicalReport(clinicalReportId: $clinicalReportId) {
    clinicalStage
    countries
    diseases {
      diseaseFromSource
      disease {
        id
        name
      }
    }
    drugs {
      drugFromSource
    }
    id
    origin
    phaseFromSource
    provider
    sideEffects {
      diseaseFromSource
      disease {
        name
      }
    }
    source
    trialDescription
    trialLiterature {
      id
      referenceType
    }
    title
    trialNumberOfArms
    trialOverallStatus
    trialPrimaryPurpose
    trialSponsor {
      agencyClass
      name
    }
    trialStartDate
    trialWhyStopped
    trialStopReasonCategories
    trialStudyType
    url
    year
  }
}
    `;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    InteractionsSectionQuery(variables: InteractionsSectionQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<InteractionsSectionQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<InteractionsSectionQuery>({ document: InteractionsSectionQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'InteractionsSectionQuery', 'query', variables);
    },
    GeneEnrichmentAnalysisDiseaseAssociationsQuery(variables: GeneEnrichmentAnalysisDiseaseAssociationsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<GeneEnrichmentAnalysisDiseaseAssociationsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<GeneEnrichmentAnalysisDiseaseAssociationsQuery>({ document: GeneEnrichmentAnalysisDiseaseAssociationsQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'GeneEnrichmentAnalysisDiseaseAssociationsQuery', 'query', variables);
    },
    CredibleSetPageQuery(variables: CredibleSetPageQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CredibleSetPageQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<CredibleSetPageQuery>({ document: CredibleSetPageQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CredibleSetPageQuery', 'query', variables);
    },
    DiseaseAssociationsQuery(variables: DiseaseAssociationsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DiseaseAssociationsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<DiseaseAssociationsQuery>({ document: DiseaseAssociationsQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'DiseaseAssociationsQuery', 'query', variables);
    },
    DiseasePageQuery(variables: DiseasePageQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DiseasePageQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<DiseasePageQuery>({ document: DiseasePageQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'DiseasePageQuery', 'query', variables);
    },
    DrugPageQuery(variables: DrugPageQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DrugPageQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<DrugPageQuery>({ document: DrugPageQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'DrugPageQuery', 'query', variables);
    },
    EvidencePageQuery(variables: EvidencePageQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<EvidencePageQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<EvidencePageQuery>({ document: EvidencePageQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'EvidencePageQuery', 'query', variables);
    },
    StudyPageQuery(variables: StudyPageQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<StudyPageQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<StudyPageQuery>({ document: StudyPageQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'StudyPageQuery', 'query', variables);
    },
    TargetAssociationsQuery(variables: TargetAssociationsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<TargetAssociationsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<TargetAssociationsQuery>({ document: TargetAssociationsQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'TargetAssociationsQuery', 'query', variables);
    },
    TargetPageQuery(variables: TargetPageQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<TargetPageQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<TargetPageQuery>({ document: TargetPageQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'TargetPageQuery', 'query', variables);
    },
    VariantPageQuery(variables: VariantPageQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<VariantPageQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<VariantPageQuery>({ document: VariantPageQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'VariantPageQuery', 'query', variables);
    },
    CredibleSetGenomicRegionQuery(variables: CredibleSetGenomicRegionQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CredibleSetGenomicRegionQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<CredibleSetGenomicRegionQuery>({ document: CredibleSetGenomicRegionQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CredibleSetGenomicRegionQuery', 'query', variables);
    },
    CredibleSetGenomicRegionRegionTargetsQuery(variables: CredibleSetGenomicRegionRegionTargetsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CredibleSetGenomicRegionRegionTargetsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<CredibleSetGenomicRegionRegionTargetsQuery>({ document: CredibleSetGenomicRegionRegionTargetsQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CredibleSetGenomicRegionRegionTargetsQuery', 'query', variables);
    },
    CredibleSetEnhancerToGenePredictionsQuery(variables: CredibleSetEnhancerToGenePredictionsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CredibleSetEnhancerToGenePredictionsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<CredibleSetEnhancerToGenePredictionsQuery>({ document: CredibleSetEnhancerToGenePredictionsQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CredibleSetEnhancerToGenePredictionsQuery', 'query', variables);
    },
    GWASColocQuery(variables: GwasColocQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<GwasColocQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<GwasColocQuery>({ document: GwasColocQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'GWASColocQuery', 'query', variables);
    },
    Locus2GeneQuery(variables: Locus2GeneQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<Locus2GeneQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<Locus2GeneQuery>({ document: Locus2GeneQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'Locus2GeneQuery', 'query', variables);
    },
    MolQTLColocQuery(variables: MolQtlColocQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<MolQtlColocQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<MolQtlColocQuery>({ document: MolQtlColocQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'MolQTLColocQuery', 'query', variables);
    },
    VariantsQuery(variables: VariantsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<VariantsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<VariantsQuery>({ document: VariantsQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'VariantsQuery', 'query', variables);
    },
    DiseaseBibliographyQuery(variables: DiseaseBibliographyQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DiseaseBibliographyQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<DiseaseBibliographyQuery>({ document: DiseaseBibliographyQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'DiseaseBibliographyQuery', 'query', variables);
    },
    drugsQuery(variables: DrugsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DrugsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<DrugsQuery>({ document: DrugsQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'drugsQuery', 'query', variables);
    },
    GWASStudiesQuery(variables: GwasStudiesQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<GwasStudiesQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<GwasStudiesQuery>({ document: GwasStudiesQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'GWASStudiesQuery', 'query', variables);
    },
    OTProjectsQuery(variables: OtProjectsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<OtProjectsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<OtProjectsQuery>({ document: OtProjectsQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'OTProjectsQuery', 'query', variables);
    },
    OntologyAncestorsQuery(variables: OntologyAncestorsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<OntologyAncestorsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<OntologyAncestorsQuery>({ document: OntologyAncestorsQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'OntologyAncestorsQuery', 'query', variables);
    },
    OntologyQuery(variables: OntologyQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<OntologyQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<OntologyQuery>({ document: OntologyQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'OntologyQuery', 'query', variables);
    },
    PhenotypesQuery(variables: PhenotypesQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<PhenotypesQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<PhenotypesQuery>({ document: PhenotypesQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'PhenotypesQuery', 'query', variables);
    },
    AdverseEventsQuery(variables: AdverseEventsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<AdverseEventsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<AdverseEventsQuery>({ document: AdverseEventsQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'AdverseEventsQuery', 'query', variables);
    },
    DrugBibliographyQuery(variables: DrugBibliographyQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DrugBibliographyQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<DrugBibliographyQuery>({ document: DrugBibliographyQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'DrugBibliographyQuery', 'query', variables);
    },
    DrugWarningsQuery(variables: DrugWarningsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DrugWarningsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<DrugWarningsQuery>({ document: DrugWarningsQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'DrugWarningsQuery', 'query', variables);
    },
    IndicationsQuery(variables: IndicationsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<IndicationsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<IndicationsQuery>({ document: IndicationsQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'IndicationsQuery', 'query', variables);
    },
    MechanismsOfActionSectionQuery(variables: MechanismsOfActionSectionQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<MechanismsOfActionSectionQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<MechanismsOfActionSectionQuery>({ document: MechanismsOfActionSectionQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'MechanismsOfActionSectionQuery', 'query', variables);
    },
    DrugPharmacogenomicsQuery(variables: DrugPharmacogenomicsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DrugPharmacogenomicsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<DrugPharmacogenomicsQuery>({ document: DrugPharmacogenomicsQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'DrugPharmacogenomicsQuery', 'query', variables);
    },
    CrisprQuery(variables: CrisprQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CrisprQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<CrisprQuery>({ document: CrisprQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CrisprQuery', 'query', variables);
    },
    CrisprScreenQuery(variables: CrisprScreenQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CrisprScreenQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<CrisprScreenQuery>({ document: CrisprScreenQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CrisprScreenQuery', 'query', variables);
    },
    CancerBiomarkersQuery(variables: CancerBiomarkersQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CancerBiomarkersQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<CancerBiomarkersQuery>({ document: CancerBiomarkersQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CancerBiomarkersQuery', 'query', variables);
    },
    CancerGeneCensusQuery(variables: CancerGeneCensusQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CancerGeneCensusQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<CancerGeneCensusQuery>({ document: CancerGeneCensusQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CancerGeneCensusQuery', 'query', variables);
    },
    ClingenQuery(variables: ClingenQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ClingenQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<ClingenQuery>({ document: ClingenQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'ClingenQuery', 'query', variables);
    },
    ClinicalPrecedence(variables: ClinicalPrecedenceVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ClinicalPrecedence> {
      return withWrapper((wrappedRequestHeaders) => client.request<ClinicalPrecedence>({ document: ClinicalPrecedenceDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'ClinicalPrecedence', 'query', variables);
    },
    ClinvarQuery(variables: ClinvarQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ClinvarQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<ClinvarQuery>({ document: ClinvarQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'ClinvarQuery', 'query', variables);
    },
    EvaSomaticQuery(variables: EvaSomaticQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<EvaSomaticQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<EvaSomaticQuery>({ document: EvaSomaticQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'EvaSomaticQuery', 'query', variables);
    },
    EuropePMCQuery(variables: EuropePmcQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<EuropePmcQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<EuropePmcQuery>({ document: EuropePmcQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'EuropePMCQuery', 'query', variables);
    },
    ExpressionAtlasQuery(variables: ExpressionAtlasQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ExpressionAtlasQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<ExpressionAtlasQuery>({ document: ExpressionAtlasQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'ExpressionAtlasQuery', 'query', variables);
    },
    EvidenceGWASCredibleSetsQuery(variables: EvidenceGwasCredibleSetsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<EvidenceGwasCredibleSetsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<EvidenceGwasCredibleSetsQuery>({ document: EvidenceGwasCredibleSetsQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'EvidenceGWASCredibleSetsQuery', 'query', variables);
    },
    OpenTargetsGeneticsQuery(variables: OpenTargetsGeneticsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<OpenTargetsGeneticsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<OpenTargetsGeneticsQuery>({ document: OpenTargetsGeneticsQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'OpenTargetsGeneticsQuery', 'query', variables);
    },
    GeneBurdenQuery(variables: GeneBurdenQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<GeneBurdenQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<GeneBurdenQuery>({ document: GeneBurdenQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'GeneBurdenQuery', 'query', variables);
    },
    GenomicsEnglandQuery(variables: GenomicsEnglandQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<GenomicsEnglandQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<GenomicsEnglandQuery>({ document: GenomicsEnglandQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'GenomicsEnglandQuery', 'query', variables);
    },
    impcQuery(variables: ImpcQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ImpcQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<ImpcQuery>({ document: ImpcQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'impcQuery', 'query', variables);
    },
    IntOgenQuery(variables: IntOgenQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<IntOgenQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<IntOgenQuery>({ document: IntOgenQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'IntOgenQuery', 'query', variables);
    },
    OtCrisprProjectsQuery(variables: OtCrisprProjectsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<OtCrisprProjectsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<OtCrisprProjectsQuery>({ document: OtCrisprProjectsQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'OtCrisprProjectsQuery', 'query', variables);
    },
    OtCrisprQuery(variables: OtCrisprQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<OtCrisprQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<OtCrisprQuery>({ document: OtCrisprQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'OtCrisprQuery', 'query', variables);
    },
    EncoreQuery(variables: EncoreQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<EncoreQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<EncoreQuery>({ document: EncoreQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'EncoreQuery', 'query', variables);
    },
    ValidationQuery(variables: ValidationQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ValidationQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<ValidationQuery>({ document: ValidationQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'ValidationQuery', 'query', variables);
    },
    OrphanetQuery(variables: OrphanetQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<OrphanetQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<OrphanetQuery>({ document: OrphanetQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'OrphanetQuery', 'query', variables);
    },
    reactomeQuery(variables: ReactomeQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ReactomeQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<ReactomeQuery>({ document: ReactomeQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'reactomeQuery', 'query', variables);
    },
    UniprotLiteratureQuery(variables: UniprotLiteratureQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UniprotLiteratureQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<UniprotLiteratureQuery>({ document: UniprotLiteratureQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UniprotLiteratureQuery', 'query', variables);
    },
    UniprotVariantsQuery(variables: UniprotVariantsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UniprotVariantsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<UniprotVariantsQuery>({ document: UniprotVariantsQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UniprotVariantsQuery', 'query', variables);
    },
    StudyGWASCredibleSetsPlotQuery(variables: StudyGwasCredibleSetsPlotQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<StudyGwasCredibleSetsPlotQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<StudyGwasCredibleSetsPlotQuery>({ document: StudyGwasCredibleSetsPlotQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'StudyGWASCredibleSetsPlotQuery', 'query', variables);
    },
    StudyGWASCredibleSetsQuery(variables: StudyGwasCredibleSetsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<StudyGwasCredibleSetsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<StudyGwasCredibleSetsQuery>({ document: StudyGwasCredibleSetsQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'StudyGWASCredibleSetsQuery', 'query', variables);
    },
    StudyGWASCredibleSetsTooltipQuery(variables: StudyGwasCredibleSetsTooltipQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<StudyGwasCredibleSetsTooltipQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<StudyGwasCredibleSetsTooltipQuery>({ document: StudyGwasCredibleSetsTooltipQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'StudyGWASCredibleSetsTooltipQuery', 'query', variables);
    },
    StudyQTLCredibleSetsQuery(variables: StudyQtlCredibleSetsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<StudyQtlCredibleSetsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<StudyQtlCredibleSetsQuery>({ document: StudyQtlCredibleSetsQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'StudyQTLCredibleSetsQuery', 'query', variables);
    },
    SharedTraitStudiesQuery(variables: SharedTraitStudiesQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<SharedTraitStudiesQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<SharedTraitStudiesQuery>({ document: SharedTraitStudiesQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'SharedTraitStudiesQuery', 'query', variables);
    },
    TargetExpressionQuery(variables: TargetExpressionQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<TargetExpressionQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<TargetExpressionQuery>({ document: TargetExpressionQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'TargetExpressionQuery', 'query', variables);
    },
    TargetBibliographyQuery(variables: TargetBibliographyQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<TargetBibliographyQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<TargetBibliographyQuery>({ document: TargetBibliographyQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'TargetBibliographyQuery', 'query', variables);
    },
    TargetHallmarksQuery(variables: TargetHallmarksQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<TargetHallmarksQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<TargetHallmarksQuery>({ document: TargetHallmarksQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'TargetHallmarksQuery', 'query', variables);
    },
    TargetChemicalProbesQuery(variables: TargetChemicalProbesQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<TargetChemicalProbesQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<TargetChemicalProbesQuery>({ document: TargetChemicalProbesQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'TargetChemicalProbesQuery', 'query', variables);
    },
    TargetHomologuesQuery(variables: TargetHomologuesQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<TargetHomologuesQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<TargetHomologuesQuery>({ document: TargetHomologuesQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'TargetHomologuesQuery', 'query', variables);
    },
    TargetDepMapQuery(variables: TargetDepMapQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<TargetDepMapQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<TargetDepMapQuery>({ document: TargetDepMapQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'TargetDepMapQuery', 'query', variables);
    },
    TargetDrugsQuery(variables: TargetDrugsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<TargetDrugsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<TargetDrugsQuery>({ document: TargetDrugsQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'TargetDrugsQuery', 'query', variables);
    },
    TargetGeneOntologyQuery(variables: TargetGeneOntologyQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<TargetGeneOntologyQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<TargetGeneOntologyQuery>({ document: TargetGeneOntologyQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'TargetGeneOntologyQuery', 'query', variables);
    },
    TargetGeneticConstraintQuery(variables: TargetGeneticConstraintQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<TargetGeneticConstraintQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<TargetGeneticConstraintQuery>({ document: TargetGeneticConstraintQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'TargetGeneticConstraintQuery', 'query', variables);
    },
    TargetInteractionsQuery(variables: TargetInteractionsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<TargetInteractionsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<TargetInteractionsQuery>({ document: TargetInteractionsQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'TargetInteractionsQuery', 'query', variables);
    },
    TargetInteractionsStatsQuery(variables: TargetInteractionsStatsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<TargetInteractionsStatsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<TargetInteractionsStatsQuery>({ document: TargetInteractionsStatsQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'TargetInteractionsStatsQuery', 'query', variables);
    },
    TargetInteractionsStringQuery(variables: TargetInteractionsStringQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<TargetInteractionsStringQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<TargetInteractionsStringQuery>({ document: TargetInteractionsStringQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'TargetInteractionsStringQuery', 'query', variables);
    },
    TargetMolecularStructureQuery(variables: TargetMolecularStructureQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<TargetMolecularStructureQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<TargetMolecularStructureQuery>({ document: TargetMolecularStructureQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'TargetMolecularStructureQuery', 'query', variables);
    },
    TargetMousePhenotypesQuery(variables: TargetMousePhenotypesQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<TargetMousePhenotypesQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<TargetMousePhenotypesQuery>({ document: TargetMousePhenotypesQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'TargetMousePhenotypesQuery', 'query', variables);
    },
    TargetPathwaysQuery(variables: TargetPathwaysQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<TargetPathwaysQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<TargetPathwaysQuery>({ document: TargetPathwaysQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'TargetPathwaysQuery', 'query', variables);
    },
    TargetPharmacogenomicsQuery(variables: TargetPharmacogenomicsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<TargetPharmacogenomicsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<TargetPharmacogenomicsQuery>({ document: TargetPharmacogenomicsQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'TargetPharmacogenomicsQuery', 'query', variables);
    },
    TargetQTLCredibleSetsQuery(variables: TargetQtlCredibleSetsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<TargetQtlCredibleSetsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<TargetQtlCredibleSetsQuery>({ document: TargetQtlCredibleSetsQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'TargetQTLCredibleSetsQuery', 'query', variables);
    },
    TargetSafetyQuery(variables: TargetSafetyQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<TargetSafetyQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<TargetSafetyQuery>({ document: TargetSafetyQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'TargetSafetyQuery', 'query', variables);
    },
    TargetSubcellularLocationQuery(variables: TargetSubcellularLocationQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<TargetSubcellularLocationQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<TargetSubcellularLocationQuery>({ document: TargetSubcellularLocationQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'TargetSubcellularLocationQuery', 'query', variables);
    },
    TargetGenomicRegionRegionTargetsQuery(variables: TargetGenomicRegionRegionTargetsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<TargetGenomicRegionRegionTargetsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<TargetGenomicRegionRegionTargetsQuery>({ document: TargetGenomicRegionRegionTargetsQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'TargetGenomicRegionRegionTargetsQuery', 'query', variables);
    },
    TargetTractabilityQuery(variables: TargetTractabilityQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<TargetTractabilityQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<TargetTractabilityQuery>({ document: TargetTractabilityQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'TargetTractabilityQuery', 'query', variables);
    },
    EVAQuery(variables: EvaQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<EvaQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<EvaQuery>({ document: EvaQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'EVAQuery', 'query', variables);
    },
    VariantEnhancerToGenePredictionsQuery(variables: VariantEnhancerToGenePredictionsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<VariantEnhancerToGenePredictionsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<VariantEnhancerToGenePredictionsQuery>({ document: VariantEnhancerToGenePredictionsQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'VariantEnhancerToGenePredictionsQuery', 'query', variables);
    },
    VariantGWASCredibleSetsPlotQuery(variables: VariantGwasCredibleSetsPlotQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<VariantGwasCredibleSetsPlotQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<VariantGwasCredibleSetsPlotQuery>({ document: VariantGwasCredibleSetsPlotQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'VariantGWASCredibleSetsPlotQuery', 'query', variables);
    },
    GWASCredibleSetsTableQuery(variables: GwasCredibleSetsTableQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<GwasCredibleSetsTableQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<GwasCredibleSetsTableQuery>({ document: GwasCredibleSetsTableQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'GWASCredibleSetsTableQuery', 'query', variables);
    },
    VariantGWASCredibleSetsTooltipQuery(variables: VariantGwasCredibleSetsTooltipQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<VariantGwasCredibleSetsTooltipQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<VariantGwasCredibleSetsTooltipQuery>({ document: VariantGwasCredibleSetsTooltipQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'VariantGWASCredibleSetsTooltipQuery', 'query', variables);
    },
    MolecularStructureQuery(variables: MolecularStructureQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<MolecularStructureQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<MolecularStructureQuery>({ document: MolecularStructureQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'MolecularStructureQuery', 'query', variables);
    },
    PharmacogenomicsQuery(variables: PharmacogenomicsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<PharmacogenomicsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<PharmacogenomicsQuery>({ document: PharmacogenomicsQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'PharmacogenomicsQuery', 'query', variables);
    },
    VariantQTLCredibleSetsQuery(variables: VariantQtlCredibleSetsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<VariantQtlCredibleSetsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<VariantQtlCredibleSetsQuery>({ document: VariantQtlCredibleSetsQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'VariantQTLCredibleSetsQuery', 'query', variables);
    },
    UniProtVariantsQuery(variables: UniProtVariantsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UniProtVariantsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<UniProtVariantsQuery>({ document: UniProtVariantsQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UniProtVariantsQuery', 'query', variables);
    },
    VariantEffectQuery(variables: VariantEffectQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<VariantEffectQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<VariantEffectQuery>({ document: VariantEffectQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'VariantEffectQuery', 'query', variables);
    },
    VariantEffectPredictorQuery(variables: VariantEffectPredictorQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<VariantEffectPredictorQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<VariantEffectPredictorQuery>({ document: VariantEffectPredictorQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'VariantEffectPredictorQuery', 'query', variables);
    },
    VariantGenomicRegionRegionTargetsQuery(variables: VariantGenomicRegionRegionTargetsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<VariantGenomicRegionRegionTargetsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<VariantGenomicRegionRegionTargetsQuery>({ document: VariantGenomicRegionRegionTargetsQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'VariantGenomicRegionRegionTargetsQuery', 'query', variables);
    },
    ClinicalRecordsQuery(variables: ClinicalRecordsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ClinicalRecordsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<ClinicalRecordsQuery>({ document: ClinicalRecordsQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'ClinicalRecordsQuery', 'query', variables);
    },
    RecordDetailQuery(variables: RecordDetailQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<RecordDetailQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<RecordDetailQuery>({ document: RecordDetailQueryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'RecordDetailQuery', 'query', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;
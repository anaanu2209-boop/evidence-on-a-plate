# Food evidence atlas · Research record

Does a published study actually connect this food to the requested biomarker, tissue and time window?

## Knowledge map

- [Evidence](http://127.0.0.1:8776/atlas/references) — Feeding and crossover studies
- [Method](http://127.0.0.1:8776/atlas/knowledge) — Match exposure, tissue, time and assay
- [Experiment](http://127.0.0.1:8776/atlas/poc) — Change food or endpoint
- [Decision](http://127.0.0.1:8776/atlas/idea) — Report a direct match or abstain
- [Test](http://127.0.0.1:8776/atlas/thesis) — Blinded review of unseen studies
- [Remaining gap](http://127.0.0.1:8776/atlas/future) — Independent curation and replication

## Idea

### The question behind a food search

A researcher types salmon and asks about gene expression. A study measuring blood fats after salmon [N1] and a different study measuring RNA after fish oil [N5] do not establish a salmon-to-RNA effect. The same issue arises when a sprout study is used to describe mature broccoli.

### A practical tool

The atlas compares an intended claim with recorded exposures and assays. Select salmon and gene expression, then switch to fish oil and white adipose tissue. The evidence changes because both the material and the measurement matter. Every recorded endpoint links back to its source.

### Research gap

Can preserving the original food preparation, tissue and sampling window reduce unsupported citations without hiding too many directly measured outcomes? Existing biomarker validation criteria [N6] motivate the checks. The proposed contribution is a testable retrieval and abstention policy.

### Why the platform stops here

The roadmap proposes a whole-food health score. This prototype stops at study-level measurements. It cannot infer personal response, changes in DNA sequence, tissue concentrations, therapeutic benefit or a causal pathway.

## Thesis proposal

### MSc · How often does a food claim outrun its source?

Hypothesis: requiring material, assay, tissue and time agreement will reduce false direct citations by at least 15 percentage points versus keyword retrieval while sacrificing no more than five points of recall. Margins are proposed for review with nutrition researchers.

### Benchmark design

Sample human dietary intervention papers by food family. Two reviewers independently label claim–paper pairs as directly measured, indirect or unsupported. Resolve disagreements blind to system output. Keep all publications from one trial in the same split. Reserve entire food families for the final test.

### Analysis plan

Measure false matches per 100 requests and recall among answerable requests. Count abstentions and review time. Use paired trial-cluster bootstrap intervals. Select the sample size by simulation for 80% joint power after a separate annotation pilot. Lock the ontology and cutoffs before the test. If precision cannot be achieved, report a feasibility study.

### PhD · Transport of nutrition evidence

Test whether context-aware retrieval with calibrated abstention transfers across dietary cultures, cohorts and specimen types. Compare curated, keyword and learned retrieval at the same coverage. Audit omissions by evidence availability and language before supporting clinical research workflows.

### 24-month route

Months 1–6 define the evidence schema and dual-review rubric. Months 7–12 curate trials and measure agreement. Months 13–18 freeze and test the comparator systems. Months 19–24 repeat on another food family, publish the audit protocol and defend the findings.

## Methods and assumptions

### Source boundaries

The supplied roadmap, pages 1–2, 12–16 and 25–27, motivates the question. Its prototype values on pages 18–24 are examples. This atlas uses independently located evidence. It contains six records from five sources. Two endpoints in the salmon study count as one trial.

### Matching algorithm

Select the same exposure, outcome family and any specified tissue and time filters. Wildcards leave that field unrestricted. Related preparations are shown for review only. A tick means the filter passed, not that a statistically significant change was observed. Open the source before using a matching record.

### Four kinds of measurement

The salmon study measured inflammation markers and plasma fatty acids [N1]. The broccoli soup study measured gastric gene expression [N3]. A sprout study measured HDAC activity in blood cells [N4]. The collection has no direct DNA methylation or microRNA record. RNA expression, enzyme activity and methylation are distinct outcomes.

### Model boundaries

AlphaFold 3 predicts structures [N7]. Enformer predicts regulatory measurements from sequence [N8]. Neither turns a meal into a measured tissue response. No structural predictions, personalized variants or molecular affinities are fabricated here.

### Data flow

Published source → manually checked endpoint record → local matching API → evidence table and downloadable records. The table includes timing and preparation mismatches so an analyst can see why a result was excluded. The site sends no food or genomic data to external models.

## Future work

### 01 · Check the records

Add a second curator, a trial identifier, comparator, confidence interval, detailed timing, attrition and risk-of-bias fields. Keep partially reported effects ungraded.

### 02 · Test retrieval errors

Include hard negatives such as a structurally similar food, a different specimen or an RNA outcome substituted for a protein outcome. Release the test set only where permissions allow.

### 03 · Extend coverage responsibly

Add food composition identifiers and carefully matched intervention cohorts. Seek independent evidence for exposure and response separately. Leave unsupported links blank. Consider genotype effect modification only with consented data and adequate interaction power.

## Evidence review · 2026-12-31

Roadmap pp. 1–2, 12–16, 25–27. [Salmon](https://pubmed.ncbi.nlm.nih.gov/23351633/), [broccoli](https://pubmed.ncbi.nlm.nih.gov/18950181/), [gastric expression](https://pubmed.ncbi.nlm.nih.gov/17585021/), [sprouts](https://pubmed.ncbi.nlm.nih.gov/17259330/), [fish oil](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE27386)

Six manually reviewed endpoints. Exact context matching separates whole food and supplement. The corpus is too small for a retrieval performance claim. A match only says an endpoint was studied.

The private roadmap supplied questions. Pages 18–24 include simulated values that cannot support empirical claims. The salmon study’s full-text XML was unavailable in the first review. Its public abstract supports the reported portions and outcomes. No uncertainty estimate was reconstructed.

Targeted search, 31 December 2026. Queries included the following exact strings. We screened primary records, abstracts, repository metadata and methods documentation for relevance and contradictory findings. This is not a systematic review. Full-text quality appraisal, forward citations and a new novelty search are required before manuscript submission.

- site:ncbi.nlm.nih.gov/geo salmon intervention fish diet gene expression PBMC human fish oil randomized microarray nutrition GEO
- site:pubmed.ncbi.nlm.nih.gov human broccoli raw cooked sulforaphane bioavailability plasma 37 3.4
- site:pubmed.ncbi.nlm.nih.gov salmon feeding randomized crossover blood EPA DHA salmon 90 180 g dose response biomarkers
- site:pubmed.ncbi.nlm.nih.gov biomarkers food intake validation Dragsted 8 criteria

This targeted review is preliminary. Repeat the literature search, document exclusions and confirm data rights before claiming novelty or preparing a submission.

## References

- **N1** · Raatz et al. · PMID 23351633. [Dose-dependent consumption of farmed Atlantic salmon](https://pmc.ncbi.nlm.nih.gov/articles/PMC3572904/). Abstract and trial design. Four-week periods, plasma phospholipid n-3 proportions and measured inflammatory endpoints.
- **N2** · Vermeulen et al. · PMID 18950181. [Bioavailability and kinetics of sulforaphane after cooked versus raw broccoli](https://pubmed.ncbi.nlm.nih.gov/18950181/). Small crossover study. Preparation affected exposure.
- **N3** · Gasper et al. · PMID 17585021. [Broccoli intake and human gastric mucosal gene expression](https://pubmed.ncbi.nlm.nih.gov/17585021/). Six-hour crossover assay. Standard and high-glucosinolate preparations differed.
- **N4** · Myzak et al. · PMID 17259330. [Human blood-cell HDAC activity after broccoli sprouts](https://pubmed.ncbi.nlm.nih.gov/17259330/). Only the human substudy informs the atlas. The other experiments are not dietary outcome evidence.
- **N5** · NCBI GEO · GSE27386. [Fish oil and placebo · human white adipose tissue](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE27386). The series matrix is adipose tissue. The umbrella study mentions additional tissues.
- **N6** · Dragsted et al. · 2018. [Validation of biomarkers of food intake](https://pubmed.ncbi.nlm.nih.gov/29861790/). Framework for evaluating candidate intake markers. Exposure does not imply efficacy.
- **N7** · Abramson et al. · Nature 2024. [Accurate structure prediction of biomolecular interactions with AlphaFold 3](https://www.nature.com/articles/s41586-024-07487-w). Structural prediction scope.
- **N8** · Avsec et al. · Nature Methods 2021. [Effective gene expression prediction from sequence by integrating long-range interactions](https://www.nature.com/articles/s41592-021-01252-x). Sequence-based model inputs and outputs.

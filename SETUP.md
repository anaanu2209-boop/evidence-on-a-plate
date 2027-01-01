# Food evidence atlas · A guided experiment

**A search for salmon and gene expression returns a salmon feeding trial and a fish-oil RNA study. Can either paper support the sentence “the salmon trial measured gene expression”?**

A useful citation has to connect the food, the measurement, the specimen and the timing in the same record. The atlas lets you test that connection one choice at a time. A direct match means an outcome was measured. It says nothing by itself about whether the result was positive, convincing or beneficial.

## Get it running

For [guided agent setup](#agent-instructions), open the repository locally and send **`setup`** in chat. You can also use the terminal instructions below.

1. Install [Docker Desktop](https://docs.docker.com/get-docker/) for macOS, Windows or Linux if needed. Open it and wait for the engine to start. A local Linux Docker Engine with the [Compose plugin](https://docs.docker.com/compose/install/) also works. Use Linux containers. Check `docker info` and `docker compose version`. In an agent session, reply **Docker is ready** when prompted.
2. In a terminal at the root of this clone, run `python3 tools/setup.py` with Python 3.9 or newer. On Windows use `py -3 tools/setup.py`. The helper uses the standard library. The first Docker build needs network access to fetch the base image and packages. The study data are already here.
3. Open [the working experiment](http://127.0.0.1:8776/atlas/poc) on the machine running Docker. The helper prints the active links. It checks the service, eight routes, browser assets, in-container unit tests and 3 numerical or categorical examples. The checks verify reproducibility of this snapshot. They cannot validate the scientific hypothesis.

**Docker-only route.** If host Python is unavailable, check that Docker uses a local context and port 8776 is free. Run these commands from this repository. The [Compose startup command](https://docs.docker.com/reference/cli/docker/compose/up/) waits for the health check.

```sh
docker compose up --build -d --wait
docker compose exec -T app python -m unittest -v
```

Confirm [health](http://127.0.0.1:8776/health) returns `{"ok":true}`, inspect the [default JSON](http://127.0.0.1:8776/api/atlas) and run the comparisons below in your browser. Use `docker compose down` in this folder to stop this default instance.

## Your first experiment

Each heading opens a reproducible configuration. Predict the change before following the next link. Values below describe the bundled pilot. If your results differ, record the commit and settings before drawing a conclusion.

### 1. [Whole salmon and RNA](http://127.0.0.1:8776/atlas/poc)

Keep **Salmon** and **Gene expression** with compartment and timing unrestricted. There are **0 direct records**. Read the study cards. N1 concerns salmon with different endpoints. N5 concerns RNA after a different preparation. Inspect **All records** to see why topic similarity alone is insufficient.

### 2. [Fish oil, white adipose tissue, weeks](http://127.0.0.1:8776/atlas/poc?food=oil&tissue=adipose&window=weeks)

Choose **Fish oil**, **Gene expression**, **White adipose** and **Weeks**. Now there is **1 direct record**, N5. Follow the source link and check which tissue actually appears in the data matrix. The broad study title alone could mislead a reader.

### 3. [Salmon and exposure markers](http://127.0.0.1:8776/atlas/poc?food=salmon&outcome=exposure)

Reset and choose **Exposure marker** while keeping **Salmon**. One N1 record now qualifies. You changed the question to one about a measured exposure marker. You still have no direct salmon-to-RNA evidence in this collection.

### Make the comparison reproducible

Use **View** to change the evidence table and the slider to inspect one study record at a time. **Download results** saves JSON with parameters. **Export rows · CSV** saves the tabular observations for that run. Save the two results separately. Copy the experiment URL to preserve the analysis settings, then choose **Reset**. Local links work on a machine running this project at the specified port.

## Under the hood

### Treat a claim as a set of fields

The corpus contains six endpoint records from five sources. Two outcomes from one trial are correlated pieces of evidence. They do not count as two independent experiments. Each record carries a preparation, endpoint, compartment, timing, design, result and citation identifier.

A direct match requires equality of preparation and endpoint, then equality on every specified context field. “Any” relaxes only that field. Related preparations remain visible for inspection. A filter hit is a transparent retrieval decision. The engine never pools effects, estimates clinical benefit or predicts what will happen to an individual.

### Evaluate a citation decision

Precision can be made artificially high by refusing to return anything. Track false direct citations per 100 questions alongside recall on answerable questions and the frequency of abstention. A six-record demonstration can test matching logic and reveal a counterexample. It cannot estimate retrieval performance across nutrition research. Absence of a match could simply reflect an incomplete corpus.

The private planning document motivated the question. Simulated examples from it were excluded. Inspect N1, N3 and N5 in the references to see why a plasma exposure marker, a gastric assay and adipose RNA cannot be substituted for one another.

### Follow a setting through the code

The controls in [public/app.js](public/app.js) call [server.py](server.py) with a limited set of parameters. [lab.py](lab.py) validates the choices, computes the response and returns data for the dashboard. `RECORDS` and `atlas` in `lab.py` hold the curated endpoint summaries and matching predicates. Follow `same_food`, `same_endpoint` and `direct` into the exported rows. `test_project.py` checks specificity and all control combinations. The tool searches its bundled records locally. It never performs a live literature search.

Read the [data notes](data/README.md), [analysis tests](test_project.py) and [replication instructions](README.md#reproduce-the-analysis) before changing the study. For a small first contribution, make a test that predicts one of the comparisons above before adding a new scenario. Keep the shipped data intact and rerun the tests. Use a separate copy for any offline regeneration.

## What would change the conclusion?

For an MSc, have two reviewers label new claim–paper pairs independently and adjudicate disagreements blind to the tool. Keep all papers from each trial together and withhold entire food families. Compare with keyword retrieval. The candidate target is 15 percentage points fewer false direct matches with no more than five points of recall loss. Missing either criterion should change the design. A PhD could ask when evidence can transfer across preparations and populations.

## Read the evidence

- **N1** · Raatz et al. · PMID 23351633. [Dose-dependent consumption of farmed Atlantic salmon](https://pmc.ncbi.nlm.nih.gov/articles/PMC3572904/). Abstract and trial design. Four-week periods, plasma phospholipid n-3 proportions and measured inflammatory endpoints.
- **N3** · Gasper et al. · PMID 17585021. [Broccoli intake and human gastric mucosal gene expression](https://pubmed.ncbi.nlm.nih.gov/17585021/). Six-hour crossover assay. Standard and high-glucosinolate preparations differed.
- **N5** · NCBI GEO · GSE27386. [Fish oil and placebo · human white adipose tissue](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE27386). The series matrix is adipose tissue. The umbrella study mentions additional tissues.

The [full research record](RESEARCH.md) covers the evidence review, assumptions, proposed thesis and references. [HANDOFF.md](HANDOFF.md) records decisions and open questions. From the running application use [Idea](http://127.0.0.1:8776/atlas/idea), [Working POC](http://127.0.0.1:8776/atlas/poc), [Thesis proposal](http://127.0.0.1:8776/atlas/thesis), [References](http://127.0.0.1:8776/atlas/references), [Knowledge](http://127.0.0.1:8776/atlas/knowledge), [Future work](http://127.0.0.1:8776/atlas/future) and the [Knowledge map](http://127.0.0.1:8776/map). Use **Print / save PDF** on a reading page to take a section offline.

## Return tomorrow or troubleshoot

| Goal | Command |
| --- | --- |
| Check prerequisites | `python3 tools/setup.py --check` |
| Start or rebuild | `python3 tools/setup.py` |
| Test a running instance | `python3 tools/setup.py --verify` |
| Stop this instance | `python3 tools/setup.py --stop` |
| Test the guide without Docker | `python3 -m unittest tools.test_setup -v` |

If a different checkout or program owns the default port, leave it running. Use `python3 tools/setup.py --port 18776` and open [this alternate link](http://127.0.0.1:18776/atlas/poc). Substitute 18776 for 8776 in the other URLs and include `--port 18776` on subsequent commands, including `--stop`. This gives the second checkout its own Compose project.

If Docker is unreachable, check `docker context show` and `docker info` in your terminal. A sandbox denial can require local tool approval even with Docker running. A permissions issue on a managed computer may require its administrator. Keep credentials private. For a default-port startup failure inspect `docker compose ps` and `docker compose logs --tail 60 app`. For an alternate port use the same project name with the suffix, for example `docker compose -p anushka-006-atlas-p18776 logs --tail 60 app`. Verify network access if the image build cannot pull packages. Avoid deleting unrelated images or containers.

## Agent instructions

Open the folder containing `compose.yaml` as a local project. Send **`setup`** as your entire chat message. Each entry below points to the same [shared instructions](AGENTS.md). This guide supplies the project-specific commands, example results and research interpretation.

| Client | Project file | How it reaches the guide |
| --- | --- | --- |
| Codex | [AGENTS.md](AGENTS.md) | Reads the project instructions directly |
| [Claude Code](https://code.claude.com/docs/en/memory) | [CLAUDE.md](CLAUDE.md) | Imports the shared instructions with `@AGENTS.md` |
| [Gemini CLI](https://geminicli.com/docs/cli/gemini-md/) | [GEMINI.md](GEMINI.md) | Imports the shared instructions with `@./AGENTS.md` |
| [Cursor](https://cursor.com/docs/context/rules) | [setup.mdc](.cursor/rules/setup.mdc) | An always-applied project rule recognises the chat request |
| [GitHub Copilot](https://docs.github.com/en/copilot/how-tos/configure-custom-instructions/add-repository-instructions) | [copilot-instructions.md](.github/copilot-instructions.md) | Repository instructions direct an agent to this guide |

For optional [model and effort routing](README.md#choose-a-model-and-effort-for-each-task), send `router on` before your next task and `router off` when finished. Keep the hidden `.agents`, `.codex`, `.cursor` and `.github` directories when moving the project.

Start a fresh session after updating. If automatic instructions are disabled or the shortcut is missed, paste this request.

> Read AGENTS.md and follow SETUP.md for this project. Explain the research, check Docker, start and test the app, then give me the local URL and walk me through the examples.

If asked to install or start Docker, do so on the computer that will run the app and reply **Docker is ready** in the same chat. A remote session's loopback address belongs to that remote environment. For a local launch without agent access, follow the [manual quick start](README.md#manual-quick-start).

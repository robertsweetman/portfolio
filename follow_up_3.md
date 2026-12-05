# Portfolio Feedback Follow-up 3

Only the six KSBs still marked yellow in the third feedback round are listed. All other KSBs are green.

## K16 - Fundamental computer networking concepts (Project 1 Part 1, p. 4-9 & Project 6 Part 4, p. 26-30)

**Gap:** Evidence is conceptual diagrams only; no screenshots of real network configuration.

- [x] Add a screenshot of a real **Azure Entra ID Conditional Access policy** (e.g. the UK-location / MFA policy protecting the ADO dashboard) **or** a real **Azure VNet / subnet / Private Endpoint** configuration (portal or Terraform plan output). Done: VNet subnets screenshot in Project 1 K16 (Figure K16.2).
- [x] Add a one-line caption linking the screenshot to the concept it proves (e.g. network boundary, DNS resolution, controlled egress).

## K10 - Management techniques and theories (Project 3 Part 3, p. 33-36)

**Gap:** No screenshots embedded directly in the K10 section; it relies on cross-references and a text-based risk matrix.

- [x] Embed at least one screenshot **directly in K10** (done: Project 5 RACI matrix, Figure K10.1), e.g.:
  - the Project 5 **RACI matrix**,
  - the **Probability-Impact risk matrix** (as an image, not text), or
  - the Project 6 / LCC **Azure DevOps board** showing planned and tracked work.
- [x] Caption each screenshot with the Fayol function (plan / organise / lead / control) it evidences.

## K7 - Roles, functions and activities within an organisation (Project 3 Part 3, p. 24-27)

**Gap:** No explicit comparison of bespoke vs off-the-shelf (COTS) solutions.

- [x] Add a short bespoke vs COTS / managed-service comparison (a table works well), using examples from your own projects, e.g.:
  - custom eTenders ETL vs an off-the-shelf tender-alert service,
  - custom ADO delivery dashboard vs built-in ADO Analytics / Power BI,
  - Azure OpenAI managed service vs self-hosted model (link to ADR001 adapter).
  - Done: comparison table plus SQL Managed Instance screenshot (Figure K7.3).
- [x] State the criteria you use to choose (cost, support model, fit with org standards, reusability, lock-in) and link back to reusability via the ADR001 Adapter pattern.

## S4 - Initiate, design, code, test and debug a software component (Project 4 Part 3, p. 17-31)

**Gap:** No debugging evidence for the component (initiate, design, code and test are covered).

- [x] Add a "Debugging" sub-section to S4 that includes or explicitly references debugging screenshots:
  - Project 2 S10 error stack traces and fixes (Figures 10-17), and/or
  - Project 7 B1 PR 999 race-condition diagnosis and fix (Figures B1.2-B1.5).
- [x] Ideally add one debugging screenshot specific to the ML component itself (error log, bug-fix commit, or debugger session), with a short note on the bug found and how it was fixed. Done: "Testing and Debugging the Component" in Project 4 S4 (model debugging table, Project 2 pipeline fixes, Figures S4.1–S4.2).

## K24 - Interpret and implement a design compliant with functional, non-functional and security requirements (Project 4 Part 3, p. 16-17 & Project 6 Part 4, p. 29-33)

**Gap:** Addressing legacy software development issues from a technical and socio-technical perspective is too light.

- [x] Add a short paragraph in K24 on legacy issues covering:
  - **technical:** e.g. MoJ NOMIS/OASYS legacy constraints (Project 3), and
  - **socio-technical:** e.g. the CAB bottleneck and resistance to change analysed with POPIT (Project 5).
- [x] Explicitly cross-reference those Project 3 and Project 5 sections (with page/figure numbers) from K24. Done: "Addressing legacy issues: technical and socio-technical" in Project 6 K24.

## S20 - Respond to changing priorities and problems (Project 6 Part 4, p. 37-42) - Distinction

**Gap:** Pass is met; Distinction needs an explicit compare-and-contrast across at least two scenarios.

- [x] Add a compare-and-contrast section (a table works well) covering at least two scenarios, e.g.:
  - Project 6 MVP scope change after wireframe feedback,
  - Project 1 VPC / network pivot (Lambda timeouts), and/or
  - Project 7 race-condition hotfix before go-live.
- [x] For each, compare the trigger, how you revised your recommendation, how the plan changed, how you communicated with stakeholders, and the outcome.
- [x] Make clear how your actions **influenced the team's plan** and contributed to the project outcome. Done: "Comparing how I respond to changing priorities and problems" in Project 6 S20 (Projects 6, 7 and 1).

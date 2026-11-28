# Follow-up Evidence Review

This review identifies gaps in the source material used for the portfolio pages. It does not add evidence or claim that work was completed when the source only describes a proposal. Sections noted below need further source evidence before a confident B-level assessment.

## Project 1 - Cybersecurity & Software Development

- **K12**: Evidence is limited to the tender data flow and database state. Further evidence of data analysis or management outcomes may be needed for a confident B.
- **S9**: The source primarily recommends security and resilience changes. Evidence that those changes were implemented and tested is not present; this may not demonstrate B-level application.
- **B4 and B7**: The template labels both with the criterion "Explains how teams work effectively ... using up to date awareness of trends and innovations". The existing evidence was selected for continuous professional development (B4) and awareness of trends (B7), so it does not directly address how teams work effectively. Further source evidence on teamwork is needed for B.
- **Images**: No source image directly illustrates K12 or B4. B7's trend evidence is text and quotations; no related source image is available.

## Project 2 - Driving Business Value with Data Engineering

- **S10**: The source includes a proof-of-concept design, code examples, logs and test evidence. Additional evidence of the deployed product and measured end-to-end outcomes would make implementation and debugging stronger for B.
- **K14**: Business benefits and rollout measures are projected; realized business outcomes are not documented in the source.
- **Images**: The source provides diagrams, dashboard screenshots and test evidence for the relevant sections. The data-product ERD is a Mermaid diagram rather than a separate image.

## Project 3 - Advancing your Data Strategy and Governance

- **K9**: The change-management material describes Kotter's steps and stakeholders, but evidence of applying the steps or resulting change is limited.
- **K10**: The risk assessment and mitigation are concise; evidence of monitoring or outcomes is not present.
- **K20**: The inclusion and sustainability benefits are proposed rather than measured. This section may not demonstrate B-level impact without additional source evidence, and the template's Distinction criterion (evaluating the impact of the organisation's sustainable practices) is not met.
- **Images**: No suitable source image is available for K9, K10 or K20; those source sections are text and tables.

## Project 4 - Integrating Machine Learning and AI to Drive Business Value

- **K19, S15 and B2**: The source discusses ethical and regulatory considerations, but evidence of formal approval or implementation of the cited standards is limited. These sections may not demonstrate B-level application.
- **K24**: Requirements and design considerations are present, but implementation evidence across non-functional and security requirements is limited.
- **S4**: The source documents development and debugging approaches, but further code-level evidence of testing and debugging outcomes may be needed for B.
- **K19 and S15 (Distinction)**: The template asks for justification of the applied standards; the source states considerations rather than justifying the choices.
- **Images**: No source image directly supports K19, K24, S15 or B2. Model-analysis images (data preparation, decision tree, linear regression, tokenizer comparison, final model, enhanced-content comparison) support S4.

## Project 5 - Managing Software Transformation Projects

- **S23**: The business case, business analysis methodology and justification statement cite professional and academic sources, but evidence that this research led to improvements in the organisation is limited.
- **B7**: The project charter, risk management plan and communication plan apply organisational models (MoSCoW, BIA/CBA, RACI, CATWOE, ELM). Evidence of their effect on team working and outcomes is limited, so this may not reach B.
- **Images**: The source Markdown has no embedded project-evidence images. `sources/image.png` in the source repository is a word-count/layout guide, not evidence for a learning outcome, so it has not been used as one.

## Project 6 - Cloud Computing and Scalable Architectures

- **S20**: The source records changed priorities and the MVP recommendation, but provides limited comparison of alternative responses or measured effects on the outcome. The distinction-level comparison is not demonstrated in the source.
- **K28**: Tools and teamwork practices are described; further evidence of their effectiveness in team outcomes could strengthen a B-level assessment.
- **Images**: No source image directly illustrates K28. The resource map supports K16 and K24; the application screenshots and May 2026 cost chart support S20.

## Project 7 - Software Testing and Design Patterns

- **B1**: Human review and accountability are described, but evidence of applying specific legal, ethical or professional standards is limited; this may not reach B.
- **S21**: The source describes the test strategy and tools, but further quantitative test results and evidence of how test findings changed the approach would strengthen a B-level assessment.
- **K8**: Collaboration and stakeholder feedback are evidenced, though further evidence of the effect on team outcomes may be useful.
- **Images**: No source image directly illustrates K8 or B1. The source includes diagrams and test/security images for K21, K22, K23 and S21.

## RAG analysis

Red KSBs from the Multiverse feedback, and what is still needed after using the available source material.

- **B4 (Project 1)**: Rewritten with a CPD definition, a dated CPD record drawn from the module repositories, and how the learning influenced later work. Still needed:
  - Screenshots added: published module_7 site (Figure 14), module_2 feature branch (Figure 13) and ragent (Figure 15). Optional: the module_2 commit history around 18 May 2025 or the GitHub contributions graph.
  - No certifications, Version 1 training records, personal development plan or lunch-and-learn attendance are available to add. The section relies on repository history alone.
- **S12 (Project 1)**: Added an "Implementation and Management" section based on the module_2 Terraform (8–9 November 2025): bastion host with SSM, security-group-referenced database rules, the Lambda VPC connectivity failure, and the options evaluated. Still needed:
  - Evidence added as code and commit screenshots instead of the AWS console (resources have been destroyed): `secure-db-access` branch (Figure 9), bastion security group (Figure 10), bastion ingress rule (Figure 11) and the "fix SG" diff (Figure 12). Optional: AWS billing for November 2025 showing the bastion EC2 charge.
  - The database security group still allows port 5432 from `0.0.0.0/0` for the Lambdas, so the network is only partly hardened. This is stated in the section.
- **S11 (Project 2)**: Added a "Data analysis techniques" section at the start of the S11 evidence, covering diagnostic, text, statistical and predictive analysis of the tender data, with six reused Project 4 screenshots and the measured outcome (missed bids cut by nearly a third). The original requirements and database-selection material remains below it as context. Nothing further needed from source; consider whether to trim the requirements material if word count is tight.
- **K14 (Project 2)**: Added "Appraising and selecting data gathering methods" at the start of the K14 evidence. It defines quantitative and qualitative methods, appraises seven methods used across Projects 2, 4, 5 and 6, and compares scraping with the alternatives. Still needed:
  - Project 2 sales feedback added (Figure K14.1, the CPV codes email).
  - Application Insights screenshot added as Figure K14.2. It is from the Project 7 council production API, not the Project 6 dashboard, so it's attributed to Project 7. The Project 6 "P95 310ms" figure still has no screenshot.
  - No interview notes exist for Project 5 or Project 6. Don't fabricate them. Honest alternatives: (a) a short reflective account of the interviews written as recollection (who, roughly when, what you asked, what changed as a result); (b) the outputs derived from them, such as the Project 6 requirements list or the Project 5 POPIT findings; (c) a short witness statement from a stakeholder you interviewed confirming it took place.
  - Optional: the Project 6 wireframe used for feedback.
  - eTenders API question answered in the table (no open API available).
- **K20 (Project 3)**: Added "Green computing in my own work" (Green Software Foundation principles applied to Projects 1, 2, 4 and 6, with trade-offs) and "Evaluating Version 1's sustainable technology practices" (SBTi targets, strengths, gaps, recommendation) for the Distinction criterion. Reuses the Project 6 cost chart; new references 14–18. Still needed:
  - Check the claim that sustainability was never a stated requirement or measured in your projects.
  - Optional: a screenshot from the AWS Customer Carbon Footprint Tool or Azure Emissions Impact Dashboard would give direct environmental evidence.
- **B8 (Project 3)**: Added "Championing diversity, inclusion and accessibility" (definitions, WCAG 2.2 AA and the Public Sector Bodies Accessibility Regulations 2018, inclusion in the MoJ proposal, accessibility across Projects 2, 6 and 7). Two **THIS NEEDS DOING** markers in the section:
  - Accessibility scan of the portfolio (axe-core, WCAG 2.2 AA, November 2026) written up with findings by WCAG criterion. module_7 fixes (`a11y.css`, `a11y.js`, 28 November 2026) and the "after" deploy with no violations added as Figures B8.2–B8.4. Optional: apply the same two files and the Project 1 alt text to this portfolio.
  - Non-blocking accessibility check added to `deploy_site.yml` in module_2 to module_7 (November 2026), written up as championing. Deploy run summary screenshot added (Figure B8.1). Optional: accessibility acceptance criteria on the current client team, described from the date raised.
- **S8 (Project 3)**: Fixed the broken Gantt charts (milestones had no duration, causing `Invalid date` in Mermaid 11.6.0; added `0d` and verified both render with mermaid-cli 11.6.0). Added the S8 standard wording, a table applying Kotter, CATWOE/POPIT, Fishbone, ITIL and ELM to the template's four example areas, and a mapping of the Gantt plan to Kotter's steps. Reference 21 added. One **THIS NEEDS DOING** marker:
  - Done: Azure DevOps backlog with MoSCoW/SOW tags on the LCC App Platform added as Figure S8.1; also cited in K10.
- **K9 (Project 3)**: Added leadership concepts (leadership compared with management, transformational, servant and situational leadership, leading without authority), a table applying them in Projects 1/2/4, 6 and 7, and the leadership style the MoJ proposal needs. References 22–25 added. One **THIS NEEDS DOING** marker:
  - Confirm your personal role in each example (the portfolio doesn't state it for Projects 6 and 7) and add screenshots of PR reviews, ADRs/proposals or Teams threads.
  - Teams screenshots added under "Guiding the team on structure and standards": coordination meeting organised on 29 July 2026 (Figure K9.1), Managed Identities vs Service Principals (Figure K9.2) and long-lived branches (Figure K9.3). These are also cross-referenced from S7, B2 and B1; the remaining asks there are PR screenshots and peer feedback. Reference 28 (Accelerate) added.
  - Colleague feedback on the LCC platform added as Figure K9.4 (technical leadership); cross-referenced from S7, B2 and S15.
- **K10 (Project 3)**: Added management theory (Fayol's functions), a table of techniques (SMART, Gantt, timeboxing/MVP, MoSCoW, RACI, boards and decision log, weighted scoring/CBA, risk matrix) mapped to Projects 1, 2, 5 and 6, and how I apply them. References 26–27 added. One **THIS NEEDS DOING** marker:
  - Screenshots of the Project 6 Azure DevOps board or sprint backlog with tags, plus any work you broke down or delegated.
  - Check the "How I apply these" bullets match what you actually did.
- **K19 (Project 4)**: Replaced the two-paragraph text with a table of the legal, ethical, organisational and professional standards (UK/EU GDPR, eTenders/OGP terms, EU AI Act, UK AI principles, Version 1 AI Governance, BCS Code of Conduct), each with why it applies and how it was applied; a proportionality justification for the Distinction criterion; and audience-specific framing. One **THIS NEEDS DOING** marker:
  - No Version 1 AI Governance assessment is available. Replaced with: data minimisation evidence (TenderRecord struct, Figure K19.1), model transparency (push words, Figure K19.2) and a retrospective ICO DPIA screening dated November 2026, which also corrects the earlier claim about third parties (Anthropic API in Project 1). Optional: a screenshot of the eTenders terms of use; check the screening answers.
- **S15 (Project 4)**: Replaced the copy of K19 with standards applied in practice: Project 6 UK data residency, Conditional Access/MFA, security group and Key Vault; Project 7 ward isolation (ADR-004/013) and SQL AST guard (ADR-009) with tests; and the same controls explained to technical and non-technical audiences. One **THIS NEEDS DOING** marker:
  - Screenshots of the Conditional Access policy and security group, UK region deployment, and the Project 7 guard code or test results; confirm which Project 7 controls you personally implemented or reviewed.
  - New references added to the Project 4 list (BCS, DSIT, EU AI Act, GDPR, OWASP, Rose et al.).
- **B2 (Project 4)**: Replaced the copied K19/context text with behavioural evidence: independent working (sole eTenders developer, 289 commits, self-diagnosed RDS issue), reliability (unit tests and logging-led bug fixes, reusing the Project 2 test screenshot), objectivity (weighted database scoring, evidence-led model selection, honest assessment of the POC's limits) and AI accountability. One **THIS NEEDS DOING** marker:
  - Team working and peer feedback evidence: PR reviews, a Teams update thread, or colleague/manager feedback; describe your role on the Project 6 and 7 teams.
- **S7 (Project 4)**: Added the S7 standard wording and "How I've worked within teams and led activities" (Project 6 sprint/board practice and activities led, Project 7 squad, eTenders stakeholders) plus lessons on team effectiveness. The existing generic plan remains below, relabelled as the planned ML rollout approach. **THIS NEEDS DOING** markers:
  - State which activities you led in Project 7 (blank table cell).
  - Screenshots of PRs raised/reviewed, the Project 6 board or sprint review, a Teams thread or meeting you led, or a presentation.
  - The reviewer cites names in the Project 6 dashboard screenshots (James O'Brien, Dana Lee, Alex Smith) as team members. They don't appear in the module_6 repo, where every commit is yours. Confirm whether they're real or sample data before relying on them.
- **B6 (Project 4)**: Replaced the copy of S7 with the B6 standard wording, a table of the six public module repositories and their GitHub Pages sites, the reusable docs-as-code publishing pattern, and internal sharing (Project 6 wiki/decision log, Project 7 ADRs). **THIS NEEDS DOING** marker:
  - Screenshots of a published site and an ADO wiki page or ADR you wrote; any lunch-and-learn, presentation or community post and feedback received. Confirm the module_4 GitHub Pages URL.
- **B1 (Project 7)**: Replaced the copy of K8/K23 with the B1 standard wording and personal work-ethic evidence: manually labelling 2,000+ records, persisting through the network hardening (51 commits over 8–10 November 2025), testing and logging own work, 440 commits across the module repositories, the pre-go-live `closeDialog()` hotfix (reusing Figure 3) and personal standards for AI-generated code. Two **THIS NEEDS DOING** markers:
  - State your personal role in the `closeDialog()` hotfix and add the commit or PR screenshot.
  - Confirm the personal standards for AI-generated code and add a PR screenshot showing them applied.
- **Placeholders:** the earlier hidden TODO comments in B4, S12 and K14 have been converted to visible **THIS NEEDS DOING** markers.

- **Colleague feedback**: `feedback_1.png` (Councillor application, delivery under pressure) placed in B1 as Figure B1.1; `feedback_2.png` (LCC platform, leadership and collaboration) placed in K9 as Figure K9.4. Also quoted in S15 (authentication and authorisation). Both cited in B2's new "Peer feedback" section, which closes B2's peer-feedback marker (PR screenshot now optional).

- **Pull request evidence**: `pr_node_version.png` (PR 1304, Node.js upgrade fixing a security issue, completed 5 November) placed in S7 as Figure S7.1. It closes S7's PR ask, B2's optional PR marker and B1's personal-standards marker. S7 still needs confirmation of the Project 6 dashboard names.

- **B1 hotfix role**: Done. `bug_discussion.png`, `bug_description.png` and `bug_fix_pr.png` added as Figures B1.3–B1.5: found and diagnosed the auth cleanup race condition, explained it on Teams, raised PR 999 with the fix, reviewed and completed by a colleague on 13 August.

- **S15 eTenders evidence**: Added "Standards in the original eTenders build (Version 1 GitLab)" from the local eTenders repo (`lambda-deploy`): secret handling via GitLab CI variable and `sensitive = true`, `eu-west-1` region, least-privilege IAM policy drafted then replaced by the centrally provisioned role, manual pipeline stages, and the residual risk of the key as a Lambda environment variable. Screenshots added as Figures S15.1–S15.3 (pipeline, `variables.tf`, role commit history). Project 6/7 screenshots now optional. Note: the local eTenders repo has an uncommitted change setting the region to `uk-south`, which is an Azure region name and not valid in AWS.

- **Project 6 dashboard names**: Confirmed as sample data (real project data not available). Project 6 Figures 5 and 6 captions now say so, and S7 states they aren't evidence of the team. S7 marker closed.

- **B6**: module_4 now links to its `python` folder (it never had a Pages site); published module_7 site reused as Figure B6.1; the accessibility check added to the shared publishing pattern cited as sharing best practice. Corrected "on every push" (deploys are manually triggered). Remaining ask is optional: wiki page, ADR or presentation.

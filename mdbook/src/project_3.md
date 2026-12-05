# Project 3 - Advancing your Data Strategy and Governance

## Context
#### Introduction - Ministry of Justice

* Responsible for Prison Facilities, Prison Staff, Courts, Compensation, Finances and Prisoners UK Wide.[(1)](#references)

* Version 1 contractors contribute to the migration and modernisation of systems that underpin all this activity.

* While the MoJ does recognise the importance of it's data, legacy systems remain a significant operational burden.

* MOJ sits under the overall UK Gov Digital Strategy[(2)](#references), which now has a significant AI component.[(3)](#references)

## K7: [Pass] Reviews the roles, functions and activities relevant to technology solutions within an organisation
### Evidence

#### Current Data Strategy and Governance

```mermaid
flowchart TD;
    MOJDB["Ministry of Justice Departmental Board"];
    ARAC["Audit Risk and Assurance Committee"];
    NC["Nominations Committee"];
    EC["Executive Committee"];
    DB["Delivery Board"];
    IC["Investment Committee"];
    FPR["Finance Performance and Risk"];
    PBR["People Business Committee"];
    PC["PortFolio Committee"];
    
    MOJDB --> ARAC & NC & EC;
    EC --> DB & IC & FPR & PBR & PC;
    MOJDB -.-> PC;

    style EC fill:#3498db,stroke:#2980b9,color:white,stroke-width:2px
    style DB fill:#e67e22,stroke:#d35400,color:white,stroke-width:2px
    linkStyle 0,1,2,3,4,5,6,7,8 stroke:#ffffff,stroke-width:2px
```
[(4)](#references)

![MoJ Digital Strategy](./images/project_3/digi-strategy-2025.jpg)
[(5)](#references)[/(6)](#references)

```mermaid
block-beta
   columns 8
     USERS["LED BY USERS"]:4 DATA["DRIVEN BY DATA"]:4
    
   style USERS fill:#3498db,stroke:#2980b9,color:white,stroke-width:2px
   style DATA fill:#3498db,stroke:#2980b9,color:white,stroke-width:2px
```

![MoJ Focus](./images/project_3/wordcloud-191603.png)
[(4)](#references)



#### Organisational Evaluation

* NOMIS - National Offender Management Information System 
    * Legacy Oracle database that has been used to manage prisoners and probationers. 
    * Original incarnation in 2004, updated in 2017.

* OASYS - Offender Assessment System
    * Legacy Oracle based system used to asses the risk of re-offending.

```mermaid
block-beta
    columns 8
    NOMIS["NOMIS DB"]:4 OASYS["OASYS DB"]:4
    block:group1:8
        columns 1
        APPS["APPLICATIONS"] 
        REPORTING["REPORTING"]
    end
    block:group2:8
        HMPPS["HMPPS"]
        HMCTS["HMCTS"]
        LAA["LAA"]
        CICA["CICA"] 
    end
    style NOMIS fill:#3498db,stroke:#2980b9,color:white,stroke-width:2px
    style OASYS fill:#e67e22,stroke:#d35400,color:white,stroke-width:2px
    style REPORTING fill:#9b59b6,stroke:#8e44ad,color:white,stroke-width:2px
```
* HMPPS - Her Majesty's Prison and Probation Service
* HMCTS - Her Majesty's Courts and Tribunals Service
* LAA - Legal Aid Agency
* CICA - Criminal Injuries Compensation Authority
* and more...

**There are a LOT of bodies relying on this data.**

Unlike many other UK Gov departments - the MoJ has a CTO! 

#### Organisational technology choice: Project 7

The Project 7 Azure migration provides another example of an organisational technology decision. ADR-001 records the move from AWS Bedrock to Azure OpenAI and the decision to retain the application's existing interface through an adapter, reducing changes needed by its callers.

![ADR-001 context and decision for the Azure OpenAI adapter](./images/project_7/adr_001.png)
Figure K7.1: The provider migration and adapter decision

![Azure OpenAI adapter service and client configuration](./images/project_7/openai_adapter.png)
Figure K7.2: The adapter service's Azure OpenAI client configuration

### Additional Evidence - BYO vs. COTS

As a general rule cloud providers offer 'Managed Instances' of common services in order that customers don't have to undertake this maintenance work themselves. In a migration project the data team chose SQL Managed Instances so they wouldn't have to continue to maintain actual Windows Server VMs with SQL installed on them.

This was to avoid having to patch and support the Windows Server operating system at all, a huge burden for a team primarily interested in the database and nothing else.

![Azure SQL Managed Instance sqlmi-core-uks-data-nprd-01 in the Azure portal](./images/project_3/sql_mi_azure.png)
Figure K7.3: The non-production SQL Managed Instance in UK South, provisioned in place of self-managed SQL Server VMs

This also meant the team could take advantage of 'cloud first' connectivity using managed endpoints rather than having to enable ports and allow RDP (remote desktop) access to actual VMs.

Where technically possible, whether it be because functions are supported or the legacy version can be retired, I'm always proposing using a managed service version of what would have previously been an application running on a VM.

* Reduced maintenance cost
* Automated security patching and updates
* Monitoring is part of the resource stack
* Access via cloud native objects like security groups

The SQL Managed Instance choice is about *how* an off-the-shelf product is hosted. The wider decision is whether to build something bespoke at all, or adopt an off-the-shelf (COTS) or managed product. Across my projects I've made that choice both ways:

| Need | Bespoke option | Off-the-shelf / managed option | What I chose and why |
|:-----|:---------------|:-------------------------------|:---------------------|
| Database for a migrated workload (data team) | SQL Server on self-managed Windows VMs | Azure SQL Managed Instance (Figure K7.3) | **Managed.** Removes OS patching and RDP access; the trade-off is some SQL Server features and less control over the host |
| Release and deployment visibility across the organisation (Project 6) | Custom event-driven dashboard | Built-in Azure DevOps pipeline views / Analytics | **Bespoke, kept deliberately small.** Stakeholders wanted one secured place (Entra ID, MFA, UK-only access) showing what had shipped across the business, not per-project pipeline views; I kept it to a single table and serverless functions because a future Azure DevOps native feature may supersede it |
| Finding relevant public tenders (Project 2) | Custom ETL and ML classifier | Commercial tender-alert service or manual searching | **Bespoke** for the proof of concept, because it needed Version 1-specific relevance scoring; I later reported that its support cost didn't fit Version 1's stack (B2) |
| Large language model for the councillor app (Project 7) | Self-hosted open-source model | Azure OpenAI managed service | **Managed.** No model hosting or GPU capacity to run, and it fits the council's Azure estate; an adapter (ADR-001, Figures K7.1–K7.2) limits lock-in by keeping callers independent of the provider |

**My decision criteria:**

* **Differentiation:** build only where the requirement is specific to the organisation and a product can't meet it without heavy customisation
* **Total cost of ownership:** licence or consumption cost against build, hosting, patching and support effort
* **Fit with organisational standards:** does it match the client's platform, identity and support model (e.g. Microsoft/Azure at LCC)?
* **Skills and supportability:** can the team that inherits it actually run it?
* **Lock-in and reusability:** if we adopt a managed service, wrap it behind an interface (as in ADR-001) so it can be swapped or reused

## K9: [Pass] Describes the concepts and principles of leadership and management as they relate to their role and how they apply them
### Evidence

#### Leadership concepts and principles

**Leadership and management are different.** Kotter [(22)](#references) describes management as coping with complexity (planning, budgeting, organising, controlling), while leadership is about coping with change (setting direction, aligning people, motivating and inspiring). Management is covered under K10; this section is about leadership.

| Model | Core principle | When it fits |
|:------|:---------------|:-------------|
| Transformational leadership [(23)](#references) | Inspire people with a shared vision; intellectual stimulation, individual consideration, idealised influence and inspirational motivation | Large changes where people need a reason to move, such as the MoJ data access proposal |
| Servant leadership [(24)](#references) | The leader's first job is to serve the team: remove blockers, develop people and share decision-making | Agile delivery teams; close to the Scrum Master role |
| Situational leadership [(25)](#references) | Adapt the style (directing, coaching, supporting or delegating) to the competence and commitment of the person and the task | Mixed-experience teams, and work where AI tools change how much guidance people need |

**Leading without authority.** As a Level 6 apprentice software engineer I don't have line-management authority. Technical leadership for me means influencing through expertise and evidence: proposing designs, making trade-offs visible, setting quality standards in my own work and helping others understand technical constraints.

#### How I apply leadership in my role

| Situation | Leadership approach | What I did |
|:----------|:--------------------|:-----------|
| eTenders application (Projects 1, 2 and 4) | Self-leadership and ownership | As the sole developer I set the technical direction, owned security of the secrets and infrastructure, and used objective evidence (database weighting, model metrics) to make decisions the sales team could follow |
| ADO dashboard (Project 6) | Situational: supporting, then directing | The team used short interviews and wireframes to bring stakeholders into decisions. When concerns arose (NoSQL querying, scalability), they were answered with evidence and options, rather than authority |
| AI-accelerated client delivery (Project 7) | Servant and transformational | I argued for human-in-the-loop checkpoints and automated quality gates so AI speed didn't come at the cost of quality, and stated openly that the CTO's deadline was driven by an unrealistic view of AI delivery |

##### Guiding the team on structure and standards

Without line authority, I guide the team by raising issues early, explaining the reason and asking questions rather than issuing instructions. Three examples from Teams:

**Agreeing how we work together.** To stop the team getting in each other's way, I organised a short "Coordination & where we are" meeting on 29 July 2026. The purpose was stated in the invite: "Just don't want to be falling over each other so let's talk about how we do that". Agreeing who works where, and how changes come together, is cheaper than untangling conflicts later.

![Teams meeting: Coordination and where we are](./images/project_3/coordination_and_where_we_are.png)
Figure K9.1: A coordination meeting I organised on 29 July 2026 to agree how the team would work without getting in each other's way

**Choosing the identity model.** Before reviewing a change, I checked it used Azure Managed Identities rather than standard Service Principals. Service Principals have secrets that must be stored, rotated and supported, while Managed Identities are handled by Azure. I explained the reason ("they carry a lot of management/support overhead") so the colleague could apply it to future changes, not just this one.

![Teams message about using Managed Identity instead of Service Principals](./images/project_3/managed_identities.png)
Figure K9.2: Guiding a colleague towards Managed Identities rather than Service Principals (colleague's name redacted)

**Keeping the branching structure healthy.** I noticed the last merge into `main` was over two weeks old and raised it with the team. Long-lived branches drift from `main`, make merges riskier and hide what is actually deployed. DORA research links trunk-based development with short-lived branches to higher delivery performance [(28)](#references). I also asked what was deployed in each subscription, to re-establish a shared view of the environments.

![Teams message about long-running branches](./images/project_3/long_lived_branches.png)
Figure K9.3: Raising long-running development branches and asking for the current state of each subscription

Both are situational leadership in practice: a light-touch, coaching style with experienced colleagues, giving the reasoning so the standard sticks.

##### How colleagues see my technical leadership

Feedback from a colleague on the Lincolnshire County Council (LCC) application platform describes the same approach from the outside: working with the client's architects to understand their requirements, "confidently articulating his technical vision to the customer", and "strong technical leadership by identifying and resolving critical technical bottlenecks".

![Colleague feedback on the LCC application platform](./images/project_3/feedback_2.png)
Figure K9.4: Colleague feedback on my contribution to the LCC application platform, including technical leadership and communicating with the customer

#### Leadership in the MoJ proposal

The implementation below needs **transformational** leadership from the Executive Board and SLT to make the case for opening justice data, combined with Kotter's change steps to manage the transition (see S8).

#### Implementation

```mermaid
flowchart TD

   db1[(Db 1)]
   db2[(Db 2)]
   db3[(Db 3)]
   ai["MCP"]
   guard["Guardrails"] 
   query["Query Frontend"]

   ai --> db1
   ai --> db2
   ai --> db3
   ai --> guard
   guard --> query
   query --> ai

   linkStyle 0,1,2,3,4,5 stroke:#ffffff,stroke-width:2px
   style query fill:#3498db,stroke:#2980b9,color:white,stroke-width:2px
   style guard fill:#ff0000,stroke:#ff0000,color:white,stroke-width:2px
   style ai fill:#e67e22,stroke:#d35400,color:white,stroke-width:2px    
```
* MCP - model context protocol [(9)](#references)
* Guardrails - PII blocking [(10)](#references)
* Query Frontend - democratized access to data

##### Stakeholders and Change Process
* Executive Board and SLT
  * Drive change
* Security Team
  * Legitimacy and Confidence
* Data and Reporting Team
  * Evangelise Internally

##### Kotter's 8 steps
* A problem-centered model for change
* Existing state != ideal state

| Step    | Details |
|---------|---------|
| Urgency | Executive Board and SLT elect to drive changes |
| Coalition | Bring in the Security Team and Data and Reporting Team |
| Vision  | Work on the vision & strategy together |
| Communication | Communicate the vision and benefits internally |
| Empower | Uncover obstacles |
| Short-term wins | Concentrate on an internal POC |
| Consolidate | Build out the product & test internally |
| Anchor | Re-affirm the vision, strategy and outcomes before public go-live |

## K10: [Pass] Describes the concepts and principles of leadership and management as they relate to their role and how they apply them
### Evidence

#### Management techniques and theories

Where leadership is about direction and change (K9), management is about getting the work done reliably. Fayol's classic functions of management [(26)](#references), often shortened to plan, organise, lead and control, give a structure for the techniques I use:

| Function | Technique | Principle | Where I've used it |
|:---------|:----------|:----------|:-------------------|
| Plan | SMART goals [(27)](#references) | Goals must be Specific, Measurable, Achievable, Relevant and Time-bound so progress can be judged | Project 5: "within 12 months, onboard three teams to the IDP, cut change lead time by 50% and baseline DORA metrics" |
| Plan | Gantt charts and phased plans | Show sequence, dependencies and critical path | Project 6 delivery timeline; the MoJ plan in S8 |
| Plan (time management) | Timeboxed sprints and MVP scoping | Fix the time and flex the scope, so delivery stays predictable | Project 6: two-week sprints, with the scope cut to an MVP when stakeholders asked for more |
| Organise (prioritisation) | MoSCoW | Agree Must, Should, Could and Won't items explicitly, so effort goes to what the goal depends on | Project 5: security baseline, subscription factory and DORA dashboard as Musts; multi-cloud as a Won't; LCC App Platform backlog tagged by MoSCoW and SOW scope (S8, Figure S8.1) |
| Organise (delegation) | RACI matrix | Exactly one Accountable person per activity; make Responsible, Consulted and Informed explicit | Project 5 stakeholder RACI (Figure K10.1) |
| Lead and coordinate | Boards, tags and a decision log | Make work and decisions visible to the whole team | Project 6: Azure DevOps boards tagged functional, non-functional and security, plus a wiki decision log |
| Control (decision-making) | Weighted scoring and cost-benefit analysis | Compare options against agreed, weighted criteria rather than opinion | Project 2: weighted database selection; Project 5: cost-benefit analysis; Project 1: cost of hardening options |
| Control (risk) | Probability and impact matrix | Rank risks so mitigation effort follows the biggest threats | MoJ risk matrix below; Project 5 risk treatment plan |

![RACI matrix for the Project 5 platform engineering transformation](./images/project_5/raci_matrix.png)
Figure K10.1: Organise (delegation) - the Project 5 RACI matrix I produced, with exactly one Accountable role per activity and the Responsible, Consulted and Informed roles made explicit

##### How I apply these in my role

- **Prioritising feature work against security and technical debt:** I treat security fixes as Must items, not optional extras. In Project 1, I ranked the hardening work using a risk matrix and cost table, and fixed the database access first because it was the highest risk.
- **Managing my own time on solo work:** on the eTenders application I worked from a prioritised to-do list in the repository README, and broke delivery into small, independently deployable Lambda steps.
- **Making decisions traceable:** I record significant decisions with their alternatives, such as the Project 6 decision log and the Project 1 VPC options table (S12), so that others can see why and challenge it.
- **Monitoring delivery health:** I keep an eye on signals that work is drifting, such as no merges into `main` for over two weeks, and raise them with the team early (Figure K9.3).
- **Co-ordinated delivery:** I created the 'where are we' meeting which morphed into the ongoing 'Coordination & where we are' channel which was used to managed development team interaction and progress

#### Risks and Mitigation

##### Resistance to Cultural Change 
  
  * Senior management MUST buy in and communicate a clear vision
    * How improving data transparency and access will benefit all users
    * How scrutiny should not be feared, but welcomed
    * How staff will ultimately benefit on a personal level
  
  * Staff who currently "own" report generation will need to adapt
    * Become stewards & facilitators, not owners
    * Appreciate a greater exposure to what users require from the data
    * Accept that insights might come from outside the org    
  
##### Significant push-back around security risks

  * All levels of the organistion will be very concerned with the security implications
    * The technical implementation will be perceived as new and therefore untrusted
    * The idea of 'open data' is not accepted culturally
    * Possibility that the technology itself has been 'over-sold'

##### Personnel and Skills

  * The MoJ, like basically every other org, has a skills gap around AI

##### Risk Matrix

|  %    | Low Impact| Medium Impact | High Impact |
|----   |-----------|---------------|-------------|
| High  |           |               |  Cultural   |
| Med   |           |  Personnel    |  Security   |
| Low   |           |               |             |

##### Mitigation

Cultural 
  - Senior leadership must fully embrace and evangelise the goal 
  - Team leads must ALSO ensure individuals attend training
  - As part of the training:
    - Show examples where open data would have led to better outcomes
    - Build a POC/demo to show staff ASAP
    - Encourage open debate as to risks/issues **once the internal pilot is live**
  - Recognition this will improve outcomes for prisoners
  - Convey how public perception of the MoJ will improve

Security Risks
  - The primary goal of a POC will be to show the organisation that PII is not available
  - ALL internal users will have a significant period to 'dog-food' the application before the public
  - There will be a well constructed approach to security/penetration testing:
    - Trying to exfiltrate PII
    - Commission a specialist 3rd party to undertake this work
    - Have internal security staff given specialist training on how to jail-break AI tools

Personnel
  - Encourage internal staff to expand their skills
  - Resist the urge to hire external consultants
    - Create an internal team of experts whose job it is to train others and share knowledge
    - Create training centered around the goal

## K20: [Pass] Explains sustainable development approaches within digital technologies as they relate to their role including diversity and inclusion
**[Distinction]** Evaluates the impact of sustainable digital technology practices of their organisation.

### Evidence

#### Green computing in my own work

Sustainable development in digital technology has environmental, social and economic dimensions. The social side, inclusion and fair access to justice data, is covered in the MoJ analysis below. This section covers the environmental side: green computing.

The Green Software Foundation [(14)](#references) defines green software as software that emits the least carbon possible, and identifies three ways to reduce it:

- **Energy efficiency:** use the least energy for the work done.
- **Hardware efficiency:** get the most out of the hardware (and its embodied carbon) that has already been built.
- **Carbon awareness:** do more when electricity is cleaner and less when it's dirtier.

The Foundation also stresses **measurement**: what you can't measure, you can't improve.

##### Applying the principles

| Decision | Project | Principle | Effect |
|:---------|:--------|:----------|:-------|
| Serverless AWS Lambdas, run once a day, instead of an always-on server | Project 1 | Hardware efficiency | Compute only runs when there's work; between runs the hardware is shared with other AWS customers rather than idling |
| Lambdas written in Rust | Project 1 | Energy efficiency | Compiled languages such as Rust and C use far less energy than interpreted languages for the same work [(15)](#references), and the small binaries start quickly |
| Lambda memory sized per function (256MB for email, 512MB for AI calls, 1024MB for data loading and ML) | Project 1 | Hardware efficiency | Each function reserves only what it needs |
| TF-IDF with a linear SVM instead of larger embedding or LLM-based models | Project 4 | Energy efficiency | A lightweight model met the business need; it's cheap to retrain monthly and to run on every tender (S11) |
| Smallest dedicated Azure App Service Plan (B1) with all components in one UK region | Project 6 | Hardware efficiency | One small instance hosts the whole dashboard; co-location avoids cross-region traffic |
| Cost monitoring with Azure Cost Analysis (about £10.25 a month) | Project 6 | Measurement (proxy) | Cost is a rough proxy for resource use; a variable bill of about 25 pence a month shows the event-driven parts barely consume anything |

![May 2026 costs](./images/project_6/cost_may.png)
Figure K20.1: Project 6 monthly costs, used as a proxy for resource consumption

##### Trade-offs I accepted

Green choices sometimes conflict with other requirements:

- **Always On in Project 6:** `always_on = true` keeps a worker running even with no users, to meet the 2-second page-load requirement. That trades some energy for performance. At this scale it's one small instance, but for a rarely used internal tool a Consumption plan (if quota allowed) with an occasional cold start would be the greener option.
- **Local LLM in Project 2:** running Ollama locally avoids API costs, but LLM inference on every PDF is the most energy-intensive step in the pipeline. Truncating input to 4,000 characters (S10) reduced the work done per document.
- **x86 Lambdas in Project 1:** the Lambdas use the default x86 architecture. AWS promotes its Arm-based Graviton processors as more energy efficient [(16)](#references), so switching architecture would be a low-effort improvement for Rust code.

#### Evaluating Version 1's sustainable technology practices

Version 1's ESG agenda includes environmental sustainability as one of six pillars aligned to the UN Sustainable Development Goals [(17)](#references). Its net zero target is validated by the Science Based Targets initiative (SBTi):

- Cut Scope 1 and 2 emissions by 50%, and Scope 3 emissions by 30%, by 2032 against a 2022 baseline.
- A 90% absolute reduction across Scopes 1, 2 and 3 by 2045 [(18)](#references).

**Impact and evaluation:**

- **Strength: credible, external targets.** SBTi validation means the targets are checked against climate science rather than self-set. Including Scope 3 matters for a consultancy, because most of its footprint sits in its supply chain, including the cloud services it builds on.
- **Gap: targets don't reach day-to-day engineering.** In my projects, sustainability was never a stated requirement. Decisions that happened to be green (serverless, small instances, lightweight models) were driven by cost and performance. Nothing measured the carbon of the software we built.
- **Opportunity: measure what we deliver.** Both clouds provide carbon reporting (the AWS Customer Carbon Footprint Tool and Microsoft's Emissions Impact Dashboard), and the Green Software Foundation's Software Carbon Intensity (SCI) specification gives a per-unit metric [(14)](#references). Adding a carbon or efficiency non-functional requirement, alongside the cost and performance NFRs I already use, would connect Version 1's company-wide targets to the solutions its engineers build for clients.

I've started on this by reviewing Azure's carbon optimisation report rather than relying on cost alone:

![Azure carbon optimisation monthly emissions report](./images/project_6/carbon_scan.png)
Figure K20.2: Azure carbon optimisation report, November 2025 to August 2026, split into Scope 1, 2 and 3 emissions

The report shows 7,464.1 kgCO2e in total and 614.3 kgCO2e for the last month (up 9.7%). Most of the footprint is Scope 3, the embodied carbon of the shared hardware, which supports choosing hardware-efficient options such as serverless and small shared plans. Monthly emissions fell from about 886 kgCO2e to 443 kgCO2e between December 2025 and May 2026, then rose again from July 2026 as Scope 2 (electricity) emissions appeared. Azure identifies only 6.4 kgCO2e a month of potential reductions, so the larger gains come from design decisions rather than tuning.

#### UK Gov Data Maturity Assessment

UK has its OWN Data Maturity Assessment framework for Government... [(7)](#references)

##### Maturity Levels

| Score | Level | Description |
|-------|-------|-------------|
| 1 | Beginning | - Minimum legal requirements<br> - Data isn't valued<br> - No link to outcomes |
| 2 | Emerging | - Specialist access only<br> - IT responsibility only |
| 3 | Learning | - Data literacy valued in leadership roles<br> - Non-expert staff require specialist help<br> - Desire to improve<br> - Silos are being broken down |
| 4 | Developing | - Non-expert users require little specialist support<br> -Some external outreach and engagement<br> -Data seen as a priority |
| 5 | Mastering | - Org wide implementation<br> - Strong internal and external engagement<br> - Future proofing<br> - Deep capability and understanding |

##### Assessment Results

| Category | Score | Notes |
|----------|-------|-------|
| ✅ Protecting your data | 5 | Security is well established |
| ✅ Setting your data direction | 4/5 | |
| ✅ Taking responsibility for data | 4/5 | |
| Knowing the data you have | 4 | |
| Making decisions with data | 4 |  
| Engaging with others | 4 | |
| Managing your data | 4 | |
| Having the right data, skills and knowledge | 3/4 | Mainly due to lack of Senior Leadership Technical skills and internal user silos |
| Having the right systems | 3/4 | Low score due to legacy systems but there is a modernisation goal |
| ⚠️ Managing and using data ethically | 2/3 | Low score primarily due to an overwhelming lack of transparency |

##### Summary
Legacy systems reduce data maturity, which has a knock-on effect on the ability to interrogate data or make it widely accessible.



#### Impacts of the lack of access & transparency

##### Data first research bulletin [(8)](#references)
* Based off a data-linking programe running since 2019
* Brings together 8 justice datasets 
* Only open to academics - refer to 50 page application process
* Only 40 projects completed in 5 years

###### Ethnicity and the Justice System 

_Compared to White defendants, Black defendants are significantly morelikely (41% more likely) to elect to have their case heard in the Crown Court, when controlling for age, sex, and number of previous convictions. Cases which elect to be heard in the Crown Court are more likely to result in immediate custody, and average sentence lengths are longer, also when controlling for these factors._

###### Ethnic Inequalities in the Criminal Justice System

_Ethnic minority defendants from Black, Mixed, Chinese, and Other White groups were more likely to be remanded in custody by the police than White British defendants._

_Among defendants appearing in the Crown Court who entered a plea, ethnic minority defendants had higher rates of a Non-Guilty (NG) plea than white British defendants._

_Among those convicted in the Crown Court, defendants from the Black Caribbean, Chinese and Other White group were more likely to receive a custodial sentence_

_Bangladeshi, Pakistani and Black Caribbean groups received significantly longer sentences than the White British group_



#### Ethics, DEI and Sustainability Analysis

##### Making Data Publically accessible
* Increased scrutiny means a tendency towards justice outcomes that is more evenly applied
* Improve justice outcomes for ethnic minorities or under-represented groups
* Wider (non-academic) access leads to pressure, both internally and externally, to accept feedback and changes
* At this point we don't even know what other insights might arise 
* Cost per prison place in the UK is £46K annually [(12)](#references)
* Miscarriages of justice cost money. [(13)](#references)
  * Claims rose by 20% in 2023
  * Increase in claims by women and minorities

##### Technical implementation leapfrogs legacy issues
* Achieves an organisational and strategic goal WITHOUT a multi-year legacy overhall
  * Doesn't require the overhall of legacy systems
    * Cheaper for the tax payer
    * Renew/replace legacy apps without time pressure

##### Implementation on the EDGE of AI tech
* Given the speed of AI innovation:
  * Costs will continue to fall as the approach is implemented
* Leverage this project to attract AI talent into government
  * The 27% pension contribution for Civil Servants doesn't hurt either...

## S8: [Pass] Describes the concepts and principles of leadership and management as they relate to their role and how they apply them
### Evidence

S8 in the apprenticeship standard is: *"Apply relevant organisational theories. For example, change management principles, marketing approaches, strategic practice, and IT service management to a digital and technology solutions project."*

#### Organisational theories I've applied

| Area | Theory | Where applied | How it shaped the solution |
|:-----|:-------|:--------------|:---------------------------|
| Change management | Kotter's 8-step change model [(21)](#references) | MoJ data access proposal (this project, K9) | Set the order of the rollout: urgency and a guiding coalition (Security and Data and Reporting teams) before any build, then an internal proof of concept as the short-term win, and the vision re-affirmed before public go-live |
| Strategic practice | CATWOE and POPIT | Council software transformation (Project 5) | CATWOE surfaced the competing worldviews of council stakeholders and turned them into a SMART goal. POPIT, informed by staff interviews, located the problems in process (the CAB) rather than technology alone |
| Strategic practice | Fishbone (Ishikawa) root cause analysis | Council software transformation (Project 5) | Traced slow delivery, rising costs and risk exposure back to their root causes |
| IT service management | ITIL v3 compared with ITIL 4 and DORA | Council software transformation (Project 5) | Showed the council's weekly Change Advisory Board (10–20 people, a 2-week change lead time) follows ITIL v3 practice that ITIL 4 has moved beyond. This justified automated change approval through an Internal Developer Platform |
| Marketing and communication | Elaboration Likelihood Model (ELM) | Council communication plan (Project 5) | Evidence-rich messages for technical audiences (central route), and short outcome-focused messages for executives and finance (peripheral route) |

##### Applying Kotter to the MoJ timeline

The Gantt charts below are the MoJ proposal's delivery plan, structured around Kotter's steps:

| Kotter step | Where it appears in the plan |
|:------------|:-----------------------------|
| 1. Create urgency | *Current State* assessment and *Project Brief* |
| 2. Build a guiding coalition | *Executive Sponsorship* and *Stakeholder Engagement* (marked critical) |
| 3–4. Form and communicate the vision | *Go/No-Go Decision*, then the *Technical Outline* |
| 5. Remove obstacles | *Ramp up Resources* and *Investigation* |
| 6. Generate short-term wins | *POC Development* and *Internal Testing* |
| 7. Sustain acceleration | *Staff Training*, *Internal Pilot* and *Security Testing* |
| 8. Anchor the change | *Pilot Review*, *Rollout Go/No-Go Decision*, *Rollout* and ongoing *Assessment* |

Sponsorship and stakeholder engagement are on the critical path because, under Kotter, skipping the coalition is the most common reason change fails. Two Go/No-Go milestones give sponsors explicit points to stop or continue.

##### An organisational theory in use: MoSCoW on a live client backlog

MoSCoW isn't only a planning exercise in Project 5. On the Lincolnshire County Council (LCC) App Platform, the Azure DevOps backlog is organised with MoSCoW tags, so the team can filter what has to ship now from what can wait.

![Azure DevOps backlog filtered by MoSCoW tags](./images/project_3/ado_board_tags.png)
Figure S8.1: The LCC App Platform backlog in Azure DevOps, filtered to Must Have and Should Have user stories and non-functional requirements

The tags go further than the four MoSCoW categories and link prioritisation to the contract and delivery phases:
- **SOW-Must-Have** and **Out-of-SOW** separate what the Statement of Work commits to from new requests, so scope changes are visible rather than absorbed silently.
- **Next Phase** and **Later Phase** act as the "Won't have this time" category, keeping deferred ideas on record instead of losing them.
- **Requirement Gap** flags stories where the requirement isn't clear enough to build yet.

Filtering on these tags gives a shared, objective answer to "what are we delivering in this release?". That matters most under deadline pressure, such as the CTO's go-live date in Project 7.

#### Timescales for Change

<style>
  /* Default for dark themes - white text */
  .mermaid text {
    fill: white !important;
  }
  .mermaid .taskText, 
  .mermaid .sectionTitle, 
  .mermaid .grid text, 
  .mermaid .tickText,
  .mermaid .titleText,
  .mermaid .labelText,
  .mermaid .loopText,
  .mermaid .actor text {
    fill: white !important;
  }
  
  /* Handle mdBook light and rust themes - black text */
  html.light .mermaid text,
  html.light .mermaid .taskText,
  html.light .mermaid .sectionTitle,
  html.light .mermaid .grid text,
  html.light .mermaid .tickText,
  html.light .mermaid .titleText,
  html.light .mermaid .labelText,
  html.light .mermaid .loopText,
  html.light .mermaid .actor text,
  html.rust .mermaid text,
  html.rust .mermaid .taskText,
  html.rust .mermaid .sectionTitle,
  html.rust .mermaid .grid text,
  html.rust .mermaid .tickText,
  html.rust .mermaid .titleText,
  html.rust .mermaid .labelText,
  html.rust .mermaid .loopText,
  html.rust .mermaid .actor text {
    fill: black !important;
  }
  
  /* Ensure dark themes have white text */
  html.navy .mermaid text,
  html.navy .mermaid .taskText,
  html.navy .mermaid .sectionTitle,
  html.navy .mermaid .grid text,
  html.navy .mermaid .tickText,
  html.navy .mermaid .titleText,
  html.navy .mermaid .labelText,
  html.navy .mermaid .loopText,
  html.navy .mermaid .actor text,
  html.ayu .mermaid text,
  html.ayu .mermaid .taskText,
  html.ayu .mermaid .sectionTitle,
  html.ayu .mermaid .grid text,
  html.ayu .mermaid .tickText,
  html.ayu .mermaid .titleText,
  html.ayu .mermaid .labelText,
  html.ayu .mermaid .loopText,
  html.ayu .mermaid .actor text,
  html.coal .mermaid text,
  html.coal .mermaid .taskText,
  html.coal .mermaid .sectionTitle,
  html.coal .mermaid .grid text,
  html.coal .mermaid .tickText,
  html.coal .mermaid .titleText,
  html.coal .mermaid .labelText,
  html.coal .mermaid .loopText,
  html.coal .mermaid .actor text {
    fill: white !important;
  }
  
  /* Ensure links and other specific elements have correct colors in light themes */
  html.light .mermaid .flowchart-link,
  html.rust .mermaid .flowchart-link {
    stroke: #333 !important;
  }
  
  /* Ensure links have correct colors in dark themes */
  html.navy .mermaid .flowchart-link,
  html.ayu .mermaid .flowchart-link,
  html.coal .mermaid .flowchart-link {
    stroke: #ccc !important;
  }
  
  /* Additional styles for better visibility in all themes */
  .mermaid .grid path {
    stroke-opacity: 0.5;
  }
  .mermaid .today {
    stroke-width: 2px;
  }
</style>

```mermaid
gantt
    title Data Strategy Implementation
    dateFormat YYYY-MM-DD
    axisFormat %b '%y
    tickInterval 1month
    
    section Assess
    Current State   :a1, 2025-06-01, 3w
    Project Brief   :a2, after a1, 4w
    Executive Sponsorship :crit, a2a, after a1, 6w
    Stakeholder Engagement :crit, a2b, after a2, 8w
    Go/No-Go Decision :milestone, a2c, after a2b, 0d
   
    section Plan
    Technical Outline :a3, after a2b, 4w
    Ramp up Resources :a4, after a3, 2w
    
    section POC
    Investigation   :a5, after a4, 3w
    POC Development   :a6, after a4, 8w
    Internal Testing :a7, after a6, 4w
```

```mermaid
gantt
    title Data Strategy Implementation - Deployment
    dateFormat YYYY-MM-DD
    axisFormat %b '%y
    tickInterval 1month
    
    section Pilot
    Staff Training   :a1, 2026-02-01, 6w
    Internal Pilot   :a2, after a1, 12w
    Security Testing :crit, a3, after a1, 12w
    Pilot Assesment Period :a4, after a3, 12w
    Pilot Review     :milestone, a5, after a4, 0d
    
    section Rollout
    Rollout Go/No-Go Decision :milestone, a6, after a4, 0d
    Rollout      :a7, after a6, 24w
    Assessment   :milestone, a8, after a7, 0d
```

Assessments will be ongoing to course correct to meet the goals over the long term.

## B8: [Pass] Explains sustainable development approaches within digital technologies as they relate to their role including diversity and inclusion
### Evidence

#### Championing diversity, inclusion and accessibility

B8 asks me to champion diversity and inclusion in my work and make sure the digital solutions I build are accessible. I see three parts to this:

- **Diversity:** the people affected by a solution, and the people building it, differ in background, role, ability and circumstances.
- **Inclusion:** designing so that those people can take part and are treated fairly, rather than only the majority or the specialists.
- **Accessibility:** making sure people can actually use the solution, including people with disabilities. The benchmark is the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA [(19)](#references), which UK public sector websites and apps, including MoJ and council clients, must meet under the Public Sector Bodies Accessibility Regulations 2018 [(20)](#references).

##### Inclusion in the MoJ data proposal

The analysis below argues for wider, fairer access to MoJ justice data:

- **Who is excluded today:** only academics who complete a 50-page application can use the linked justice datasets, and only 40 projects were completed in five years.
- **Who is affected:** published MoJ research shows Black and other ethnic minority defendants experience worse outcomes at several stages, and miscarriage of justice claims are rising, including claims by women and minorities.
- **What I proposed:** natural-language querying through MCP, with Bedrock Guardrails removing personal data. People don't need SQL or data science skills to ask questions, so journalists, charities and community groups can scrutinise the data, not just specialists.
- **How success would be measured:** the gap in sentencing, re-offending and conviction outcomes between white and ethnic minority groups, tracked over time.

##### Accessibility in solutions I've worked on

| Solution | What was done | Gap |
|:---------|:--------------|:----|
| Project 7 Next.js frontend | QA tested rendering on real devices; ADR-025 also defines accessibility requirements for the ward map and its test suite includes an assistive-technology assertion | Live WCAG scan and keyboard/screen-reader results are still needed |
| Project 6 ADO dashboard | Read-only views with a filter page, reviewed by users through wireframes before build | No accessibility review recorded |
| Project 2 eTenders dashboard | Summary dashboard for the sales team | No accessibility review recorded |

##### Accessibility in the Project 7 ward map

ADR-025 records the decision to provide a screen-reader-navigable table alongside the map, keyboard-operable controls and priority cues that do not rely on colour alone. It also specifies accessibility checks for changes to the map:

![ADR-025 accessibility decision, rationale and test requirements](./images/project_7/adr_025_accessibility.png)
Figure B8.W1: Project 7's accessibility decision for the ward map

The test below checks that a map-layer toggle exposes its pressed state to assistive technology through `aria-pressed`:

![Map test checking the aria-pressed state of a layer toggle](./images/project_7/assistive_tests.png)
Figure B8.W2: Project 7 test asserting the accessible state of a map toggle

This is evidence of a test definition, not a test result or a complete WCAG assessment. Live axe-core, keyboard and screen-reader checks remain necessary.

##### Checking my own work: an accessibility scan of this portfolio

In November 2026 I scanned this portfolio's published site against WCAG 2.2 AA using axe-core, the engine behind the accessibility audits in Chrome Lighthouse and axe DevTools. It runs in a headless browser after the Mermaid diagrams have rendered, so it tests what a reader actually sees.

| Issue found | WCAG criterion | Cause | Can I fix it? |
|:------------|:---------------|:------|:--------------|
| Link text contrast of 3.66:1, below the 4.5:1 minimum (over 90 links, mostly reference links in Projects 3 and 4) | 1.4.3 Contrast (Minimum) | The theme's link colour (`#2b79a2`) on a light background | Yes: a CSS override for the link colour |
| An image with empty alt text, so a screen reader announces nothing | 1.1.1 Non-text Content | My own Markdown in Project 1 | Yes: add a description |
| In dark themes, links distinguished from body text by colour alone | 1.4.1 Use of Color | Theme styling | Yes: underline links |
| Code blocks that scroll but can't be reached with a keyboard | 2.1.1 Keyboard | mdBook theme | Not without changing the theme |
| Sidebar links smaller than the 24px minimum touch target, sidebar toggle with invalid ARIA attributes, nested list markup | 2.5.8 Target Size; 4.1.2 Name, Role, Value; 1.3.1 Info and Relationships | mdBook theme | Not directly; would need raising with the mdBook project |

**What I learned:** most issues didn't come from my writing but from the publishing tool. Reusing a framework doesn't make a site accessible by default, so it needs checking like any other part of the solution. The issues I caused myself (missing alt text) are the easiest to prevent, but only if something flags them.

##### Championing it: making the check part of how I publish

All six of my module repositories publish through the same reusable mdBook and GitHub Actions pattern (B6). In November 2026 I added an automated accessibility check to the `deploy_site.yml` workflow in every one of them:

- After the site is built, a script scans every page against WCAG 2.2 AA with axe-core.
- Issues are reported as warnings with a summary table on the workflow run, and the full report is saved as a downloadable artifact.
- The check is deliberately **non-blocking**. Most current issues come from the mdBook theme and can't be fixed immediately, so failing the deploy would just get the check switched off. Making issues visible on every deploy keeps accessibility in view and stops new problems I introduce, such as missing alt text, going unnoticed.

![Accessibility check summary on a GitHub Actions deploy run](./images/project_3/ally_report.png)
Figure B8.1: The accessibility check summary on the module_7 repository's deploy run. The deploy succeeded (green) while still reporting four WCAG 2.2 AA issue types across 7 pages

##### Acting on the findings

I then fixed the module_7 issues the check reported, on 28 November 2026. I didn't wait for the mdBook project to change its theme; instead I added two small override files to the site:

- **`a11y.css`:**
  - darkens the theme's link colour from 3.66:1 to above the 4.5:1 contrast minimum;
  - underlines links in running text so they don't rely on colour alone;
  - makes sidebar links at least 24px tall (WCAG 2.5.8 Target Size).
- **`a11y.js`:** gives the sidebar toggle a proper button role and keyboard support (Enter and Space). mdBook renders it as a `<label>`, which isn't allowed to carry its ARIA attributes.

![CSS accessibility overrides for the mdBook theme](./images/project_3/mdbook_ally_fix_2.png)
Figure B8.2: `a11y.css`, fixing link contrast, colour-only links and touch target size

![JavaScript fix for the sidebar toggle](./images/project_3/mdbook_ally_fix_1.png)
Figure B8.3: `a11y.js`, giving the sidebar toggle a valid button role and keyboard support

The next deploy's accessibility check found no violations across all 7 pages, down from 30 occurrences of four issue types.

![Accessibility check after fixes: no violations found](./images/project_3/ally_report_after_fixes.png)
Figure B8.4: The module_7 accessibility check after the fixes: no violations found

The fixes are two small files that any of my mdBook sites can reuse, so the same improvement can be applied everywhere the check runs.

Because the check sits in a pattern I reuse, anyone copying my repositories gets it too. That's a small but real way of making accessibility the default rather than an afterthought.

#### Gap Analysis

##### Wins
* Databases are on the cloud
* Migration from Azure -> AWS has delivered an Infrastructure as code (IaC) solution
  * More robust disaster recovery
  * Better security posture
  * Increased reliability
  * Better monitoring
  * Promised lower costs following migration
    * An opportunity to turn things off  

##### Fails
* Databases are still hosted on expensive VMs, not run as a managed service
* Database licensing costs are still high (Oracle)
* A lot of legacy apps had to move under un-supported OS and application version...
* Reporting using the legacy systems use SAP Business Objects, only recently upgraded

##### Data Challenges
* Production data access requires security clearance
* Data analysis requires specialist knowledge, tools and training [(11)](#references)
* Data is not anonymised so cannot be made available to the public generally
  * You _can_ fill in a 50 page form to apply for access with no guarantee of success
  * Little outside scrutiny means that outcomes based on data are potentially unreliable

##### Government's own State of Digital Government Review [(2)](#references)

###### Data is fragmented and underused.
_This holds back AI, machine learning, and advanced analytics. Only 27% of survey respondents believe their current data infrastructure enables a comprehensive view of operations or transactions. 70% say their data landscape is not well co-ordinated, interoperable, and does not provide a unified source of truth._

###### Critical services depend on decades-old legacy technology. 
_The scale of legacy varies by organisation and is not consistently measured, but it is estimated to comprise 28% of systems in central government departments in 2024, an increase from 26% in 2023._


#### Recommendation

##### Increase Public Access

* From the Government's own Data Maturity Model there is a lack of transparency. 

* Ethical/discrimination issues go un-addressed.[(8)](#references)
  * There's a difference between a suspicion of discrimination vs. data-backed evidence

* The data is only available for accedemic scrutiny under strict supervision. 
  * This effectively limits it's value to the organisation and the public since insights may only appear slowly and on an ad-hoc basis, if at all.

_It's hard to claim that the MoJ is a Data Driven organisation when the data is not available to wider scrutiny._

##### The pre-AI solution

Initiate a multi-year project to anonymise the data, eventually making it publicly available.

This would require significant technical changes:
  - Modernisation and standardisation of the databases, schemas and various tables inside them.
  - Likely re-write of key legacy applications
  - Large scale anonymisation effort on an ongoing basis
  - Significant security improvements to allow for public access
  - Increased cost, unless the data is made available in a more cost effective way

Even with this type of re-write/re-architecture it would likely remain the case that only specialist data scientist would be able to gain insight from it.

##### The post-AI solution

AI agents that leverage the Model Context Protocol [(9)](#references)
  * Connect to data in any form 
  * Ask questions using natural language rather than a query language
  * Return anonymized results

At a high level combining the MCP with (for example) AWS Bedrock Guardrails [(10)](#references) would allow for a secure, anonymised and queryable data set to be made available to the public.

This would also allow the data to be queried in a natural language format, a key to opening up engagement to non-academic users.


#### Impact Analysis

```mermaid
flowchart LR
    A(Democratize Access) --> B(Increased Scrutiny)
    B --> C(Actionable Feedback)
    C --> D(Improve Training)
    D --> E(Equitable Justice)
    E --> A

    style E fill:#e67e22,stroke:#d35400,color:white,stroke-width:2px
    linkStyle 0,1,2,3,4 stroke:#ffffff,stroke-width:2px
```

* Democratize Access  - AI, MCP and PII blocking allows wider access to data
* Increased Scrutiny  - Leads to more transparency, wider range of insights
* Actionable Feedback - Insights are surfaced to improve justice outcomes
* Improve Training    - Training is likely needed to effect real change
* Equitable Justice   - Fair application of justice/law interpretations

##### Justice will bend towards being applied fairly across race/cultures and other dimensions

* The gap in outcomes between white vs. ethnic minority offenders should tend towards zero
  * Achievable by increasing training around fairness and bias in sentencing
  * Driven by transparency in data reporting this is a realistic and desirable goal
  * **Measure dimensions across sentencing, re-offending and conviction rates**

* Where this _doesn't_ start lining up there is obviously also something else at play
  * Inconsistencies can be properly investigated 
  * Ordinarily, anomalies wouldn't surface from data that can't be transparently scrutinized
  * **Create Policies to address these particular outliers**

* Allows commentators, as well as the MoJ itself, to rely on a publically available data-set
  * Reduces perception of bias as well as media or political exploitation of a lack of transparency
  * Drives improved perception of the MoJ from the outside, as well as internally
  * **Measure whether cultural perception of the overall UK Justice system goes up**

**Caveat: These goals might take a number of years to manifest**



#### References


1. GOV.UK (2025). Ministry of Justice - About us. Available at: [https://www.gov.uk/government/organisations/ministry-of-justice/about](https://www.gov.uk/government/organisations/ministry-of-justice/about). (Accessed: 27 Feb 2025)

2. Dept for Science Innovation & Technology, Govt Digital Service. (2025). State of digital government review. Available at: [https://www.gov.uk/government/publications/state-of-digital-government-review](https://www.gov.uk/government/publications/state-of-digital-government-review). (Accessed: 4 Apr 2025)

3. GOV.UK. (2025). Artificial Intelligence Playbook for the UK Government. Available at: [https://www.gov.uk/government/publications/ai-playbook-for-the-uk-government/artificial-intelligence-playbook-for-the-uk-government-html](https://www.gov.uk/government/publications/ai-playbook-for-the-uk-government/artificial-intelligence-playbook-for-the-uk-government-html) (Accessed: 9 Apr 2025).

4. GOV.UK. (2022). Our governance. Available at: [https://www.gov.uk/government/organisations/ministry-of-justice/about/our-governance](https://www.gov.uk/government/organisations/ministry-of-justice/about/our-governance). (Accessed: 4 Apr 2025).

5. Image: MoJ Digital Strategy - 2025 [https://assets.publishing.service.gov.uk/media/6241e4dae90e075f06b37247/digi-strategy-2025.jpg](https://assets.publishing.service.gov.uk/media/6241e4dae90e075f06b37247/digi-strategy-2025.jpg) (Accessed: 2 Apr 2025).

6. Ministry of Justice (2022) Ministry of Justice Digital Strategy 2025. Available at: [https://www.gov.uk/government/publications/ministry-of-justice-digital-strategy-2025/ministry-of-justice-digital-strategy-2025](https://www.gov.uk/government/publications/ministry-of-justice-digital-strategy-2025/ministry-of-justice-digital-strategy-2025) (Accessed: 27 Feb 2025).

7. Data Maturity Assessment for Government Framework. Available at: [https://www.gov.uk/government/publications/data-maturity-assessment-for-government-framework/data-maturity-assessment-for-government-framework-html#maturity-levels](https://www.gov.uk/government/publications/data-maturity-assessment-for-government-framework/data-maturity-assessment-for-government-framework-html#maturity-levels) (Accessed: 31 Mar 2025).

8. Ministry of Justice (July 2024) Data First Research Bulletin. Available at: [https://assets.publishing.service.gov.uk/media/66a8e11dfc8e12ac3edb0735/Data_First_Research_Bulletin_MoJ.pdf](https://assets.publishing.service.gov.uk/media/66a8e11dfc8e12ac3edb0735/Data_First_Research_Bulletin_MoJ.pdf) (Accessed: 7 April 2025).

9. Anthropic.com. (2025). Introducing the Model Context Protocol. [online] Available at: [https://www.anthropic.com/news/model-context-protocol](https://www.anthropic.com/news/model-context-protocol). (Accessd: 5 April 2025).

10. Amazon.com. (2025). Remove PII from conversations by using sensitive information filters - Amazon Bedrock. Available at: [https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-sensitive-filters.html](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-sensitive-filters.html) (Accessed 13 Apr. 2025).

11. GOV.UK. (2022) Conducting research in Prisons, Probation or HMPPS Headquarters. Available at: [https://apply-for-hmpps-research.service.justice.gov.uk/Introduction-and-Guidance/](https://apply-for-hmpps-research.service.justice.gov.uk/Introduction-and-Guidance/) (Accessed 11 Apr. 2025).

12. The Equality Trust: Calculating the Cost of Inequality -2023. Available at: [https://media.equality-trust.out.re/uploads/2023/11/ReportCostofInequality-1.pdf](https://media.equality-trust.out.re/uploads/2023/11/ReportCostofInequality-1.pdf) (Accessed 11 Apr. 2025)

13. Criminal Cases Review Commission (2023). Almost 20% Rise in Miscarriage of Justice Claims in the Last Year. Criminal Cases Review Commission. Available at:[https://ccrc.gov.uk/news/ccrc-annual-report-2023/](https://ccrc.gov.uk/news/ccrc-annual-report-2023/). (Accessed 10 Apr 2025).

14. Green Software Foundation (n.d.). Introduction | Learn Green Software. Available at: [https://learn.greensoftware.foundation/introduction/](https://learn.greensoftware.foundation/introduction/) (Accessed 25 Nov 2026).

15. Pereira, R., Couto, M., Ribeiro, F., Rua, R., Cunha, J., Fernandes, J.P. and Saraiva, J. (2017). Energy efficiency across programming languages: how do energy, time, and memory relate? In: Proceedings of the 10th ACM SIGPLAN International Conference on Software Language Engineering (SLE 2017). New York: ACM, pp. 256–267.

16. Amazon Web Services (n.d.). AWS Graviton Processor. Available at: [https://aws.amazon.com/ec2/graviton/](https://aws.amazon.com/ec2/graviton/) (Accessed 25 Nov 2026).

17. Version 1 (2026). Environmental, Social and Governance. Available at: [https://www.version1.com/about-us/environmental-social-governance/](https://www.version1.com/about-us/environmental-social-governance/) (Accessed 25 Nov 2026).

18. Version 1 (2026). Carbon Reduction Plan. Available at: [https://www.version1.com/wp-content/uploads/2026/05/2026-Version-1-Carbon-reduction-plan-006.pdf](https://www.version1.com/wp-content/uploads/2026/05/2026-Version-1-Carbon-reduction-plan-006.pdf) (Accessed 25 Nov 2026).

19. W3C (2023). Web Content Accessibility Guidelines (WCAG) 2.2. Available at: [https://www.w3.org/TR/WCAG22/](https://www.w3.org/TR/WCAG22/) (Accessed 25 Nov 2026).

20. legislation.gov.uk (2018). The Public Sector Bodies (Websites and Mobile Applications) (No. 2) Accessibility Regulations 2018. Available at: [https://www.legislation.gov.uk/uksi/2018/952/contents/made](https://www.legislation.gov.uk/uksi/2018/952/contents/made) (Accessed 25 Nov 2026).

21. Kotter, J.P. (1996). Leading Change. Boston: Harvard Business School Press.

22. Kotter, J.P. (1990). What Leaders Really Do. Harvard Business Review, 68(3), pp. 103–111.

23. Bass, B.M. (1985). Leadership and Performance Beyond Expectations. New York: Free Press.

24. Greenleaf, R.K. (1977). Servant Leadership: A Journey into the Nature of Legitimate Power and Greatness. New York: Paulist Press.

25. Hersey, P. and Blanchard, K.H. (1977). Management of Organizational Behavior: Utilizing Human Resources. 3rd ed. Englewood Cliffs, NJ: Prentice-Hall.

26. Fayol, H. (1949). General and Industrial Management. Translated by C. Storrs. London: Pitman.

27. Doran, G.T. (1981). There's a S.M.A.R.T. way to write management's goals and objectives. Management Review, 70(11), pp. 35–36.

28. Forsgren, N., Humble, J. and Kim, G. (2018). Accelerate: The Science of Lean Software and DevOps: Building and Scaling High Performing Technology Organizations. Portland, OR: IT Revolution.

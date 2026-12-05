# Project 4 - Integrating Machine Learning and AI to Drive Business Value

## Context
##### Overview
The Irish Government releases a huge range of tenders daily via email. These range from bin collection, recruitment services, building managment all the way through to ones we are interested in - IT services/consulting contracts. 

Wading through this firehose of information manually is time-consuming, inefficient and can lead to missed opportunities. 

By training an ML model on the tenders data we should be able to answer the question "Which ones should we 'actually' bid on?" as opposed to having someone wade through 50 new tender opportunities per day.

##### Projected Benefits 
Having ML and AI provide a 'first look' screening of tenders will save Sales teams time spent on initial screening which translates into focussing only on relevant bids and having more signal & less noise should reduce the chance of missing any opportunities.

## K6: [Pass] Explains core technical concepts for digital and technology solutions, including: The approaches and techniques used throughout the digital and technology solution lifecycle and their applicability to an organisation's standards and pre-existing tools
### Evidence

#### Machine Learning and AI principles

##### ML and AI in this use-case
Let's clarify the difference between Machine Learning (ML) and AI since ML has been very much been run over by AI hype.

AI as offered by ChatGPT, Anthropic Claude etc. relies on exposure to huge amounts of data with the goal of developing a more general response to a much wider range of questions across different subjects. 

Machine learning uses past data, algorithms and pattern identification to predict some sort of future state given data that hadn't been seen before. This is usually within a specific realm or narrow topic and takes one of three general approaches - supervised, un-supervised and semi-supervised.

Supervised learning seems most appropriate because by labelling the data we can teach the model what is important so that it can recognise the difference between tenders to bid on and not to bid on. 

Since we're asking a simple question ("Is this tender suitable to make a bid on or not?") that isn't something we can assume will work with un-supervised learning because there's no inherent pattern to learn/discover. We're primarily going to rely on one feature (title in tender_records) which isn't sufficient for an un-supervised approach to work. 

Similarly, semi-supervised learning isn't appropriate yet because we only have labelled records. In six, twelve or twenty-four months it might be well worth taking the baseline supervised model and re-running the training.

##### Integration into existing digital solution lifecycle

One of the key aspects of software development that especially applies to ML is quick iterations to see what may give a useful result. 

We can use jupyter notebooks and Python's ML libraries for this 'prototyping and analysis' phase. This can sit very easily within the larger project and quickly drive the 'ML' part of the solution.

Breaking the delivery down into two week sprints, setting stage goals, reviewing the work on a regular basis with the stakeholders are all part of modern software delivery. An agile approach allows developers to change direction when faced with new information or requirements.

Developers can independently work on the ML part without relying on or becoming a bottleneck for other components like hosting, access, deployment etc.


#### Developing AI and ML apps

##### Application development 

We're going to go through app development stages which map onto the Project Gantt chart in [Team Collaboration and Communication](#team-collaboration-and-communication-plan)

###### Requirements Gathering
Stakeholders, in this case Version 1's Sales Team for Ireland, would clearly love to avoid trawling through un-related tenders of no interest to an IT consultancy. However, there is a significant opportunity cost to missing relevant tenders. This translates into a solid requirement where we're trying to reduce workload BUT not at the expense of a huge false negative rate where the model elects to mark a tender as 'no-bid' when it might be hugely valuable. 

###### Prototype

#### Data Gathering
We can automate data gathering, manipulation and storage by leveraging infrastructure as code (IaC) tools like Terraform. This brings up an AWS RDS PostgreSQL database in the cloud, uses AWS Lambdas (written in Rust for speed and cheapness) (Loige.co 2023) to get the data and pipe the data into the database.

To avoid the "it works on my machine" problem we should use GitHub Actions to drive cloud deployment, Lambda updates and ultimately ML execution/testing/training. Using action runners means anyone in the team can update the application, following appropriate review of course.

Organisational standards change which tool runs these stages, not the stages themselves. My public eTenders proof of concept uses GitHub Actions and AWS, but at Lincolnshire County Council (LCC) the organisation already standardises on Microsoft, Entra ID and Azure DevOps. There, I built the same lifecycle controls into an Azure DevOps pipeline: validate and plan, an automated security scan, then deploy only if both pass:

![LCC platform pipeline with Validate, Security Scan and Deploy stages](./images/project_7/multi-step-pipeline.png)
Figure K6.1: Live Azure DevOps run of the LCC platform pipeline, with gated Validate, Security Scan and Deploy stages

#### Model Selection
Python's wide range of ML libraries, and Jupyter notebooks allow us to quickly iterate on a data-frame and most importantly validate what the model might be doing or missing. 

It's not simply a case of throwing some data at a model, getting a nice looking F1 score (or something else) and deploying it. We absolutely have to take into account the business requirements.

Here's where the key testing and investigation work around ML happens.

###### Development
Following architectural design and planning this phase runs in 2 week sprints to fulfill user stories that deliver incremental value. This ensures that if any blockers do arise they're identified early and don't derail the entire project in the last weeks. 

A key section in here is testing that 'all' tender records can be ingested, and making sure there are schema checks around data ingestion. As we're using Rust for a lot of the data pipeline it's type and compiler checking add a lot of value here.

###### Deployment
Before official 'go-live' everything runs in the cloud environment as a 'smoke test' but the results are private and highly scrutinised by the development team. Once they're happy a go/no-go decision can be made in consultation with the stakeholders, based on the results from running the ML model and reviewing the tenders it's suggesting, as well as those it's rejected. 

We can extend the automation already used in the prototyping phase to actually deploy the production components, update the ML model, update various Lambda functions and add functionality like informing the sales team that a bid should be looked at. 

After the deployment is live we might find users have feedback or there might be updates needed to deal with unforseen issues. Since the deployment pipeline is now automated this shouldn't prove too challenging.

```mermaid
graph TD;
  subgraph Data_Ingestion
    A[eTenders site update] -->|Rust crate get_data| B[(PostgreSQL RDS)]
    B -->|publish new tender| I[SNS / SQS]
  end

  subgraph Modelling
    B --> D[Jupyter / scikit-learn]
    D --> E[Trained model + threshold]
  end

  subgraph ML_Ops
    E --> H[S3: model artifact]
  end

  subgraph Inference
    I --> L[Inference Lambda]
    H --> L
    L -->|write recommendation| B
    L -->|bid recommendation=yes| J[Bid SNS]
  end

  subgraph Notifications
    J --> M[Notify Sales Lambda]
    M --> N[SES Email]
  end

  subgraph Reporting
    E --> F[GitHub Actions]
    F --> G[mdBook report & GitHub Pages]
  end

  %% Styling
  style A fill:#fff9c4,color:#000
  style B fill:#c8e6c9,color:#000
  style D fill:#bbdefb,color:#000
  style E fill:#d1c4e9,color:#000
  style H fill:#d7ccc8,color:#000
  style I fill:#ffe082,color:#000
  style L fill:#90caf9,color:#000
  style F fill:#ffe0b2,color:#000
  style G fill:#f0f4c3,color:#000
  style J fill:#ffe082,color:#000
  style M fill:#a5d6a7,color:#000
  style N fill:#c5cae9,color:#000
```

##### Model selection and methodologies

We're looking to make a decision ("bid on this or not?") so it seemed immediately obvious to start our investigation using a decision tree. However, there's a fundamental issue with that assumption because our main piece of data on which to answer this bid/no-bid question is the tender title, which is all text. Additionally our data is highly weighted towards 'no-bid' as an outcome which makes using decision trees problematic. (Otten, 2024)

Think of it this way, the text field is going to be turned into a large list of numbers with one dimension per possible word, most of which aren't useful so end up being zero.

In a decision tree every split asks about the value of a word but we're doing this on very sparse data where there's far more "mostly zero" features that don't impact on whether a tender should be considered a bid opportunity. This means that if a word appears only once it easily lets the tree recognise a single record. Additionally it will perform very well on data it's already seen but badly on new records and it won't know what to do with tender titles that contain words it hasn't seen before.

With this in minde we need to look at what's better at least for this type of data. We still have only two possible outcomes and linear regression can also cope with this as well as being better dealing with the short text strings we have in our 'tender title' field.

If we use a Logistic (linear) Regression instead, every text feature is treated independently and there's no branching that the model might memorise. Also, having a lot of 'non-interesting' words doesn't have a massive impact as well as being better able to handle words it's not seen before. You get enough of a signal from words it does know about as opposed to a decision tree where if something doesn't appear in a tree 'branch' it fails to generate a score at all. This approach copes a lot better with previously unseen titles.

We will see this tendency for decision trees to over-fit in the analysis later.

## K19: [Pass] Applies relevant legal, ethical, social and professional standards to digital and technology solutions considering both technical and non-technical audiences and in line with organisational guidelines
**[Distinction]** Justifies the application of relevant legal, ethical, social and professional standards to digital and technology solutions.

### Evidence

#### Standards that apply to the eTenders ML solution, and why

The eTenders model reads Irish public tender data and recommends which tenders Version 1 should bid on. Each standard below applies for a specific reason, and that reason determines how much effort it deserves.

| Standard | Type | Why it applies | How I applied it |
|:---------|:-----|:---------------|:-----------------|
| UK GDPR and Data Protection Act 2018; EU GDPR [(GDPR, 2016)](#references) | Legal | Version 1 is a UK and Irish company, and tender documents can contain names and contact details of procurement officers | Trained only on tender fields (title, contracting authority, procedure, CPV codes, PDF text), not on personal data. Kept the training data inside the project's own database. Tender text was sent to the Anthropic API for summaries in Project 1, which the DPIA screening below picks up |
| eTenders terms of use / Office of Government Procurement (OGP) | Legal | Version 1 is registered to access and respond to eTenders, but the terms don't cover onward transmission to third parties | Kept usage to learning and a proof of concept, and identified that OGP permission is needed before any commercial use |
| EU AI Act [(European Parliament and Council, 2024)](#references) | Legal | Ireland is in the EU, so AI systems used there fall under the Act | A tool that helps a sales team triage tenders isn't in the Act's high-risk categories, so the main obligations are transparency and human oversight rather than conformity assessment |
| UK AI regulation principles [(DSIT, 2023)](#references) | Ethical | Safety, transparency, fairness, accountability and contestability give a checklist for any AI used in decisions | Recommendations go to a person, not an automatic decision. The model's errors are reported openly (precision, recall, false negatives) and its strongest words and categories are shown, so the sales team can see why |
| Version 1 AI Governance framework (with Credo AI) | Organisational | Version 1 requires AI work to go through its governance discovery steps | The project would need to pass these steps before rollout beyond a proof of concept |
| BCS Code of Conduct [(BCS, 2022)](#references) | Professional | As a software engineer I'm expected to act in the public interest, within my competence and with integrity | Was honest about the model's limits (it still misses some bids), and flagged that the AWS database exposure was a security risk rather than hiding it |

##### Why these standards, and not others

I applied standards in proportion to the risk. The tender data is mostly public, the model only recommends, and a person makes the bid decision. So GDPR minimisation, transparency and human oversight matter most, while heavier controls such as a full Data Protection Impact Assessment or EU AI Act conformity assessment aren't justified at the proof-of-concept stage. That would change if the model began to process personal data or made decisions without human review.

##### Communicating the standards to different audiences

| Audience | What they need to know | How I framed it |
|:---------|:-------------------|:----------------|
| Sales team (non-technical) | Can we use this commercially, and can we trust it? | "Not yet commercially: we need OGP permission first. The tool suggests tenders, and you still decide. It misses a small number of bids, so keep an eye on borderline ones." |
| Developers and architects (technical) | What controls are needed in the build? | Exclude personal data, keep data in our own store, log model versions and metrics, and keep human review in the workflow |
| Version 1 governance | Is the use case compliant? | Use case, data sources, risk level and the human oversight in place, aligned with the AI Governance discovery steps |

Version 1 has also proposed internally to share this proof of concept with the OGP, in response to their question about how AI/ML might help them manage tenders, increase transparency and modernise how tenders are published.

#### Evidence of applying the standards

##### Data minimisation in the data model

The record the pipeline collects and trains on holds tender details only. There are no fields for personal data: `contracting_authority` is an organisation, not a person.

![TenderRecord struct](./images/project_2/TenderRecord.png)
Figure K19.1: The `TenderRecord` struct used throughout the eTenders pipeline, holding tender details only

Free-text fields (`info` and the PDF text) could still contain a procurement officer's name or email address. That's why the screening below treats incidental personal data as a residual risk, not as zero.

##### Transparency of the model

The UK AI principles call for transparency and contestability. Rather than presenting the model as a black box, I published the words that push a tender towards bid or no-bid, alongside its error rates (S11), so the sales team can see why a tender was recommended and challenge it.

![Push words](./images/project_4/push_words.png)
Figure K19.2: The words with the most influence on the model's bid or no-bid recommendation

##### Accessibility in the Project 7 councillor app

Project 7's ADR-025 records accessibility requirements for the ward map: a screen-reader-navigable table, keyboard-operable controls and non-colour-only priority cues. These choices give councillors alternatives to a visual-only map.

![ADR-025 accessibility decision, rationale and test requirements](./images/project_7/adr_025_accessibility.png)
Figure K19.3: The ward-map accessibility decision and its WCAG rationale

![Map test checking the aria-pressed state of a layer toggle](./images/project_7/assistive_tests.png)
Figure K19.4: A test asserting that the map toggle exposes its state to assistive technology

The test screenshot shows an assertion, not a passing run or proof of complete accessibility; live keyboard, screen-reader and automated checks remain necessary.

##### DPIA screening (retrospective)

UK GDPR requires a Data Protection Impact Assessment (DPIA) when processing is likely to result in high risk. The ICO publishes screening criteria to decide whether one is needed [(ICO, n.d.)](#references). I completed this screening retrospectively in November 2026 for the eTenders proof of concept.

| ICO screening question | Answer for eTenders | Notes |
|:-----------------------|:--------------------|:------|
| Does it make automated decisions with legal or similarly significant effects on people? | No | It recommends tenders to a sales team; a person decides whether to bid |
| Does it profile or evaluate individuals? | No | It evaluates tenders, not people |
| Does it process special category or criminal offence data? | No | |
| Does it process personal data on a large scale? | No | At most, incidental contact details in about 3,000 tender documents |
| Does it systematically monitor people or publicly accessible areas? | No | |
| Does it match or combine datasets about individuals? | No | |
| Does it use innovative technology? | Yes | ML and LLM processing are treated as innovative technology by the ICO, so this criterion applies |
| Is data shared with third parties? | Yes, in part | Project 1 sent tender text to the Anthropic API for AI summaries. Project 2 moved PDF parsing to a local LLM (Ollama), which keeps the text in-house |
| Is data transferred outside the UK? | Possibly | AWS resources are in `eu-west-2` (London). Anthropic's processing location would need confirming before production use |

**Outcome:** only one ICO criterion (innovative technology) applies, and no high-risk processing of personal data is involved. A full DPIA isn't required for the proof of concept. The screening must be repeated, and a DPIA carried out, if any of these change:
- the model starts to process personal data deliberately;
- it makes decisions without human review;
- it moves to commercial production, which would also require OGP permission and Version 1's AI Governance discovery steps.

This screening also gave me two concrete actions: confirm data location before production, and prefer the local LLM over external APIs for tender text.

## K24: [Pass] Describes how to interpret and implement a design, compliant with functional, non-functional and security requirements
### Evidence

###### Requirements Gathering
Stakeholders, in this case Version 1's Sales Team for Ireland, would clearly love to avoid trawling through un-related tenders of no interest to an IT consultancy. However, there is a significant opportunity cost to missing relevant tenders. This translates into a solid requirement where we're trying to reduce workload BUT not at the expense of a huge false negative rate where the model elects to mark a tender as 'no-bid' when it might be hugely valuable. 


##### Scope and Objectives
The report outlines the various approaches to this problem from an ML/AI point of view, including possible training methods and models, data cleaning steps and most importantly whether the solution achieves is business objectives.

Up-front let's say we need to get a fairly high degree of accuracy but not at the expense of missing out possible multi-million euro tender opportunities. We need to keep an eye on the false negative rate while saving the cost of manual effort to filter out tenders we're not interested in.

## S4: [Pass] Demonstrates the use of core technical concepts for digital and technology solutions, including: initiate, design, code, test and debug a software component for a digital and technology solution
### Evidence

###### Development
Following architectural design and planning this phase runs in 2 week sprints to fulfill user stories that deliver incremental value. This ensures that if any blockers do arise they're identified early and don't derail the entire project in the last weeks. 

A key section in here is testing that 'all' tender records can be ingested, and making sure there are schema checks around data ingestion. As we're using Rust for a lot of the data pipeline it's type and compiler checking add a lot of value here.

###### Deployment
Before official 'go-live' everything runs in the cloud environment as a 'smoke test' but the results are private and highly scrutinised by the development team. Once they're happy a go/no-go decision can be made in consultation with the stakeholders, based on the results from running the ML model and reviewing the tenders it's suggesting, as well as those it's rejected. 

We can extend the automation already used in the prototyping phase to actually deploy the production components, update the ML model, update various Lambda functions and add functionality like informing the sales team that a bid should be looked at. 

After the deployment is live we might find users have feedback or there might be updates needed to deal with unforseen issues. Since the deployment pipeline is now automated this shouldn't prove too challenging.

```mermaid
graph TD;
  subgraph Data_Ingestion
    A[eTenders site update] -->|Rust crate get_data| B[(PostgreSQL RDS)]
    B -->|publish new tender| I[SNS / SQS]
  end

  subgraph Modelling
    B --> D[Jupyter / scikit-learn]
    D --> E[Trained model + threshold]
  end

  subgraph ML_Ops
    E --> H[S3: model artifact]
  end

  subgraph Inference
    I --> L[Inference Lambda]
    H --> L
    L -->|write recommendation| B
    L -->|bid recommendation=yes| J[Bid SNS]
  end

  subgraph Notifications
    J --> M[Notify Sales Lambda]
    M --> N[SES Email]
  end

  subgraph Reporting
    E --> F[GitHub Actions]
    F --> G[mdBook report & GitHub Pages]
  end

  %% Styling
  style A fill:#fff9c4,color:#000
  style B fill:#c8e6c9,color:#000
  style D fill:#bbdefb,color:#000
  style E fill:#d1c4e9,color:#000
  style H fill:#d7ccc8,color:#000
  style I fill:#ffe082,color:#000
  style L fill:#90caf9,color:#000
  style F fill:#ffe0b2,color:#000
  style G fill:#f0f4c3,color:#000
  style J fill:#ffe082,color:#000
  style M fill:#a5d6a7,color:#000
  style N fill:#c5cae9,color:#000
```

#### Implementation and Data Product Design

##### Data Ingestion, Investigation and Prep

Each record consists of the following:-

**tender records** table
![Tender Records Table](./images/project_4/tender_records_table.png)

All this has been pulled into PostgreSQL database for easy manipulation. We'll 'drop' all the date columns as they're irrelevant to our question.

Then we can go through each column and decide whether it needs further attention.

###### Labelling the 'bid' column for Supervised learning

To train a supervised learning model on this data we've had to manually label 2000+ records with bid (1) or no bid (0), which took around 2 hours.

###### Data Manipulation/Cleanup

###### id
This can be removed since `resource_id` is unique, we don't need another id. 

###### title
This is the key field we're looking at training the model on to predict whether we should bid (1) or not (0). Happily EVERY record has a title field so we don't have to deal with null data in this case. 

###### contracting authority (ca)
CA has a finite number of possibilities so we're going to one-hot encode this.

###### procedure
Procedure has a finite number of possibilities so we're going to one-hot encode this.

###### pdf_url
Not relevant so can be removed from the training data. We could _maybe_ turn this into a data point but this is problematic as 25% of tenders don't have a PDF attached to them.

###### value
Again nearly 50% of records don't have a value and making any assumptions about these (filling in values, adding a mean) would likely only introduce innacuracies. Conversely there might be multi-million pound values hidded in the PDF content. So with this in mind we can't rely on value as a feature of the tender data for ML training. 

##### Decision Tree
Remember from [Model Selection and Methodologies](#model-selection-and-methodologies) that we don't believe Decision Trees will actually work well. Can we show this? 

Refer to [decision_tree_model.ipynb](https://github.com/robertsweetman/module_2/blob/main/python/decision_tree_model.ipynb) preview view for the code. 

Here's what we get initially...

![Decision Tree Scores](./images/project_4/decision_tree_scores.png)

This approach really falls down when looking for bids. We're only hitting 41% of real bids (precision) and recall is also really low. So we can say the model is excellent at recognising 'no-bids' but it's missing two-thirds of real bids and miss-labelling many non-bids as bids (low f1-score).

![Decision Tree Over Under Fit](./images/project_4/decision_tree_over_under_fit.png)

We can also show visually how this type of approach over-fits quite badly by plotting the learning curve. The model performs much better on data it's seen before (blue) than new data (orange). The curves don't converge and they should if the fit was good. 

Most importantly, even when you add more training data the gap doesn't close which indicates the model has learnt patterns based on that only, rather than a general pattern.

##### Linear Regression Investigation

Refer to [etenders.ipynb](https://github.com/robertsweetman/module_2/blob/main/python/etenders.ipynb) preview for the code.

After we've pulled in the data to create a dataframe using a helper script it's worth taking some time to look at the data including words that push the model to 'bid' or 'no-bid'

![Code for Push Words](./images/project_4/code_push_words.png)

![Push Words](./images/project_4/push_words.png)

We're looking at text, categorical values and numeric fields. It might also be interesting to see if the numeric field ('has-pdf') is adding any value here at all.

![Code for numerics useful](./images/project_4/code_numeric_influential.png)

* accuracy without text: -0.017
* accuracy without cat: -0.031
* accuracy without num: -0.007

Looks like we can basically remove the 'has_pdf' column from the data.

We can also look at what individual categories most impact or detract from a tender being market as a bid.

![Categories and Procedures](./images/project_4/most_influential_ca_procedure.png)

However, once we start looking at the outcomes (via a confusion matrix) we begin running into the issue with the title data as the starting point and our goal of reducing false positives and the overall 'filtering' workload.

![Confusion Matrix](./images/project_4/initial_confusion_matrix.png)

With a default threshold of 50% we're getting 13 Bids labelled as No-Bid i.e. a pretty high false-negative rate. Since a false negative might be worth a few million Euros this doesn't justify saving someone time doing the filtering because at this point that saving doesn't equate to the missed opportunities value...

##### Do tokenizer choices have a big impact?
As an exercise I decided to look at whether tokenizer choices made an impact on this problem.

Refer to [baseline_text_models.ipynb](https://github.com/robertsweetman/module_2/blob/main/python/baseline_text_models.ipynb) for the code.

Just off the bat we can rule out TF-IDF + LogReg and Hashing + Log reg on the basis of the huge number of false positives which would waste our sales people's time.

![Tokenizer Comparisons](./images/project_4/tokenizer_comparisons.png)

![Tokenizer Comparison Results](./images/project_4/tokenizer_comparison_results.png)

TFIDF + Linear SVM looks like the best overall candidate as while the false negative rate on the confusion matrix is higher than with SBERT + LogReg the false positive (time-wasting) number starts far lower. TFIDF + Linear SVM also has a higher `Bid Precision` F1 score.

##### Final TFIDF + Linear SVM model

Refer to [tfidf_linearSVM.ipynb](https://github.com/robertsweetman/module_2/blob/main/python/tfidf_linearSVM.ipynb) for the code.

Let's take everything we've learned about our problem space and put it into play.

![Analysis and Confusion Matrix](./images/project_4/tfidf_analysis.png)

What we see is that we're now hitting few false negatives and have a high recall but to get this we've had to set our probability threshold very low indeed, meaning workers are still having to review 25% of bids, given the high false positive rate.

![TFIDF Summary](./images/project_4/tfidf_summary.png)

We can attempt to add a cost weighting to false negatives but at this threshold level that has zero impact. Changing the threshold directly impacts the decision boundary so we can impact false negatives that way BUT we've now got to a point where it's clear that the model needs more data. 

![Probability Distribution](./images/project_4/probability_distribution.png)

Around the 0.385 threshold there's nothing we can do to influence the model further. 

![Learning Curve](./images/project_4/learning_curve_svm.png)

Since the scores are still a way away and haven't converged this also suggests we could do with more data... However, on the positive side it's not over or under-fitting like the Decistion Tree.

More on how to improve things in the [Recommendations and Conclusions](#recommendations-and-conclusions) section.

#### Testing and Debugging the Component

Debugging this component happened at three levels: the model itself, the data pipeline that feeds it, and the application code that surfaces its results.

##### Debugging the model

A model "bug" usually shows up as poor metrics rather than an exception, so the learning curve and confusion matrix were my debugging tools:

| Symptom | Diagnosis | Fix | Verified by |
|:--------|:----------|:----|:------------|
| Decision tree found only a third of real bids | Learning curve showed training and validation scores never converging: the model was overfitting | Dropped decision trees for linear text models | TF-IDF + Linear SVM learning curve with no overfitting gap |
| Too many missed bids (false negatives) at the default threshold | Probability distribution showed many real bids scored below the default 0.5 threshold | Lowered the decision threshold to 0.385 | Confusion matrix showing fewer false negatives |
| Tuning stopped improving recall | Scores flat around the threshold and learning curve not converged: the model needed more information, not more tuning | Added CPV codes and PDF text as features | Comparison showing missed opportunities cut by nearly a third |

##### Debugging the data pipeline that feeds the model

The enhanced model depends on text extracted from tender PDFs, so faults in that pipeline become faults in the model. I diagnosed four failure modes from the pipeline's log file and fixed each one in code (Project 2, S10):

* Corrupted or non-PDF downloads (Figure 10), fixed by checking the content type and PDF magic bytes (Figure 11)
* Intermittent `500` server errors (Figure 12), fixed with retry and exponential backoff (Figure 13)
* Invalid JSON returned by the LLM (Figure 14), fixed with a repair-and-retry parser (Figure 15)
* Timeouts on large PDFs (Figure 16), fixed with a retry queue (Figure 17)

The pipeline's 21 unit tests, including PDF download and validation checks, are shown in Project 2, Figure 9 (and Figure B2.1).

##### Debugging application code

The same approach of reproducing, diagnosing the root cause, fixing and verifying applies to application code. The day before the Project 7 go-live I traced a "no valid access token found" failure to a dialog that closed, and wiped the auth state, before its save completed (Project 7, B1, Figures B1.2–B1.5).

![Teams discussion of the root cause](./images/project_7/bug_discussion.png)
Figure S4.1: Explaining the root cause of the auth race condition to a colleague on Teams

![Pull request 999 file changes](./images/project_7/bug_fix_pr.png)
Figure S4.2: The fix in PR 999, moving `closeDialog()` into `onSuccessCallback` so it only runs after the save succeeds

#### Recommendations and Conclusions

##### Model Summary

We made a good start trying to pick bid opportunites from the tender title only but this resulted in too many false negatives. 

We should manually review 25% of the tenders that don't have PDFs and add more context to the training process for the others by including the following additional data: 

* Tender codes from the PDF - via One Hot Encoding
  * We know, as a business, which tender codes we're interested in so there's a selection machanism here. (see appendix)
* A count of the number of codes we find in a PDF
* Additional amount of text from the PDF's
  * The "Lot 5.x.x" section of the PDF contains more details about the requirements

Then it's pretty simple to run a comparison. Refer to links to **tfidf_linearSVM_pdf_content.ipynb** and **comparison.ipynb** in the appendix for the code.

![Enhanced Content Comparison](./images/project_4/enhanced_content_comparison.png)

By enhancing the model we've reduced the number of missed opportunities by nearly a third. 

This does mean manually reviewing more bids but we've still cut that by 50% and are in a good place when it comes to false negatives.  

##### Conclusion

Recommend deploying this and re-running the training monthly to update it as new tenders are published.

##### Further Improvements and Ongoing Evaluation

At some point an additional step would be to cross reference the bid/tenders database with "actual bids won" as well. This could add another layer to the entire exercise whereby it might also be possible to further increase the accuracy of our tender submission scanning and (with enough wins) possibly predict, based on past successes, whether a new tender is likely something we might win also.

#### Appendix

There's a large GitHub repo with many moving parts associated with this project.

module_2 repo
* https://github.com/robertsweetman/module_2
* Repository for all the code used in this project
  * aws_backend_bootstrap
    * set up S3 backend state bucket for terraform
  * aws_deploy_infrastructure 
    * deploy all AWS resources using infrastructure as code
  * crates - rust based AWS Lambda code for actually running the pipeline
    * get_data
      * get the etenders data
      * format it correctly with the correct types
      * store content in an AWS RDS PostgreSQL database
      * if there's a PDF for the tender, get that as well
      * if there's a PDF, count how many IT related codes there are in the PDF text
      * record the text, number of codes and what they are if there is a PDF, add these to the PostgreSQL database
    * pdf_processing (see note 1)
    * postgres_dataload (see note 1)
  * mc-server
    * wrote a (minimally functional) MCP server to show other ways that data in the AWS RDS Postgresql db could be queried
  * mdbook 
    * source for PDF creation for the submission
      * also hosts the content on https://robertsweetman.github.io/module_2/
  * python 
    * db_utils.py make the database content available as a dataframe
    * etenders.ipynb - see below

##### etenders.ipynb 
* https://github.com/robertsweetman/module_2/blob/main/python/etenders.ipynb
* Initial investigative ML model workbook, sets out all the learning and discovery steps as well as model validation & hyper-parameter tuning

##### decision_tree_model.ipynb
* https://github.com/robertsweetman/module_2/blob/main/python/decision_tree_model.ipynb
* Looking at decision tree approach and why this won't work in this case, with diagrams/plots for proof

##### baseline_text_models.ipynb
* https://github.com/robertsweetman/module_2/blob/main/python/baseline_text_models.ipynb
* Checking out various text parameterization methods

##### hybrid_text_model_main.ipynb
* https://github.com/robertsweetman/module_2/blob/main/python/hybrid_text_model_main.ipynb
* Looking at hyper-parameter tuning on training data

##### tfidf_linearSVM.ipynb
* https://github.com/robertsweetman/module_2/blob/main/python/tfidf_linearSVM.ipynb
* Final model selection and validation, using TF-IDF vectorization and linear SVM classifier

##### tfidf_linearSVM_pdf_content.ipynb
* https://github.com/robertsweetman/module_2/blob/main/python/tfidf_linearSVM_pdf_content.ipynb
* Adding more content from the tenders with PDF's to enhance the conclusion

##### comparison.ipynb
* https://github.com/robertsweetman/module_2/blob/main/python/comparison.ipynb
* Comparing the tfidf_linearSVM training with adding the PDF content

##### codes.txt
* https://github.com/robertsweetman/module_2/blob/main/codes.txt
* tender codes that we, as a consultancy are interested in.

**Note 1**: postgres_dataload and pdf_processing Lambda functions were an attempt to use AWS Simple Queue Service (SQS) to asynchronously handle the 'pdf_processing' part of the data ingest pipeline. The idea being that we could add other POST(s) to the queue for a different lambda to process and keep the separation of concerns whereby one Lambda function executes one task. 

However, running out of time this was abandoned as an approach as it wasn't possible to properly test whether ALL pdf_processing requests were being handled correctly when pulled from SQS. Ideally this would be the way to do things and should be the goal, with a bit more experience of queueing systems!

## S7: [Pass] Explains how teams work effectively to produce a digital and technology solution applying relevant organisational theories using up to date awareness of trends and innovations
### Evidence

S7 in the apprenticeship standard is: *"Work effectively within teams, leading on appropriate digital technology solution activities."*

#### How I've worked within teams and led activities

| Team context | How the team worked | Activities I led |
|:-------------|:--------------------|:-----------------|
| ADO delivery dashboard (Project 6) | Two-week sprints on Azure DevOps boards, with work items tagged functional, non-functional and security. A shared decision log and wiki, sprint reviews with stakeholders, a Product Manager setting priorities and a tester raising bugs in ADO Test Plans | Requirements interviews and AI-generated mock-ups for user feedback; the cloud architecture and Terraform deployment (all commits in the module_6 repository are mine); answering stakeholder concerns during sprint reviews, such as NoSQL querying and scalability |
| AI-accelerated client delivery (Project 7) | Cross-functional squad (BA, architect, developers, data engineer, QA, DevOps) working through the 5-stage AI co-creation process with human review checkpoints and pipeline quality gates | I introduced pipeline gates for checking automated tests had passed so 'bad' builds couldn't be released |
| eTenders (Projects 1, 2 and 4) | Working with the Irish sales team as the customer and the support team as future owners | All technical work as sole developer, and gathering requirements from sales, development and support stakeholders |

##### Lessons on what makes the team effective

- **Visible work beats status meetings:** tagging work items by requirement type in Project 6 meant anyone could check coverage against the specification without asking.
- **Show, don't describe:** wireframes and mock-ups got faster, clearer feedback than written specifications. In Project 6 that feedback moved the filter view into the first release.
- **Agree what "done" means early:** in Project 7, non-technical stakeholders saw a working proof of concept in a day and expected production in the same time. Quality gates and checkpoints gave the team a shared, objective definition of ready.

##### Evidence of teamwork and leading activities

Three Teams screenshots in Project 3 (K9, "Guiding the team on structure and standards") show me leading team activities:
- **Figure K9.1:** organising a "Coordination & where we are" meeting on 29 July 2026, so the team agreed how to work without falling over each other.
- **Figure K9.2:** steering a colleague towards Managed Identities rather than Service Principals, and explaining why.
- **Figure K9.3:** raising that `main` hadn't been merged for over two weeks, and asking for the state of each subscription.

A colleague's feedback on the LCC application platform confirms the collaboration and leadership: working with the client's architects to turn their requirements into the platform, and "identifying and resolving critical technical bottlenecks" to deliver the Phase 1 production release (Project 3, Figure K9.4).

##### Working through the team's pull request process

Changes go into `main` through pull requests, not direct commits. For example, I raised PR 1304 to upgrade the Node.js version the project depends on, which fixed a security issue in the older version. The branch merged into `main` with no conflicts on 5 November.

![Pull request 1304: Node version upgrade](./images/project_4/pr_node_version.png)
Figure S7.1: A pull request I raised to upgrade the project's Node.js version and fix a security issue

Keeping the runtime up to date is unglamorous maintenance work, but it's how a team stops security debt from building up.

##### Pipeline quality gates

Quality gates give the team an objective definition of "ready to deploy" that doesn't depend on who reviews a change. On the LCC platform I added a security-scan stage between Validate and Deploy, so every team's subscription changes pass the same check:

![LCC platform pipeline with Validate, Security Scan and Deploy stages](./images/project_7/multi-step-pipeline.png)
Figure S7.2: The LCC platform pipeline: Deploy depends on both Validate and Security Scan succeeding

![Trivy scan failing on AZU-0061 in the LCC platform pipeline](./images/project_7/infra_scan_security.png)
Figure S7.3: The gate in action: a Trivy finding fails the Security Scan stage and stops Terraform Apply

The Project 6 dashboard screenshots use sample data, because the real project data couldn't be shared, so the names in them aren't evidence of my team.

#### Planned team approach for the ML rollout

The rest of this section describes how a team would take the eTenders ML model from prototype to production.

#### Team Collaboration and Communication plan

##### Collaboration
Modern software development now sits on top of a whole tool chain to surface work, encourage transparency and foster communication. In this type of project we'd keep all the code in source control (Git), all the tasks in Jira and run a daily agile-type stand-up to share progress or air any blockers. 

There's usually a chat app like Slack or Teams for quick threads to tackle particular issues or problems.

Outside the feature development being carried out by developers there would be a Team Lead, nominally set with tasking individuals with work as well as acting as an arbiter on technical direction. Possibly there would be a Software Architect fulfilling this role but if it's a smaller project this might be unnecessary. 

The Team Lead would also likely interface to the Project Manager who would have overall responsibility for reporting outwards as to the state of the development, especially in relation to time to completion. Their role involves understanding the true state of the project and communicating this to stake-holders. Expectation management is key here, especially if something un-expected comes up and there _might_ be a possible delay. 

You could easily use dashboards to broadcast the current project state, identify key milestones and plot progress along a gantt chart (see below)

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
    title Prototype
    dateFormat YYYY-MM-DD
    axisFormat %b '%y
    tickInterval 1month

    Stakeholders Discussion :a1, 2025-07-01, 2w
    Data Gathering         :a2, after a1, 3w
    Prototype              :a3, after a2, 5w
    Stakeholders Review :crit, a4, after a3, 1w
    Go/No-Go Decision       :crit, milestone, a5, after a4, 0d
```

```mermaid
gantt
    title Development
    dateFormat YYYY-MM-DD
    axisFormat %b '%y
    tickInterval 1month

    Architecture :a1, 2025-10-01, 2w
    Planning :crit, a2, 2025-10-01, 2w
    Sprint 1 :a3, after a2, 2w
    Sprint 2 :a4, after a3, 2w
    Sprint 3 :a5, after a4, 2w
    Sprint 4 :a6, after a5, 2w
```

```mermaid
gantt
    title Deployment
    dateFormat YYYY-MM-DD
    axisFormat %b '%y
    tickInterval 1month

    IaC deployment :a1, 2026-01-01, 1w
    Smoke Test :a2, after a1, 3w
    Go/No-Go Live :milestone, crit, a3, after a2, 0d
    Live Trial :a4, after a3, 2w
    Gather User Feedback :a5, after a4, 2w
    Update Model :crit, a6, after a5, 2w
```

There are stage gates following prototype delivery and after the model has been deployed (smoke test) for a number of weeks. This first gate gives stakeholders the opportunity to see how the application would work in theory. The second gate is for developers to check that the solution actually works in practice before 'go-live'. 

Then, once it's been running for two to four weeks updates can be made based on live data and user feedback. Maybe there's some part of the performance that needs tweaking?

##### Sharing Best Practices
From my experience within Version 1 the primary way that best practices are shared is via 'lunch and learn' sessions. It's always challenging to pull people's attention from client work so recorded sessions make the information more accessible. 

Keeping these up-to-date might mean creating your own internal news letter, blog or wiki that updates the same topic when new or better ways of doing things come to light. Making this content public also massively boosts the organisations visibility and credibility in the wider world.

## S15: [Pass] Applies relevant legal, ethical, social and professional standards to digital and technology solutions considering both technical and non-technical audiences and in line with organisational guidelines
**[Distinction]** Justifies the application of relevant legal, ethical, social and professional standards to digital and technology solutions.

### Evidence

K19 explains which standards apply to the eTenders model and why. This section shows standards applied in solutions I've built or worked on, with the reason each control was chosen and how it was explained to technical and non-technical people.

#### Applying standards in practice

| Standard | Control applied | Project | Justification |
|:---------|:----------------|:--------|:--------------|
| UK GDPR: data location and international transfers | All dashboard resources (queue, functions, storage, telemetry) deployed in UK regions inside a UK data residency boundary | Project 6 | Keeping data in the UK avoids international-transfer obligations and meets the client's data location requirement |
| UK GDPR: security of processing (Article 32); zero trust [(Rose *et al.*, 2020)](#references) | Entra ID sign-in with MFA, UK-only Conditional Access, and an Entra security group so only authorised staff can see the dashboard | Project 6 | Delivery data is internal; MFA and location restrictions reduce the chance of compromised credentials being used from abroad |
| Professional secret handling (OWASP) | Entra client secret and ingest API key held in Azure Key Vault, not in code or settings; GitHub secrets for the eTenders deployment | Projects 6 and 1 | A secret in source control remains in the git history even after deletion (K11) |
| UK GDPR: data protection by design (Article 25) | Ward-level authorisation (ADR-004 and ADR-013): users only see their own ward's data, deny by default, and fail closed if the entitlement can't be checked | Project 7 | Councillors' ward data must not be visible across ward boundaries. Failing closed favours confidentiality over availability |
| OWASP guidance on injection and LLM risks [(OWASP, 2025)](#references) | SQL generated by the LLM is parsed into a syntax tree; only a single `SELECT` is allowed, through a separate read-only database connection (ADR-009) | Project 7 | Prompt injection can make an LLM write harmful SQL; a string check for `SELECT` can be bypassed, so independent controls are layered |
| Professional standard: test the controls | Unit tests cover invalid tokens, missing attributes, cache expiry and malicious SQL; Trivy and OWASP ZAP scans run in the pipeline | Project 7 | A control that isn't tested can't be relied on |

The Project 7 SQL guard and its test cases illustrate the injection control in the table. The guard checks the parsed statement count and type, while the tests cover write and stacked statements as well as permitted queries. The screenshots show the code and tests, not a test-run result:

![ADR-009 context and decision for SQL-injection hardening](./images/project_7/adr_009.png)
Figure S15.5: ADR-009 records the decision to combine AST validation with a read-only database role

![SQL guard checking parsed statement count and type](./images/project_7/sql_guard.png)
Figure S15.6: The Project 7 SQL AST guard

![SQL safety test cases](./images/project_7/sql_tests.png)
Figure S15.7: SQL guard tests covering rejected and permitted query shapes

##### Explaining the controls to different audiences

| Control | To a technical architect | To a non-technical product owner or councillor |
|:--------|:-------------------------|:-----------------------------------------------|
| Ward isolation | "Global JWT guard, then a ward guard using the Entra custom security attribute from Graph, cached for 15 minutes, failing closed if the entitlement lookup fails." | "You'll only ever see data for your own ward. If the system can't confirm your ward, it shows nothing rather than risk showing someone else's." |
| SQL guard | "AST parse, single `SELECT` only, read-only connection pool, row-level ward scoping preserved." | "The AI can only read information, never change or delete it, and only within your ward." |
| UK-only access | "Conditional Access policy with a UK named location and MFA, assigned to the dashboard app registration." | "You can sign in from the UK with your normal work login and phone approval. Sign-ins from abroad are blocked." |

The cost of these controls was made explicit too. Ward caching means a removed permission can last up to 15 minutes, and the SQL parser adds a dependency. The trade-off was accepted because the data and the AI-generated queries justify stronger controls than an ordinary fixed-query endpoint.

##### Colleague confirmation

A colleague's feedback on the Lincolnshire County Council (LCC) platform confirms my part in the security controls: "He implemented authentication and authorization mechanisms in a structured and scalable manner, creating a foundation that can be readily adopted and extended for future projects within the LCC platform ecosystem" (Project 3, Figure K9.4). The same feedback notes that I explained the technical approach to the customer clearly, which is the non-technical audience side of S15.

##### Standards in the original eTenders build (Version 1 GitLab)

The first version of the eTenders Lambda was built in Version 1's own GitLab and AWS account between December 2024 and January 2025, before it moved to my public module_2 repository. Its code shows the same standards applied inside organisational guidelines:

| Standard | What the code shows | Justification |
|:---------|:--------------------|:--------------|
| Professional secret handling | The Anthropic API key is stored as a GitLab CI/CD variable and passed to Terraform as `TF_VAR_ai_key`, declared `sensitive = true` so it's hidden in plan output. It never appears in source code, and the local `.env` file is git-ignored | Keeps the key out of the repository and its history (K11) |
| GDPR: data location | Resources deploy to `eu-west-1` (Ireland), including the S3 bucket holding scraped tender data and PDFs | Irish public tender data stays in the EU |
| Least privilege, within organisational controls | I drafted a least-privilege IAM policy limited to the project's S3 bucket, with a rule denying any access not over TLS. Version 1's AWS account doesn't allow engineers to create IAM roles (commit "no role creation possible", 28 December 2024), so I removed my IAM code and used the centrally provisioned `ETenders-ScrapingSite` role instead (10 January 2025) | Following the organisation's identity controls instead of working around them |
| Change control | Every Terraform stage (validate, plan, apply) in the GitLab pipeline runs only when manually triggered | No infrastructure change is applied without a person deciding to apply it |

**Residual risk:** the API key ends up as a plain Lambda environment variable, readable by anyone with console access to the function and stored in Terraform state. AWS Secrets Manager would be the better home. The module_2 rebuild moved the database credentials into Secrets Manager, but the Anthropic key is still an environment variable there, so it remains an open improvement.

![GitLab Terraform pipeline with manual stages and the API key passed as a CI variable](./images/project_4/terraform_secrets_pipeline.png)
Figure S15.1: The eTenders GitLab pipeline (28 December 2024). Credentials come from CI/CD variables, the API key is passed as `TF_VAR_ai_key`, and every stage is `when: manual`

![variables.tf with the Ireland region and a sensitive API key variable](./images/project_4/variables_region.png)
Figure S15.2: `variables.tf`, deploying to `eu-west-1` (Ireland) and marking the API key `sensitive = true`

![Commit history: create a role, supply role, remove IAM code](./images/project_4/role_create_then_remove.png)
Figure S15.3: Commit history showing the IAM role I created being replaced by the centrally supplied role, and my IAM code removed

##### Testing the controls in the pipeline

The "test the controls" standard also applies to infrastructure. In the LCC platform pipeline, Trivy scans the Terraform on every run and fails on any finding, so a resource that breaks the security baseline can't reach Azure:

![Trivy scan failing on AZU-0061 in the LCC platform pipeline](./images/project_7/infra_scan_security.png)
Figure S15.4: Trivy blocking a Terraform state storage account that lacks infrastructure encryption (AZU-0061)

## B2: [Pass] Applies relevant legal, ethical, social and professional standards to digital and technology solutions considering both technical and non-technical audiences and in line with organisational guidelines
### Evidence

B2 in the apprenticeship standard is: *"Reliable, objective and capable of both independent and team working."*

##### Independent working

The eTenders application is my own end-to-end work. As the sole developer I:

- designed the architecture and wrote the Rust Lambdas, Terraform infrastructure and GitHub Actions deployment;
- built the Python ETL pipeline (Project 2) and the ML models (this project);
- made 289 commits to the module_2 repository between May 2025 and January 2026.

When I hit problems I worked through them myself and documented the outcome. For example, the Lambda-to-RDS timeout in November 2025: I diagnosed it, evaluated three networking options and recorded the decision (S12).

##### Reliability

I make my work dependable by testing and logging it rather than assuming it works:

- An automated unit test suite (Figure B2.1) checks the scraped eTenders format, PDF downloads, CPV code extraction, database schema and business rules.
- The pipeline logs to a file, which let me find and fix four real defects: PDF extraction errors, server errors, malformed LLM JSON and timeouts (S10, Figures 10–17).

![Test Results](./images/project_2/test_results.png)
Figure B2.1: eTenders pipeline unit tests passing

##### Objectivity

I base decisions on evidence, including when the evidence goes against my own expectations or work:

- **Database selection (Project 2):** I scored Azure SQL, PostgreSQL and Cosmos DB against weighted criteria informed by conversations with stakeholders, instead of picking the database I already knew. PostgreSQL scored 8.6, Azure SQL 8.0 and Cosmos DB 6.6.
- **Model selection (this project):** I expected decision trees to perform poorly, but tested them anyway and let the precision, recall and learning curves confirm it before moving on. I chose TF-IDF with a linear SVM because it had the fewest false positives, even though SBERT had fewer false negatives at first.
- **Honest assessment of my own solution (Project 2):** I reported that the eTenders proof of concept's business value didn't justify its support cost, and that my choice of AWS and Rust blocked adoption because Version 1 standardises on Azure. I also stated openly that the database was still exposed to the internet.

##### Accountability for AI decisions

Trust in AI depends on someone being accountable for it. The Post Office scandal (Lehur, 2024) showed the harm when software becomes a smokescreen for avoiding accountability, and people are already handing major decisions to AI to their own detriment (Dupré, 2025). For the eTenders model I recommended:

- explaining how the model works in plain terms, with the notebooks published (see Appendix);
- appointing a named owner responsible for the model's behaviour;
- feedback loops and monthly retraining so it stays accurate after deployment.

##### Team working

On team projects I work within agreed processes. In Project 6 that meant Azure DevOps boards and sprints, a shared decision log and wiki, sprint reviews with stakeholders, and a tester raising bugs against the requirements. In Project 7 it meant pipeline quality gates and human review checkpoints.

I also take responsibility for keeping the team coordinated. I organised a coordination meeting so we didn't get in each other's way, and raised long-running branches before they became a problem (Project 3, Figures K9.1 and K9.3).

##### Peer feedback

Two colleagues have given written feedback on my work:
- On reliability: "In high-pressure situations, Robert consistently resolved complex technical challenges to deliver quality work on time" (Project 7, Figure B1.1).
- On team working: "He effectively collaborated with the LCC architects, gathered and understood their requirements, and translated them into a robust base-level platform" (Project 3, Figure K9.4).

Reliability also shows in routine maintenance: I raised a pull request to upgrade the project's Node.js version and fix a security issue (S7, Figure S7.1).


#### References

Transforming AI Governance into a strategic advantage In partnership with Credo AI. (n.d.). Available at: https://www.version1.com/wp-content/uploads/2025/07/AI-governance-datasheet.pdf [Accessed 5 Jul. 2025].

‌Dupré, M.H. (2025). People Are Being Involuntarily Committed, Jailed After Spiraling Into ‘ChatGPT Psychosis’. [online] Futurism. Available at: https://futurism.com/commitment-jail-chatgpt-psychosis.

Lehur, C. (2024). Software failure: UK Post Office’s Misplaced Technology Trust. [online] Vaultinum. Available at: https://vaultinum.com/blog/software-failure-uk-post-office#The_human_cost_of_blind_technology_trust [Accessed 29 Jun. 2025].

Loige.co. (2023). Why you should consider Rust for your Lambdas. [online] Available at: https://loige.co/why-you-should-consider-rust-for-your-lambdas/ [Accessed 7 Jul. 2025].

‌‌Otten, N.V. and Otten, N.V. (2024). Decision Trees In ML Complete Guide [How To Tutorial, Examples, 5 Types & Alternatives]. [online] Spot Intelligence. Available at: https://spotintelligence.com/2024/05/22/decision-trees-in-ml/#Advantages_and_Disadvantages_of_Decision_Trees.

ICO (n.d.). Data protection impact assessments: when do we need to do a DPIA? [online] Information Commissioner's Office. Available at: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/data-protection-impact-assessments-dpias/when-do-we-need-to-do-a-dpia/ [Accessed 28 Nov. 2026].

BCS (2022). BCS Code of Conduct. [online] BCS, The Chartered Institute for IT. Available at: https://www.bcs.org/membership-and-registrations/become-a-member/bcs-code-of-conduct/ [Accessed 25 Nov. 2026].

DSIT (2023). A pro-innovation approach to AI regulation. [online] Department for Science, Innovation and Technology. Available at: https://www.gov.uk/government/publications/ai-regulation-a-pro-innovation-approach/white-paper [Accessed 25 Nov. 2026].

European Parliament and Council (2024). Regulation (EU) 2024/1689 laying down harmonised rules on artificial intelligence (Artificial Intelligence Act). Official Journal of the European Union. Available at: https://eur-lex.europa.eu/eli/reg/2024/1689/oj [Accessed 25 Nov. 2026].

GDPR (2016). Regulation (EU) 2016/679 (General Data Protection Regulation), as retained in UK law as the UK GDPR alongside the Data Protection Act 2018. Available at: https://www.legislation.gov.uk/eur/2016/679/contents [Accessed 25 Nov. 2026].

OWASP (2025). Query Parameterization Cheat Sheet. Available at: https://cheatsheetseries.owasp.org/cheatsheets/Query_Parameterization_Cheat_Sheet.html [Accessed 25 Nov. 2026].

Rose, S., Borchert, O., Mitchell, S. and Connelly, S. (2020). Zero Trust Architecture. NIST Special Publication 800-207. Gaithersburg, MD: National Institute of Standards and Technology. Available at: https://doi.org/10.6028/NIST.SP.800-207 [Accessed 25 Nov. 2026].

‌

‌

## B6: [Pass] Explains how teams work effectively to produce a digital and technology solution applying relevant organisational theories using up to date awareness of trends and innovations
### Evidence

B6 in the apprenticeship standard is: *"Participates in and shares best practice in their organisation, and the wider community for aspects relevant to digital and technology solutions."*

#### Sharing my work publicly

Every piece of work in this portfolio is open source and published, so colleagues and the wider community can read, reuse and learn from it:

| Repository | What it shares | Published site |
|:-----------|:---------------|:---------------|
| [module_2](https://github.com/robertsweetman/module_2) | Rust AWS Lambdas, Terraform for AWS, GitHub Actions pipelines, ML notebooks and a minimal MCP server for querying PostgreSQL | [robertsweetman.github.io/module_2](https://robertsweetman.github.io/module_2/) |
| [module_3](https://github.com/robertsweetman/module_3) | Cybersecurity review of a serverless AWS application | [robertsweetman.github.io/module_3](https://robertsweetman.github.io/module_3/) |
| [module_4](https://github.com/robertsweetman/module_4) | Python ETL and local-LLM enrichment pipeline with unit tests | No site; code and notebooks in [module_4/python](https://github.com/robertsweetman/module_4/tree/main/python) |
| [module_5](https://github.com/robertsweetman/module_5) | Software transformation plan using DORA, CATWOE and POPIT | [robertsweetman.github.io/module_5](https://robertsweetman.github.io/module_5/) |
| [module_6](https://github.com/robertsweetman/module_6) | Azure Functions dashboard with Terraform and Entra ID Easy Auth | [robertsweetman.github.io/module_6](https://robertsweetman.github.io/module_6/) |
| [module_7](https://github.com/robertsweetman/module_7) | Testing strategy, design patterns and ADRs for an AI-accelerated delivery | [robertsweetman.github.io/module_7](https://robertsweetman.github.io/module_7/) |

Most of these repositories use the same reusable pattern: Markdown source, an mdBook site with Mermaid diagrams, and GitHub Actions workflows (`deploy_site.yml` and `generate_pdf.yml`) that publish the site and a PDF. The pattern is itself best practice I'm sharing: documentation as code, version-controlled and published automatically.

#### Sharing best practice inside the organisation

- **Project 6:** investigations, troubleshooting and architectural decisions were recorded in the Azure DevOps Wiki and decision log, so the next person doesn't have to rediscover them.
- **Project 7:** testing and design decisions were captured as Architecture Decision Records (ADRs), and Section 5 sets out recommendations for reusing the AI-accelerated process.

![Published module_7 site](./images/project_1/published_page.png)
Figure B6.1: The module_7 write-up published as a GitHub Pages site (also Project 1, Figure 14)

I've also built improvements into the shared pattern itself. In November 2026 I added an automated accessibility check to the deploy workflow in every module repository, and reusable fixes for the issues it found (Project 3, B8, Figures B8.1–B8.4). Anyone reusing the pattern inherits both.

##### Sharing Best Practices
From my experience within Version 1 the primary way that best practices are shared is via 'lunch and learn' sessions. It's always challenging to pull people's attention from client work so recorded sessions make the information more accessible. 

Keeping these up-to-date might mean creating your own internal news letter, blog or wiki that updates the same topic when new or better ways of doing things come to light. Making this content public also massively boosts the organisations visibility and credibility in the wider world.

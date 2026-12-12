const QUIZ_BANKS = [
  {
    "id": "dec26-ex3-mock-1",
    "exam": 3,
    "title": "Drill 1 — Foundations",
    "source": "Mixed mock 1 of 3",
    "description": "Core concepts, short calculations and common distinctions.",
    "durationMinutes": 60,
    "difficulty": "★",
    "difficultyLabel": "Start here",
    "useCase": "Find gaps",
    "questions": [
      {
        "questionId": "e3-models-06",
        "sourceNumber": 1,
        "topic": "Testing",
        "question": "A search feature returns the right results but slows to 12 seconds during peak traffic. Which test best reproduces the issue?",
        "options": [
          {
            "label": "A",
            "text": "Load testing with a representative traffic mix"
          },
          {
            "label": "B",
            "text": "A single-user browser compatibility pass"
          },
          {
            "label": "C",
            "text": "A functional check of ranking rules"
          },
          {
            "label": "D",
            "text": "A review of colour contrast"
          }
        ],
        "answer": "A",
        "explanation": "The failure depends on concurrent demand. Use a realistic workload and compare latency against the target."
      },
      {
        "questionId": "e3-metrics-11",
        "sourceNumber": 2,
        "topic": "Scaling and metrics",
        "question": "A delivery network doubles completed orders while its promised-time performance deteriorates. Which metric most directly tracks this quality risk as volume grows?",
        "options": [
          {
            "label": "A",
            "text": "Percentage of orders delivered within the promised window"
          },
          {
            "label": "B",
            "text": "Average revenue per completed delivery"
          },
          {
            "label": "C",
            "text": "Count of deliveries completed within the promised window"
          },
          {
            "label": "D",
            "text": "Number of active delivery partners per week"
          }
        ],
        "answer": "A",
        "explanation": "A rate ties service reliability to the size of the order base. The count of on-time deliveries may increase while the share arriving on time falls."
      },
      {
        "questionId": "e3-concepts-05",
        "sourceNumber": 3,
        "topic": "Tableau and analysis",
        "question": "A Tableau worksheet should show total donation value for each district. How should the analyst use the district name and donation amount?",
        "options": [
          {
            "label": "A",
            "text": "Count districts and group by individual amounts."
          },
          {
            "label": "B",
            "text": "Group by district and average donation amount."
          },
          {
            "label": "C",
            "text": "Group by district and sum donation amount."
          },
          {
            "label": "D",
            "text": "Count donation amounts and sum district codes."
          }
        ],
        "answer": "C",
        "explanation": "District is the categorical dimension defining the groups. Summing the numeric measure returns the total for each group."
      },
      {
        "questionId": "e3-concepts-09",
        "sourceNumber": 4,
        "topic": "AI ideation",
        "question": "A model puts a precise statistic and a plausible research citation into a product pitch. What check most directly addresses the risk of a fabricated claim?",
        "options": [
          {
            "label": "A",
            "text": "Locate the original study and check the result."
          },
          {
            "label": "B",
            "text": "Ask the model to attach a confidence percentage."
          },
          {
            "label": "C",
            "text": "Repeat the query with three alternative phrasings."
          },
          {
            "label": "D",
            "text": "Compare the wording with similar investor decks."
          }
        ],
        "answer": "A",
        "explanation": "A plausible citation can be invented or misrepresented. Check the source, measured population and result before using the number."
      },
      {
        "questionId": "e3-concepts-10",
        "sourceNumber": 5,
        "topic": "AI ideation",
        "question": "A team has 40 generated ideas but can prototype only two. What marks the transition from divergent to convergent thinking?",
        "options": [
          {
            "label": "A",
            "text": "Generate alternatives from another user role."
          },
          {
            "label": "B",
            "text": "Evaluate alternatives against agreed criteria."
          },
          {
            "label": "C",
            "text": "Request variations under a smaller budget."
          },
          {
            "label": "D",
            "text": "Combine unrelated concepts into new candidates."
          }
        ],
        "answer": "B",
        "explanation": "Divergence expands the option set. Convergence narrows it using criteria such as need, likely benefit and feasibility."
      },
      {
        "questionId": "e3-models-05",
        "sourceNumber": 6,
        "topic": "Platforms",
        "question": "A marketplace processes ₹80,000 of orders and keeps ₹4,000 in commissions. What is its commission take rate?",
        "options": [
          {
            "label": "A",
            "text": "4%"
          },
          {
            "label": "B",
            "text": "95%"
          },
          {
            "label": "C",
            "text": "5%"
          },
          {
            "label": "D",
            "text": "20%"
          }
        ],
        "answer": "C",
        "explanation": "Divide the fee by gross transaction value. ₹4,000 divided by ₹80,000 is one twentieth. This says nothing about profit after costs."
      },
      {
        "questionId": "e3-models-01",
        "sourceNumber": 7,
        "topic": "Business models",
        "question": "A scheduling tool sells annual licences to clinics for internal staff rostering. Who is the customer in this transaction?",
        "options": [
          {
            "label": "A",
            "text": "A patient buying a consultation"
          },
          {
            "label": "B",
            "text": "A business buying for its own operations"
          },
          {
            "label": "C",
            "text": "A patient served through a retail partner"
          },
          {
            "label": "D",
            "text": "A peer renting another peer’s time"
          }
        ],
        "answer": "B",
        "explanation": "The clinic pays for a tool its staff use internally. The fact that patients benefit indirectly does not create a consumer distribution channel."
      },
      {
        "questionId": "e3-concepts-06",
        "sourceNumber": 8,
        "topic": "Tableau and analysis",
        "question": "A Tableau dashboard uses a local extract created on Monday. The source table was corrected on Tuesday, but the extract has never been refreshed. What should the analyst do first to include the corrected historical rows?",
        "options": [
          {
            "label": "A",
            "text": "Sort the worksheet by the corrected field."
          },
          {
            "label": "B",
            "text": "Append rows above the current maximum ID."
          },
          {
            "label": "C",
            "text": "Refresh only the list of dashboard filters."
          },
          {
            "label": "D",
            "text": "Run a full refresh of the extract."
          }
        ],
        "answer": "D",
        "explanation": "A full refresh reloads the source. An append based only on new IDs can miss corrections to previously loaded rows."
      },
      {
        "questionId": "e3-metrics-02",
        "sourceNumber": 9,
        "topic": "Cost management",
        "question": "A refill sells for ₹90. Each refill uses ₹35 of material and costs ₹15 to deliver. The shop pays monthly rent regardless of volume. What is contribution per refill?",
        "options": [
          {
            "label": "A",
            "text": "₹50"
          },
          {
            "label": "B",
            "text": "₹55"
          },
          {
            "label": "C",
            "text": "₹40"
          },
          {
            "label": "D",
            "text": "₹75"
          }
        ],
        "answer": "C",
        "explanation": "Both material and delivery vary with units. Subtract ₹35 and ₹15 from ₹90 to get ₹40 available for fixed costs and profit."
      },
      {
        "questionId": "e3-metrics-06",
        "sourceNumber": 10,
        "topic": "Forecasting and marketing ROI",
        "question": "An ad dashboard reports ₹80,000 in attributed revenue on ₹20,000 in ad spend. Which conclusion follows directly from these figures?",
        "options": [
          {
            "label": "A",
            "text": "Incremental marketing ROI is 300%."
          },
          {
            "label": "B",
            "text": "Incremental contribution is ₹60,000."
          },
          {
            "label": "C",
            "text": "Attributed return on ad spend is 4 times."
          },
          {
            "label": "D",
            "text": "The campaign added ₹80,000 in sales."
          }
        ],
        "answer": "C",
        "explanation": "Divide attributed revenue by ad spend to get 4. The figures do not establish margins or how many sales would have happened anyway."
      },
      {
        "questionId": "e3-agile-06",
        "sourceNumber": 11,
        "topic": "Scrum",
        "question": "Which event focuses on improving the team’s working methods at the end of a Sprint?",
        "options": [
          {
            "label": "A",
            "text": "Daily Scrum"
          },
          {
            "label": "B",
            "text": "Sprint Review"
          },
          {
            "label": "C",
            "text": "Sprint Planning"
          },
          {
            "label": "D",
            "text": "Sprint Retrospective"
          }
        ],
        "answer": "D",
        "explanation": "The retrospective examines how work went and identifies improvements. The review inspects the product outcome with stakeholders."
      },
      {
        "questionId": "e3-models-07",
        "sourceNumber": 12,
        "topic": "Testing",
        "question": "An update changes the delivery address form. The team reruns existing checkout tests to catch unintended side effects. What is this called?",
        "options": [
          {
            "label": "A",
            "text": "Exploratory market research"
          },
          {
            "label": "B",
            "text": "Regression testing"
          },
          {
            "label": "C",
            "text": "Capacity planning"
          },
          {
            "label": "D",
            "text": "Acceptance testing by business owners"
          }
        ],
        "answer": "B",
        "explanation": "Regression tests look for broken behaviour in areas that used to work. Retesting a specific fixed bug answers a narrower question."
      },
      {
        "questionId": "e3-agile-01",
        "sourceNumber": 13,
        "topic": "Discovery",
        "question": "A team is unsure whether commuters would pay to reserve a locker. Which experiment most directly tests willingness to pay before building a full app?",
        "options": [
          {
            "label": "A",
            "text": "Compare colour schemes in a prototype"
          },
          {
            "label": "B",
            "text": "Ask commuters whether the app sounds useful"
          },
          {
            "label": "C",
            "text": "Estimate the cost of operating 100 lockers"
          },
          {
            "label": "D",
            "text": "Run a paid pilot at the intended price"
          }
        ],
        "answer": "D",
        "explanation": "A real purchase at the target price tests the main uncertainty. Stated interest can overestimate paid demand."
      },
      {
        "questionId": "e3-agile-04",
        "sourceNumber": 14,
        "topic": "Agile",
        "question": "A team receives strong evidence that a planned feature misses the user need. Which action best reflects an Agile response?",
        "options": [
          {
            "label": "A",
            "text": "Retain scope because the annual plan was signed"
          },
          {
            "label": "B",
            "text": "Replace customer conversations with a larger requirements document"
          },
          {
            "label": "C",
            "text": "Revisit priorities with the customer"
          },
          {
            "label": "D",
            "text": "Continue delivery and defer all feedback to the final review"
          }
        ],
        "answer": "C",
        "explanation": "Plans help coordination. When evidence changes, collaboration allows the team to adjust what it builds."
      },
      {
        "questionId": "e3-agile-05",
        "sourceNumber": 15,
        "topic": "Scrum",
        "question": "Who remains accountable for effective Product Backlog management even after delegating some of the work?",
        "options": [
          {
            "label": "A",
            "text": "The person facilitating the Daily Scrum"
          },
          {
            "label": "B",
            "text": "Scrum Master"
          },
          {
            "label": "C",
            "text": "A steering committee"
          },
          {
            "label": "D",
            "text": "Product Owner"
          }
        ],
        "answer": "D",
        "explanation": "The Product Owner can ask others to refine or record items while retaining accountability for the backlog."
      },
      {
        "questionId": "e3-agile-07",
        "sourceNumber": 16,
        "topic": "Backlog",
        "question": "Which sentence expresses a user story with an actor, a need and a benefit?",
        "options": [
          {
            "label": "A",
            "text": "Ensure every search completes in less than one second."
          },
          {
            "label": "B",
            "text": "Build a scheduled job to email all members at midnight."
          },
          {
            "label": "C",
            "text": "Add an index to the loans table and rerun the benchmarks."
          },
          {
            "label": "D",
            "text": "As a librarian, I want overdue reminders so I can recover books sooner."
          }
        ],
        "answer": "D",
        "explanation": "The librarian’s goal and expected value explain why the feature matters. An implementation task can follow once the team understands that goal."
      },
      {
        "questionId": "e3-metrics-10",
        "sourceNumber": 17,
        "topic": "Scaling and metrics",
        "question": "A service processes applications through verification, approval and dispatch, in that order. Daily capacities are 120, 80 and 100 applications. With demand above 120 applications per day and no rework, where should the first capacity increase occur to raise throughput?",
        "options": [
          {
            "label": "A",
            "text": "Both verification and dispatch together"
          },
          {
            "label": "B",
            "text": "Approval, currently at 80 per day"
          },
          {
            "label": "C",
            "text": "Verification, currently at 120 per day"
          },
          {
            "label": "D",
            "text": "Dispatch, currently at 100 per day"
          }
        ],
        "answer": "B",
        "explanation": "Every application needs approval. Its daily limit of 80 constrains the system even if the other stages can handle more."
      },
      {
        "questionId": "e3-agile-08",
        "sourceNumber": 18,
        "topic": "Estimation",
        "question": "A team uses story points for relative sizing. What does an eight-point estimate tell a new manager on its own?",
        "options": [
          {
            "label": "A",
            "text": "Any other team should deliver it in the same time"
          },
          {
            "label": "B",
            "text": "It requires exactly eight engineering hours"
          },
          {
            "label": "C",
            "text": "Eight developers must work on it"
          },
          {
            "label": "D",
            "text": "The team rates the work relative to its own reference items"
          }
        ],
        "answer": "D",
        "explanation": "Points reflect the team’s relative assessment of work and uncertainty. They have no universal conversion to time."
      },
      {
        "questionId": "e3-agile-11",
        "sourceNumber": 19,
        "topic": "Flow",
        "question": "A board has two items being developed, three being tested and four completed. Only development and testing count as active. What is work in progress?",
        "options": [
          {
            "label": "A",
            "text": "5 items"
          },
          {
            "label": "B",
            "text": "2 items"
          },
          {
            "label": "C",
            "text": "3 items"
          },
          {
            "label": "D",
            "text": "9 items"
          }
        ],
        "answer": "A",
        "explanation": "Count both active stages. Completed work has left the system for this measure."
      },
      {
        "questionId": "e3-agile-02",
        "sourceNumber": 20,
        "topic": "Agile",
        "question": "A team releases a working search page, then adds saved searches in a later release. Which aspect makes delivery incremental?",
        "options": [
          {
            "label": "A",
            "text": "The team revises the same design several times"
          },
          {
            "label": "B",
            "text": "Each release adds a usable capability"
          },
          {
            "label": "C",
            "text": "Tasks are allocated to separate departments"
          },
          {
            "label": "D",
            "text": "The work follows a single approved plan"
          }
        ],
        "answer": "B",
        "explanation": "An increment adds usable functionality. Iteration means revisiting a solution to improve it, and a team can do both."
      },
      {
        "questionId": "e3-models-10",
        "sourceNumber": 21,
        "topic": "Support",
        "question": "Which signal shows the path of one slow request across several services?",
        "options": [
          {
            "label": "A",
            "text": "A weekly satisfaction survey"
          },
          {
            "label": "B",
            "text": "An hourly count of successful requests"
          },
          {
            "label": "C",
            "text": "A distributed trace"
          },
          {
            "label": "D",
            "text": "A backlog of unassigned tickets"
          }
        ],
        "answer": "C",
        "explanation": "A trace links timed spans for one request, helping locate where it waited. A rate aggregates many requests."
      },
      {
        "questionId": "e3-agile-10",
        "sourceNumber": 22,
        "topic": "Jira",
        "question": "Which report most directly shows estimated work remaining against time within a Sprint?",
        "options": [
          {
            "label": "A",
            "text": "Defect severity histogram"
          },
          {
            "label": "B",
            "text": "Customer retention curve"
          },
          {
            "label": "C",
            "text": "Cumulative flow diagram"
          },
          {
            "label": "D",
            "text": "Burndown chart"
          }
        ],
        "answer": "D",
        "explanation": "A burndown tracks remaining work across time. Changes in scope and completion both affect the line."
      },
      {
        "questionId": "e3-models-11",
        "sourceNumber": 23,
        "topic": "Testing",
        "question": "A defect introduced in development passes all internal checks and is first found by a customer in production. Which label fits?",
        "options": [
          {
            "label": "A",
            "text": "Planned maintenance"
          },
          {
            "label": "B",
            "text": "Escaped defect"
          },
          {
            "label": "C",
            "text": "Incomplete feature request"
          },
          {
            "label": "D",
            "text": "Failed pre-release acceptance check"
          }
        ],
        "answer": "B",
        "explanation": "The flaw crossed the release boundary undetected. Tracking escapes by impact helps identify gaps in the test suite."
      },
      {
        "questionId": "e3-metrics-09",
        "sourceNumber": 24,
        "topic": "Customer economics",
        "question": "Of 500 product visitors, 100 start a trial and 25 of those pay within 30 days. What is the visitor-to-paid conversion rate for that window?",
        "options": [
          {
            "label": "A",
            "text": "4%"
          },
          {
            "label": "B",
            "text": "20%"
          },
          {
            "label": "C",
            "text": "5%"
          },
          {
            "label": "D",
            "text": "25%"
          }
        ],
        "answer": "C",
        "explanation": "Start with the 500 visitors and count 25 payers. The 25% calculation describes trial-to-paid conversion."
      },
      {
        "questionId": "e3-metrics-07",
        "sourceNumber": 25,
        "topic": "Customer economics",
        "question": "A subscription service spends ₹15,000 acquiring a cohort of 150 trial users. Of them, 30 become new paying customers. What is acquisition cost per new payer?",
        "options": [
          {
            "label": "A",
            "text": "₹500"
          },
          {
            "label": "B",
            "text": "₹100"
          },
          {
            "label": "C",
            "text": "₹125"
          },
          {
            "label": "D",
            "text": "₹450"
          }
        ],
        "answer": "A",
        "explanation": "The denominator is the 30 new payers. Dividing ₹15,000 by all 150 trials would measure cost per trial."
      },
      {
        "questionId": "e3-agile-09",
        "sourceNumber": 26,
        "topic": "Backlog",
        "question": "A single backlog item covers the entire returns journey and cannot fit into one Sprint. What is the best next step?",
        "options": [
          {
            "label": "A",
            "text": "Treat it as an epic and split out smaller valuable flows"
          },
          {
            "label": "B",
            "text": "Change its estimate until it fits"
          },
          {
            "label": "C",
            "text": "Move every acceptance rule to a future release"
          },
          {
            "label": "D",
            "text": "Assign the whole item to the fastest developer"
          }
        ],
        "answer": "A",
        "explanation": "An epic groups related work. A small end-to-end slice such as requesting one eligible return can deliver value independently."
      },
      {
        "questionId": "e3-agile-12",
        "sourceNumber": 27,
        "topic": "Jira",
        "question": "A team wants its board to reflect when an item moves from implementation into review. What should it map to the board columns?",
        "options": [
          {
            "label": "A",
            "text": "Product release dates"
          },
          {
            "label": "B",
            "text": "Story point values"
          },
          {
            "label": "C",
            "text": "Workflow statuses"
          },
          {
            "label": "D",
            "text": "Reporter names"
          }
        ],
        "answer": "C",
        "explanation": "Columns group workflow states. Estimates, owners and dates give additional information without defining the item’s position in the flow."
      },
      {
        "questionId": "e3-metrics-05",
        "sourceNumber": 28,
        "topic": "Forecasting and marketing ROI",
        "question": "A campaign reaches 2,000 distinct people. The team expects 10% to visit its store and 20% of those visitors to buy once. What is expected order volume?",
        "options": [
          {
            "label": "A",
            "text": "40 orders"
          },
          {
            "label": "B",
            "text": "400 orders"
          },
          {
            "label": "C",
            "text": "200 orders"
          },
          {
            "label": "D",
            "text": "600 orders"
          }
        ],
        "answer": "A",
        "explanation": "The first stage yields 200 visitors. One fifth of those visitors make a purchase, giving 40 orders."
      },
      {
        "questionId": "e3-concepts-07",
        "sourceNumber": 29,
        "topic": "AI ideation",
        "question": "A product team asks a language model to imagine why shop owners abandon an inventory app. How should the team record the generated reasons?",
        "options": [
          {
            "label": "A",
            "text": "Hypotheses to check with shop owners"
          },
          {
            "label": "B",
            "text": "Interviews with a synthetic customer panel"
          },
          {
            "label": "C",
            "text": "Measurements of common exit behaviour"
          },
          {
            "label": "D",
            "text": "Findings from the app’s usage history"
          }
        ],
        "answer": "A",
        "explanation": "The model has proposed explanations. Only evidence from relevant people or behaviour can establish whether those explanations fit the problem."
      },
      {
        "questionId": "e3-agile-03",
        "sourceNumber": 30,
        "topic": "Programme management",
        "question": "A director decides which projects to fund, pause or retire across three divisions to match company strategy. What level of management is this?",
        "options": [
          {
            "label": "A",
            "text": "Portfolio"
          },
          {
            "label": "B",
            "text": "Sprint"
          },
          {
            "label": "C",
            "text": "Service incident"
          },
          {
            "label": "D",
            "text": "Single project"
          }
        ],
        "answer": "A",
        "explanation": "Portfolio decisions allocate limited investment across initiatives. Projects deliver defined outputs and programmes coordinate related work for shared benefits."
      },
      {
        "questionId": "e3-concepts-03",
        "sourceNumber": 31,
        "topic": "IP and compliance",
        "question": "A lamp maker in India develops a new ornamental surface pattern for mass-produced lamps. Which route most directly addresses the visual appearance applied to the article?",
        "options": [
          {
            "label": "A",
            "text": "Confidentiality agreement for the assembly process"
          },
          {
            "label": "B",
            "text": "Patent for the lamp’s electrical circuitry"
          },
          {
            "label": "C",
            "text": "Registered design for the decorative pattern"
          },
          {
            "label": "D",
            "text": "Trade mark for the manufacturer’s name"
          }
        ],
        "answer": "C",
        "explanation": "Industrial design protection focuses on eligible visual features of articles. The ornament here serves an aesthetic purpose."
      },
      {
        "questionId": "e3-models-09",
        "sourceNumber": 32,
        "topic": "Support",
        "question": "A release prevents customers from downloading receipts. A rollback restores downloads. What is the next goal of problem management?",
        "options": [
          {
            "label": "A",
            "text": "Find the underlying cause and reduce recurrence"
          },
          {
            "label": "B",
            "text": "Rewrite the customer acknowledgement"
          },
          {
            "label": "C",
            "text": "Count only the tickets closed by the rollback"
          },
          {
            "label": "D",
            "text": "Repeat the restoration on the healthy service"
          }
        ],
        "answer": "A",
        "explanation": "Incident response restores the journey. Problem management investigates the recurring cause and how to prevent it."
      },
      {
        "questionId": "e3-metrics-08",
        "sourceNumber": 33,
        "topic": "Customer economics",
        "question": "Each subscriber pays ₹300 per month and incurs ₹100 in monthly variable service costs. Subscribers stay for exactly five paid months. What is undiscounted contribution LTV before acquisition cost?",
        "options": [
          {
            "label": "A",
            "text": "₹1,400"
          },
          {
            "label": "B",
            "text": "₹1,000"
          },
          {
            "label": "C",
            "text": "₹1,500"
          },
          {
            "label": "D",
            "text": "₹500"
          }
        ],
        "answer": "B",
        "explanation": "The customer contributes ₹200 in each of five months. Using the full monthly fee would measure revenue LTV."
      },
      {
        "questionId": "e3-models-08",
        "sourceNumber": 34,
        "topic": "Testing",
        "question": "Which check most directly evaluates accessibility of a ticket-booking form?",
        "options": [
          {
            "label": "A",
            "text": "Verify the booking amount in the ledger"
          },
          {
            "label": "B",
            "text": "Complete the flow by keyboard with a screen reader"
          },
          {
            "label": "C",
            "text": "Compare response times on two networks"
          },
          {
            "label": "D",
            "text": "Ask a sales manager to approve fare rules"
          }
        ],
        "answer": "B",
        "explanation": "A user must be able to navigate, understand controls and receive confirmation using assistive technology."
      },
      {
        "questionId": "e3-concepts-01",
        "sourceNumber": 35,
        "topic": "IP and compliance",
        "question": "An Indian design studio writes an original illustrated guide for first-time gardeners. Which part of the guide is the clearest subject of copyright protection?",
        "options": [
          {
            "label": "A",
            "text": "The method of organising a garden"
          },
          {
            "label": "B",
            "text": "The general idea of a beginner’s guide"
          },
          {
            "label": "C",
            "text": "The planting dates reported as facts"
          },
          {
            "label": "D",
            "text": "The original wording and illustrations"
          }
        ],
        "answer": "D",
        "explanation": "Copyright can protect an author’s original expression. Another writer can explain the same general idea or facts independently."
      },
      {
        "questionId": "e3-models-02",
        "sourceNumber": 36,
        "topic": "Business models",
        "question": "Which change takes a bicycle shop beyond adding a digital sales channel and changes what customers pay for?",
        "options": [
          {
            "label": "A",
            "text": "Sell monthly access to a maintained bike"
          },
          {
            "label": "B",
            "text": "Put the same price list on a mobile site"
          },
          {
            "label": "C",
            "text": "Accept online orders for the same bikes"
          },
          {
            "label": "D",
            "text": "Let buyers check inventory before visiting"
          }
        ],
        "answer": "A",
        "explanation": "The subscription sells continuing access and maintenance. The shop now bears utilisation and servicing risk."
      },
      {
        "questionId": "e3-models-04",
        "sourceNumber": 37,
        "topic": "Pricing",
        "question": "A design app offers a permanent free tier and charges for collaboration features. Which term describes that split?",
        "options": [
          {
            "label": "A",
            "text": "Outcome pricing"
          },
          {
            "label": "B",
            "text": "Transaction commission"
          },
          {
            "label": "C",
            "text": "Time-limited trial"
          },
          {
            "label": "D",
            "text": "Freemium"
          }
        ],
        "answer": "D",
        "explanation": "The core tier remains available for free. A trial expires even if the user needs no premium features."
      },
      {
        "questionId": "e3-models-03",
        "sourceNumber": 38,
        "topic": "Platforms",
        "question": "A neighbourhood exchange has few listings, so buyers leave. Sellers see no enquiries and stop listing. Which problem is this?",
        "options": [
          {
            "label": "A",
            "text": "High variable cost per order"
          },
          {
            "label": "B",
            "text": "A two-sided cold start"
          },
          {
            "label": "C",
            "text": "A drop in seller productivity"
          },
          {
            "label": "D",
            "text": "A bottleneck in order fulfilment"
          }
        ],
        "answer": "B",
        "explanation": "Each group needs activity on the other side to get value. A narrow initial market can make matching easier."
      },
      {
        "questionId": "e3-metrics-01",
        "sourceNumber": 39,
        "topic": "Cost management",
        "question": "A food app pays ₹2,000 each month for access to a routing service plus ₹1 per route. How does the total charge behave as routes increase within that month?",
        "options": [
          {
            "label": "A",
            "text": "It is a variable cost with a constant rate per route."
          },
          {
            "label": "B",
            "text": "It is a step cost rising only at volume thresholds."
          },
          {
            "label": "C",
            "text": "It is a fixed cost spread across a changing route count."
          },
          {
            "label": "D",
            "text": "It is a mixed cost with a fixed base and a variable component."
          }
        ],
        "answer": "D",
        "explanation": "The base is payable even at zero routes. Each extra route also adds ₹1, so the total has two components."
      },
      {
        "questionId": "e3-concepts-02",
        "sourceNumber": 40,
        "topic": "IP and compliance",
        "question": "An Indian tea company wants customers to recognise the commercial source of its blends by a distinctive invented name. Which protection most directly serves that purpose?",
        "options": [
          {
            "label": "A",
            "text": "Copyright protection for the product brochure"
          },
          {
            "label": "B",
            "text": "Trade mark protection for the brand name"
          },
          {
            "label": "C",
            "text": "Patent protection for the blending process"
          },
          {
            "label": "D",
            "text": "Design registration for the packaging shape"
          }
        ],
        "answer": "B",
        "explanation": "A trade mark distinguishes one supplier’s goods or services. The name is being used to identify the brand."
      },
      {
        "questionId": "e3-concepts-08",
        "sourceNumber": 41,
        "topic": "AI ideation",
        "question": "A team wants ideas for reducing missed bus connections among commuters with unreliable mobile data. Which prompt best supports broad exploration of this problem?",
        "options": [
          {
            "label": "A",
            "text": "Suggest five names for a live tracking feature."
          },
          {
            "label": "B",
            "text": "List five benefits of continuous location updates."
          },
          {
            "label": "C",
            "text": "Suggest five distinct approaches that work offline."
          },
          {
            "label": "D",
            "text": "Rank five cloud providers for the tracking system."
          }
        ],
        "answer": "C",
        "explanation": "Asking for distinct offline approaches states a constraint and leaves the mechanism open. The alternatives narrow the solution before exploring different approaches."
      },
      {
        "questionId": "e3-metrics-03",
        "sourceNumber": 42,
        "topic": "Cost management",
        "question": "A publisher has ₹12,000 in monthly fixed costs and earns ₹60 contribution per paid copy. Within its current capacity, how many copies cover monthly operating costs exactly?",
        "options": [
          {
            "label": "A",
            "text": "720 copies"
          },
          {
            "label": "B",
            "text": "240 copies"
          },
          {
            "label": "C",
            "text": "120 copies"
          },
          {
            "label": "D",
            "text": "200 copies"
          }
        ],
        "answer": "D",
        "explanation": "Each copy contributes ₹60. Dividing ₹12,000 by ₹60 gives 200 copies at zero operating profit."
      },
      {
        "questionId": "e3-concepts-04",
        "sourceNumber": 43,
        "topic": "Tableau and analysis",
        "question": "A capstone dataset has one row per item sold and repeats the order ID across items in the same order. Which Tableau calculation counts distinct orders when every ID is present?",
        "options": [
          {
            "label": "A",
            "text": "COUNTD([Product ID])"
          },
          {
            "label": "B",
            "text": "SUM([Item Quantity])"
          },
          {
            "label": "C",
            "text": "COUNTD([Order ID])"
          },
          {
            "label": "D",
            "text": "COUNT([Order ID])"
          }
        ],
        "answer": "C",
        "explanation": "COUNTD counts distinct values in the group. Counting every populated order ID would count item rows."
      },
      {
        "questionId": "e3-metrics-12",
        "sourceNumber": 44,
        "topic": "Scaling and metrics",
        "question": "A growing wholesaler pays suppliers at dispatch and collects from customers 45 days later. Every sale earns a positive margin. What most directly explains the need for extra cash as volume grows?",
        "options": [
          {
            "label": "A",
            "text": "More money is tied up in unpaid invoices."
          },
          {
            "label": "B",
            "text": "Supplier credit now finances a longer period."
          },
          {
            "label": "C",
            "text": "Higher sales reduce the margin on each unit."
          },
          {
            "label": "D",
            "text": "Collection delays reduce the number of units sold."
          }
        ],
        "answer": "A",
        "explanation": "More sales create more outstanding invoices. The wholesaler has already paid suppliers and must fund the delay until collection."
      },
      {
        "questionId": "e3-metrics-04",
        "sourceNumber": 45,
        "topic": "Forecasting and marketing ROI",
        "question": "A team has approval to spend ₹2 lakh next month, wants 600 orders and currently expects 450 orders. Which figure belongs in the base demand forecast?",
        "options": [
          {
            "label": "A",
            "text": "525 orders midway between target and expectation"
          },
          {
            "label": "B",
            "text": "450 orders based on current evidence"
          },
          {
            "label": "C",
            "text": "600 orders based on the growth target"
          },
          {
            "label": "D",
            "text": "150 orders representing the gap to target"
          }
        ],
        "answer": "B",
        "explanation": "The forecast is the expected outcome given the evidence. The target sets ambition and the budget limits spending."
      }
    ]
  },
  {
    "id": "dec26-ex3-mock-2",
    "exam": 3,
    "title": "Drill 2 — Applied decisions",
    "source": "Mixed mock 2 of 3",
    "description": "Choose a metric, test a hypothesis or make a release call.",
    "durationMinutes": 60,
    "difficulty": "★★",
    "difficultyLabel": "Intermediate",
    "useCase": "Practise scenarios",
    "questions": [
      {
        "questionId": "e3-models-13",
        "sourceNumber": 1,
        "topic": "Platforms",
        "question": "Which observation is the clearest evidence of a cross-side network effect for a tutoring platform?",
        "options": [
          {
            "label": "A",
            "text": "Returning learners spend less time logging in"
          },
          {
            "label": "B",
            "text": "A referral bonus reduces acquisition cost"
          },
          {
            "label": "C",
            "text": "A larger server contract lowers cost per search"
          },
          {
            "label": "D",
            "text": "More tutors improve learner matching"
          }
        ],
        "answer": "D",
        "explanation": "Value for learners rises with participation by tutors. A fall in infrastructure cost is an economy of scale."
      },
      {
        "questionId": "e3-models-18",
        "sourceNumber": 2,
        "topic": "Testing",
        "question": "A valid party size is any whole number from 1 through 8. Which set checks both limits and the nearest invalid integer on each side?",
        "options": [
          {
            "label": "A",
            "text": "1, 4, 5, 8"
          },
          {
            "label": "B",
            "text": "0, 2, 7, 9"
          },
          {
            "label": "C",
            "text": "1, 2, 7, 8"
          },
          {
            "label": "D",
            "text": "0, 1, 8, 9"
          }
        ],
        "answer": "D",
        "explanation": "Zero and nine test rejection just outside the range. One and eight confirm that both endpoints are included."
      },
      {
        "questionId": "e3-agile-21",
        "sourceNumber": 3,
        "topic": "Estimation",
        "question": "A stable team completed 18, 20 and 22 points in its last three Sprints. At mean velocity, how many Sprints would 80 similar points take?",
        "options": [
          {
            "label": "A",
            "text": "About 4"
          },
          {
            "label": "B",
            "text": "About 6"
          },
          {
            "label": "C",
            "text": "About 5"
          },
          {
            "label": "D",
            "text": "About 3"
          }
        ],
        "answer": "A",
        "explanation": "The mean is 20 points per Sprint. Divide 80 by 20 for a forecast that depends on similar capacity and work."
      },
      {
        "questionId": "e3-metrics-24",
        "sourceNumber": 4,
        "topic": "Scaling and metrics",
        "question": "A retailer holds stock for 20 days, collects 30 days after sale and pays suppliers 15 days after receiving stock. What is the cash conversion cycle?",
        "options": [
          {
            "label": "A",
            "text": "5 days"
          },
          {
            "label": "B",
            "text": "35 days"
          },
          {
            "label": "C",
            "text": "25 days"
          },
          {
            "label": "D",
            "text": "65 days"
          }
        ],
        "answer": "B",
        "explanation": "Add the 20 inventory days and 30 collection days, then subtract 15 days financed by suppliers."
      },
      {
        "questionId": "e3-metrics-17",
        "sourceNumber": 5,
        "topic": "Forecasting and marketing ROI",
        "question": "Channel A has earned a higher average ROI than B so far. The next ₹1,000 is expected to add ₹1,100 of contribution before spend in A or ₹1,400 in B. Risks and timing are equal. Which choice maximises expected profit from this ₹1,000?",
        "options": [
          {
            "label": "A",
            "text": "Fund A because its past average ROI is higher."
          },
          {
            "label": "B",
            "text": "Fund B because it adds ₹400 after spend."
          },
          {
            "label": "C",
            "text": "Fund A because it adds ₹1,100 after spend."
          },
          {
            "label": "D",
            "text": "Keep the money because neither channel breaks even."
          }
        ],
        "answer": "B",
        "explanation": "The marginal return determines where the next rupee goes. A would add ₹100 net and B would add ₹400 net."
      },
      {
        "questionId": "e3-concepts-18",
        "sourceNumber": 6,
        "topic": "AI ideation",
        "question": "A team may use an external AI service for ideation but its project agreement forbids sharing customer records with that service. What input is appropriate for exploring an onboarding problem?",
        "options": [
          {
            "label": "A",
            "text": "The original interviews with customer names removed"
          },
          {
            "label": "B",
            "text": "A fictional scenario written without customer records"
          },
          {
            "label": "C",
            "text": "The full support export inside a password-protected file"
          },
          {
            "label": "D",
            "text": "A sample of records chosen from the smallest region"
          }
        ],
        "answer": "B",
        "explanation": "A newly invented scenario respects the stated boundary. Removing names alone can leave identifying details and does not authorise transfer."
      },
      {
        "questionId": "e3-metrics-21",
        "sourceNumber": 7,
        "topic": "Customer economics",
        "question": "A new checkout increases the fraction of visitors starting checkout from 40% to 50%. Completion among starters falls from 50% to 40%. For equally sized visitor groups, how does visitor-to-order conversion change?",
        "options": [
          {
            "label": "A",
            "text": "It rises from 20% to 25%."
          },
          {
            "label": "B",
            "text": "It stays at 40%."
          },
          {
            "label": "C",
            "text": "It falls from 25% to 20%."
          },
          {
            "label": "D",
            "text": "It stays at 20%."
          }
        ],
        "answer": "D",
        "explanation": "Multiply conditional rates within each funnel. Both 40% × 50% and 50% × 40% yield 20%."
      },
      {
        "questionId": "e3-concepts-15",
        "sourceNumber": 8,
        "topic": "Tableau and analysis",
        "question": "A physical join repeats a ₹300 order total across three item rows. A capstone dashboard sums the order total and reports ₹900. What is the most reliable correction across orders, including those with identical totals?",
        "options": [
          {
            "label": "A",
            "text": "Replace the total with the average across item rows."
          },
          {
            "label": "B",
            "text": "Divide the displayed sum by three for every order."
          },
          {
            "label": "C",
            "text": "Keep only rows with a distinct rupee amount."
          },
          {
            "label": "D",
            "text": "Aggregate items by order ID before joining to orders."
          }
        ],
        "answer": "D",
        "explanation": "Matching one item summary per order to one order row protects the order-level measure. Two different orders may legitimately have the same total."
      },
      {
        "questionId": "e3-concepts-16",
        "sourceNumber": 9,
        "topic": "Tableau and analysis",
        "question": "A capstone pilot has 8 successes from 10 attempts in one branch and 9 from 90 in another. Each branch is one row. Which Tableau calculation reports overall success per attempt?",
        "options": [
          {
            "label": "A",
            "text": "AVG([Successes]) / SUM([Attempts])"
          },
          {
            "label": "B",
            "text": "AVG([Successes] / [Attempts])"
          },
          {
            "label": "C",
            "text": "SUM([Successes]) / SUM([Attempts])"
          },
          {
            "label": "D",
            "text": "SUM([Successes]) / COUNT([Attempts])"
          }
        ],
        "answer": "C",
        "explanation": "The pilot has 17 successes in 100 attempts, or 17%. An unweighted average of branch rates would give 45%, overrepresenting the smaller branch."
      },
      {
        "questionId": "e3-concepts-14",
        "sourceNumber": 10,
        "topic": "Tableau and analysis",
        "question": "A capstone dashboard shows a map and a table of monthly repairs. Selecting a district on the map should leave only that district’s repairs in the table. Which Tableau feature fits?",
        "options": [
          {
            "label": "A",
            "text": "A sort on the table by selected district name"
          },
          {
            "label": "B",
            "text": "A reference line for district-level repair volume"
          },
          {
            "label": "C",
            "text": "A filter action from the map to the table"
          },
          {
            "label": "D",
            "text": "A highlight action from the table to the map"
          }
        ],
        "answer": "C",
        "explanation": "A filter action passes values from selected source marks to the target sheet. Highlighting would retain the other marks."
      },
      {
        "questionId": "e3-agile-22",
        "sourceNumber": 11,
        "topic": "Jira",
        "question": "A cumulative flow diagram shows the review band widening for two weeks. What is the most direct interpretation?",
        "options": [
          {
            "label": "A",
            "text": "Demand for the product has declined"
          },
          {
            "label": "B",
            "text": "The backlog has been fully delivered"
          },
          {
            "label": "C",
            "text": "Items enter review faster than they leave it"
          },
          {
            "label": "D",
            "text": "Every review is becoming faster"
          }
        ],
        "answer": "C",
        "explanation": "The band represents the number of items in that state. Investigate review capacity, blocked work and batch sizes before assigning a cause."
      },
      {
        "questionId": "e3-models-12",
        "sourceNumber": 12,
        "topic": "Business models",
        "question": "A coaching company licenses a branded practice service to colleges. Students use the company’s own service through their college accounts. Which model captures the full route?",
        "options": [
          {
            "label": "A",
            "text": "C2C exchange between students"
          },
          {
            "label": "B",
            "text": "Direct B2C without a distribution partner"
          },
          {
            "label": "C",
            "text": "B2B software used only by college administrators"
          },
          {
            "label": "D",
            "text": "B2B2C through an institutional partner"
          }
        ],
        "answer": "D",
        "explanation": "The college is a business partner distributing the service to its end users. A staff-only admin tool would stop at B2B."
      },
      {
        "questionId": "e3-concepts-17",
        "sourceNumber": 13,
        "topic": "AI ideation",
        "question": "An ideation tool proposes an automated reminder that it predicts will reduce missed appointments. Which first pilot would best test the core behavioural assumption at low cost?",
        "options": [
          {
            "label": "A",
            "text": "Randomly send some clients manual reminders and compare attendance."
          },
          {
            "label": "B",
            "text": "Invite staff to rate the visual appeal of three reminder templates."
          },
          {
            "label": "C",
            "text": "Ask another model to predict attendance for the same scenario."
          },
          {
            "label": "D",
            "text": "Compare the number of reminder features in competing products."
          }
        ],
        "answer": "A",
        "explanation": "A controlled manual trial tests whether receiving a reminder changes attendance before the team builds automation. Keep the message and timing comparable to the proposal."
      },
      {
        "questionId": "e3-metrics-22",
        "sourceNumber": 14,
        "topic": "Scaling and metrics",
        "question": "A warehouse can process 500 orders a day. An extra shift costs ₹3,000 a day and adds capacity for 200 orders. Each additional order contributes ₹30 before shift cost. How many additional daily orders exactly cover the shift?",
        "options": [
          {
            "label": "A",
            "text": "200 orders"
          },
          {
            "label": "B",
            "text": "50 orders"
          },
          {
            "label": "C",
            "text": "100 orders"
          },
          {
            "label": "D",
            "text": "150 orders"
          }
        ],
        "answer": "C",
        "explanation": "The step cost is ₹3,000. A further 100 orders at ₹30 each cover it, even though the shift can handle 200."
      },
      {
        "questionId": "e3-models-19",
        "sourceNumber": 15,
        "topic": "Support",
        "question": "A ticket arrives at 09:00, gets a first reply at 09:10, service returns at 09:40 and the ticket closes at 10:15. What is elapsed time from report to restoration?",
        "options": [
          {
            "label": "A",
            "text": "30 minutes"
          },
          {
            "label": "B",
            "text": "10 minutes"
          },
          {
            "label": "C",
            "text": "40 minutes"
          },
          {
            "label": "D",
            "text": "75 minutes"
          }
        ],
        "answer": "C",
        "explanation": "The stated clock starts at the report and ends when service returns. First reply and closure measure different events."
      },
      {
        "questionId": "e3-models-14",
        "sourceNumber": 16,
        "topic": "Pricing",
        "question": "A transcription tool charges for every minute of audio processed, including files that need editing. Which pricing basis applies?",
        "options": [
          {
            "label": "A",
            "text": "Consumption"
          },
          {
            "label": "B",
            "text": "Verified business outcome"
          },
          {
            "label": "C",
            "text": "Flat price per seat"
          },
          {
            "label": "D",
            "text": "Share of customer sales"
          }
        ],
        "answer": "A",
        "explanation": "The meter counts input volume. A fee per transcript accepted without corrections would shift more performance risk to the provider."
      },
      {
        "questionId": "e3-agile-14",
        "sourceNumber": 17,
        "topic": "Lifecycle management",
        "question": "Which combination spans application lifecycle management from investment to operation?",
        "options": [
          {
            "label": "A",
            "text": "Lead generation, conversion and sales reporting"
          },
          {
            "label": "B",
            "text": "Coding, compilation and unit testing"
          },
          {
            "label": "C",
            "text": "Portfolio choices, software delivery and service management"
          },
          {
            "label": "D",
            "text": "Interface design, prototyping and usability interviews"
          }
        ],
        "answer": "C",
        "explanation": "The lifecycle includes deciding what to fund, building and changing it, then operating and eventually retiring the application."
      },
      {
        "questionId": "e3-metrics-16",
        "sourceNumber": 18,
        "topic": "Forecasting and marketing ROI",
        "question": "A trial estimates 60 extra orders caused by a campaign. Each order earns ₹100 after variable costs and before marketing. The campaign costs ₹4,000 in total. What is its net incremental ROI on marketing spend?",
        "options": [
          {
            "label": "A",
            "text": "33⅓%"
          },
          {
            "label": "B",
            "text": "50%"
          },
          {
            "label": "C",
            "text": "150%"
          },
          {
            "label": "D",
            "text": "66⅔%"
          }
        ],
        "answer": "B",
        "explanation": "Extra contribution is ₹6,000. Subtract ₹4,000 of campaign cost and divide the remaining ₹2,000 by ₹4,000."
      },
      {
        "questionId": "e3-models-20",
        "sourceNumber": 19,
        "topic": "Testing",
        "question": "A pilot passes 99 of 100 checks. The remaining failure sometimes assigns a reserved seat to two buyers. Release policy bars unresolved double bookings. What should the team do?",
        "options": [
          {
            "label": "A",
            "text": "Hold the affected release and verify a fix"
          },
          {
            "label": "B",
            "text": "Increase traffic to estimate the total harm"
          },
          {
            "label": "C",
            "text": "Change the failed check to a support ticket and launch"
          },
          {
            "label": "D",
            "text": "Launch because pass rate exceeds 95%"
          }
        ],
        "answer": "A",
        "explanation": "The explicit release criterion overrides the average pass rate. The one failure affects the core promise to both buyers."
      },
      {
        "questionId": "e3-metrics-13",
        "sourceNumber": 20,
        "topic": "Cost management",
        "question": "A plant has spare capacity. An extra job pays ₹8,000 and requires ₹5,000 in materials plus ₹1,000 in temporary labour. Allocated rent of ₹3,000 will be paid either way. How would accepting the job affect operating profit, with no other changes?",
        "options": [
          {
            "label": "A",
            "text": "Increase by ₹2,000"
          },
          {
            "label": "B",
            "text": "Increase by ₹5,000"
          },
          {
            "label": "C",
            "text": "Decrease by ₹1,000"
          },
          {
            "label": "D",
            "text": "Increase by ₹3,000"
          }
        ],
        "answer": "A",
        "explanation": "Only ₹6,000 of costs change with this decision. Revenue of ₹8,000 therefore adds ₹2,000 after those costs."
      },
      {
        "questionId": "e3-agile-19",
        "sourceNumber": 21,
        "topic": "Backlog",
        "question": "An AI draft says a customer should be able to cancel an order easily. Which addition most improves testability?",
        "options": [
          {
            "label": "A",
            "text": "Prioritise cancellation above all other planned account changes"
          },
          {
            "label": "B",
            "text": "Make cancellation fast and delightful for every user"
          },
          {
            "label": "C",
            "text": "Use modern technology for the cancellation screen"
          },
          {
            "label": "D",
            "text": "Cancel before dispatch to trigger one refund on a paid order"
          }
        ],
        "answer": "D",
        "explanation": "A concrete starting state, action and observable result make acceptance checkable. The team should also test ineligible orders."
      },
      {
        "questionId": "e3-models-15",
        "sourceNumber": 22,
        "topic": "AI products",
        "question": "A planning assistant proposes a weekly menu. Which change gives it delegated execution authority?",
        "options": [
          {
            "label": "A",
            "text": "It generates a shorter shopping list"
          },
          {
            "label": "B",
            "text": "It orders groceries within a user-set cap"
          },
          {
            "label": "C",
            "text": "It explains why a substitution might help"
          },
          {
            "label": "D",
            "text": "It lists the cheapest shops in order"
          }
        ],
        "answer": "B",
        "explanation": "Placing the order changes external state on the customer’s behalf. The other functions leave execution with the customer."
      },
      {
        "questionId": "e3-agile-18",
        "sourceNumber": 23,
        "topic": "Scrum",
        "question": "A feature passes its story-specific examples but lacks the accessibility check required by the Definition of Done. How should it be treated at Sprint end?",
        "options": [
          {
            "label": "A",
            "text": "Include it in the Increment because examples passed"
          },
          {
            "label": "B",
            "text": "Count it as Done if a stakeholder likes the demo"
          },
          {
            "label": "C",
            "text": "Return the item to the Product Backlog"
          },
          {
            "label": "D",
            "text": "Release it with a promise to test during the next Sprint"
          }
        ],
        "answer": "C",
        "explanation": "Story-specific criteria do not waive the shared quality standard. Work must meet the Definition of Done to join the Increment."
      },
      {
        "questionId": "e3-agile-13",
        "sourceNumber": 24,
        "topic": "Discovery",
        "question": "A team manually prepares personalised schedules for its first ten customers before automating the service. What does this concierge MVP test most directly?",
        "options": [
          {
            "label": "A",
            "text": "Whether automated fulfilment will be profitable at scale"
          },
          {
            "label": "B",
            "text": "Whether the production database can meet its latency target"
          },
          {
            "label": "C",
            "text": "Whether the final algorithm can handle peak traffic"
          },
          {
            "label": "D",
            "text": "Whether users value and use the delivered schedules"
          }
        ],
        "answer": "D",
        "explanation": "Manual delivery can test the value proposition quickly. It leaves technical scalability and automated unit costs unresolved."
      },
      {
        "questionId": "e3-concepts-12",
        "sourceNumber": 25,
        "topic": "IP and compliance",
        "question": "An Indian startup licensed a set of icons for internal prototypes only. It now wants to ship those icons in its paid app. Which action resolves the gap in permitted use?",
        "options": [
          {
            "label": "A",
            "text": "Obtain a licence covering distribution in the app."
          },
          {
            "label": "B",
            "text": "Store the purchased icons on the company server."
          },
          {
            "label": "C",
            "text": "Name the designer in the public release notes."
          },
          {
            "label": "D",
            "text": "Convert the icons to a different image format."
          }
        ],
        "answer": "A",
        "explanation": "The stated permission covers internal prototyping. Attribution, conversion and storage do not extend that permission to distribution."
      },
      {
        "questionId": "e3-agile-20",
        "sourceNumber": 26,
        "topic": "Estimation",
        "question": "During planning poker, most people choose 3 points and one chooses 13. What is the most useful next step?",
        "options": [
          {
            "label": "A",
            "text": "Average the estimates without discussion"
          },
          {
            "label": "B",
            "text": "Compare assumptions and vote again"
          },
          {
            "label": "C",
            "text": "Choose the majority value to save time"
          },
          {
            "label": "D",
            "text": "Use the largest value as a delivery commitment"
          }
        ],
        "answer": "B",
        "explanation": "Wide disagreement often exposes hidden dependencies or a different understanding of scope. Resolve that before settling on a size."
      },
      {
        "questionId": "e3-agile-23",
        "sourceNumber": 27,
        "topic": "Flow",
        "question": "A request arrives Monday at 09:00, starts Wednesday at 09:00 and finishes Friday at 09:00. Using elapsed days, what are request-to-finish lead time and start-to-finish cycle time?",
        "options": [
          {
            "label": "A",
            "text": "5 days and 3 days"
          },
          {
            "label": "B",
            "text": "4 days and 2 days"
          },
          {
            "label": "C",
            "text": "2 days and 4 days"
          },
          {
            "label": "D",
            "text": "4 days and 4 days"
          }
        ],
        "answer": "B",
        "explanation": "Lead time includes the initial two-day wait. Cycle time uses only the two days after work starts."
      },
      {
        "questionId": "e3-agile-16",
        "sourceNumber": 28,
        "topic": "Agile",
        "question": "A support team gets unpredictable requests and wants to finish more work before starting new tasks. Which practice most directly supports that aim?",
        "options": [
          {
            "label": "A",
            "text": "Pull work when capacity opens under an explicit WIP limit"
          },
          {
            "label": "B",
            "text": "Start each request as soon as it arrives"
          },
          {
            "label": "C",
            "text": "Increase the batch size for every handoff"
          },
          {
            "label": "D",
            "text": "Set a minimum number of new tasks per person"
          }
        ],
        "answer": "A",
        "explanation": "A pull system limits simultaneous work and makes blocked items visible. Starting everything at once increases queues."
      },
      {
        "questionId": "e3-models-16",
        "sourceNumber": 29,
        "topic": "Platforms",
        "question": "An online crafts market has many downloads but few purchases. Which measure directly tests whether shoppers can find suitable stock?",
        "options": [
          {
            "label": "A",
            "text": "Number of sellers ever registered"
          },
          {
            "label": "B",
            "text": "Average installation time by device"
          },
          {
            "label": "C",
            "text": "Weekly advertising impressions"
          },
          {
            "label": "D",
            "text": "Share of requests matched within a day"
          }
        ],
        "answer": "D",
        "explanation": "A time-bound match rate measures liquidity. Registrations can include inactive sellers or inventory in the wrong category."
      },
      {
        "questionId": "e3-models-22",
        "sourceNumber": 30,
        "topic": "Testing",
        "question": "A delivery assistant gives confident but invented arrival dates. Which test is most diagnostic?",
        "options": [
          {
            "label": "A",
            "text": "Check answers against records, including missing dates"
          },
          {
            "label": "B",
            "text": "Survey whether the text sounds professional"
          },
          {
            "label": "C",
            "text": "Count how many replies contain a calendar date"
          },
          {
            "label": "D",
            "text": "Measure the time until the first word appears"
          }
        ],
        "answer": "A",
        "explanation": "Correctness depends on the shipment record. Cases with no estimate also test whether the assistant acknowledges uncertainty."
      },
      {
        "questionId": "e3-metrics-15",
        "sourceNumber": 31,
        "topic": "Cost management",
        "question": "A seller plans to deliver 100 boxes. Fixed costs are ₹4,000 and each box contributes ₹50. How far can sales volume fall from plan before the seller reaches break-even?",
        "options": [
          {
            "label": "A",
            "text": "25 boxes"
          },
          {
            "label": "B",
            "text": "20 boxes"
          },
          {
            "label": "C",
            "text": "50 boxes"
          },
          {
            "label": "D",
            "text": "80 boxes"
          }
        ],
        "answer": "B",
        "explanation": "Break-even is 80 boxes. The margin of safety in units is the planned 100 minus those 80."
      },
      {
        "questionId": "e3-concepts-11",
        "sourceNumber": 32,
        "topic": "IP and compliance",
        "question": "An Indian hardware team develops a new water-saving valve mechanism. Beyond industrial applicability and novelty, which patentability question directly tests inventive step?",
        "options": [
          {
            "label": "A",
            "text": "Would the advance be non-obvious to a person skilled in the field?"
          },
          {
            "label": "B",
            "text": "Would a reviewer find the outer casing visually distinctive?"
          },
          {
            "label": "C",
            "text": "Would a buyer recognise the brand among competing products?"
          },
          {
            "label": "D",
            "text": "Would a distributor forecast enough sales to fund production?"
          }
        ],
        "answer": "A",
        "explanation": "Inventive step involves non-obviousness to a person skilled in the art. Other eligibility conditions and exclusions still require separate review."
      },
      {
        "questionId": "e3-concepts-19",
        "sourceNumber": 33,
        "topic": "AI ideation",
        "question": "A generated app concept depends on linking to a supplier system that may not support live inventory queries. Which experiment most directly tests this feasibility risk?",
        "options": [
          {
            "label": "A",
            "text": "Compare sign-up rates across alternative feature names."
          },
          {
            "label": "B",
            "text": "Ask target buyers which stock alert colours they prefer."
          },
          {
            "label": "C",
            "text": "Try a representative query in an approved test environment."
          },
          {
            "label": "D",
            "text": "Run a survey on demand for quicker inventory updates."
          }
        ],
        "answer": "C",
        "explanation": "The uncertainty concerns access to a technical capability. A small integration test can reveal whether the necessary data and response times are available."
      },
      {
        "questionId": "e3-models-17",
        "sourceNumber": 34,
        "topic": "Testing",
        "question": "A team multiplies impact by likelihood, each from 1 to 5. Which issue ranks first under that rule alone?",
        "options": [
          {
            "label": "A",
            "text": "Impact 5, likelihood 3"
          },
          {
            "label": "B",
            "text": "Impact 5, likelihood 2"
          },
          {
            "label": "C",
            "text": "Impact 3, likelihood 5"
          },
          {
            "label": "D",
            "text": "Impact 4, likelihood 4"
          }
        ],
        "answer": "D",
        "explanation": "4 × 4 gives 16, ahead of 5 × 3 and 3 × 5 at 15 and 5 × 2 at 10. A separate rule for unacceptable harms can still override the ranking."
      },
      {
        "questionId": "e3-metrics-18",
        "sourceNumber": 35,
        "topic": "Forecasting and marketing ROI",
        "question": "A retailer planned to sell 100 units at ₹50 each. It sold 120 units at ₹45 each. Using the planned price to isolate the volume effect, what was the favourable revenue variance from volume alone?",
        "options": [
          {
            "label": "A",
            "text": "₹600"
          },
          {
            "label": "B",
            "text": "₹1,000"
          },
          {
            "label": "C",
            "text": "₹400"
          },
          {
            "label": "D",
            "text": "₹900"
          }
        ],
        "answer": "B",
        "explanation": "The extra 20 units at the planned ₹50 add ₹1,000. The ₹5 price drop on 120 units offsets ₹600, leaving a ₹400 total gain."
      },
      {
        "questionId": "e3-agile-24",
        "sourceNumber": 36,
        "topic": "Jira",
        "question": "A Sprint starts with 30 points. The team finishes 12 points and adds 5 new points. Nothing else changes. What should a remaining-work chart show?",
        "options": [
          {
            "label": "A",
            "text": "23 points"
          },
          {
            "label": "B",
            "text": "35 points"
          },
          {
            "label": "C",
            "text": "13 points"
          },
          {
            "label": "D",
            "text": "18 points"
          }
        ],
        "answer": "A",
        "explanation": "Start with 30, subtract 12 completed and add 5 of new scope. A simple reading of completions alone misses the scope increase."
      },
      {
        "questionId": "e3-concepts-20",
        "sourceNumber": 37,
        "topic": "AI ideation",
        "question": "A team wants to know whether AI assistance improves the quality of ideas produced in a 30-minute session. Which design best isolates that effect?",
        "options": [
          {
            "label": "A",
            "text": "Let the most experienced staff choose whether to use AI."
          },
          {
            "label": "B",
            "text": "Randomise access for comparable teams and blind the reviewers."
          },
          {
            "label": "C",
            "text": "Give the AI group twice the time and compare idea counts."
          },
          {
            "label": "D",
            "text": "Show reviewers the tool labels and ask which tool they like."
          }
        ],
        "answer": "B",
        "explanation": "Use the same brief, time limit and scoring criteria in both groups. Random assignment reduces selection bias and blind scoring limits reviewer expectations."
      },
      {
        "questionId": "e3-agile-17",
        "sourceNumber": 38,
        "topic": "Scrum",
        "question": "Developers discover a simpler approach halfway through a Sprint. The Sprint Goal is still achievable. What is consistent with Scrum?",
        "options": [
          {
            "label": "A",
            "text": "End the Sprint whenever an estimate changes"
          },
          {
            "label": "B",
            "text": "Ask stakeholders to rewrite the Sprint Backlog directly"
          },
          {
            "label": "C",
            "text": "Adapt the plan and agree scope with the Product Owner"
          },
          {
            "label": "D",
            "text": "Keep every task unchanged until the retrospective"
          }
        ],
        "answer": "C",
        "explanation": "The Sprint Backlog is a living plan by and for Developers. Scope can be renegotiated with the Product Owner while protecting the Sprint Goal."
      },
      {
        "questionId": "e3-concepts-13",
        "sourceNumber": 39,
        "topic": "IP and compliance",
        "question": "A delivery app collects addresses for shipping. A partner now proposes using the same records to build a marketing audience. What should the product team examine first?",
        "options": [
          {
            "label": "A",
            "text": "The new purpose, recipients and authority for reuse"
          },
          {
            "label": "B",
            "text": "The average delivery time for each marketing segment"
          },
          {
            "label": "C",
            "text": "The expected click rate for advertising by postcode"
          },
          {
            "label": "D",
            "text": "The storage savings from combining customer tables"
          }
        ],
        "answer": "A",
        "explanation": "Document what would move to whom and why. Review the original commitments, applicable requirements and permissions before allowing the new use."
      },
      {
        "questionId": "e3-metrics-14",
        "sourceNumber": 40,
        "topic": "Cost management",
        "question": "A journal cuts its price from ₹100 to ₹90. Variable cost stays at ₹60 per copy and fixed costs are unchanged. It used to sell 300 copies. How many copies now preserve its previous operating profit?",
        "options": [
          {
            "label": "A",
            "text": "330 copies"
          },
          {
            "label": "B",
            "text": "360 copies"
          },
          {
            "label": "C",
            "text": "450 copies"
          },
          {
            "label": "D",
            "text": "400 copies"
          }
        ],
        "answer": "D",
        "explanation": "Previously 300 copies contributed ₹40 each, or ₹12,000. At ₹30 each, 400 copies are needed to earn the same amount."
      },
      {
        "questionId": "e3-metrics-20",
        "sourceNumber": 41,
        "topic": "Customer economics",
        "question": "A new customer costs ₹550 to acquire. The customer contributes ₹200 at the end of each paid month and remains for six months. When does cumulative contribution first cover acquisition cost?",
        "options": [
          {
            "label": "A",
            "text": "Midway through month 3"
          },
          {
            "label": "B",
            "text": "End of month 3"
          },
          {
            "label": "C",
            "text": "End of month 4"
          },
          {
            "label": "D",
            "text": "End of month 2"
          }
        ],
        "answer": "B",
        "explanation": "Only ₹400 has arrived after two months. The third payment brings cumulative contribution to ₹600, clearing ₹550."
      },
      {
        "questionId": "e3-models-21",
        "sourceNumber": 42,
        "topic": "Support",
        "question": "Standard troubleshooting fails. A specialist must examine configuration and logs before any code change. In a three-tier desk with engineering at L3, where should this go next?",
        "options": [
          {
            "label": "A",
            "text": "L1 scripted triage"
          },
          {
            "label": "B",
            "text": "L3 product engineering immediately"
          },
          {
            "label": "C",
            "text": "The customer research team"
          },
          {
            "label": "D",
            "text": "L2 technical support"
          }
        ],
        "answer": "D",
        "explanation": "L2 investigates issues beyond the first-line playbook. Escalate to engineering when the evidence points to a product defect requiring a code change."
      },
      {
        "questionId": "e3-agile-15",
        "sourceNumber": 43,
        "topic": "Programme management",
        "question": "A hospital launches scheduling software, training and process redesign as linked projects. Each ships on time but missed visits stay high. What should the programme leader examine first?",
        "options": [
          {
            "label": "A",
            "text": "Whether the software team exceeded its estimated points"
          },
          {
            "label": "B",
            "text": "Adoption and the effect on missed visits"
          },
          {
            "label": "C",
            "text": "Whether the training slides followed the brand guide"
          },
          {
            "label": "D",
            "text": "Whether each project has a signed completion certificate"
          }
        ],
        "answer": "B",
        "explanation": "A programme connects outputs to a shared outcome. On-time delivery does not establish use or benefit."
      },
      {
        "questionId": "e3-metrics-19",
        "sourceNumber": 44,
        "topic": "Customer economics",
        "question": "A streaming service spends ₹12,000 on paid ads and acquires 40 new payers from ads and 20 from referrals. No other acquisition costs apply. What are its paid-channel CAC and blended CAC, respectively?",
        "options": [
          {
            "label": "A",
            "text": "₹200 and ₹200"
          },
          {
            "label": "B",
            "text": "₹300 and ₹600"
          },
          {
            "label": "C",
            "text": "₹300 and ₹200"
          },
          {
            "label": "D",
            "text": "₹200 and ₹300"
          }
        ],
        "answer": "C",
        "explanation": "Paid CAC divides spend by 40 paid-channel customers. Blended CAC divides the same spend by all 60 new payers."
      },
      {
        "questionId": "e3-metrics-23",
        "sourceNumber": 45,
        "topic": "Scaling and metrics",
        "question": "A city pilot has many new driver sign-ups, yet riders leave after failing to find a ride. Which metric best tests whether local supply is sufficient when riders need it?",
        "options": [
          {
            "label": "A",
            "text": "Total fares collected per active driver across the whole city"
          },
          {
            "label": "B",
            "text": "Total app installs divided by the monthly marketing budget"
          },
          {
            "label": "C",
            "text": "Share of requests matched within five minutes by zone and hour"
          },
          {
            "label": "D",
            "text": "Weekly sign-ups divided by total registered drivers citywide"
          }
        ],
        "answer": "C",
        "explanation": "Matching depends on available drivers near requests at the right time. Zone and hour breakdowns expose gaps that city averages can hide."
      }
    ]
  },
  {
    "id": "dec26-ex3-mock-3",
    "exam": 3,
    "title": "Drill 3 — Mixed challenge",
    "source": "Mixed mock 3 of 3",
    "description": "Work through constraints, changing assumptions and competing explanations.",
    "durationMinutes": 60,
    "difficulty": "★★★",
    "difficultyLabel": "Advanced",
    "useCase": "Rehearse under time pressure",
    "questions": [
      {
        "questionId": "e3-models-31",
        "sourceNumber": 1,
        "topic": "Testing",
        "question": "A staged release reaches 5% of users. A pre-agreed rollback threshold is breached for that group while the sitewide average is normal. What is the best response?",
        "options": [
          {
            "label": "A",
            "text": "Expand to 50% to change the average"
          },
          {
            "label": "B",
            "text": "Exclude new users from the report after seeing results"
          },
          {
            "label": "C",
            "text": "Apply the rollback rule to the exposed group and investigate"
          },
          {
            "label": "D",
            "text": "Wait for the sitewide average to cross the same threshold"
          }
        ],
        "answer": "C",
        "explanation": "The other 95% can mask harm in a small rollout. The rule applies to the group actually exposed."
      },
      {
        "questionId": "e3-agile-28",
        "sourceNumber": 2,
        "topic": "Programme management",
        "question": "A team installs new hardware but managers still receive unreliable sales reports. Duplicate customer entries and inconsistent staff procedures persist. What has the team overlooked?",
        "options": [
          {
            "label": "A",
            "text": "A larger database would automatically remove duplicates"
          },
          {
            "label": "B",
            "text": "Transaction volume determines whether records are accurate"
          },
          {
            "label": "C",
            "text": "Data quality and staff procedures also matter"
          },
          {
            "label": "D",
            "text": "Faster hardware guarantees consistent business definitions"
          }
        ],
        "answer": "C",
        "explanation": "Technology is one component. Reliable management information also requires clear definitions and controlled data entry."
      },
      {
        "questionId": "e3-agile-31",
        "sourceNumber": 3,
        "topic": "Backlog",
        "question": "A team wants a small end-to-end slice of a claims epic that a customer can actually use. Which proposal fits best?",
        "options": [
          {
            "label": "A",
            "text": "Build every claims database table first"
          },
          {
            "label": "B",
            "text": "Submit one simple claim type and receive a tracking number"
          },
          {
            "label": "C",
            "text": "Design mock-ups for all claim categories"
          },
          {
            "label": "D",
            "text": "Implement the entire validation library in isolation"
          }
        ],
        "answer": "B",
        "explanation": "The limited claim type crosses the interface, rules and storage layers to produce a usable outcome. Layer-only tasks leave the customer waiting."
      },
      {
        "questionId": "e3-agile-34",
        "sourceNumber": 4,
        "topic": "Jira",
        "question": "A board maps both testing and released statuses to its completed column, but testing still has work left. What is the likely reporting distortion?",
        "options": [
          {
            "label": "A",
            "text": "Review work will count twice in the same column"
          },
          {
            "label": "B",
            "text": "Completed releases will always be missing from reports"
          },
          {
            "label": "C",
            "text": "The mapped column will hide all released items"
          },
          {
            "label": "D",
            "text": "The board can count unfinished work as complete"
          }
        ],
        "answer": "D",
        "explanation": "A completion metric based on the last column inherits that mapping. Correct the status mapping before interpreting delivery performance."
      },
      {
        "questionId": "e3-agile-33",
        "sourceNumber": 5,
        "topic": "Backlog",
        "question": "A generated story assumes every subscriber may obtain an instant refund. The approved policy contains exceptions. What is the best refinement step?",
        "options": [
          {
            "label": "A",
            "text": "Estimate implementation time before checking the rule"
          },
          {
            "label": "B",
            "text": "Accept the rule if a second model repeats it"
          },
          {
            "label": "C",
            "text": "Check the policy and test both eligibility outcomes"
          },
          {
            "label": "D",
            "text": "Move all exceptions to support after release"
          }
        ],
        "answer": "C",
        "explanation": "A plausible draft can introduce an invented entitlement. Validate the requirement and test boundary cases before implementing it."
      },
      {
        "questionId": "e3-concepts-30",
        "sourceNumber": 6,
        "topic": "AI ideation",
        "question": "An AI-generated scheduling idea and a simple rules-based alternative both meet the same completion and safety targets in a pilot. The AI option costs more and requires daily review. What decision best follows from the available evidence?",
        "options": [
          {
            "label": "A",
            "text": "Choose AI because its potential uses extend beyond this pilot."
          },
          {
            "label": "B",
            "text": "Deploy both permanently to maximise the number of options."
          },
          {
            "label": "C",
            "text": "Choose AI because its generated explanations are more varied."
          },
          {
            "label": "D",
            "text": "Use the rules for now and define a benefit that could justify AI."
          }
        ],
        "answer": "D",
        "explanation": "Both approaches meet the stated goals. Extra cost and review effort need a measurable offsetting benefit, which the pilot has yet to show."
      },
      {
        "questionId": "e3-metrics-31",
        "sourceNumber": 7,
        "topic": "Customer economics",
        "question": "A cohort begins with 100 payers. In months one, two and three, 100, 60 and 40 of the original payers are active respectively. Each active payer contributes ₹100 per month. What is three-month contribution per original payer before acquisition cost?",
        "options": [
          {
            "label": "A",
            "text": "₹100"
          },
          {
            "label": "B",
            "text": "₹300"
          },
          {
            "label": "C",
            "text": "₹200"
          },
          {
            "label": "D",
            "text": "₹500"
          }
        ],
        "answer": "C",
        "explanation": "There are 200 active payer-months generating ₹20,000. Spread that amount over the 100 original payers to retain the effect of churn."
      },
      {
        "questionId": "e3-models-26",
        "sourceNumber": 8,
        "topic": "Platforms",
        "question": "Customers find specialists on a platform but move repeat work off it. Which change most directly gives both parties a reason to transact on the platform again?",
        "options": [
          {
            "label": "A",
            "text": "Protect repeat bookings and verify job history"
          },
          {
            "label": "B",
            "text": "Count phone-number views as completed bookings"
          },
          {
            "label": "C",
            "text": "Recruit more specialists in unrelated categories"
          },
          {
            "label": "D",
            "text": "Increase traffic to the first-time search page"
          }
        ],
        "answer": "A",
        "explanation": "Discovery value ends once parties meet. Protection and transaction history can create continuing value after the first match."
      },
      {
        "questionId": "e3-metrics-36",
        "sourceNumber": 9,
        "topic": "Scaling and metrics",
        "question": "A fulfilment centre receives 110 orders daily and ships at most 100. At the close of today, 300 orders are waiting. Starting tomorrow it will ship 130 a day while demand stays constant. In how many days will it clear the backlog?",
        "options": [
          {
            "label": "A",
            "text": "30 days"
          },
          {
            "label": "B",
            "text": "15 days"
          },
          {
            "label": "C",
            "text": "3 days"
          },
          {
            "label": "D",
            "text": "10 days"
          }
        ],
        "answer": "B",
        "explanation": "After serving the 110 arriving orders, the centre can clear 20 waiting orders daily. At that rate the 300-order backlog takes 15 days."
      },
      {
        "questionId": "e3-agile-29",
        "sourceNumber": 10,
        "topic": "Scrum",
        "question": "Which set correctly pairs each Scrum artifact with its commitment?",
        "options": [
          {
            "label": "A",
            "text": "Product Backlog with Definition of Done, Sprint Backlog with Sprint Goal, Increment with Product Goal"
          },
          {
            "label": "B",
            "text": "Product Backlog with Product Goal, Sprint Backlog with Sprint Goal, Increment with Definition of Done"
          },
          {
            "label": "C",
            "text": "Product Backlog with Product Goal, Sprint Backlog with Definition of Done, Increment with Sprint Goal"
          },
          {
            "label": "D",
            "text": "Product Backlog with Sprint Goal, Sprint Backlog with Product Goal, Increment with Definition of Done"
          }
        ],
        "answer": "B",
        "explanation": "Product direction guides the Product Backlog. The Sprint Goal guides the current plan. The Definition of Done defines the Increment’s quality standard."
      },
      {
        "questionId": "e3-metrics-33",
        "sourceNumber": 11,
        "topic": "Customer economics",
        "question": "A product’s conversion rate rises within each of two acquisition channels, yet its combined conversion rate falls. Both periods use the same definition and unique visitors. Which change could explain this?",
        "options": [
          {
            "label": "A",
            "text": "Both channels kept their original shares of traffic."
          },
          {
            "label": "B",
            "text": "More traffic now comes from the higher-converting channel, with rankings unchanged."
          },
          {
            "label": "C",
            "text": "Both channels doubled their traffic in the same proportion."
          },
          {
            "label": "D",
            "text": "More traffic now comes from the lower-converting channel."
          }
        ],
        "answer": "D",
        "explanation": "Overall conversion is weighted by traffic share. A large shift toward the weaker channel can outweigh improvements within both channels."
      },
      {
        "questionId": "e3-concepts-23",
        "sourceNumber": 12,
        "topic": "IP and compliance",
        "question": "A vendor has permission to host research transcripts for a product team. The contract bars training models on them. The vendor proposes using them to fine-tune a service. Which control best enforces the agreed scope?",
        "options": [
          {
            "label": "A",
            "text": "Restrict model access to the same team after training finishes."
          },
          {
            "label": "B",
            "text": "Remove interviewer names and train on the remaining material."
          },
          {
            "label": "C",
            "text": "Encrypt the transcripts before sending them to the training job."
          },
          {
            "label": "D",
            "text": "Exclude the transcripts from training and verify the exclusion."
          }
        ],
        "answer": "D",
        "explanation": "The restriction concerns the training operation itself. Security controls and narrower access do not make that operation permissible under the stated terms."
      },
      {
        "questionId": "e3-metrics-27",
        "sourceNumber": 13,
        "topic": "Cost management",
        "question": "A service earns ₹40 contribution per order. Its first 100 orders require ₹5,000 of monthly fixed costs. Serving 101 to 200 orders raises total monthly fixed costs to ₹6,000. What is the lowest feasible break-even volume?",
        "options": [
          {
            "label": "A",
            "text": "125 orders"
          },
          {
            "label": "B",
            "text": "100 orders"
          },
          {
            "label": "C",
            "text": "175 orders"
          },
          {
            "label": "D",
            "text": "150 orders"
          }
        ],
        "answer": "D",
        "explanation": "The first tier can contribute at most ₹4,000, below its fixed costs. At the higher tier, ₹6,000 divided by ₹40 gives a feasible 150 orders."
      },
      {
        "questionId": "e3-concepts-26",
        "sourceNumber": 14,
        "topic": "Tableau and analysis",
        "question": "A Tableau capstone dashboard shows a rise in average basket value after a launch. Higher-spending cities now account for a larger share of orders. Which follow-up most directly checks whether the mix explains the increase?",
        "options": [
          {
            "label": "A",
            "text": "Compare daily averages after dropping the city dimension."
          },
          {
            "label": "B",
            "text": "Compare total city sales without accounting for order counts."
          },
          {
            "label": "C",
            "text": "Compare the largest basket in each period across all cities."
          },
          {
            "label": "D",
            "text": "Compare within-city changes using fixed city weights."
          }
        ],
        "answer": "D",
        "explanation": "Holding city weights constant removes the changing mix from the comparison. Even a remaining increase would need further evidence to attribute it to the launch."
      },
      {
        "questionId": "e3-metrics-29",
        "sourceNumber": 15,
        "topic": "Forecasting and marketing ROI",
        "question": "Two equal randomised groups generate 120 orders with an offer and 100 orders without it. Each order contributes ₹50 before the offer. All 120 exposed buyers receive ₹5 off. What is the estimated net gain in the exposed group after discounts?",
        "options": [
          {
            "label": "A",
            "text": "₹600"
          },
          {
            "label": "B",
            "text": "₹1,000"
          },
          {
            "label": "C",
            "text": "₹900"
          },
          {
            "label": "D",
            "text": "₹400"
          }
        ],
        "answer": "D",
        "explanation": "The estimated 20 incremental orders add ₹1,000. The discount costs ₹600 across all 120 exposed buyers, leaving ₹400."
      },
      {
        "questionId": "e3-agile-32",
        "sourceNumber": 16,
        "topic": "Estimation",
        "question": "Two teams complete 45 and 25 points respectively. A manager proposes moving all work to the first team. Which missing evidence most weakens the comparison?",
        "options": [
          {
            "label": "A",
            "text": "Whether each team has a dedicated Scrum Master"
          },
          {
            "label": "B",
            "text": "Whether both teams run a weekly stakeholder demo"
          },
          {
            "label": "C",
            "text": "Whether both teams have the same meeting cadence"
          },
          {
            "label": "D",
            "text": "Comparable sizing, capacity, quality and work"
          }
        ],
        "answer": "D",
        "explanation": "Local point scales can differ substantially. Compare outcomes and flow for similar work before inferring relative productivity."
      },
      {
        "questionId": "e3-concepts-29",
        "sourceNumber": 17,
        "topic": "AI ideation",
        "question": "A team generates concepts for simplifying insurance forms. Three models endorse a proposal, but all were given the same unverified summary of customer needs. What most weakens the apparent agreement?",
        "options": [
          {
            "label": "A",
            "text": "A shared premise can produce correlated errors across models."
          },
          {
            "label": "B",
            "text": "A common scoring format makes responses easier to compare."
          },
          {
            "label": "C",
            "text": "A shorter summary generally reduces the cost of generation."
          },
          {
            "label": "D",
            "text": "Different models can express the same idea in different styles."
          }
        ],
        "answer": "A",
        "explanation": "Agreement can reflect a shared unsupported assumption. Check the premise with representative users before treating the idea as validated."
      },
      {
        "questionId": "e3-metrics-25",
        "sourceNumber": 18,
        "topic": "Cost management",
        "question": "A shared machine has one hour free. Product A contributes ₹90 per unit and takes 30 minutes. Product B contributes ₹60 per unit and takes 15 minutes. Demand is ample and there are no setup costs. What is the highest contribution possible in that hour?",
        "options": [
          {
            "label": "A",
            "text": "₹240 from four units of B"
          },
          {
            "label": "B",
            "text": "₹210 from one A and two B"
          },
          {
            "label": "C",
            "text": "₹150 from one A and one B"
          },
          {
            "label": "D",
            "text": "₹180 from two units of A"
          }
        ],
        "answer": "A",
        "explanation": "The scarce resource is time. A contributes ₹3 per minute and B contributes ₹4 per minute, so filling the hour with B yields ₹240."
      },
      {
        "questionId": "e3-agile-30",
        "sourceNumber": 19,
        "topic": "Scrum",
        "question": "A usable Increment meets the Definition of Done on day six of a two-week Sprint. All external release requirements are met. What does Scrum permit?",
        "options": [
          {
            "label": "A",
            "text": "Release only during the Sprint Review"
          },
          {
            "label": "B",
            "text": "Deliver the Increment before the Sprint Review"
          },
          {
            "label": "C",
            "text": "Wait for the next Sprint Planning meeting"
          },
          {
            "label": "D",
            "text": "End the Sprint before any delivery"
          }
        ],
        "answer": "B",
        "explanation": "A Sprint may produce multiple Increments. The review supports inspection and adaptation and is not a compulsory release gate."
      },
      {
        "questionId": "e3-models-23",
        "sourceNumber": 20,
        "topic": "Business models",
        "question": "A meal service sells plans directly to households and separately licenses kitchen software to hotels. How should the two revenue lines be classified in that order?",
        "options": [
          {
            "label": "A",
            "text": "B2B2C and B2C"
          },
          {
            "label": "B",
            "text": "B2B and B2B2C"
          },
          {
            "label": "C",
            "text": "B2C and B2B"
          },
          {
            "label": "D",
            "text": "C2C and B2B"
          }
        ],
        "answer": "C",
        "explanation": "Classify each transaction by buyer and delivery route. The hotel does not distribute the household meal plan in this example."
      },
      {
        "questionId": "e3-metrics-32",
        "sourceNumber": 21,
        "topic": "Customer economics",
        "question": "A campaign spends ₹9,000 in April. It brings 15 new payers in April and another 15 in May. A different campaign brings 30 May payers. What is the April campaign’s CAC through the end of May?",
        "options": [
          {
            "label": "A",
            "text": "₹150"
          },
          {
            "label": "B",
            "text": "₹200"
          },
          {
            "label": "C",
            "text": "₹300"
          },
          {
            "label": "D",
            "text": "₹600"
          }
        ],
        "answer": "C",
        "explanation": "The April campaign acquired 30 payers in total across two months. Exclude the separate campaign and divide ₹9,000 by 30."
      },
      {
        "questionId": "e3-metrics-30",
        "sourceNumber": 22,
        "topic": "Forecasting and marketing ROI",
        "question": "A marketing team had 100 expected sales at ₹100 contribution each. A promotion lifts expected sales to 150 at ₹80 contribution each before a ₹3,000 campaign fee. What is the forecast change in profit relative to skipping the promotion?",
        "options": [
          {
            "label": "A",
            "text": "A decrease of ₹1,000"
          },
          {
            "label": "B",
            "text": "An increase of ₹1,000"
          },
          {
            "label": "C",
            "text": "A decrease of ₹3,000"
          },
          {
            "label": "D",
            "text": "An increase of ₹2,000"
          }
        ],
        "answer": "A",
        "explanation": "Without promotion the team earns ₹10,000. With promotion it earns ₹12,000 before the fee and ₹9,000 after it, a ₹1,000 decline."
      },
      {
        "questionId": "e3-metrics-35",
        "sourceNumber": 23,
        "topic": "Scaling and metrics",
        "question": "A business pays ₹4,000 at the start of every month for stock. Each batch brings ₹5,000 exactly two months later. Receipts arrive before new payments on any shared date. With no other flows or opening cash, what minimum funding keeps the balance nonnegative?",
        "options": [
          {
            "label": "A",
            "text": "₹8,000"
          },
          {
            "label": "B",
            "text": "₹10,000"
          },
          {
            "label": "C",
            "text": "₹12,000"
          },
          {
            "label": "D",
            "text": "₹4,000"
          }
        ],
        "answer": "A",
        "explanation": "The first two purchases consume ₹8,000 before any collection. From month three the ₹5,000 receipt exceeds the ₹4,000 payment, so the initial gap is the largest."
      },
      {
        "questionId": "e3-concepts-25",
        "sourceNumber": 24,
        "topic": "Tableau and analysis",
        "question": "A capstone team compares monthly district budgets with daily transactions. It needs both native levels of detail for different Tableau views. Which design best preserves them without flattening the sources in advance?",
        "options": [
          {
            "label": "A",
            "text": "Append the budget amount to every transaction and sum it."
          },
          {
            "label": "B",
            "text": "Relate the logical tables on district and year-month."
          },
          {
            "label": "C",
            "text": "Join the physical tables on district name alone."
          },
          {
            "label": "D",
            "text": "Join the tables on the calendar month number alone."
          }
        ],
        "answer": "B",
        "explanation": "Relationships preserve separate table grains. The matching fields must distinguish both district and full monthly period. Reconcile budget totals against the source."
      },
      {
        "questionId": "e3-agile-35",
        "sourceNumber": 25,
        "topic": "Flow",
        "question": "A stable workflow averages 12 active items and completes 4 items per day. Using matching start and finish boundaries, what is the implied average time in the workflow?",
        "options": [
          {
            "label": "A",
            "text": "3 days"
          },
          {
            "label": "B",
            "text": "4 days"
          },
          {
            "label": "C",
            "text": "8 days"
          },
          {
            "label": "D",
            "text": "48 days"
          }
        ],
        "answer": "A",
        "explanation": "Little’s law relates average work in progress to throughput multiplied by average time. Divide 12 items by 4 items per day."
      },
      {
        "questionId": "e3-concepts-27",
        "sourceNumber": 26,
        "topic": "AI ideation",
        "question": "An assistant proposes only variations of the first idea shown in its prompt. Which change most directly tests whether that example is anchoring the outputs?",
        "options": [
          {
            "label": "A",
            "text": "Append more successful examples of the same solution type."
          },
          {
            "label": "B",
            "text": "Ask the same assistant to rank the example more critically."
          },
          {
            "label": "C",
            "text": "Compare independent runs with and without the example."
          },
          {
            "label": "D",
            "text": "Increase the requested length of each proposed solution."
          }
        ],
        "answer": "C",
        "explanation": "Hold the task and settings constant while varying exposure to the example. Compare the range of mechanisms across repeated runs."
      },
      {
        "questionId": "e3-models-30",
        "sourceNumber": 27,
        "topic": "Testing",
        "question": "Median latency stays at 300 ms while the 95th percentile rises from 1 to 5 seconds. What does this establish?",
        "options": [
          {
            "label": "A",
            "text": "Every request took four seconds longer"
          },
          {
            "label": "B",
            "text": "The average response time was unchanged"
          },
          {
            "label": "C",
            "text": "Exactly 95% of requests failed"
          },
          {
            "label": "D",
            "text": "Tail latency worsened"
          }
        ],
        "answer": "D",
        "explanation": "The median describes the centre. The 95th percentile locates a threshold near the slow end and does not identify failures or the mean."
      },
      {
        "questionId": "e3-models-27",
        "sourceNumber": 28,
        "topic": "Business models",
        "question": "A factory switches from selling machines to charging for verified hours of productive uptime. Which new exposure most directly threatens its revenue?",
        "options": [
          {
            "label": "A",
            "text": "Customers asking for a digital invoice"
          },
          {
            "label": "B",
            "text": "A change in the number of site visitors"
          },
          {
            "label": "C",
            "text": "Machine downtime now cuts the billable quantity"
          },
          {
            "label": "D",
            "text": "Buyers comparing catalogue photographs"
          }
        ],
        "answer": "C",
        "explanation": "Revenue now depends on delivered availability. A breakdown can both reduce billable hours and increase servicing cost."
      },
      {
        "questionId": "e3-models-24",
        "sourceNumber": 29,
        "topic": "Platforms",
        "question": "A market adds many couriers. Customers get faster pickups, but couriers get fewer jobs each. Which effects best explain the observation?",
        "options": [
          {
            "label": "A",
            "text": "Positive effects on both sides from higher prices"
          },
          {
            "label": "B",
            "text": "Negative cross-side value and positive same-side value"
          },
          {
            "label": "C",
            "text": "Positive cross-side value and negative same-side congestion"
          },
          {
            "label": "D",
            "text": "Supply-side cost savings with no change in user value"
          }
        ],
        "answer": "C",
        "explanation": "Customers gain from supply. Couriers compete with one another for limited demand. Network effects can differ in sign by side."
      },
      {
        "questionId": "e3-concepts-28",
        "sourceNumber": 30,
        "topic": "AI ideation",
        "question": "A team tests two prompts on 50 support cases and rewrites the winner after studying every error. What gives the best estimate of quality on new cases?",
        "options": [
          {
            "label": "A",
            "text": "Rerun the revised prompt on the 50 cases used for revision."
          },
          {
            "label": "B",
            "text": "Freeze the revised prompt and score a fresh representative set."
          },
          {
            "label": "C",
            "text": "Ask the author to select the ten clearest examples for review."
          },
          {
            "label": "D",
            "text": "Use the highest score achieved during the revision cycle."
          }
        ],
        "answer": "B",
        "explanation": "The original 50 cases influenced development. A separate evaluation set reduces optimism from adapting to known errors."
      },
      {
        "questionId": "e3-models-28",
        "sourceNumber": 31,
        "topic": "Testing",
        "question": "A customer taps confirm again after the first booking request times out. The server had already created the booking. Which acceptance test covers the main risk?",
        "options": [
          {
            "label": "A",
            "text": "Retry and check for one booking and charge"
          },
          {
            "label": "B",
            "text": "Measure the speed of the second button tap"
          },
          {
            "label": "C",
            "text": "Confirm that two distinct customers can book"
          },
          {
            "label": "D",
            "text": "Check that a timeout message appears promptly"
          }
        ],
        "answer": "A",
        "explanation": "The outcome of the first request is uncertain to the client. Replaying the same logical action should leave exactly one committed result."
      },
      {
        "questionId": "e3-agile-26",
        "sourceNumber": 32,
        "topic": "Agile",
        "question": "A diagram suggests early feedback lowers the cost of change. A team concludes that migrating years of customer records late in a project will therefore be cheap. What is the flaw?",
        "options": [
          {
            "label": "A",
            "text": "An iterative team can never make a late change"
          },
          {
            "label": "B",
            "text": "Feedback eliminates only design costs by a fixed percentage"
          },
          {
            "label": "C",
            "text": "A conceptual curve cannot price a specific migration with data dependencies"
          },
          {
            "label": "D",
            "text": "All migrations have the same cost regardless of timing"
          }
        ],
        "answer": "C",
        "explanation": "Short cycles can reveal mistakes sooner. Existing data, interfaces and rollback requirements still determine the actual cost of migration."
      },
      {
        "questionId": "e3-agile-25",
        "sourceNumber": 33,
        "topic": "Discovery",
        "question": "A pilot increases sign-ups but the team’s hypothesis was that customers would use the feature weekly. Which result best tests that hypothesis?",
        "options": [
          {
            "label": "A",
            "text": "Share of pilot users doing the task weekly for four weeks"
          },
          {
            "label": "B",
            "text": "Share of visitors who clicked the launch announcement"
          },
          {
            "label": "C",
            "text": "Total accounts created by the end of week four"
          },
          {
            "label": "D",
            "text": "Average number of screens in the sign-up flow"
          }
        ],
        "answer": "A",
        "explanation": "The hypothesis is about sustained use. Track repeated behaviour in a stable cohort so new sign-ups cannot conceal drop-off."
      },
      {
        "questionId": "e3-agile-36",
        "sourceNumber": 34,
        "topic": "Flow",
        "question": "A team measures cycle time only for finished work. The median improves while five large items have remained open for weeks. Which companion measure best exposes the hidden delay?",
        "options": [
          {
            "label": "A",
            "text": "Total work added during the last month"
          },
          {
            "label": "B",
            "text": "Current age of unfinished items"
          },
          {
            "label": "C",
            "text": "Mean duration of recently closed items"
          },
          {
            "label": "D",
            "text": "Total completed points in the previous year"
          }
        ],
        "answer": "B",
        "explanation": "A completed-only sample excludes work still waiting. Ageing work in progress makes the stalled items visible before they finish."
      },
      {
        "questionId": "e3-models-25",
        "sourceNumber": 35,
        "topic": "Pricing",
        "question": "A vendor is paid ₹20 per successfully resolved enquiry. Of 100 attempts, 70 succeed. Every attempt costs ₹10, with no other variable costs. What contribution remains?",
        "options": [
          {
            "label": "A",
            "text": "₹400"
          },
          {
            "label": "B",
            "text": "₹700"
          },
          {
            "label": "C",
            "text": "₹1,000"
          },
          {
            "label": "D",
            "text": "₹1,400"
          }
        ],
        "answer": "A",
        "explanation": "Only 70 successes earn fees, giving ₹1,400. All 100 attempts cost ₹1,000 in total, including the failures."
      },
      {
        "questionId": "e3-models-32",
        "sourceNumber": 36,
        "topic": "Support",
        "question": "A support team resolves three comparable incidents in 5, 10 and 45 minutes from detection. What is the mean detection-to-resolution time?",
        "options": [
          {
            "label": "A",
            "text": "15 minutes"
          },
          {
            "label": "B",
            "text": "20 minutes"
          },
          {
            "label": "C",
            "text": "60 minutes"
          },
          {
            "label": "D",
            "text": "10 minutes"
          }
        ],
        "answer": "B",
        "explanation": "The durations sum to 60 minutes. Divide by three for the mean. Ten minutes is the median and hides the long incident."
      },
      {
        "questionId": "e3-metrics-26",
        "sourceNumber": 37,
        "topic": "Cost management",
        "question": "A shop sells two basic kits for every premium kit. Basic kits contribute ₹20 each and premium kits contribute ₹50 each. Monthly fixed cost is ₹9,000. At this sales mix, how many individual kits are needed to break even?",
        "options": [
          {
            "label": "A",
            "text": "450 kits"
          },
          {
            "label": "B",
            "text": "200 kits"
          },
          {
            "label": "C",
            "text": "300 kits"
          },
          {
            "label": "D",
            "text": "100 kits"
          }
        ],
        "answer": "C",
        "explanation": "Each three-kit group contributes ₹90. Covering ₹9,000 takes 100 groups of three, or 300 individual kits."
      },
      {
        "questionId": "e3-concepts-21",
        "sourceNumber": 38,
        "topic": "IP and compliance",
        "question": "A museum publishes a photo under CC BY 4.0. A startup crops it for a paid catalogue. Assuming all other rights are cleared, which credit practice best addresses this licence?",
        "options": [
          {
            "label": "A",
            "text": "Credit the creator, link the licence and identify the crop."
          },
          {
            "label": "B",
            "text": "Identify the crop, omit the credit and link the sales page."
          },
          {
            "label": "C",
            "text": "Link the licence, omit the creator and mark the image original."
          },
          {
            "label": "D",
            "text": "Credit the museum, omit the licence and describe the product."
          }
        ],
        "answer": "A",
        "explanation": "CC BY 4.0 allows commercial adaptation subject to its terms. Preserve supplied attribution information, link the licence and indicate modifications."
      },
      {
        "questionId": "e3-models-33",
        "sourceNumber": 39,
        "topic": "Testing",
        "question": "A model update improves overall answer quality while doubling incorrect answers in one supported language. What should the release review request first?",
        "options": [
          {
            "label": "A",
            "text": "A shorter response-time target for all languages"
          },
          {
            "label": "B",
            "text": "Check error counts and severity by language, then retest"
          },
          {
            "label": "C",
            "text": "A larger sample only in the dominant language"
          },
          {
            "label": "D",
            "text": "A change to the overall score’s display precision"
          }
        ],
        "answer": "B",
        "explanation": "A weighted average can hide a regression for a smaller user group. Assess harm and uncertainty in that group before expanding the release."
      },
      {
        "questionId": "e3-concepts-22",
        "sourceNumber": 40,
        "topic": "IP and compliance",
        "question": "An Indian product team wants to register a novel decorative bottle shape as a design. Marketing proposes showing it publicly before any filing. What should the team prioritise?",
        "options": [
          {
            "label": "A",
            "text": "Register the word mark first to preserve the shape’s novelty."
          },
          {
            "label": "B",
            "text": "Change the bottle material after launch to reset disclosure."
          },
          {
            "label": "C",
            "text": "Check design filing and disclosure timing before the reveal."
          },
          {
            "label": "D",
            "text": "Date the sales brochure to substitute for a design filing."
          }
        ],
        "answer": "C",
        "explanation": "Prior publication can undermine design eligibility. A brand filing or a dated brochure cannot be relied on to preserve novelty of the appearance."
      },
      {
        "questionId": "e3-concepts-24",
        "sourceNumber": 41,
        "topic": "Tableau and analysis",
        "question": "In Tableau, North has ₹40 of sales and South ₹60. A regular Region dimension filter retains only North. With no earlier filters, what share does SUM([Sales]) / ATTR({FIXED : SUM([Sales])}) display for North?",
        "options": [
          {
            "label": "A",
            "text": "40%"
          },
          {
            "label": "B",
            "text": "100%"
          },
          {
            "label": "C",
            "text": "60%"
          },
          {
            "label": "D",
            "text": "50%"
          }
        ],
        "answer": "A",
        "explanation": "The FIXED total is calculated before the ordinary dimension filter. The visible numerator is ₹40 while the denominator remains ₹100."
      },
      {
        "questionId": "e3-agile-27",
        "sourceNumber": 42,
        "topic": "Lifecycle management",
        "question": "One division plans projects reliably using its own methods. Leadership wants consistent practice across all divisions before applying statistical controls. What change fits that goal?",
        "options": [
          {
            "label": "A",
            "text": "Require each project to invent its own procedure"
          },
          {
            "label": "B",
            "text": "Define organisation-wide processes and how teams can tailor them"
          },
          {
            "label": "C",
            "text": "Optimise one individual task without sharing the method"
          },
          {
            "label": "D",
            "text": "Measure only total annual project expenditure"
          }
        ],
        "answer": "B",
        "explanation": "The step is from local discipline to shared, defined practice. Quantitative process control is a separate capability."
      },
      {
        "questionId": "e3-metrics-28",
        "sourceNumber": 43,
        "topic": "Forecasting and marketing ROI",
        "question": "A bakery can fulfil 100 orders tomorrow. Demand is equally likely to be 60 or 140 orders, and unfilled orders expire. What is expected fulfilled volume?",
        "options": [
          {
            "label": "A",
            "text": "70 orders"
          },
          {
            "label": "B",
            "text": "80 orders"
          },
          {
            "label": "C",
            "text": "90 orders"
          },
          {
            "label": "D",
            "text": "100 orders"
          }
        ],
        "answer": "B",
        "explanation": "Apply capacity in each scenario first. The bakery serves either 60 or 100, so their equally weighted average is 80."
      },
      {
        "questionId": "e3-metrics-34",
        "sourceNumber": 44,
        "topic": "Scaling and metrics",
        "question": "A service has 1,000 active users. It retains 80% of the previous month’s active users and adds 150 new users monthly, with no reactivation. If those rates persist, at what active user count do additions exactly replace losses?",
        "options": [
          {
            "label": "A",
            "text": "1,875 users"
          },
          {
            "label": "B",
            "text": "950 users"
          },
          {
            "label": "C",
            "text": "1,150 users"
          },
          {
            "label": "D",
            "text": "750 users"
          }
        ],
        "answer": "D",
        "explanation": "A stable base loses 20% of its users each month. Setting that loss equal to 150 gives 750 users. At 1,000 users the base is shrinking."
      },
      {
        "questionId": "e3-models-29",
        "sourceNumber": 45,
        "topic": "Support",
        "question": "Availability is steady at 99.99%, but orders fall after an update. Which investigation best distinguishes a broken journey from lower traffic?",
        "options": [
          {
            "label": "A",
            "text": "Average uptime over a longer period"
          },
          {
            "label": "B",
            "text": "Check whether total monthly active users grew"
          },
          {
            "label": "C",
            "text": "Compare only daily counts of server health checks"
          },
          {
            "label": "D",
            "text": "Compare step rates and errors by app version"
          }
        ],
        "answer": "D",
        "explanation": "A healthy server can still serve a broken client flow. Step rates help control for traffic and segmentation can isolate the affected release."
      }
    ]
  }
];

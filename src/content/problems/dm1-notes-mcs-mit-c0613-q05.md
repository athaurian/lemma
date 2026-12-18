---
id: "dm1-notes-mcs-mit-c0613-q05"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 14 Exercises"
paper_slug: "mcs-ch14"
question_number: 5
question_label: "14.5"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0613-q05.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 646)"
has_diagram: false
---

## Problem

Suppose you deposit \$100 into your MIT Credit Union account today, then \$99 at the end of the first month from now, \$98 at tne end of the second months from now, and so on. Given that the interest rate is constantly $0.3\%$ per month, how long will it take to save \$5,000?

## Hint

The balance after $m$ months is $\sum_{k=0}^{\min(m,99)}(100-k)(1.003)^{m-k}$. Compute it month by month (or find a closed form) and locate the first month where it reaches \$5,000.

## Solution

Deposit $100-k$ arrives at the end of month $k$ (with $k=0$ meaning today), so after $m$ months the balance is

$$V_m = \sum_{k=0}^{\min(m,99)} (100-k)(1.003)^{m-k}.$$

Evaluating the recurrence $V_{m} = 1.003\,V_{m-1} + (100-m)$ (for $m \le 99$) numerically gives $V_{65} \approx$ \$4,997.69 and $V_{66} \approx$ \$5,046.68.

So it takes 66 months, that is, about 5.5 years, to save \$5,000. The deposits in the first 66 months total only $100+99+\cdots+34 = 4{,}489$ dollars, and the remaining amount is interest.

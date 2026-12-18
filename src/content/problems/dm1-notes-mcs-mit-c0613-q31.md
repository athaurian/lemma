---
id: "dm1-notes-mcs-mit-c0613-q31"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 14 Exercises"
paper_slug: "mcs-ch14"
question_number: 31
question_label: "14.31"
points: null
language: "en"
topics:
  - "functions-and-sequences"
  - "proof-methods"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 657)"
has_diagram: false
---

## Problem

Give an elementary proof (without appealing to Stirling's formula) that $\log(n!) = \Theta(n\log n)$.

## Hint

For the upper bound use $\log i \le \log n$. For the lower bound keep only the terms with $i \ge n/2$ and use $\log i \ge \log(n/2)$.

## Solution

Let the logarithm be any fixed base.

Upper bound: for $1 \le i \le n$, $\log i \le \log n$, so

$$\log(n!) = \sum_{i=1}^{n} \log i \le n\log n.$$

Lower bound: for $n \ge 4$, keep the last half of the terms,

$$\log(n!) = \sum_{i=1}^{n}\log i \ge \sum_{i=\lceil n/2\rceil}^{n}\log i \ge \frac n2 \log\frac n2 = \frac n2\left(\log n - \log 2\right) \ge \frac n4\log n,$$

where the last step uses $\log n \ge 2\log 2$ for $n \ge 4$.

Both bounds together give $\log(n!) = \Theta(n\log n)$.

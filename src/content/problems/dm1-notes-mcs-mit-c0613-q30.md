---
id: "dm1-notes-mcs-mit-c0613-q30"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 14 Exercises"
paper_slug: "mcs-ch14"
question_number: 30
question_label: "14.30"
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

Prove that

$$\sum_{k=1}^{n} k^6 = \Theta(n^7).$$

## Hint

Bound the sum above by $n$ times its largest term and below by the terms in the last half of the range, each of which is at least $(n/2)^6$.

## Solution

For the upper bound, every term is at most $n^6$, which gives

$$\sum_{k=1}^n k^6 \le n\cdot n^6 = n^7,$$

that is, the sum is $O(n^7)$.

Lower bound: for $n \ge 2$, the terms with $k \ge n/2$ alone give

$$\sum_{k=1}^n k^6 \ge \sum_{k=\lceil n/2\rceil}^{n} k^6 \ge \frac{n}{2}\left(\frac{n}{2}\right)^6 = \frac{n^7}{2^7},$$

so the sum is $\Omega(n^7)$.

With both bounds the sum is $\Theta(n^7)$.

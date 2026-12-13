---
id: "dm1-notes-mcs-mit-c0145-q32"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 5 Problems (Induction and Strong Induction)"
paper_slug: "mcs-ch5"
question_number: 32
question_label: "5.32"
points: null
language: "en"
topics:
  - "strong-induction"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0145-q32.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 179)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

**Problem 5.32.** A class of any size of 18 or more can be assembled from student teams of sizes 4 and 7. Prove this by induction (of some kind), using the induction hypothesis:

$$S(n) := \text{a class of } n + 18 \text{ students can be assembled from teams of sizes 4 and 7.}$$

## Hint

Establish $S(0), S(1), S(2), S(3)$ and show that $S(n)$ implies $S(n+4)$ by adding one team of 4.

## Solution

Proof by strong induction on $n \ge 0$. The induction hypothesis is $S(n)$ as stated.

**Base cases.**

- $S(0)$: $18 = 4 + 7 + 7$.
- $S(1)$: $19 = 4 + 4 + 4 + 7$.
- $S(2)$: $20 = 4 + 4 + 4 + 4 + 4$.
- $S(3)$: $21 = 7 + 7 + 7$.

**Inductive step.** Let $n \ge 4$ and assume $S(k)$ for all $0 \le k < n$. Then $n - 4 \ge 0$ and, by $S(n-4)$, a class of $(n-4) + 18$ students can be assembled. Adding one team of 4 assembles a class of $n + 18$ students, that is, $S(n)$ holds.

By strong induction $S(n)$ holds for every $n \ge 0$, so any class of 18 or more students can be assembled. $\square$

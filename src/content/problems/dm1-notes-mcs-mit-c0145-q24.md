---
id: "dm1-notes-mcs-mit-c0145-q24"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 5 Problems (Induction and Strong Induction)"
paper_slug: "mcs-ch5"
question_number: 24
question_label: "5.24"
points: null
language: "en"
topics:
  - "strong-induction"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0145-q24.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 176)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

**Problem 5.24.** Prove that every amount of postage of 12 cents or more can be formed using just 4-cent and 5-cent stamps.

## Hint

Check 12, 13, 14 and 15 as base cases, then remove a 4-cent stamp from any larger amount.

## Solution

Proof by strong induction. Let $P(n)$ be: postage of $n$ cents can be formed with 4-cent and 5-cent stamps, for $n \ge 12$.

**Base cases.** $12 = 3 \cdot 4$, $13 = 2 \cdot 4 + 5$, $14 = 4 + 2 \cdot 5$, $15 = 3 \cdot 5$.

**Inductive step.** Let $n \ge 16$ and assume $P(k)$ for all $12 \le k < n$. Since $n - 4 \ge 12$, $P(n-4)$ holds, so a combination for $n-4$ cents plus one 4-cent stamp forms $n$ cents.

By strong induction $P(n)$ holds for every $n \ge 12$. $\square$

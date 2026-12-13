---
id: "dm1-notes-mcs-mit-c0145-q14"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 5 Problems (Induction and Strong Induction)"
paper_slug: "mcs-ch5"
question_number: 14
question_label: "5.14"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0145-q14.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 169)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

**Problem 5.14.** Prove by induction that

$$\sum_{k=1}^{n} k \cdot k! = (n+1)! - 1. \qquad (5.16)$$

## Hint

Use $n! + n \cdot n! = (n+1) \cdot n! = (n+1)!$ in the inductive step.

## Solution

Proof by induction. The induction hypothesis $P(n)$ is equation (5.16).

**Base case** ($n = 1$). $1 \cdot 1! = 1$ and $2! - 1 = 1$.

**Inductive step.** Assume $P(n)$ for some $n \ge 1$. Then

$$\sum_{k=1}^{n+1} k \cdot k! = \left( \sum_{k=1}^{n} k \cdot k! \right) + (n+1)(n+1)! = (n+1)! - 1 + (n+1)(n+1)!$$

$$= (n+2)(n+1)! - 1 = (n+2)! - 1,$$

which is $P(n+1)$.

By induction $P(n)$ holds for all $n \ge 1$. $\square$

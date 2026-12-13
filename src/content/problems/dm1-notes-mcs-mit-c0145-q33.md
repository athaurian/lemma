---
id: "dm1-notes-mcs-mit-c0145-q33"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 5 Problems (Induction and Strong Induction)"
paper_slug: "mcs-ch5"
question_number: 33
question_label: "5.33"
points: null
language: "en"
topics:
  - "strong-induction"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0145-q33.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 179)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

**Problem 5.33.** Any amount of ten or more cents postage that is a multiple of five can be made using only 10¢ and 15¢ stamps. Prove this by induction (ordinary or strong, but say which) using the induction hypothesis

$$S(n) := (5n + 10)\text{ cents postage can be made using only 10- and 15-cent stamps.}$$

## Hint

Three base cases work: $10$¢, $15$¢ and $20$¢. For larger amounts remove 15¢, that is, use $S(n-2)$ to prove $S(n+1)$.

## Solution

I use strong induction on $n \ge 0$. The induction hypothesis is $S(n)$.

**Base cases.**

- $S(0)$: $10$¢ is one 10¢ stamp.
- $S(1)$: $15$¢ is one 15¢ stamp.
- $S(2)$: $20$¢ is two 10¢ stamps.

**Inductive step.** Let $n \ge 2$ and assume $S(k)$ for all $0 \le k < n$. To prove $S(n+1)$, note that $(5(n+1) + 10)$¢ $= (5(n-2) + 10)$¢ $+ 15$¢. By $S(n-2)$ the first amount can be made, and adding one 15¢ stamp makes $S(n+1)$.

By strong induction $S(n)$ holds for all $n \ge 0$, that is, every multiple of five that is ten or more can be made from 10¢ and 15¢ stamps. $\square$

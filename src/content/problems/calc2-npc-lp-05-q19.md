---
id: "calc2-npc-lp-05-q19"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 5 - Alternating Series, Power Series, Taylor dan Maclaurin"
paper_slug: "calc2-npc-lp-05"
question_number: 19
question_label: "A19"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP05 - Alternating Series, Power Series, Taylor dan Maclaurin.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Selidikilah kekonvergenan deret berikut ini.

$$\sum_{n=1}^{\infty} \frac{(-1)^{n} n}{n+11}$$

## Hint

Look at the limit of the terms themselves. If the terms do not approach zero, no amount of sign alternation can make the series converge.

## Solution

The terms are $a_n = (-1)^n \frac{n}{n+11}$, and

$$\frac{n}{n+11} = \frac{1}{1+11/n} \to 1,$$

so $|a_n| \to 1 \neq 0$. A necessary condition for convergence is $a_n \to 0$, and it fails here.

Therefore, by the divergence test, the series diverges.

---
id: "calc2-npc-lp-05-q02"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 5 - Alternating Series, Power Series, Taylor dan Maclaurin"
paper_slug: "calc2-npc-lp-05"
question_number: 2
question_label: "A2"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-05-q02.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP05 - Alternating Series, Power Series, Taylor dan Maclaurin.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukan interval konvergensi (convergence set) dari deret pangkat berikut.

$$\sum_{n=0}^{\infty} \frac{x^{n}}{5^{n}}$$

## Hint

Recognize a geometric series with ratio $\frac{x}{5}$, then test the two endpoints separately.

## Solution

The series is geometric:

$$\sum_{n=0}^{\infty} \left( \frac{x}{5} \right)^{n},$$

with ratio $r = \frac{x}{5}$. It converges exactly when $|r| < 1$, that is $|x| < 5$.

At the endpoints:

- $x = 5$: $\sum_{n=0}^{\infty} 1$ diverges.
- $x = -5$: $\sum_{n=0}^{\infty} (-1)^n$ diverges, since the terms do not tend to zero.

The convergence set is therefore $(-5, 5)$ and the radius of convergence is $R = 5$.

---
id: "calc2-npc-lp-05-q09"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 5 - Alternating Series, Power Series, Taylor dan Maclaurin"
paper_slug: "calc2-npc-lp-05"
question_number: 9
question_label: "A9"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-05-q09.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP05 - Alternating Series, Power Series, Taylor dan Maclaurin.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukan interval konvergensi (convergence set) dari deret pangkat berikut.

$$\sum_{n=1}^{\infty} \left( \frac{4}{x^{2}+1} \right)^{n}$$

## Hint

This is geometric with ratio $\frac{4}{x^2+1}$. Require the absolute value of the ratio to be less than $1$, and remember the ratio is always positive.

## Solution

This is a geometric series with ratio $r(x) = \frac{4}{x^{2}+1} > 0$. It converges exactly when $|r(x)| < 1$:

$$\frac{4}{x^{2}+1} < 1 \iff x^{2}+1 > 4 \iff x^{2} > 3 \iff |x| > \sqrt{3}.$$

At $|x| = \sqrt{3}$ the ratio equals $1$ and the terms do not tend to zero, so the series diverges there. For $|x| < \sqrt{3}$ the ratio exceeds $1$, so the terms grow in size and the series diverges as well.

The convergence set is $(-\infty, -\sqrt{3}) \cup (\sqrt{3}, \infty)$.

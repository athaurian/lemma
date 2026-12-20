---
id: "calc2-npc-lp-04-q17"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 4: Barisan dan Deret Tak Hingga (Kalkulus 2)"
paper_slug: "calc2-npc-lp-04"
question_number: 17
question_label: "7"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-04-q17.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP04 - Barisan dan Deret Tak Hingga.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints a stray 'x' after the series; it is transcribed verbatim as a constant factor."
  - "A handwritten student solution for this problem exists in LP4.pdf (npc-guide/semester-2/Kalku2/LP/LP4.pdf, p. 1). It is not an official rubric and was not treated as one."
---

## Problem

Bagian B - Infinite Series. Selidikilah kekonvergenan deret berikut ini dengan menggunakan metode yang sesuai.

$$\sum_{n=1}^{\infty} \frac{1}{n^3}\,x$$

## Hint

Recognize a $p$-series and factor out the constant $x$.

## Solution

This is a $p$-series with $p = 3 > 1$, multiplied by the constant $x$:

$$\sum_{n=1}^{\infty} \frac{x}{n^3} = x\sum_{n=1}^{\infty} \frac{1}{n^3}.$$

Since $\sum \frac{1}{n^3}$ converges (indeed $\sum_{n=1}^{\infty} \frac{1}{n^3} = \zeta(3)$), the series converges absolutely for every fixed $x \neq 0$, and it is trivially $0$ when $x = 0$. Hence the series is $\boxed{\text{konvergen}}$.

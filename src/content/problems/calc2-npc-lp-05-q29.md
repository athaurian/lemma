---
id: "calc2-npc-lp-05-q29"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 5 - Alternating Series, Power Series, Taylor dan Maclaurin"
paper_slug: "calc2-npc-lp-05"
question_number: 29
question_label: "B9"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-05-q29.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP05 - Alternating Series, Power Series, Taylor dan Maclaurin.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah bentuk atau representasi deret pangkat dari fungsi berikut.

$$f(x) = e^{2x}$$

## Hint

This is the standard exponential series with $2x$ in place of $x$.

## Solution

The exponential series $e^{u} = \sum_{n=0}^{\infty} \frac{u^{n}}{n!}$ converges for every $u$, so with $u = 2x$,

$$f(x) = e^{2x} = \sum_{n=0}^{\infty} \frac{2^{n} x^{n}}{n!} = 1 + 2x + 2x^{2} + \frac{4}{3}x^{3} + \frac{2}{3}x^{4} + \frac{4}{15}x^{5} + \cdots$$

The radius of convergence is infinite.

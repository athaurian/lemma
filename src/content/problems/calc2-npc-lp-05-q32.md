---
id: "calc2-npc-lp-05-q32"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 5 - Alternating Series, Power Series, Taylor dan Maclaurin"
paper_slug: "calc2-npc-lp-05"
question_number: 32
question_label: "B12"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-05-q32.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP05 - Alternating Series, Power Series, Taylor dan Maclaurin.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah bentuk deret Maclaurin untuk fungsi $f(x)$ yang diberikan sampai tingkat ke-5 (orde ke-5, i.e. $5^{\mathrm{th}}$ term).

$$f(x) = 2e^{x} + e^{-2x}$$

## Hint

Use $e^{u} = \sum \frac{u^{n}}{n!}$ for each term, then combine the coefficients of $x^n$.

## Solution

$$2e^{x} = 2\sum_{n=0}^{\infty} \frac{x^{n}}{n!}, \qquad e^{-2x} = \sum_{n=0}^{\infty} \frac{(-2)^{n} x^{n}}{n!}.$$

Adding term by term, the coefficient of $x^{n}$ is $\frac{2 + (-2)^{n}}{n!}$:

$$f(x) = \sum_{n=0}^{\infty} \frac{2 + (-2)^{n}}{n!} x^{n}.$$

Up to the $x^{5}$ term:

$$f(x) = (2+1) + (2-2)x + \left( 2+4 \right)\frac{x^{2}}{2} + (2-8)\frac{x^{3}}{6} + (2+16)\frac{x^{4}}{24} + (2-32)\frac{x^{5}}{120} + \cdots$$

$$f(x) = 3 + 3x^{2} - x^{3} + \frac{3}{4}x^{4} - \frac{1}{4}x^{5} + \cdots$$

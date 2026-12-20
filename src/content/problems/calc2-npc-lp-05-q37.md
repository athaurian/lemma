---
id: "calc2-npc-lp-05-q37"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 5 - Alternating Series, Power Series, Taylor dan Maclaurin"
paper_slug: "calc2-npc-lp-05"
question_number: 37
question_label: "B17"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-05-q37.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP05 - Alternating Series, Power Series, Taylor dan Maclaurin.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah bentuk deret Maclaurin untuk fungsi $f(x)$ yang diberikan sampai tingkat ke-5 (orde ke-5, i.e. $5^{\mathrm{th}}$ term).

$$f(x) = \arctan(x)$$

## Hint

Integrate the geometric series $\frac{1}{1+x^{2}} = \sum (-1)^{n} x^{2n}$ term by term.

## Solution

For $|x| < 1$,

$$\frac{1}{1+x^{2}} = \sum_{n=0}^{\infty} (-1)^{n} x^{2n}.$$

Integrating from $0$ to $x$:

$$\arctan x = \sum_{n=0}^{\infty} \frac{(-1)^{n} x^{2n+1}}{2n+1} = x - \frac{x^{3}}{3} + \frac{x^{5}}{5} - \frac{x^{7}}{7} + \cdots$$

Up to the $x^{5}$ term:

$$f(x) = x - \frac{x^{3}}{3} + \frac{x^{5}}{5} - \cdots$$

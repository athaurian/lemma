---
id: "calc2-npc-lp-05-q33"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 5 - Alternating Series, Power Series, Taylor dan Maclaurin"
paper_slug: "calc2-npc-lp-05"
question_number: 33
question_label: "B13"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-05-q33.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP05 - Alternating Series, Power Series, Taylor dan Maclaurin.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah bentuk deret Maclaurin untuk fungsi $f(x)$ yang diberikan sampai tingkat ke-5 (orde ke-5, i.e. $5^{\mathrm{th}}$ term).

$$f(x) = x\sec(x^{2}) + \sin(x)$$

## Hint

Use $\sec u = 1 + \frac{u^{2}}{2} + \cdots$ with $u = x^{2}$, so only the constant and $u^{2}$ terms matter up to order $5$, and add the series of $\sin x$.

## Solution

$$\sec u = 1 + \frac{u^{2}}{2} + \frac{5u^{4}}{24} + \cdots,$$

so with $u = x^{2}$:

$$x\sec(x^{2}) = x\left( 1 + \frac{x^{4}}{2} + \cdots \right) = x + \frac{x^{5}}{2} + \cdots$$

And

$$\sin x = x - \frac{x^{3}}{6} + \frac{x^{5}}{120} - \cdots$$

Adding,

$$f(x) = \left( x + \frac{x^{5}}{2} \right) + \left( x - \frac{x^{3}}{6} + \frac{x^{5}}{120} \right) + \cdots = 2x - \frac{x^{3}}{6} + \frac{61}{120}x^{5} + \cdots$$

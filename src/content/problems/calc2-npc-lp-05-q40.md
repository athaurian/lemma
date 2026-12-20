---
id: "calc2-npc-lp-05-q40"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 5 - Alternating Series, Power Series, Taylor dan Maclaurin"
paper_slug: "calc2-npc-lp-05"
question_number: 40
question_label: "B20"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-05-q40.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP05 - Alternating Series, Power Series, Taylor dan Maclaurin.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah bentuk deret Maclaurin untuk fungsi $f(x)$ yang diberikan sampai tingkat ke-5 (orde ke-5, i.e. $5^{\mathrm{th}}$ term).

$$f(x) = e^{-x}\sin(2x)$$

## Hint

Multiply the series of $e^{-x}$ and $\sin(2x)$, keeping only powers up to $x^{5}$.

## Solution

$$e^{-x} = 1 - x + \frac{x^{2}}{2} - \frac{x^{3}}{6} + \frac{x^{4}}{24} - \frac{x^{5}}{120} + \cdots, \qquad \sin(2x) = 2x - \frac{4x^{3}}{3} + \frac{4x^{5}}{15} - \cdots$$

Multiplying and collecting powers:

- $x^{1}$: $2$
- $x^{2}$: $-2$
- $x^{3}$: $-\frac{4}{3} + 1 = -\frac{1}{3}$
- $x^{4}$: $2 \cdot \left( -\frac{1}{6} \right) + \left( -\frac{4}{3} \right)(-1) = 1$
- $x^{5}$: $\frac{2}{24} + \left( -\frac{4}{3} \right)\frac{1}{2} + \frac{4}{15} = -\frac{19}{60}$

Hence

$$f(x) = 2x - 2x^{2} - \frac{x^{3}}{3} + x^{4} - \frac{19}{60}x^{5} + \cdots$$

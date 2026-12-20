---
id: "calc2-npc-lp-05-q34"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 5 - Alternating Series, Power Series, Taylor dan Maclaurin"
paper_slug: "calc2-npc-lp-05"
question_number: 34
question_label: "B14"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-05-q34.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP05 - Alternating Series, Power Series, Taylor dan Maclaurin.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah bentuk deret Maclaurin untuk fungsi $f(x)$ yang diberikan sampai tingkat ke-5 (orde ke-5, i.e. $5^{\mathrm{th}}$ term).

$$f(x) = e^{2x}\cos(x)$$

## Hint

Multiply the two Maclaurin series, keeping only powers up to $x^{5}$.

## Solution

$$e^{2x} = 1 + 2x + 2x^{2} + \frac{4}{3}x^{3} + \frac{2}{3}x^{4} + \frac{4}{15}x^{5} + \cdots, \qquad \cos x = 1 - \frac{x^{2}}{2} + \frac{x^{4}}{24} - \cdots$$

Multiplying and collecting powers:

$$e^{2x}\cos x = \left( 1 + 2x + 2x^{2} + \frac{4}{3}x^{3} + \frac{2}{3}x^{4} + \frac{4}{15}x^{5} \right)\left( 1 - \frac{x^{2}}{2} + \frac{x^{4}}{24} \right) + \cdots$$

- $x^{0}$: $1$
- $x^{1}$: $2$
- $x^{2}$: $2 - \frac{1}{2} = \frac{3}{2}$
- $x^{3}$: $\frac{4}{3} - 1 = \frac{1}{3}$
- $x^{4}$: $\frac{2}{3} - 1 + \frac{1}{24} = -\frac{7}{24}$
- $x^{5}$: $\frac{4}{15} - \frac{2}{3} + \frac{1}{12} = -\frac{19}{60}$

Hence

$$f(x) = 1 + 2x + \frac{3}{2}x^{2} + \frac{1}{3}x^{3} - \frac{7}{24}x^{4} - \frac{19}{60}x^{5} + \cdots$$

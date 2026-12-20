---
id: "calc2-npc-lp-05-q38"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 5 - Alternating Series, Power Series, Taylor dan Maclaurin"
paper_slug: "calc2-npc-lp-05"
question_number: 38
question_label: "B18"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-05-q38.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP05 - Alternating Series, Power Series, Taylor dan Maclaurin.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah bentuk deret Maclaurin untuk fungsi $f(x)$ yang diberikan sampai tingkat ke-5 (orde ke-5, i.e. $5^{\mathrm{th}}$ term).

$$f(x) = \cos^{2}(x)$$

## Hint

Use $\cos^{2} x = \frac{1+\cos 2x}{2}$ and the Maclaurin series of $\cos u$.

## Solution

$$\cos^{2} x = \frac{1+\cos 2x}{2}, \qquad \cos u = \sum_{n=0}^{\infty} \frac{(-1)^{n} u^{2n}}{(2n)!}.$$

With $u = 2x$:

$$\cos^{2} x = \frac{1}{2} + \frac{1}{2}\sum_{n=0}^{\infty} \frac{(-1)^{n} (2x)^{2n}}{(2n)!} = 1 - x^{2} + \frac{x^{4}}{3} - \frac{2x^{6}}{45} + \cdots$$

Up to the $x^{5}$ term:

$$f(x) = 1 - x^{2} + \frac{x^{4}}{3} + 0 \cdot x^{5} + \cdots$$

---
id: "calc2-npc-lp-01-q04"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 1: Review Turunan & Integral (Kalkulus 2)"
paper_slug: "calc2-npc-lp-01"
question_number: 4
question_label: "4"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-01-q04.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP01 - Review Turunan & Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Carilah $f'(x)$ dari:

$$f(x) = \sin^3\left(\frac{x^2}{1 - x}\right)$$

## Hint

This is a chain of three functions: the cube, the sine, and the quotient $\frac{x^2}{1-x}$.

## Solution

Write $f = g^3$ with $g = \sin h$ and $h = \frac{x^2}{1 - x}$. The chain rule gives

$$f'(x) = 3g^2 g' = 3\sin^2 h \cdot \cos h \cdot h'.$$

For $h$, the quotient rule gives

$$h' = \frac{2x(1 - x) - x^2(-1)}{(1 - x)^2} = \frac{2x - 2x^2 + x^2}{(1 - x)^2} = \frac{x(2 - x)}{(1 - x)^2}.$$

Therefore

$$f'(x) = \boxed{\frac{3x(2 - x)}{(1 - x)^2}\,\sin^2\!\left(\frac{x^2}{1 - x}\right)\cos\!\left(\frac{x^2}{1 - x}\right)}.$$

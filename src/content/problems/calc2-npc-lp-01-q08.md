---
id: "calc2-npc-lp-01-q08"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 1: Review Turunan & Integral (Kalkulus 2)"
paper_slug: "calc2-npc-lp-01"
question_number: 8
question_label: "8"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-01-q08.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP01 - Review Turunan & Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Carilah $f'(x)$ dari:

$$f(x) = x^2 \ln(x)\sin(3x)$$

## Hint

Apply the product rule twice, or once to the three factors $x^2$, $\ln x$, $\sin 3x$.

## Solution

For a product of three factors, $(uvw)' = u'vw + uv'w + uvw'$. With $u = x^2$, $v = \ln x$, $w = \sin 3x$,

$$f'(x) = 2x\ln x\sin 3x + x^2\cdot\frac{1}{x}\sin 3x + x^2\ln x\cdot 3\cos 3x.$$

Simplifying and factoring out $x$,

$$f'(x) = \boxed{x\left(2\ln x\sin 3x + \sin 3x + 3x\ln x\cos 3x\right)}.$$

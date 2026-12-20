---
id: "calc2-npc-lp-01-q09"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 1: Review Turunan & Integral (Kalkulus 2)"
paper_slug: "calc2-npc-lp-01"
question_number: 9
question_label: "9"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-01-q09.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP01 - Review Turunan & Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Carilah $f'(x)$ dari:

$$f(x) = \sqrt{\arccos(x^2)}$$

## Hint

Two nested functions: the square root outside, $\arccos(x^2)$ inside, and the chain rule again for $x^2$.

## Solution

Write $f = \sqrt{g}$ with $g = \arccos(x^2)$. Then

$$f'(x) = \frac{g'}{2\sqrt{g}} = \frac{1}{2\sqrt{\arccos(x^2)}}\cdot\frac{d}{dx}\arccos(x^2).$$

Since $\frac{d}{du}\arccos u = -\frac{1}{\sqrt{1 - u^2}}$ and $\frac{d}{dx}x^2 = 2x$,

$$\frac{d}{dx}\arccos(x^2) = -\frac{2x}{\sqrt{1 - x^4}}.$$

Therefore

$$f'(x) = \boxed{-\frac{x}{\sqrt{1 - x^4}\,\sqrt{\arccos(x^2)}}}.$$

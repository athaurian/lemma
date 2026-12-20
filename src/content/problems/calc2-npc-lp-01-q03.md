---
id: "calc2-npc-lp-01-q03"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 1: Review Turunan & Integral (Kalkulus 2)"
paper_slug: "calc2-npc-lp-01"
question_number: 3
question_label: "3"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-01-q03.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP01 - Review Turunan & Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Carilah $f'(x)$ dari:

$$f(x) = x^2 \ln x$$

## Hint

Use the product rule on $x^2$ and $\ln x$.

## Solution

By the product rule with $u = x^2$ and $v = \ln x$,

$$f'(x) = 2x \ln x + x^2 \cdot \frac{1}{x} = 2x \ln x + x = \boxed{x\,(2\ln x + 1)}.$$

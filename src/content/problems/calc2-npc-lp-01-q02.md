---
id: "calc2-npc-lp-01-q02"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 1: Review Turunan & Integral (Kalkulus 2)"
paper_slug: "calc2-npc-lp-01"
question_number: 2
question_label: "2"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-01-q02.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP01 - Review Turunan & Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Carilah $f'(x)$ dari:

$$f(x) = x \ln(x^2 + 1)$$

## Hint

Use the product rule together with the chain rule for $\ln(x^2 + 1)$.

## Solution

By the product rule,

$$f'(x) = (1)\ln(x^2 + 1) + x \cdot \frac{d}{dx}\ln(x^2 + 1).$$

The chain rule gives $\frac{d}{dx}\ln(x^2 + 1) = \frac{2x}{x^2 + 1}$, hence

$$f'(x) = \boxed{\ln(x^2 + 1) + \frac{2x^2}{x^2 + 1}}.$$

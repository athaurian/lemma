---
id: "calc2-npc-lp-01-q31"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 1: Review Turunan & Integral (Kalkulus 2)"
paper_slug: "calc2-npc-lp-01"
question_number: 31
question_label: "11"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-01-q31.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP01 - Review Turunan & Integral.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukan nilai dari integral tentu berikut:

$$\int_0^3 \left(x^{\frac{4}{3}} - 3x^{\frac{1}{3}}\right)dx$$

## Hint

Use the power rule for each term, then evaluate at the bounds.

## Solution

An antiderivative is

$$\int\left(x^{4/3} - 3x^{1/3}\right)dx = \frac{3}{7}x^{7/3} - \frac{9}{4}x^{4/3}.$$

Evaluating from $0$ to $3$ (the lower bound contributes $0$):

$$\frac{3}{7}\cdot 3^{7/3} - \frac{9}{4}\cdot 3^{4/3} = \frac{27}{7}\sqrt[3]{3} - \frac{27}{4}\sqrt[3]{3} = 27\sqrt[3]{3}\left(\frac{1}{7} - \frac{1}{4}\right) = \boxed{-\frac{81}{28}\sqrt[3]{3}}.$$

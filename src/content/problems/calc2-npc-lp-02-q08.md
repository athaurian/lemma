---
id: "calc2-npc-lp-02-q08"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 2: Integral Tak Wajar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-02"
question_number: 8
question_label: "8"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-02-q08.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP02 - Integral Tak Wajar.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Jika ada, carilah nilai limit dari

$$\lim_{x \to 0} x^{\frac{1}{x}}$$

## Hint

For $x>0$, write $x^{1/x} = e^{\frac{\ln x}{x}}$.

## Solution

The expression is real only for $x>0$, so consider $x \to 0^+$. Let $y = x^{\frac{1}{x}}$. Then

$$\ln y = \frac{\ln x}{x}.$$

As $x \to 0^+$, $\ln x \to -\infty$ and $\frac{1}{x} \to +\infty$, so $\ln y \to -\infty$ and $y = e^{\ln y} \to 0$:

$$\lim_{x \to 0^+} x^{\frac{1}{x}} = \boxed{0}.$$

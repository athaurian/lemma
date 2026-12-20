---
id: "calc2-npc-lp-02-q14"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 2: Integral Tak Wajar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-02"
question_number: 14
question_label: "14"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-02-q14.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP02 - Integral Tak Wajar.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Jika ada, carilah nilai limit dari

$$\lim_{x \to 1} \frac{\ln(x)}{x^2 - 1}$$

## Hint

This is a $\frac{0}{0}$ form. Apply l'Hôpital.

## Solution

Both $\ln x$ and $x^2-1$ are zero at $x=1$, so

$$\lim_{x\to1}\frac{\ln x}{x^2-1} = \lim_{x\to1}\frac{1/x}{2x} = \lim_{x\to1}\frac{1}{2x^2} = \boxed{\frac{1}{2}}.$$

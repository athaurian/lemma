---
id: "calc2-npc-lp-02-q16"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 2: Integral Tak Wajar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-02"
question_number: 16
question_label: "16"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-02-q16.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP02 - Integral Tak Wajar.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Jika ada, carilah nilai limit dari

$$\lim_{x \to \infty} \left(1 + \frac{3}{x}\right)^x$$

## Hint

This is a $1^\infty$ form. Use $\left(1+\frac{u}{x}\right)^x \to e^u$, or take logarithms.

## Solution

Write

$$\left(1+\frac{3}{x}\right)^x = \left[\left(1+\frac{3}{x}\right)^{x/3}\right]^3.$$

With $u = x/3 \to \infty$, the inner bracket is $\left(1+\frac{1}{u}\right)^u \to e$. Hence

$$\lim_{x\to\infty}\left(1+\frac{3}{x}\right)^x = \boxed{e^3}.$$

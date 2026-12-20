---
id: "calc2-npc-lp-02-q15"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 2: Integral Tak Wajar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-02"
question_number: 15
question_label: "15"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-02-q15.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP02 - Integral Tak Wajar.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Jika ada, carilah nilai limit dari

$$\lim_{x \to \infty} \frac{6x^2 + 7}{e^x}$$

## Hint

The exponential dominates every polynomial. Apply l'Hôpital twice.

## Solution

Numerator and denominator both tend to $\infty$, so

$$\lim_{x\to\infty}\frac{6x^2+7}{e^x} = \lim_{x\to\infty}\frac{12x}{e^x} = \lim_{x\to\infty}\frac{12}{e^x} = \boxed{0}.$$

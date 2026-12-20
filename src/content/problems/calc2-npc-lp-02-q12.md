---
id: "calc2-npc-lp-02-q12"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 2: Integral Tak Wajar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-02"
question_number: 12
question_label: "12"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-02-q12.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP02 - Integral Tak Wajar.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Jika ada, carilah nilai limit dari

$$\lim_{x \to \infty} \sqrt{16x^2 + 4x} - 4x$$

## Hint

Multiply and divide by the conjugate $\sqrt{16x^2+4x}+4x$.

## Solution

$$\sqrt{16x^2+4x}-4x = \frac{(16x^2+4x)-16x^2}{\sqrt{16x^2+4x}+4x} = \frac{4x}{\sqrt{16x^2+4x}+4x}.$$

Divide numerator and denominator by $x>0$:

$$= \frac{4}{\sqrt{16+\frac{4}{x}}+4} \to \frac{4}{4+4} = \boxed{\frac{1}{2}}.$$

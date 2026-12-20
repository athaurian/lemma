---
id: "calc2-npc-lp-02-q23"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 2: Integral Tak Wajar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-02"
question_number: 23
question_label: "2"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-02-q23.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP02 - Integral Tak Wajar.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukanlah apakah hasil integral di bawah convergent atau divergent. Jika convergent, hitung nilai integralnya.

$$\int_{-\infty}^\infty \frac{1}{x^2+1}\,dx$$

## Hint

The antiderivative is $\arctan x$. Split the integral at $0$ and evaluate each half as a limit.

## Solution

$$\int_0^R \frac{dx}{x^2+1} = \arctan R \to \frac{\pi}{2}, \qquad \int_{-R}^0 \frac{dx}{x^2+1} = \arctan R \to \frac{\pi}{2}.$$

Both halves converge, so the integral is convergent and

$$\int_{-\infty}^\infty \frac{dx}{x^2+1} = \frac{\pi}{2}+\frac{\pi}{2} = \boxed{\pi}.$$

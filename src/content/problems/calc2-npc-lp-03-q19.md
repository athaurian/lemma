---
id: "calc2-npc-lp-03-q19"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 3: Integral Tak Wajar (Infinite Integrands) (Kalkulus 2)"
paper_slug: "calc2-npc-lp-03"
question_number: 19
question_label: "19"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-03-q19.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP03 - Integral Tak Wajar (Infinite Integrands).pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukanlah apakah hasil integral di bawah convergent atau divergent. Jika convergent, hitung nilai integralnya.

$$\int_{0}^{\pi/2} \cot^{2}(x) \, dx$$

## Hint

Use $\cot^{2}x = \csc^{2}x - 1$ and check the behavior near $x=0$.

## Solution

The integrand is unbounded at $x=0$. Since $\cot^{2}x = \csc^{2}x - 1$, an antiderivative is

$$\int \cot^{2}x \, dx = -\cot x - x.$$

As $x \to 0^{+}$, $-\cot x \to -\infty$, so

$$\int_{0}^{\pi/2} \cot^{2}x \, dx = \left(-\cot\frac{\pi}{2} - \frac{\pi}{2}\right) - \lim_{a \to 0^{+}}(-\cot a - a) = -\frac{\pi}{2} - (-\infty) = \infty.$$

Equivalently, near $x=0$ the integrand behaves like $x^{-2}$, with $p=2 \ge 1$. The integral is divergent.

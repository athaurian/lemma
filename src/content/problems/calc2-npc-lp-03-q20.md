---
id: "calc2-npc-lp-03-q20"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 3: Integral Tak Wajar (Infinite Integrands) (Kalkulus 2)"
paper_slug: "calc2-npc-lp-03"
question_number: 20
question_label: "20"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-03-q20.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP03 - Integral Tak Wajar (Infinite Integrands).pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukanlah apakah hasil integral di bawah convergent atau divergent. Jika convergent, hitung nilai integralnya.

$$\int_{0}^{\pi/2} \csc(x) \, dx$$

## Hint

Near $x=0$, $\csc x \sim \frac{1}{x}$.

## Solution

The integrand is unbounded at $x=0$. Since $\csc x = \frac{1}{\sin x} \sim \frac{1}{x}$ near $0$, this is a $p=1$ singularity. An antiderivative is $\ln\left|\tan\frac{x}{2}\right|$, and

$$\int_{0}^{\pi/2} \csc x \, dx = \left[\ln\left|\tan\frac{x}{2}\right|\right]_{0}^{\pi/2} = 0 - (-\infty) = \infty.$$

The integral is divergent.

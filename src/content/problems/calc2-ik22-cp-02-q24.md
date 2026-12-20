---
id: "calc2-ik22-cp-02-q24"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Indeterminate Forms & Improper Integrals"
paper_slug: "calc2-ik22-cp-02"
question_number: 24
question_label: "4"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-02-q24.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP02 - Indeterminate Forms & Improper Integrals.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukanlah apakah integral dibawah converge atau diverge. Jika converge, hitung nilai integralnya.

$$\int_{4}^{\infty} \left(\pi - x\right)^{-\frac{2}{3}}\,dx$$

## Hint

The singularity at $x = \pi$ is integrable. The tail at infinity is not: compare with $x^{-\frac{2}{3}}$.

## Solution

With the real cube root, the integrand is $\left|\pi - x\right|^{-\frac{2}{3}}$, which has a singularity at $x = \pi$. Near $\pi$ the integral converges because $\frac{2}{3} < 1$. The tail beyond $\pi$ does not converge:

$$\int_{\pi+\varepsilon}^{R} (x-\pi)^{-\frac{2}{3}}\,dx = 3\left[(R-\pi)^{\frac{1}{3}} - \varepsilon^{\frac{1}{3}}\right],$$

which is unbounded as $R \to \infty$. The integral diverges.

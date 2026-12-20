---
id: "calc2-ik22-cp-02-q32"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Indeterminate Forms & Improper Integrals"
paper_slug: "calc2-ik22-cp-02"
question_number: 32
question_label: "12"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-02-q32.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP02 - Indeterminate Forms & Improper Integrals.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukanlah apakah integral dibawah converge atau diverge. Jika converge, hitung nilai integralnya.

$$\int_{0}^{\infty} \sin^{2}(a)\,da$$

## Hint

Use $\sin^{2}(a) = \frac{1-\cos(2a)}{2}$ and integrate from $0$ to $A$.

## Solution

$$\int_{0}^{A} \sin^{2}(a)\,da = \int_{0}^{A} \frac{1-\cos(2a)}{2}\,da = \frac{A}{2} - \frac{\sin(2A)}{4},$$

which is unbounded as $A \to \infty$. The integral diverges. The integrand $\sin^{2}(a)$ does not converge to $0$, which already rules out convergence.

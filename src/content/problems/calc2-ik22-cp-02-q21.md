---
id: "calc2-ik22-cp-02-q21"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Indeterminate Forms & Improper Integrals"
paper_slug: "calc2-ik22-cp-02"
question_number: 21
question_label: "1"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-02-q21.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP02 - Indeterminate Forms & Improper Integrals.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukanlah apakah integral dibawah converge atau diverge. Jika converge, hitung nilai integralnya.

$$\int_{1}^{\infty} \frac{2x}{\left(x^{2}+2\right)^{2}}\,dx$$

## Hint

Substitute $u = x^{2}+2$.

## Solution

Substitute $u = x^{2} + 2$, so $du = 2x\,dx$. The bounds become $u = 3$ at $x = 1$, and $u \to \infty$ as $x \to \infty$:

$$\int_{1}^{\infty} \frac{2x}{\left(x^{2}+2\right)^{2}}\,dx = \int_{3}^{\infty} \frac{1}{u^{2}}\,du = \lim_{b \to \infty} \left[-\frac{1}{u}\right]_{3}^{b} = 0 + \frac{1}{3} = \frac{1}{3}.$$

The integral converges to $\frac{1}{3}$.

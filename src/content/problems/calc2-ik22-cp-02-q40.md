---
id: "calc2-ik22-cp-02-q40"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Indeterminate Forms & Improper Integrals"
paper_slug: "calc2-ik22-cp-02"
question_number: 40
question_label: "20"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-02-q40.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP02 - Indeterminate Forms & Improper Integrals.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukanlah apakah integral dibawah converge atau diverge. Jika converge, hitung nilai integralnya.

$$\int_{0}^{2} z^{2}\ln(z)\,dz$$

## Hint

Integrate by parts with $u = \ln(z)$. Also $z^{3}\ln(z) \to 0$ as $z \to 0^{+}$.

## Solution

Integrate by parts with $u = \ln(z)$ and $dv = z^{2}dz$:

$$\int z^{2}\ln(z)\,dz = \frac{z^{3}}{3}\ln(z) - \int \frac{z^{2}}{3}\,dz = \frac{z^{3}}{3}\ln(z) - \frac{z^{3}}{9} + C.$$

The integrand is unbounded at $z = 0$, and $\lim_{z \to 0^{+}} z^{3}\ln(z) = 0$. Therefore

$$\int_{0}^{2} z^{2}\ln(z)\,dz = \left[\frac{z^{3}}{3}\ln(z) - \frac{z^{3}}{9}\right]_{0}^{2} = \frac{8}{3}\ln 2 - \frac{8}{9}.$$

The integral converges to $\frac{8}{3}\ln 2 - \frac{8}{9}$.

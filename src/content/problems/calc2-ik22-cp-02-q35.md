---
id: "calc2-ik22-cp-02-q35"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Indeterminate Forms & Improper Integrals"
paper_slug: "calc2-ik22-cp-02"
question_number: 35
question_label: "15"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-02-q35.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP02 - Indeterminate Forms & Improper Integrals.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukanlah apakah integral dibawah converge atau diverge. Jika converge, hitung nilai integralnya.

$$\int_{-\infty}^{\infty} \frac{x^{2}}{9+x^{6}}\,dx$$

## Hint

Substitute $u = x^{3}$, then use $\int \frac{du}{9+u^{2}} = \frac{1}{3}\arctan\left(\frac{u}{3}\right)$.

## Solution

Substitute $u = x^{3}$, $du = 3x^{2}\,dx$:

$$\int \frac{x^{2}}{9+x^{6}}\,dx = \frac{1}{3}\int \frac{du}{9+u^{2}} = \frac{1}{9}\arctan\left(\frac{u}{3}\right) = \frac{1}{9}\arctan\left(\frac{x^{3}}{3}\right).$$

Then

$$\int_{-\infty}^{\infty} \frac{x^{2}}{9+x^{6}}\,dx = \frac{1}{9}\left[\frac{\pi}{2} - \left(-\frac{\pi}{2}\right)\right] = \frac{\pi}{9}.$$

The integral converges to $\frac{\pi}{9}$.

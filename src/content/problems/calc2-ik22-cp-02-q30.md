---
id: "calc2-ik22-cp-02-q30"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Indeterminate Forms & Improper Integrals"
paper_slug: "calc2-ik22-cp-02"
question_number: 30
question_label: "10"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-02-q30.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP02 - Indeterminate Forms & Improper Integrals.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukanlah apakah integral dibawah converge atau diverge. Jika converge, hitung nilai integralnya.

$$\int_{0}^{\infty} \frac{x^{2}}{\sqrt{1+x^{3}}}\,dx$$

## Hint

Substitute $u = 1+x^{3}$. The power $u^{-\frac{1}{2}}$ is not integrable at infinity.

## Solution

Substitute $u = 1 + x^{3}$, $du = 3x^{2}\,dx$:

$$\int_{0}^{b} \frac{x^{2}}{\sqrt{1+x^{3}}}\,dx = \frac{1}{3}\int_{1}^{1+b^{3}} u^{-\frac{1}{2}}\,du = \frac{2}{3}\left[\sqrt{u}\right]_{1}^{1+b^{3}} = \frac{2}{3}\left(\sqrt{1+b^{3}} - 1\right),$$

which is unbounded as $b \to \infty$. The integral diverges.

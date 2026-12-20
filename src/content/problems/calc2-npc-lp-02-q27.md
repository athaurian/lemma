---
id: "calc2-npc-lp-02-q27"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 2: Integral Tak Wajar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-02"
question_number: 27
question_label: "6"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-02-q27.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP02 - Integral Tak Wajar.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukanlah apakah hasil integral di bawah convergent atau divergent. Jika convergent, hitung nilai integralnya.

$$\int_{20}^\infty \frac{x^3}{(x^2+4)^{5/2}}\,dx$$

## Hint

Substitute $u = x^2+4$, so $x^2 = u-4$ and $x\,dx = \frac{du}{2}$.

## Solution

With $u = x^2+4$ and $du = 2x\,dx$,

$$\int \frac{x^3}{(x^2+4)^{5/2}}\,dx = \frac{1}{2}\int\frac{u-4}{u^{5/2}}\,du = \frac{1}{2}\int\left(u^{-3/2}-4u^{-5/2}\right)du = -u^{-1/2}+\frac{4}{3}u^{-3/2}.$$

The lower limit is $u = 20^2+4 = 404$, and the antiderivative goes to $0$ at infinity, so

$$\int_{20}^\infty \frac{x^3}{(x^2+4)^{5/2}}\,dx = \frac{1}{\sqrt{404}}-\frac{4}{3\cdot 404^{3/2}} = \frac{1}{2\sqrt{101}}\left(1-\frac{1}{303}\right) = \frac{151}{303\sqrt{101}} = \boxed{\frac{151\sqrt{101}}{30603}}.$$

The integral is convergent.

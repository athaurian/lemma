---
id: "calc2-npc-lp-02-q25"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 2: Integral Tak Wajar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-02"
question_number: 25
question_label: "4"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-02-q25.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP02 - Integral Tak Wajar.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukanlah apakah hasil integral di bawah convergent atau divergent. Jika convergent, hitung nilai integralnya.

$$\int_0^\infty \frac{1}{2+4x^2}\,dx$$

## Hint

Write $2+4x^2 = 2(1+2x^2)$ and use $\int \frac{du}{1+u^2} = \arctan u$.

## Solution

$$\int_0^\infty \frac{dx}{2+4x^2} = \frac{1}{2}\int_0^\infty \frac{dx}{1+2x^2}.$$

With $u = \sqrt{2}x$, $du = \sqrt2\,dx$:

$$= \frac{1}{2\sqrt2}\int_0^\infty \frac{du}{1+u^2} = \frac{1}{2\sqrt2}\cdot\frac{\pi}{2} = \frac{\pi}{4\sqrt2} = \boxed{\frac{\sqrt2\,\pi}{8}}.$$

The integral is convergent.

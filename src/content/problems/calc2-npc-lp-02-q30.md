---
id: "calc2-npc-lp-02-q30"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 2: Integral Tak Wajar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-02"
question_number: 30
question_label: "9"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-02-q30.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP02 - Integral Tak Wajar.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukanlah apakah hasil integral di bawah convergent atau divergent. Jika convergent, hitung nilai integralnya.

$$\int_0^\infty \frac{e^x}{1+e^{2x}}\,dx$$

## Hint

Substitute $u = e^x$. Then $du = e^x dx$ and the denominator becomes $1+u^2$.

## Solution

$$\int_0^\infty \frac{e^x}{1+e^{2x}}\,dx = \int_1^\infty \frac{du}{1+u^2} = \left[\arctan u\right]_1^\infty = \frac{\pi}{2}-\frac{\pi}{4} = \boxed{\frac{\pi}{4}}.$$

The integral is convergent.

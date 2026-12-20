---
id: "calc2-npc-lp-02-q35"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 2: Integral Tak Wajar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-02"
question_number: 35
question_label: "14"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-02-q35.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP02 - Integral Tak Wajar.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukanlah apakah hasil integral di bawah convergent atau divergent. Jika convergent, hitung nilai integralnya.

$$\int_{-\infty}^\infty \frac{x^6 e^{x^7}}{1+e^{2x^7}}\,dx$$

## Hint

Substitute $u = x^7$, then $v = e^u$.

## Solution

With $u = x^7$ and $du = 7x^6\,dx$,

$$\int_{-\infty}^\infty \frac{x^6 e^{x^7}}{1+e^{2x^7}}\,dx = \frac{1}{7}\int_{-\infty}^\infty \frac{e^u}{1+e^{2u}}\,du.$$

Now substitute $v = e^u$, $dv = e^u\,du$. As $u$ runs over $\mathbb{R}$, $v$ runs over $(0,\infty)$:

$$= \frac{1}{7}\int_0^\infty \frac{dv}{1+v^2} = \frac{1}{7}\cdot\frac{\pi}{2} = \boxed{\frac{\pi}{14}}.$$

The integral is convergent.

---
id: "calc2-npc-lp-02-q31"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 2: Integral Tak Wajar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-02"
question_number: 31
question_label: "10"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-02-q31.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP02 - Integral Tak Wajar.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukanlah apakah hasil integral di bawah convergent atau divergent. Jika convergent, hitung nilai integralnya.

$$\int_{\pi/4}^\infty \frac{\sec^2\left(\frac{1}{x}\right)}{x^2}\,dx$$

## Hint

Substitute $u = 1/x$.

## Solution

With $u = 1/x$ and $du = -dx/x^2$, the lower bound $x = \pi/4$ gives $u = 4/\pi$ and $x \to \infty$ gives $u \to 0$:

$$\int_{\pi/4}^\infty \frac{\sec^2(1/x)}{x^2}\,dx = \int_0^{4/\pi}\sec^2 u\,du = \left[\tan u\right]_0^{4/\pi} = \boxed{\tan\left(\frac{4}{\pi}\right)}.$$

The integral is convergent.

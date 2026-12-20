---
id: "calc2-npc-lp-03-q11"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 3: Integral Tak Wajar (Infinite Integrands) (Kalkulus 2)"
paper_slug: "calc2-npc-lp-03"
question_number: 11
question_label: "11"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-03-q11.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP03 - Integral Tak Wajar (Infinite Integrands).pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukanlah apakah hasil integral di bawah convergent atau divergent. Jika convergent, hitung nilai integralnya.

$$\int_{-e}^{-1} \frac{1}{x\sqrt{\ln(-x)}} \, dx$$

## Hint

Substitute $u=\ln(-x)$, noting that $du = \frac{dx}{x}$.

## Solution

On $[-e,-1)$ the argument $-x$ is positive and the integrand is real. The problem point is $x=-1$, where $\ln(-x) \to 0^{+}$. Let $u=\ln(-x)$, with $du=\frac{dx}{x}$. Then $x=-e$ gives $u=1$, and $x \to -1^{+}$ gives $u \to 0^{+}$:

$$\int_{-e}^{-1} \frac{dx}{x\sqrt{\ln(-x)}} = \int_{1}^{0} u^{-1/2}\,du = \left[2\sqrt{u}\right]_{1}^{0} = 0-2 = -2.$$

Since the singularity at $u=0$ has $p=\frac{1}{2}<1$, the integral converges, with value $-2$.

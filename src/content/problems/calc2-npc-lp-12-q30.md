---
id: "calc2-npc-lp-12-q30"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 12: Turunan, Berarah, Lagrange Multiplier, and Double Integral"
paper_slug: "calc2-npc-lp-12"
question_number: 30
question_label: "B10"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-12-q30.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP12 - Turunan Berarah, Lagrange Multiplier and Double Integral.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Hitung integral lipat berikut pada daerah segi empat yang diberikan.

$$\iint_R (2x^{3}y + 3xy^{3})\,dA, \qquad R = \{(x,y): 0 \le x \le 2,\ -1 \le y \le 1\}$$

## Hint

Both terms are odd in $y$ and the $y$-interval is symmetric about zero.

## Solution

For fixed $x$, both $2x^{3}y$ and $3xy^{3}$ are odd functions of $y$, and the interval $-1 \le y \le 1$ is symmetric about $0$. Hence

$$\int_{-1}^{1} (2x^{3}y + 3xy^{3})\,dy = 0 \quad \text{for every } x,$$

and so

$$\iint_R (2x^{3}y + 3xy^{3})\,dA = \int_0^2 0\,dx = \boxed{0}.$$

Directly: $\int_{-1}^{1} y\,dy = 0$ and $\int_{-1}^{1} y^{3}\,dy = 0$.

---
id: "dm2-slides-drekuren-1-12-diktat-q12"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Relasi Rekurensi (drekuren 1-12)"
paper_slug: "dm2-slides-drekuren-1-12-diktat"
question_number: 12
question_label: "Contoh 13"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-drekuren-1-12-diktat-q12.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/drekuren_1_12_diktat.pdf (p. 12)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture notes (diktat) filed with the slides. The document prints no academic year or term."
---

## Problem

Tentukan solusi untuk relasi rekurensi berikut:

$$x_n - 2x_{n-1} + x_{n-2} = 0 \quad \text{untuk } n \ge 3 \qquad (\ast)$$

dengan syarat awal

$$x_1 = 1 \text{ dan } x_2 = 2. \qquad (\ast\ast)$$

## Hint

The characteristic polynomial is a perfect square, so the general solution is linear in $n$ before the repeated root is raised to the $n$-th power.

## Solution

The characteristic equation of $(\ast)$ is

$$\lambda^2 - 2\lambda + 1 = 0,$$

that is $(\lambda - 1)^2 = 0$, so $\lambda = 1$ is a root with multiplicity $m = 2$. Therefore the general solution is

$$x_n = (1)^n (A_1 + A_2 n) = A_1 + A_2 n.$$

The initial conditions $(\ast\ast)$ give

$$A_1 + A_2 = 1, \qquad A_1 + 2A_2 = 2,$$

and subtracting the first equation from the second gives $A_2 = 1$, then $A_1 = 0$. Hence the solution is

$$x_n = n.$$

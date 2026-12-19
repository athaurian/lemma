---
id: "dm2-slides-drekuren-1-12-diktat-q15"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Relasi Rekurensi (drekuren 1-12)"
paper_slug: "dm2-slides-drekuren-1-12-diktat"
question_number: 15
question_label: "Contoh 16"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-drekuren-1-12-diktat-q15.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/drekuren_1_12_diktat.pdf (p. 15)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture notes (diktat) filed with the slides. The document prints no academic year or term."
---

## Problem

Tentukan solusi untuk relasi rekurensi berikut:

$$x_n = 2x_{n-1} + 5 \quad \text{untuk } n \ge 1 \qquad (\ast)$$

dengan syarat awal

$$x_1 = 1. \qquad (\ast\ast)$$

## Hint

Try a constant particular solution $t_n = C$, then add the general solution of the homogeneous recurrence $x_n - 2x_{n-1} = 0$.

## Solution

The recurrence $(\ast)$ can be written as

$$x_n - 2x_{n-1} = 5 \quad \text{untuk } n \ge 2.$$

Since $f(n) = 5$ is constant, try the particular solution $t_n = C$. Substituting gives

$$C - 2C = 5,$$

which gives $C = -5$, so $t_n = -5$ is a particular solution of $(\ast)$.

The homogeneous recurrence is

$$x_n - 2x_{n-1} = 0 \quad \text{untuk } n \ge 2,$$

with characteristic equation $\lambda - 2 = 0$ and root $\lambda = 2$, so the homogeneous solution is

$$h_n = A\,2^n.$$

Hence the general solution is

$$x_n = h_n + t_n = A\,2^n - 5.$$

The initial condition $(\ast\ast)$ requires

$$1 = A\cdot 2 - 5,$$

that is $A = 3$. So the required solution is

$$x_n = 3\cdot 2^n - 5.$$

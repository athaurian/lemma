---
id: "dm2-slides-drekuren-1-12-diktat-q19"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Relasi Rekurensi (drekuren 1-12)"
paper_slug: "dm2-slides-drekuren-1-12-diktat"
question_number: 19
question_label: "Contoh 20"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-drekuren-1-12-diktat-q19.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/drekuren_1_12_diktat.pdf (p. 18)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture notes (diktat) filed with the slides. The document prints no academic year or term."
---

## Problem

Tentukan sebuah solusi partikulir untuk relasi rekurensi berikut:

$$x_n - 2x_{n-1} + x_{n-2} = 3 \quad \text{untuk } n \ge 2 \qquad (\ast)$$

## Hint

A constant trial fails because constants solve the homogeneous recurrence (the root $\lambda = 1$ is double). Try $t_n = n^p C_0$.

## Solution

Since $f(n) = 3$, first try

$$t_n = C_0. \qquad (\ast\ast)$$

Substituting $(\ast\ast)$ into $(\ast)$,

$$C_0 - 2C_0 + C_0 = 3,$$

that is $0 = 3$. So $(\ast\ast)$ cannot be a solution. Take instead

$$t_n = n^p C_0 \quad \text{dengan } p \ge 1. \qquad (\ast\ast\ast)$$

Substituting $(\ast\ast\ast)$ into $(\ast)$,

$$n^p C_0 - 2(n-1)^p C_0 + (n-2)^p C_0 = 3.$$

For $p = 1$,

$$nC_0 - 2(n-1)C_0 + (n-2)C_0 = 3,$$

that is $0 = 3$, so $t_n = nC_0$ is not a particular solution either. For $p = 2$,

$$n^2C_0 - 2(n-1)^2C_0 + (n-2)^2C_0 = 3,$$

that is $2C_0 = 3$, so $C_0 = \frac{3}{2}$.

Therefore a particular solution is

$$t_n = \frac{3}{2}n^2.$$
